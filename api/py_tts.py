"""Deprecated public TTS entry — disabled. Use Express /api/ai/tts (auth required)."""
from http.server import BaseHTTPRequestHandler
import json


class handler(BaseHTTPRequestHandler):
    def _deny(self):
        body = json.dumps({
            "message": "Bu endpoint yopilgan. /api/ai/tts orqali (Authorization bilan) foydalaning."
        }).encode("utf-8")
        self.send_response(401)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        self._deny()

    def do_POST(self):
        self._deny()
