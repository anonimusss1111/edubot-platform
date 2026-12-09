import asyncio
import json
import os
import re
import sys
from http.server import BaseHTTPRequestHandler
from urllib.parse import parse_qs, urlparse

_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_SERVICES = os.path.join(_ROOT, "server", "services")
if _SERVICES not in sys.path:
    sys.path.insert(0, _SERVICES)

import tts  # noqa: E402


def _resolve_rate(voice: str, raw_rate: str) -> str:
    if raw_rate and re.fullmatch(r"[+-]\d{1,2}%", raw_rate):
        return raw_rate
    return "+30%" if str(voice or "").lower().startswith("uz-") else "+0%"


def _resolve_pitch(raw_pitch: str) -> str:
    return raw_pitch if raw_pitch and re.fullmatch(r"[+-]\d{1,2}Hz", raw_pitch) else "+0Hz"


class handler(BaseHTTPRequestHandler):
    def _send_cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")

    def _send_json(self, status: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self._send_cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _synthesize_and_reply(self, text: str, voice: str, rate: str, pitch: str):
        clean_text = (text or "").strip()
        if not clean_text:
            return self._send_json(400, {"message": "Matn kiritilmadi"})
        safe_voice = (voice or "uz-UZ-MadinaNeural").strip()
        safe_rate = _resolve_rate(safe_voice, (rate or "").strip())
        safe_pitch = _resolve_pitch((pitch or "").strip())
        try:
            audio = asyncio.run(tts.synthesize_bytes(clean_text, safe_voice, safe_rate, safe_pitch))
            if not audio:
                return self._send_json(503, {"error": "TTS bo'sh audio qaytardi"})
            self.send_response(200)
            self._send_cors()
            self.send_header("Content-Type", "audio/mpeg")
            self.send_header("Cache-Control", "no-cache, must-revalidate")
            self.send_header("Content-Length", str(len(audio)))
            self.end_headers()
            self.wfile.write(audio)
        except Exception as exc:
            self._send_json(503, {"error": f"TTS xizmati xatosi: {exc}"})

    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors()
        self.end_headers()

    def do_GET(self):
        qs = parse_qs(urlparse(self.path).query)
        text = (qs.get("text") or [""])[0]
        voice = (qs.get("voice") or ["uz-UZ-MadinaNeural"])[0]
        rate = (qs.get("rate") or [""])[0]
        pitch = (qs.get("pitch") or ["+0Hz"])[0]
        self._synthesize_and_reply(text, voice, rate, pitch)

    def do_POST(self):
        length = int(self.headers.get("Content-Length", "0") or 0)
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            body = json.loads(raw.decode("utf-8") or "{}")
        except Exception:
            return self._send_json(400, {"message": "JSON format xato"})
        self._synthesize_and_reply(
            body.get("text", ""),
            body.get("voice", "uz-UZ-MadinaNeural"),
            body.get("rate", ""),
            body.get("pitch", "+0Hz"),
        )
