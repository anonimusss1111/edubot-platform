"""
High-Speed Neural TTS Engine (Uzbek MadinaNeural / SardorNeural + German Katja/Conrad).
Features:
- Automatic Uzbek text/math/number/phoneme normalization via uzbek_tts_norm
- Parallel sentence-level synthesis (~30% faster on multi-sentence explanations)
- Two-tier cache (in-memory LRU + persistent disk cache across server restarts)
- Persistent JSON-line worker mode (--worker) + backward-compatible one-shot mode
"""

import sys
import os
import re
import json
import base64
import hashlib
import asyncio
import threading
from collections import OrderedDict
import edge_tts

_THIS_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, _THIS_DIR)
from uzbek_tts_norm import normalize_uzbek_for_tts, clean_generic_tts

_CACHE_DIR = (
    os.path.join("/tmp", "edubot_tts_cache")
    if os.environ.get("VERCEL")
    else os.path.join(_THIS_DIR, ".tts_cache")
)
_MEM_CACHE_MAX = 250
_DISK_CACHE_MAX = 400
_mem_cache: OrderedDict[str, bytes] = OrderedDict()


def prepare_tts_text(text: str, voice: str) -> str:
    raw = (text or "").strip()
    if not raw:
        return ""
    if (voice or "").lower().startswith("uz-"):
        return normalize_uzbek_for_tts(raw)
    return clean_generic_tts(raw)


def _cache_key(spoken_text: str, voice: str, rate: str, pitch: str) -> str:
    payload = f"{voice}|{rate}|{pitch}|{spoken_text}".encode("utf-8")
    return hashlib.sha256(payload).hexdigest()[:32]


def _get_cached_audio(key: str) -> bytes | None:
    if key in _mem_cache:
        _mem_cache.move_to_end(key)
        return _mem_cache[key]

    fpath = os.path.join(_CACHE_DIR, f"{key}.mp3")
    if os.path.isfile(fpath):
        try:
            with open(fpath, "rb") as f:
                data = f.read()
            if data:
                _put_mem_cache(key, data)
                return data
        except OSError:
            pass
    return None


def _put_mem_cache(key: str, data: bytes) -> None:
    _mem_cache[key] = data
    _mem_cache.move_to_end(key)
    while len(_mem_cache) > _MEM_CACHE_MAX:
        _mem_cache.popitem(last=False)


def _save_cached_audio(key: str, data: bytes) -> None:
    if not data:
        return
    _put_mem_cache(key, data)
    try:
        os.makedirs(_CACHE_DIR, exist_ok=True)
        fpath = os.path.join(_CACHE_DIR, f"{key}.mp3")
        tmp_path = f"{fpath}.{os.getpid()}.{threading.get_ident()}.tmp"
        with open(tmp_path, "wb") as f:
            f.write(data)
        os.replace(tmp_path, fpath)

        # Prune oldest disk files if cache exceeds max entries
        files = [
            os.path.join(_CACHE_DIR, name)
            for name in os.listdir(_CACHE_DIR)
            if name.endswith(".mp3")
        ]
        if len(files) > _DISK_CACHE_MAX:
            files.sort(key=lambda p: os.path.getmtime(p))
            for old_f in files[: len(files) - _DISK_CACHE_MAX]:
                try:
                    os.remove(old_f)
                except OSError:
                    pass
    except OSError:
        pass


def split_sentences_for_parallel(text: str, max_chunks: int = 5) -> list[str]:
    """
    Split text into balanced sentence chunks for parallel Edge TTS synthesis.
    Short texts stay as 1 chunk; multi-sentence explanations synthesize concurrently.
    """
    clean = text.strip()
    if len(clean) < 130:
        return [clean]

    raw_sents = [s.strip() for s in re.split(r"(?<=[.!?])\s+", clean) if s.strip()]
    if len(raw_sents) <= 1:
        return [clean]

    # Merge very short fragments so each chunk has natural phrasing
    merged: list[str] = []
    buf = ""
    for sent in raw_sents:
        if not buf:
            buf = sent
        elif len(buf) < 55:
            buf = f"{buf} {sent}"
        else:
            merged.append(buf)
            buf = sent
    if buf:
        if merged and len(buf) < 35:
            merged[-1] = f"{merged[-1]} {buf}"
        else:
            merged.append(buf)

    # Cap total parallel chunks by combining adjacent pairs if needed
    while len(merged) > max_chunks:
        # Merge shortest adjacent pair
        best_idx = min(
            range(len(merged) - 1),
            key=lambda i: len(merged[i]) + len(merged[i + 1]),
        )
        merged[best_idx : best_idx + 2] = [f"{merged[best_idx]} {merged[best_idx + 1]}"]

    return merged


