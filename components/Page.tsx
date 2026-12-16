"use client";
import { useEffect, useRef } from "react";
type S = { src?: string; code?: string };
export default function Page({ html, lang, cls, js }: { html: string; lang: string; cls: string; js: S[] }) {
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    (async () => {
      for (const s of js) {
        const el = document.createElement("script");
        if (s.src) { el.src = s.src; await new Promise(r => { el.onload = el.onerror = r; document.body.appendChild(el); }); }
        else { el.textContent = s.code!; document.body.appendChild(el); }
      }
    })();
  }, [js]);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = new URLSearchParams(new FormData(e.target as HTMLFormElement) as any);
    const r = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
    if (r.ok) location.href = "/thank-you"; else alert("Message not sent. Please use WhatsApp: +255 688 898 008");
  }
  return <div lang={lang} className={cls} onSubmit={submit} dangerouslySetInnerHTML={{ __html: html }} />;
}
