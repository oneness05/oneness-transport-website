"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Camera, Check, Link2, MessageCircle, MessageCircleMore, Share2 } from "lucide-react";
import { getPublicShareUrl, getWhatsAppShareUrl } from "@/lib/page-sharing";

const platforms = {
  Messenger: {
    url: "https://www.messenger.com/",
    instruction: "Paste the link into a Messenger conversation.",
  },
  Instagram: {
    url: "https://www.instagram.com/direct/inbox/",
    instruction: "Paste the link into an Instagram direct message.",
  },
} as const;

type Platform = keyof typeof platforms;
type Feedback = { message: string; manual?: boolean; platform?: Platform };

const buttonClass =
  "group flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-2 py-3 text-xs font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 active:translate-y-0 motion-reduce:transform-none sm:px-4 sm:text-sm";

function ShareActions({ url, pathname }: { url: string; pathname: string }) {
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [busy, setBusy] = useState(false);
  const article = /^\/(?:blog|articles)\//.test(pathname);
  const calculator = pathname.startsWith("/tools/");
  const contentName = article ? "article" : calculator ? "calculator" : "page";

  async function copyLink(platform?: Platform) {
    try {
      await navigator.clipboard.writeText(url);
      setFeedback({
        message: platform ? `Link copied. ${platforms[platform].instruction}` : "Link copied to your clipboard.",
        platform,
      });
    } catch {
      setFeedback({
        message: platform
          ? `Select and copy the link below. ${platforms[platform].instruction}`
          : "Automatic copying is unavailable. Select and copy the link below.",
        manual: true,
        platform,
      });
    }
  }

  async function shareTo(platform: Platform) {
    if (busy) return;
    const data = { title: document.title, url };
    setBusy(true);
    try {
      if (typeof navigator.share === "function" &&
        (typeof navigator.canShare !== "function" || navigator.canShare(data))) {
        setFeedback({ message: `Choose ${platform} if it appears in your device’s share menu. You can also copy the link and paste it into a message.`, platform });
        try {
          await navigator.share(data);
          return;
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") return;
        }
      }
      await copyLink(platform);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="page-share-heading" className="border-y border-slate-200 bg-slate-50 px-5 py-8 sm:py-10">
      <div className={`mx-auto ${article ? "max-w-4xl" : "max-w-7xl"}`}>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                <Share2 aria-hidden="true" size={22} />
              </span>
              <div className="min-w-0">
                <h2 id="page-share-heading" className="text-base font-black text-slate-950 sm:text-lg">Share this {contentName}</h2>
                <p className="mt-0.5 text-sm text-slate-600">{article || calculator ? "Help another driver or carrier." : "Send it to someone who may find it useful."}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:w-auto lg:shrink-0" role="group" aria-label="Share options">
              <a className={buttonClass} href={getWhatsAppShareUrl(url)} target="_blank" rel="noopener noreferrer" aria-label="Share via WhatsApp">
                <MessageCircle aria-hidden="true" className="size-5 shrink-0 text-green-700" />
                WhatsApp
              </a>
              <button className={buttonClass} type="button" onClick={() => void shareTo("Messenger")} disabled={busy} aria-label="Share via Messenger" title="Choose Messenger in the share menu, or copy and paste">
                <MessageCircleMore aria-hidden="true" className="size-5 shrink-0 text-blue-700" />
                Messenger
              </button>
              <button className={buttonClass} type="button" onClick={() => void shareTo("Instagram")} disabled={busy} aria-label="Share via Instagram" title="Choose Instagram in the share menu, or copy and paste">
                <Camera aria-hidden="true" className="size-5 shrink-0 text-fuchsia-700" />
                Instagram
              </button>
              <button className={buttonClass} type="button" onClick={() => void copyLink()} disabled={busy} aria-label="Copy link">
                {feedback?.message === "Link copied to your clipboard."
                  ? <Check aria-hidden="true" className="size-5 shrink-0 text-green-700" />
                  : <Link2 aria-hidden="true" className="size-5 shrink-0 text-orange-700" />}
                {feedback?.message === "Link copied to your clipboard." ? "Copied!" : "Copy link"}
              </button>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">Messenger and Instagram use your device’s share menu when available; otherwise, copy and paste the link.</p>
          <div role="status" aria-live="polite" aria-atomic="true">
            {feedback && (
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                <p>{feedback.message}</p>
                {feedback.manual && (
                  <input className="mt-2 w-full rounded-md border border-slate-300 bg-white p-2 text-sm text-slate-950" aria-label="Page link to copy manually" readOnly value={url} onFocus={(event) => event.currentTarget.select()} />
                )}
                {feedback.platform && (
                  <a className="mt-2 inline-flex items-center gap-1 font-bold text-orange-800 underline underline-offset-4 hover:text-orange-950" href={platforms[feedback.platform].url} target="_blank" rel="noopener noreferrer">
                    Open {feedback.platform} <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PageShareBar() {
  const pathname = usePathname();
  const url = getPublicShareUrl(pathname);
  if (!pathname || !url) return null;
  return <ShareActions key={url} url={url} pathname={pathname} />;
}
