import json
import os

import fitz
from flask import current_app

try:
    import chromadb
except ImportError:
    chromadb = None

try:
    from google import genai
except ImportError:
    genai = None

from ..extensions import db
from ..models.rag import KnowledgeDocument, AIConversation, AIMessage


def get_chroma_collection():
    if chromadb is None:
        raise RuntimeError(
            "chromadb is not installed in this environment; RAG indexing/search is unavailable."
        )

    persist_dir = current_app.config["CHROMA_PERSIST_DIR"]
    client = chromadb.PersistentClient(path=persist_dir)
    return client.get_or_create_collection(name="hunar_bridge_docs")


def extract_and_chunk_pdf(file_path: str, chunk_size: int = 800):
    doc = fitz.open(file_path)
    chunks = []

    for page_idx, page in enumerate(doc):
        text = " ".join(page.get_text("text").split())
        if not text:
            continue

        for start in range(0, len(text), chunk_size):
            chunks.append(
                {
                    "page": page_idx + 1,
                    "text": text[start : start + chunk_size],
                }
            )

    doc.close()
    return chunks


def process_document(document_id: int):
    doc_record = KnowledgeDocument.query.get(document_id)

    if not doc_record or not os.path.exists(doc_record.storage_path):
        return False, "Document file not found"

    try:
        chunks = extract_and_chunk_pdf(doc_record.storage_path)

        if not chunks:
            doc_record.processing_status = "Failed"
            db.session.commit()
            return False, "Empty or unreadable PDF document"

        collection = get_chroma_collection()

        ids = [f"doc_{document_id}_chunk_{i}" for i in range(len(chunks))]
        texts = [chunk["text"] for chunk in chunks]
        metadatas = [
            {
                "document_id": document_id,
                "title": doc_record.title,
                "page": chunk["page"],
                "access_scope": doc_record.access_scope,
                "company_id": doc_record.company_id or 0,
                "project_id": doc_record.project_id or 0,
            }
            for chunk in chunks
        ]

        collection.upsert(
            ids=ids,
            documents=texts,
            metadatas=metadatas,
        )

        doc_record.processing_status = "Indexed"
        db.session.commit()

        return True, f"Indexed {len(chunks)} chunks"

    except Exception as e:
        db.session.rollback()
        return False, f"Document processing failed: {str(e)}"


def rag_chat(
    user_id: int,
    user_roles: list,
    question: str,
    conversation_id=None,
):
    allowed_doc_ids = [
        document.document_id
        for document in KnowledgeDocument.query.filter(
            (KnowledgeDocument.access_scope == "Public")
            | (KnowledgeDocument.uploaded_by_user_id == user_id)
            | (True if "Administrator" in user_roles else False)
        ).all()
    ]

    collection = get_chroma_collection()

    if allowed_doc_ids:
        results = collection.query(
            query_texts=[question],
            n_results=4,
        )
    else:
        results = {
            "documents": [[]],
            "metadatas": [[]],
        }

    citations = []
    context_parts = []

    docs = results.get("documents", [[]])[0]
    metas = results.get("metadatas", [[]])[0]

    for text, meta in zip(docs, metas):
        if meta.get("document_id") not in allowed_doc_ids:
            continue

        context_parts.append(f"[{meta.get('title')} p.{meta.get('page')}]: {text}")
        citations.append(
            {
                "document_id": meta.get("document_id"),
                "title": meta.get("title"),
                "page": meta.get("page"),
            }
        )

    if not context_parts:
        answer = (
            "I do not have sufficient authorized evidence "
            "in the indexed documents to answer that question."
        )
    else:
        api_key = current_app.config.get("GEMINI_API_KEY")

        if not api_key:
            source_titles = sorted({citation["title"] for citation in citations})
            answer = (
                "Gemini API key is not configured on the server. "
                "Retrieved sources: " + ", ".join(source_titles)
            )
        elif genai is None:
            source_titles = sorted({citation["title"] for citation in citations})
            answer = (
                "google-genai SDK is not installed on the server. "
                "Retrieved sources: " + ", ".join(source_titles)
            )
        else:
            client = genai.Client(api_key=api_key)
            context = "\n".join(context_parts)

            prompt = f"""
You are Hunar Bridge's AI knowledge assistant.

Instructions:
- Answer ONLY using the provided context.
- If the context does not contain enough information,
  clearly state that.
- Do not invent facts, statistics, policies, or references.
- Give clear, relevant, and helpful answers.
- Use a professional and understandable tone.
- When appropriate, organize the answer using bullet points.

Context:
{context}

Question:
{question}

Answer:
"""

            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
            )

            answer = response.text or "No response generated."

    if conversation_id:
        conv = AIConversation.query.filter_by(
            conversation_id=conversation_id,
            user_id=user_id,
        ).first()
    else:
        conv = None

    if not conv:
        conv = AIConversation(
            user_id=user_id,
            title=question[:80],
        )
        db.session.add(conv)
        db.session.flush()

    db.session.add(
        AIMessage(
            conversation_id=conv.conversation_id,
            sender_role="user",
            content=question,
        )
    )

    db.session.add(
        AIMessage(
            conversation_id=conv.conversation_id,
            sender_role="assistant",
            content=answer,
            citations_json=json.dumps(citations),
        )
    )

    db.session.commit()

    return {
        "conversation_id": conv.conversation_id,
        "answer": answer,
        "citations": citations,
    }