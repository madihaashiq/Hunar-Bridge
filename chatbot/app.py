# app.py - Hunar Bridge Chatbot with PDF Support - By Qurat-ul-ain
from http.server import BaseHTTPRequestHandler, HTTPServer
import json, base64, io
from chatbot_logic import get_bot_reply, find_projects_by_text

# PyPDF2 se PDF parhna
try:
    from PyPDF2 import PdfReader
except:
    PdfReader = None

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            with open("index.html", "rb") as f:
                content = f.read()
            self.send_response(200)
            self.send_header("Content-type", "text/html; charset=utf-8")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(content)
        except Exception as e:
            print("Error:", e)
            self.send_response(200)
            self.send_header("Content-type", "text/plain; charset=utf-8")
            self.end_headers()
            self.wfile.write(b"Hunar Bridge Chatbot is running!")

    def do_POST(self):
        length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(length).decode('utf-8')
        try:
            data = json.loads(body) if body else {}
        except:
            data = {}

        reply = ""
        # PDF upload wala rasta
        if self.path == "/upload_pdf":
            if not PdfReader:
                reply = "PDF library nahi lagi. pip install PyPDF2 karo."
            else:
                try:
                    pdf_data = base64.b64decode(data.get("pdf_base64", ""))
                    reader = PdfReader(io.BytesIO(pdf_data))
                    text = ""
                    for page in reader.pages:
                        text += (page.extract_text() or "") + " "
                    found, skills = find_projects_by_text(text)
                    if found:
                        reply = f"📄 Tumhara PDF parh liya! Tumhari skills mili: {', '.join(skills)}\n\n🎯 Tumhare liye {len(found)} best projects:\n\n"
                        for p in found[:4]:
                            reply += f"✅ {p['title']}\n   {p['desc']}\n   Skills: {', '.join(p['skills'])} | {p['duration']} | {p['level']}\n\n"
                        reply += "Kisi pe apply karna hai to uska naam likho!"
                    else:
                        reply = "📄 PDF parh liya lekin is me koi skill nahi mili (Python, HTML, Figma, SQL...). Apna CV check karo ya skills likh ke bhejo."
                except Exception as e:
                    reply = f"PDF parhne me masla aaya: {e}. Dobara try karo."
        else:
            # Normal chat wala rasta
            message = data.get("message", "")
            reply = get_bot_reply(message) if message else "Please apna message likho."
        
        self.send_response(200)
        self.send_header("Content-type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(json.dumps({"reply": reply}, ensure_ascii=False).encode('utf-8'))

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def log_message(self, format, *args):
        print(f"Chat: {format % args}")

if __name__ == "__main__":
    server = HTTPServer(('127.0.0.1', 5000), Handler)
    print("Hunar Bridge Chatbot chal gaya! http://127.0.0.1:5000")
    server.serve_forever()