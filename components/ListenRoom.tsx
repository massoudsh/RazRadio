"use client";

import { useEffect, useRef, useState } from "react";
import { isAudioFile } from "@/lib/format";

const IDLE_STATUS = "هنوز فایلی انتخاب نشده است.";

export function ListenRoom() {
  const [open, setOpen] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [status, setStatus] = useState(IDLE_STATUS);
  const [showPlayer, setShowPlayer] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!audioUrl) return;
    return () => URL.revokeObjectURL(audioUrl);
  }, [audioUrl]);

  function handleFile(file: File | undefined) {
    setShowPlayer(false);
    setAudioUrl(null);
    if (!file) {
      setStatus(IDLE_STATUS);
      return;
    }
    if (!isAudioFile(file)) {
      setStatus("یک فایل صوتی انتخاب کن.");
      return;
    }
    setAudioUrl(URL.createObjectURL(file));
    setShowPlayer(true);
    setStatus("برای شنیدن فایل، دکمهٔ پخش را بزن.");
  }

  function toggle() {
    if (open) audioRef.current?.pause();
    setOpen(!open);
  }

  return (
    <section className="wrap listening" id="listen" aria-labelledby="listen-title">
      <div className="player">
        <div className="player-heading">
          <span className="signal-icon" aria-hidden="true">
            ▂▅▇▃▆
          </span>
          <div>
            <p className="label">
              <span className="dot" /> اتاق شنیدن · پیش‌نمایش
            </p>
            <h2 id="listen-title">قسمت صفر: پیش از دیوارها، صدا</h2>
          </div>
        </div>
        <button
          className="button secondary"
          type="button"
          aria-expanded={open}
          aria-controls="local-player"
          onClick={toggle}
        >
          آزمایش پلیر <span aria-hidden="true">◀</span>
        </button>
        {open && (
          <div className="local-player" id="local-player">
            <p id="sound-help">
              برای شنیدن در پیش‌نمایش، فایل صوتی پیوست پروژه را از دستگاهت انتخاب کن. فایل فقط
              در همین مرورگر خوانده می‌شود و جایی ارسال نمی‌شود.
            </p>
            <label htmlFor="sound-file">انتخاب فایل صوتی</label>
            <input
              id="sound-file"
              type="file"
              accept="audio/*,.m4a,.mp3,.wav,.ogg,.aac,.flac"
              aria-describedby="sound-help"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />
            <p id="sound-status" role="status">
              {status}
            </p>
            {audioUrl && showPlayer && (
              <audio
                ref={audioRef}
                src={audioUrl}
                controls
                preload="none"
                aria-label="پخش فایل محلی"
                onError={() => {
                  setShowPlayer(false);
                  setStatus(
                    "این فایل در مرورگر قابل پخش نیست. یک نسخهٔ MP3 یا WAV را امتحان کن.",
                  );
                }}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
