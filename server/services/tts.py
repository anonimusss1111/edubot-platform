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
        communicate = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch)
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                sys.stdout.buffer.write(chunk["data"])
    except Exception as e:
        sys.stderr.write(str(e))
        sys.exit(1)

if __name__ == "__main__":
    asyncio.run(main())
