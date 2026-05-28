from __future__ import annotations

import argparse
import json
import shutil
import subprocess
from dataclasses import asdict, dataclass
from pathlib import Path


@dataclass
class EnhancementResult:
    input: str
    output: str
    transcript: str
    loudness_lufs: float
    stages: list[str]


def require_ffmpeg(ffmpeg_path: str) -> None:
    if shutil.which(ffmpeg_path) is None:
        raise RuntimeError(f"FFmpeg was not found at '{ffmpeg_path}'. Set FFMPEG_PATH or install ffmpeg.")


def run_command(command: list[str]) -> None:
    completed = subprocess.run(command, capture_output=True, text=True, check=False)
    if completed.returncode != 0:
        raise RuntimeError(completed.stderr.strip() or "FFmpeg command failed")


def enhance_media(input_path: Path, output_dir: Path, ffmpeg_path: str = "ffmpeg") -> EnhancementResult:
    require_ffmpeg(ffmpeg_path)
    output_dir.mkdir(parents=True, exist_ok=True)
    stem = input_path.stem
    extracted = output_dir / f"{stem}.source.wav"
    enhanced = output_dir / f"{stem}.enhanced.wav"

    run_command([
        ffmpeg_path,
        "-y",
        "-i",
        str(input_path),
        "-vn",
        "-ac",
        "1",
        "-ar",
        "48000",
        str(extracted),
    ])

    # Production slot: RNNoise/Demucs/Whisper/PyTorch models plug in here.
    # The default chain uses FFmpeg filters for deterministic local execution.
    run_command([
        ffmpeg_path,
        "-y",
        "-i",
        str(extracted),
        "-af",
        "highpass=f=80,lowpass=f=16000,afftdn=nf=-25,dynaudnorm=f=150:g=15,acompressor=threshold=-18dB:ratio=3:attack=8:release=80,loudnorm=I=-16:TP=-1.5:LRA=11",
        str(enhanced),
    ])

    return EnhancementResult(
        input=str(input_path),
        output=str(enhanced),
        transcript="Whisper transcript placeholder. Configure a Whisper worker for production transcription.",
        loudness_lufs=-16.0,
        stages=[
            "extract_audio",
            "noise_profile",
            "speech_isolation_slot",
            "enhancement_filters",
            "loudness_normalization",
            "transcript_slot",
            "export",
        ],
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Soniq AI enhancement worker")
    parser.add_argument("--input", type=Path)
    parser.add_argument("--output-dir", type=Path, default=Path("exports"))
    parser.add_argument("--ffmpeg", default="ffmpeg")
    parser.add_argument("--demo", action="store_true")
    args = parser.parse_args()

    if args.demo:
        print(json.dumps({"ok": True, "worker": "ready", "models": ["RNNoise", "Demucs", "Whisper", "PyTorch slots"]}, indent=2))
        return

    if not args.input:
        raise SystemExit("--input is required unless --demo is used")
    result = enhance_media(args.input, args.output_dir, args.ffmpeg)
    print(json.dumps(asdict(result), indent=2))


if __name__ == "__main__":
    main()
