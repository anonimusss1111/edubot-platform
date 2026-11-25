import sys, json, asyncio, edge_tts

async def main():
    try:
        input_data = sys.stdin.read()
        if not input_data.strip():
            sys.exit(0)
        params = json.loads(input_data)
        text = params.get("text", "").strip()
        voice = params.get("voice", "uz-UZ-MadinaNeural")
        rate = params.get("rate", "+0%")
        pitch = params.get("pitch", "+0Hz")
        if not text:
            sys.exit(0)

        # Retry loop for resilience against transient DNS / network hiccups
        last_error = None
        for attempt in range(3):
            try:
                audio_chunks = []
                communicate = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch)
                async for chunk in communicate.stream():
                    if chunk["type"] == "audio":
                        audio_chunks.append(chunk["data"])
                if audio_chunks:
                    for chunk in audio_chunks:
                        sys.stdout.buffer.write(chunk)
                    return
            except Exception as e:
                last_error = e
                if attempt < 2:
                    await asyncio.sleep(1.0 * (attempt + 1))
                else:
                    raise last_error
    except Exception as e:
        sys.stderr.write(str(e))
        sys.exit(1)

if __name__ == "__main__":
    asyncio.run(main())