async def _synth_single_chunk(
    chunk_text: str,
    voice: str,
    rate: str,
    pitch: str,
) -> bytes:
    last_error = None
    for attempt in range(3):
        try:
            audio_chunks = []
            communicate = edge_tts.Communicate(
                chunk_text,
                voice,
                rate=rate,
                pitch=pitch,
                connect_timeout=8,
                receive_timeout=20,
            )
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    audio_chunks.append(chunk["data"])
            if audio_chunks:
                return b"".join(audio_chunks)
            raise RuntimeError("No audio chunks returned")
        except Exception as exc:
            last_error = exc
            if attempt < 2:
                await asyncio.sleep(0.35 * (attempt + 1))
            else:
                raise last_error
    return b""


def _resolve_rate(voice: str, rate: str | None) -> str:
    """Use an unhurried, clear -10% pace by default for Uzbek voices unless caller sets a rate."""
    if rate is not None and str(rate).strip():
        return str(rate).strip()
    return "-10%" if (voice or "").lower().startswith("uz-") else "+0%"


def _german_counterpart_voice(uz_voice: str) -> str:
    """Match Uzbek teacher gender to authentic native German Edge voice."""
    if "sardor" in (uz_voice or "").lower():
        return "de-DE-ConradNeural"
    return "de-DE-KatjaNeural"


def _strip_id3v2(mp3_data: bytes) -> bytes:
    """Strip ID3v2 tag header when concatenating MP3 frames cleanly."""
    if len(mp3_data) >= 10 and mp3_data[:3] == b"ID3":
        flags = mp3_data[5]
        size = (
            ((mp3_data[6] & 0x7F) << 21)
            | ((mp3_data[7] & 0x7F) << 14)
            | ((mp3_data[8] & 0x7F) << 7)
            | (mp3_data[9] & 0x7F)
        )
        offset = 10 + size + (10 if (flags & 0x10) else 0)
        return mp3_data[offset:] if offset < len(mp3_data) else mp3_data
    return mp3_data


def _join_mp3_parts(parts: list[bytes]) -> bytes:
    non_empty = [p for p in parts if p]
    if not non_empty:
        return b""
    out = [non_empty[0]]
    for part in non_empty[1:]:
        out.append(_strip_id3v2(part))
    return b"".join(out)


def _build_bilingual_jobs(text: str, base_voice: str, raw_rate: str | None):
    """Split text with [[DE]]...[[/DE]] tags into ordered (voice, rate, spoken_text) chunks."""
    uz_voice = base_voice or "uz-UZ-MadinaNeural"
    de_voice = _german_counterpart_voice(uz_voice)
    uz_rate = _resolve_rate(uz_voice, raw_rate)
    de_rate = "-12%"

    jobs: list[tuple[str, str, str]] = []
    parts = re.split(r"(\[\[DE\]\].*?\[\[/DE\]\])", text, flags=re.S | re.I)
    for part in parts:
        if not part:
            continue
        m = re.match(r"^\[\[DE\]\](.*?)\[\[/DE\]\]$", part, flags=re.S | re.I)
        if m:
            de_clean = clean_generic_tts(m.group(1))
            if de_clean:
                for sub in split_sentences_for_parallel(de_clean, max_chunks=4):
                    jobs.append((de_voice, de_rate, sub))
        else:
            uz_clean = prepare_tts_text(part, uz_voice)
            if uz_clean:
                for sub in split_sentences_for_parallel(uz_clean, max_chunks=4):
                    jobs.append((uz_voice, uz_rate, sub))
    return jobs


