import React, { useEffect, useState } from 'react';
import { AlertCircle, Check, Copy, Link2, MessageSquareText } from 'lucide-react';
import { INVITATION } from './config';
import { PREFIXES, buildGuestLink, displayName, inviteSentence, normalizeName } from './guestLink';

const greeting = (guest: string) => `Dear ${guest} ❤️`;

const buildMessage = (guest: string, link: string) => `${greeting(guest)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${INVITATION.couple.groomEnglish} & ${INVITATION.couple.brideEnglish}`;

type Toast = { text: string; ok: boolean };

export default function Admin() {
  const [prefixIndex, setPrefixIndex] = useState(0);
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<{ guest: string; link: string; message: string } | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const name = normalizeName(guestName);
    if (!name) return;

    const prefix = PREFIXES[prefixIndex];
    const guest = displayName(name, prefix);
    const link = buildGuestLink(window.location.origin, name, prefix);
    setGenerated({ guest, link, message: buildMessage(guest, link) });
  };

  const handleCopy = async (text: string, success: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast({ text: success, ok: true });
    } catch {
      setToast({ text: 'Could not copy. Please select the text and copy it.', ok: false });
    }
  };

  const fieldClass =
    'w-full rounded-[10px] border border-[#b98a2f]/45 bg-white px-4 py-3 text-[#5a4a33] placeholder:text-[#b9a888] focus:border-[#8c6420] focus:outline-none focus:ring-1 focus:ring-[#b98a2f]/40 transition-colors';
  const labelClass = 'text-[0.9rem] font-semibold text-[#8c6420]';
  const copyClass =
    'inline-flex items-center justify-center gap-2 rounded-full border border-[#b98a2f]/50 px-5 py-3 font-semibold text-[#8c6420] transition-colors enabled:hover:bg-[#b98a2f]/10 disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <div className="admin-page h-[100dvh] overflow-y-auto bg-[#fdfaf2] px-4 py-10 md:py-14">
      <div className="mx-auto max-w-xl rounded-[28px] border border-[#b98a2f]/40 bg-white p-6 shadow-[0_40px_80px_-50px_rgba(120,86,30,0.6)] md:p-10">
        <h1 className="flex items-center justify-center gap-2 text-center text-xl font-semibold text-[#8c6420]">
          <Link2 className="h-5 w-5 text-[#b98a2f]" />
          Invitation Link Generator
        </h1>
        <p className="mb-8 mt-1 text-center text-sm text-[#8a7a60]">
          {INVITATION.couple.groomEnglish} & {INVITATION.couple.brideEnglish}
        </p>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="prefix" className={labelClass}>
              Select Prefix
            </label>
            <select
              id="prefix"
              value={prefixIndex}
              onChange={(e) => {
                setPrefixIndex(Number(e.target.value));
                setGenerated(null);
              }}
              className={fieldClass}
            >
              {PREFIXES.map((p, i) => (
                <option key={p.label} value={i}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="guest-name" className={labelClass}>
              Guest Name
            </label>
            <input
              id="guest-name"
              type="text"
              placeholder="e.g. Sanjaya"
              value={guestName}
              maxLength={80}
              autoComplete="off"
              onChange={(e) => {
                setGuestName(e.target.value);
                setGenerated(null);
              }}
              className={fieldClass}
              required
            />
          </div>

          <button
            type="submit"
            disabled={!guestName.trim()}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-br from-[#b98a2f] to-[#8c6420] py-3.5 font-semibold text-white transition-opacity enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Link2 className="h-4 w-4" />
            Generate Link
          </button>
        </form>

        {generated && (
          <div className="mt-8 space-y-5">
            <div>
              <p className={labelClass}>Generated link</p>
              <a
                id="generated-link"
                href={generated.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 block break-all rounded-[10px] border border-[#b98a2f]/35 bg-[#fdfaf2] px-4 py-3 text-[#8c6420] underline underline-offset-4"
              >
                {generated.link}
              </a>
            </div>

            <div>
              <p className={labelClass}>Text on the invitation</p>
              <p className="mt-1.5 text-[#5a4a33]">{inviteSentence(generated.guest)}</p>
            </div>

            <div>
              <p className={labelClass}>WhatsApp message</p>
              <div
                id="message-preview"
                className="mt-1.5 whitespace-pre-wrap break-words rounded-2xl border border-[#b98a2f]/35 bg-[#fdfaf2] p-5 text-[0.95rem] leading-relaxed text-[#5a4a33]"
              >
                {generated.message}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={!generated}
            onClick={() => generated && handleCopy(generated.link, 'Link copied!')}
            className={copyClass}
          >
            <Copy className="h-4 w-4" />
            Copy Link Only
          </button>
          <button
            type="button"
            disabled={!generated}
            onClick={() => generated && handleCopy(generated.message, 'Message copied!')}
            className={copyClass}
          >
            <MessageSquareText className="h-4 w-4" />
            Copy Full Message
          </button>
        </div>
      </div>

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-8 z-50 flex justify-center px-4">
        {toast && (
          <span
            className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-lg ${toast.ok ? 'bg-[#5a4a33]' : 'bg-red-700'}`}
          >
            {toast.ok ? <Check className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            {toast.text}
          </span>
        )}
      </div>
    </div>
  );
}
