"use client";

import { useState, type FormEvent } from "react";
import { validateNewsletterEmail, type JournalCopy } from "@/lib/journal";

interface NewsletterSectionProps {
  copy: JournalCopy;
}

export function NewsletterSection({ copy }: NewsletterSectionProps) {
  const [email, setEmail] = useState("");
  const [errorKey, setErrorKey] = useState<
    "emailErrorEmpty" | "emailErrorInvalid" | null
  >(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateNewsletterEmail(email);
    if (!validation.valid) {
      setErrorKey(validation.errorKey);
      return;
    }

    setErrorKey(null);
    setSubscribedEmail(validation.normalizedEmail);
    setEmail("");
  };

  return (
    <section
      id="newsletter"
      className="mx-auto w-[min(1180px,calc(100%-32px))] py-[96px] max-[560px]:w-[min(100%-24px,1180px)] max-[560px]:py-[68px]"
    >
      <div className="grid grid-cols-[1fr_auto] items-center gap-[30px] rounded-[14px] border border-[#3a2a2e] bg-[#2a0e16] px-[46px] py-[42px] max-[820px]:grid-cols-1 max-[560px]:px-[24px] max-[560px]:py-[30px]">
        <div>
          <div className="text-[12px] font-semibold tracking-[0.14em] text-[#fb5072] uppercase">
            {copy.newsletterEyebrow}
          </div>
          <h2 className="mb-[10px] font-display text-[clamp(30px,4vw,42px)] leading-[1.12] font-normal text-[#fbf5ec]">
            {copy.newsletterHeading}
          </h2>
          <p className="max-w-[580px] leading-[1.7] text-[#d9cfd2]">
            {copy.newsletterCopy}
          </p>
        </div>

        {subscribedEmail ? (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col gap-2 rounded-[14px] border border-[#3a2a2e] bg-[#1c1416] px-[20px] py-[16px]"
          >
            <p className="font-display text-[18px] text-[#fbf5ec]">
              {copy.subscribedHeading}
            </p>
            <p className="text-[13px] text-[#d9cfd2]">
              {copy.subscribedCopy}{" "}
              <span className="text-[#ffb3c1]">{subscribedEmail}</span>
            </p>
            <button
              type="button"
              onClick={() => setSubscribedEmail(null)}
              className="mt-1 w-fit cursor-pointer text-[12px] font-semibold text-[#f3d9a4] underline-offset-4 hover:underline"
            >
              {copy.subscribeAnother}
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex items-center gap-[10px] max-[820px]:flex-col max-[820px]:items-stretch"
            >
              <label className="sr-only" htmlFor="email">
                {copy.emailLabel}
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (errorKey) {
                    setErrorKey(null);
                  }
                }}
                placeholder={copy.emailPlaceholder}
                aria-invalid={errorKey ? "true" : "false"}
                aria-describedby={errorKey ? "newsletter-error" : undefined}
                className="min-w-[230px] rounded-full border border-[#3a2a2e] bg-[#1c1416] px-[16px] py-[13px] text-[14px] text-[#fbf5ec] placeholder:text-[#bdb2b5] focus:border-[#fb7185] focus:outline-2 focus:outline-[rgba(251,113,133,0.3)] max-[820px]:w-full max-[820px]:min-w-0"
              />
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#e11d48] px-[20px] py-[13px] text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#be123c]"
              >
                {copy.subscribeCta}
              </button>
            </form>
            {errorKey ? (
              <p
                id="newsletter-error"
                role="alert"
                className="pl-3 text-[12px] text-[#ffb3c1]"
              >
                {copy[errorKey]}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
