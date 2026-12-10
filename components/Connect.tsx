"use client";

import { useCallback, useState } from "react";
import { channels, contact, type Channel } from "@/content/site";
import { ContactForm } from "./ContactForm";

function ChannelIcon({ name }: { name: Channel["icon"] }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5.5" width="18" height="13" rx="3" />
          <path d="m4 7.5 8 5.5 8-5.5" />
        </svg>
      );
    case "voice":
      return (
        <svg {...common}>
          <path d="M12 4.5a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0v-4a3 3 0 0 0-3-3Z" />
          <path d="M6.5 11a5.5 5.5 0 0 0 11 0M12 16.5V20m-3 0h6" />
        </svg>
      );
    case "hand":
      return (
        <svg {...common}>
          <path d="M8 13V6.5a1.6 1.6 0 0 1 3.2 0V12m0-1.5V5.2a1.6 1.6 0 0 1 3.2 0V12m0-1.3a1.6 1.6 0 0 1 3.2 0v4.6c0 3.4-2.3 5.7-5.6 5.7-2.2 0-3.6-.9-4.7-2.4L4.4 15a1.6 1.6 0 0 1 2.4-2.1L8 14" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3.2" />
          <circle cx="5" cy="6.5" r="1.7" />
          <circle cx="19" cy="6.5" r="1.7" />
          <circle cx="12" cy="20" r="1.7" />
          <path d="m6.4 7.8 3.4 2.4m7.8-2.4-3.4 2.4m-2.2 4.4v2.6" />
        </svg>
      );
  }
}

/** Several arcs reaching one bright point: many hands, one energy. */
function TogetherArt() {
  const arcs = [0, 60, 120, 180, 240, 300];
  return (
    <div className="connect-art" aria-hidden="true">
      <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rr-arm" x1="20" y1="20" x2="300" y2="300" gradientUnits="userSpaceOnUse">
            <stop stopColor="#bfa5ff" stopOpacity=".25" />
            <stop offset=".55" stopColor="#d5fa68" stopOpacity=".85" />
            <stop offset="1" stopColor="#bfa5ff" stopOpacity=".2" />
          </linearGradient>
          <radialGradient id="rr-core">
            <stop stopColor="#f2ffc4" />
            <stop offset=".45" stopColor="#d5fa68" stopOpacity=".75" />
            <stop offset="1" stopColor="#d5fa68" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="160" cy="160" r="146" stroke="#c6afff" strokeOpacity=".18" strokeDasharray="2 8" />
        <circle cx="160" cy="160" r="118" stroke="#c6afff" strokeOpacity=".12" />

        {arcs.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 160 160)`}>
            <path
              d="M160 34c44 0 78 18 96 44"
              stroke="url(#rr-arm)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="160" cy="34" r="3.6" fill="#d5fa68" fillOpacity=".85" />
          </g>
        ))}

        <circle cx="160" cy="160" r="62" fill="url(#rr-core)" opacity=".55" />
        <circle cx="160" cy="160" r="10" fill="#f4ffd0" />
        <circle cx="160" cy="160" r="20" stroke="#d5fa68" strokeOpacity=".55" />
        <circle cx="160" cy="160" r="34" stroke="#d5fa68" strokeOpacity=".22" />
      </svg>
    </div>
  );
}

export function Connect() {
  const [active, setActive] = useState<Channel | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section className="connect section" id="connect" aria-labelledby="connect-title">
      <div className="wrap">
        <div className="connect-head">
          <div className="connect-copy">
            <p className="eyebrow">
              <span className="dot" /> ارتباط با ما
            </p>
            <h2 id="connect-title">
              دست ما
              <br /> در دست همه.
            </h2>
            <p className="connect-lead">
              هر قصه‌ای که برای ما می‌فرستی، یک دست است که به دست ما می‌رسد. وقتی این دست‌ها
              کنار هم می‌نشینند، چیزی بزرگ‌تر از جمع آدم‌ها ساخته می‌شود؛ یک صدا، یک انرژی،
              و جایی تازه برای شنیدن.
            </p>
            <div className="connect-actions">
              <button
                type="button"
                className="button primary"
                onClick={() => setActive(channels.find((c) => c.id === "hello") ?? null)}
              >
                نوشتن برای رادیو راز <span aria-hidden="true">↙</span>
              </button>
              <a className="text-link" href="/schedule">
                اول برنامه‌ها را ببین <span aria-hidden="true">↙</span>
              </a>
            </div>
            <p className="connect-note">{contact.replyNote}</p>
          </div>
          <TogetherArt />
        </div>

        <ul className="channel-grid">
          {channels.map((channel) => {
            const soon = Boolean(channel.soon);
            const body = (
              <>
                <span className="channel-icon">
                  <ChannelIcon name={channel.icon} />
                </span>
                <h3>{channel.title}</h3>
                <p>{channel.description}</p>
                <span className="channel-action">
                  {channel.action}
                  {soon ? null : <span aria-hidden="true"> ↙</span>}
                </span>
              </>
            );

            return (
              <li key={channel.id}>
                {soon ? (
                  <div className="channel glass is-soon" aria-disabled="true">
                    {body}
                  </div>
                ) : (
                  <button
                    type="button"
                    className="channel glass"
                    onClick={() => setActive(channel)}
                  >
                    {body}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {active && <ContactForm channel={active} open={Boolean(active)} onClose={close} />}
    </section>
  );
}
