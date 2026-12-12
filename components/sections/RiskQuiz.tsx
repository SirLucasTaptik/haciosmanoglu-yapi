"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, RotateCcw, MessageCircle, Mail, AlertTriangle, ShieldAlert, ShieldCheck } from "lucide-react";
import { clsx } from "clsx";
import { RISK_QUIZ, RISK_RESULTS, scoreRiskQuiz, type RiskLevel } from "@/lib/data/riskQuiz";
import { CONTACT_EMAIL_RECIPIENTS } from "@/lib/data/contactEmail";
import { trackEvent } from "@/lib/analytics";

const LEVEL_STYLES: Record<RiskLevel, { badge: string; icon: typeof ShieldAlert }> = {
  high: { badge: "bg-red-50 text-red-700 ring-red-200", icon: ShieldAlert },
  medium: { badge: "bg-amber-50 text-amber-800 ring-amber-200", icon: AlertTriangle },
  low: { badge: "bg-emerald-50 text-emerald-700 ring-emerald-200", icon: ShieldCheck },
};

export function RiskQuiz({ whatsappNumber }: { whatsappNumber: string }) {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const total = RISK_QUIZ.length;
  const done = step >= total;

  const started = useRef(false);
  const choose = (optionIndex: number) => {
    if (!started.current) {
      started.current = true;
      trackEvent("quiz_start");
    }
    setAnswers((prev) => [...prev, optionIndex]);
  };

  useEffect(() => {
    if (done) trackEvent("quiz_complete", { risk_level: scoreRiskQuiz(answers).level });
  }, [done, answers]);
  const back = () => setAnswers((prev) => prev.slice(0, -1));
  const restart = () => setAnswers([]);

  if (done) {
    const { level, notes } = scoreRiskQuiz(answers);
    const result = RISK_RESULTS[level];
    const { badge, icon: Icon } = LEVEL_STYLES[level];

    const summary = [
      'Merhaba, sitenizdeki "Binam riskli mi?" testini yaptım.',
      `Sonuç: ${result.title}`,
      "",
      ...RISK_QUIZ.map((q, i) => `• ${q.summaryLabel}: ${q.options[answers[i]!]!.label}`),
      "",
      "Adres / semt: ",
      "Ücretsiz keşif rica ediyorum.",
    ].join("\n");

    const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summary)}`;
    const mailHref = `mailto:${CONTACT_EMAIL_RECIPIENTS.join(",")}?subject=${encodeURIComponent(
      `Binam riskli mi? — Sonuç: ${result.title}`,
    )}&body=${encodeURIComponent(summary)}`;

    return (
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 md:p-10">
        <span
          className={clsx(
            "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ring-1",
            badge,
          )}
        >
          <Icon size={16} />
          {result.title}
        </span>
        <p className="mt-5 text-base leading-relaxed text-ink">{result.text}</p>

        {notes.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-semibold text-ink">Dikkat çeken noktalar</p>
            <ul className="mt-2 space-y-2">
              {notes.map((note) => (
                <li key={note} className="flex gap-2 text-sm leading-relaxed text-inkMuted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 rounded-2xl bg-canvasAlt p-5">
          <p className="font-semibold text-ink">Ücretsiz keşif isteyin</p>
          <p className="mt-1 text-sm text-inkMuted">
            Cevaplarınız mesaja hazır olarak eklenir; adresinizi yazıp göndermeniz yeterli.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={whatsappHref}
              data-track="quiz_result_send"
              data-track-detail="whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white transition-transform active:scale-95"
            >
              <MessageCircle size={16} />
              WhatsApp ile Gönder
            </a>
            <a
              href={mailHref}
              data-track="quiz_result_send"
              data-track-detail="email"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 text-sm font-semibold text-obsidian transition-transform hover:bg-gold-light active:scale-95"
            >
              <Mail size={16} />
              E-posta ile Gönder
            </a>
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-inkMuted">
          Bu test yalnızca ön bilgilendirme amaçlıdır ve resmi bir tespit değildir. Binanızın riskli olup olmadığı,
          yalnızca Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından lisanslandırılmış kuruluşların yapacağı
          riskli yapı tespiti ile kesinleşir.
        </p>

        <button
          type="button"
          onClick={restart}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
        >
          <RotateCcw size={14} />
          Testi yeniden başlat
        </button>
      </div>
    );
  }

  const q = RISK_QUIZ[step]!;

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 md:p-10">
      <div className="flex items-center justify-between text-xs text-inkMuted">
        <span className="font-mono">
          Soru {step + 1} / {total}
        </span>
        {step > 0 && (
          <button type="button" onClick={back} className="inline-flex items-center gap-1 font-semibold hover:text-ink">
            <ArrowLeft size={14} />
            Geri
          </button>
        )}
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-canvasAlt">
        <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${(step / total) * 100}%` }} />
      </div>

      <h2 className="mt-8 font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">{q.question}</h2>
      {q.hint && <p className="mt-2 text-sm text-inkMuted">{q.hint}</p>}

      <div className="mt-6 grid grid-cols-1 gap-3">
        {q.options.map((option, i) => (
          <button
            key={option.label}
            type="button"
            onClick={() => choose(i)}
            className="rounded-2xl border border-black/10 px-5 py-4 text-left text-sm font-medium text-ink transition-colors hover:border-gold hover:bg-gold/5 active:scale-[0.99]"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
