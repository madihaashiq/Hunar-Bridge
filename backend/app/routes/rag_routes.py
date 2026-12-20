import os
from flask import Blueprint, request, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from werkzeug.utils import secure_filename
from ..extensions import db
from ..models.rag import KnowledgeDocument, AIConversation, AIMessage
from ..rag.rag_service import process_document, rag_chat
from ..utils.responses import api_success, api_error

rag_bp = Blueprint("rag", __name__, url_prefix="/api/rag")


@rag_bp.post("/documents")
@jwt_required()
def upload_document():
    if "file" not in request.files:
        return api_error("PDF file is required", 400)
    file = request.files["file"]
    if not file.filename.lower().endswith(".pdf"):
        return api_error("Only PDF files are permitted", 400)

    filename = secure_filename(file.filename)
    save_path = os.path.join(current_app.config["UPLOAD_FOLDER"], filename)
    file.save(save_path)

    doc = KnowledgeDocument(
        uploaded_by_user_id=int(get_jwt_identity()),
        title=request.form.get("title") or filename,
        storage_path=save_path,
        access_scope=request.form.get("access_scope") or "Private",
    )
    db.session.add(doc)
    db.session.commit()
    return api_success("Document uploaded", {"document_id": doc.document_id}, 201)


@rag_bp.post("/documents/<int:doc_id>/process")
@jwt_required()
def process_doc(doc_id):
    ok, msg = process_document(doc_id)
    if not ok:
        return api_error(msg, 400)
    return api_success(msg, {"document_id": doc_id})


@rag_bp.post("/chat")
@jwt_required()
def chat():
    payload = request.get_json(silent=True) or {}
    question = (payload.get("question") or "").strip()
    if not question:
        return api_error("question is required", 400)
    roles = get_jwt().get("roles", [])
    result = rag_chat(int(get_jwt_identity()), roles, question, payload.get("conversation_id"))
    return api_success("Answer generated", result)


@rag_bp.get("/conversations")
@jwt_required()
def list_conversations():
    convs = AIConversation.query.filter_by(user_id=int(get_jwt_identity())).all()
    return api_success("Conversations retrieved", [{"id": c.conversation_id, "title": c.title} for c in convs])
