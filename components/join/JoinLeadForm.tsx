"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppLink";
import { track } from "@/lib/analytics";
import { getTelegramUrl, telegramUnavailable } from "@/lib/telegram";
import { getWhatsAppUrl, openWhatsApp, whatsappUnavailable } from "@/lib/whatsapp";

export const joinNoteSample =
  "Hi IVX Learn — I want to join a cohort. Can you help me pick the right program?";

const emptyNote = "Add a short note so we know you want to join.";

function Req() {
  return (
    <span className="req" aria-hidden>
      *
    </span>
  );
}

function TelegramIcon() {
  return (
    <svg className="size-[1.15rem]" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M21.5 4.4 2.7 11.2c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.9 5.8c.2.7.1.9.8.9.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.2-.4-1.7-1.4-1.4M8.7 14.2l9.3-5.9c.5-.3.9-.1.5.2l-7.9 7.1-.3 3.3-1.6-4.7Z" />
    </svg>
  );
}

export function JoinLeadForm() {
  const [note, setNote] = useState(joinNoteSample);
  const [noteError, setNoteError] = useState<string | null>(null);
  const [channelError, setChannelError] = useState<string | null>(null);
  const whatsappReady = Boolean(getWhatsAppUrl(joinNoteSample));
  const telegramReady = Boolean(getTelegramUrl(joinNoteSample));

  function send(channel: "whatsapp" | "telegram") {
    const text = note.trim();
    if (!text) {
      setNoteError(emptyNote);
      setChannelError(null);
      return;
    }
    setNoteError(null);

    if (channel === "whatsapp") {
      track("whatsapp_click", { source: "join_page" });
      if (!openWhatsApp(text)) setChannelError(whatsappUnavailable);
      else setChannelError(null);
      return;
    }

    track("telegram_click", { source: "join_page" });
    const url = getTelegramUrl(text);
    if (!url) {
      setChannelError(telegramUnavailable);
      return;
    }
    setChannelError(null);
    window.location.assign(url);
  }

  const describedBy = ["join-note-hint", noteError ? "join-note-error" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <form
      className="rounded-2xl border border-line bg-elevated p-4 sm:p-5"
      noValidate
      onSubmit={(event) => event.preventDefault()}
    >
      <label htmlFor="join-note" className="text-base font-medium">
        Your note <Req />
      </label>
      <textarea
        id="join-note"
        name="note"
        className="field resize-y"
        required
        aria-required="true"
        rows={2}
        value={note}
        aria-invalid={Boolean(noteError)}
        aria-describedby={describedBy}
        onChange={(event) => {
          setNote(event.target.value);
          if (event.target.value.trim()) setNoteError(null);
        }}
      />
      <p id="join-note-hint" className="mt-2 text-sm leading-6 text-muted">
        Edit it if you want. You&apos;ll be connected once you send.
      </p>
      {noteError ? (
        <p id="join-note-error" className="mt-1.5 text-sm text-error" role="alert">
          {noteError}
        </p>
      ) : null}

      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <Button type="button" variant="whatsapp" size="lg" className="sm:flex-1" onClick={() => send("whatsapp")}>
          <WhatsAppIcon />
          Join with WhatsApp
        </Button>
        <Button type="button" variant="secondary" size="lg" className="sm:flex-1" onClick={() => send("telegram")}>
          <TelegramIcon />
          Join with Telegram
        </Button>
      </div>

      {!whatsappReady ? <p className="mt-2 text-sm leading-6 text-muted">{whatsappUnavailable}</p> : null}
      {!telegramReady ? <p className="mt-2 text-sm leading-6 text-muted">{telegramUnavailable}</p> : null}
      {channelError ? (
        <p className="mt-2 text-sm text-error" role="alert">
          {channelError}
        </p>
      ) : null}
    </form>
  );
}