async def synthesize_bytes(
    text: str,
    voice: str = "uz-UZ-MadinaNeural",
    rate: str | None = None,
    pitch: str = "+0Hz",
) -> bytes:
    raw = (text or "").strip()
    if not raw:
        return b""

    if re.search(r"\[\[DE\]\].*?\[\[/DE\]\]", raw, flags=re.S | re.I):
        eff_rate = _resolve_rate(voice, rate)
        key = _cache_key(f"bi|{raw}", voice, eff_rate, pitch)
        cached = _get_cached_audio(key)
        if cached is not None:
            return cached

        jobs = _build_bilingual_jobs(raw, voice, rate)
        if not jobs:
            return b""
        part_bytes = await asyncio.gather(
            *(_synth_single_chunk(t, v, r, pitch) for v, r, t in jobs)
        )
        audio = _join_mp3_parts(list(part_bytes))
        if audio:
            _save_cached_audio(key, audio)
        return audio

    spoken_text = prepare_tts_text(raw, voice)
    if not spoken_text:
        return b""

    eff_rate = _resolve_rate(voice, rate)
    key = _cache_key(spoken_text, voice, eff_rate, pitch)
    cached = _get_cached_audio(key)
    if cached is not None:
        return cached

    chunks = split_sentences_for_parallel(spoken_text)
    if len(chunks) == 1:
        audio = await _synth_single_chunk(chunks[0], voice, eff_rate, pitch)
    else:
        part_bytes = await asyncio.gather(
            *(_synth_single_chunk(c, voice, eff_rate, pitch) for c in chunks)
        )
        audio = _join_mp3_parts(list(part_bytes))

    if audio:
        _save_cached_audio(key, audio)
    return audio


async def run_worker():
    """Persistent stdin/stdout JSON-line worker with parallel event-loop dispatch."""
    loop = asyncio.get_running_loop()
    queue: asyncio.Queue[str | None] = asyncio.Queue()

    def stdin_reader():
        try:
            for line in sys.stdin:
                loop.call_soon_threadsafe(queue.put_nowait, line)
        finally:
            loop.call_soon_threadsafe(queue.put_nowait, None)

    t = threading.Thread(target=stdin_reader, daemon=True)
    t.start()

    write_lock = asyncio.Lock()

    async def handle_line(raw_line: str):
        req_id = None
        try:
            req = json.loads(raw_line)
            req_id = req.get("id")
            text = req.get("text", "")
            voice = req.get("voice", "uz-UZ-MadinaNeural")
            rate = req.get("rate")
            pitch = req.get("pitch", "+0Hz")
            audio = await synthesize_bytes(text, voice, rate, pitch)
            resp = {
                "id": req_id,
                "ok": True,
                "audio_b64": base64.b64encode(audio).decode("ascii"),
            }
        except Exception as exc:
            resp = {"id": req_id, "ok": False, "error": str(exc)}

        async with write_lock:
            sys.stdout.write(json.dumps(resp) + "\n")
            sys.stdout.flush()

    tasks = set()
    while True:
        line = await queue.get()
        if line is None:
            break
        line = line.strip()
        if not line:
            continue
        task = asyncio.create_task(handle_line(line))
        tasks.add(task)
        task.add_done_callback(tasks.discard)
    if tasks:
        await asyncio.gather(*tasks, return_exceptions=True)


async def run_oneshot():
    try:
        input_data = sys.stdin.read()
        if not input_data.strip():
            sys.exit(0)
        params = json.loads(input_data)
        text = params.get("text", "").strip()
        voice = params.get("voice", "uz-UZ-MadinaNeural")
        rate = params.get("rate")
        pitch = params.get("pitch", "+0Hz")
        if not text:
            sys.exit(0)
        audio = await synthesize_bytes(text, voice, rate, pitch)
        if audio:
            sys.stdout.buffer.write(audio)
            sys.stdout.buffer.flush()
    except Exception as exc:
        sys.stderr.write(str(exc))
        sys.exit(1)


if __name__ == "__main__":
    if hasattr(sys.stdin, "reconfigure"):
        sys.stdin.reconfigure(encoding="utf-8", errors="replace")
    if hasattr(sys.stderr, "reconfigure"):
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    if "--worker" in sys.argv:
        if hasattr(sys.stdout, "reconfigure"):
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        asyncio.run(run_worker())
    else:
        asyncio.run(run_oneshot())
