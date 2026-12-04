"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { companyEmail, productCategories } from "@/lib/company";

const fieldClass =
  "focus-ring mt-1.5 min-h-11 w-full rounded-sm border border-evergreen-950/25 bg-white px-3 text-base font-normal text-evergreen-950 sm:text-sm";

export function ContactForm() {
  const [draftPrepared, setDraftPrepared] = useState(false);
  const productField = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const product = new URLSearchParams(window.location.search).get("product");
    const field = productField.current;
    if (field?.value === "" && productCategories.some(({ id }) => id === product)) {
      field.value = product ?? "";
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const category = productCategories.find(({ id }) => id === data.get("product"));
    const subject = encodeURIComponent(`Evergreen Malaysia enquiry: ${category?.name ?? "General enquiry"}`);
    const body = encodeURIComponent([
      `Name: ${String(data.get("name"))}`,
      `Email: ${String(data.get("email"))}`,
      `Phone: ${String(data.get("phone") || "Not provided")}`,
      `Product: ${category?.name ?? "General enquiry"}`,
      "",
      String(data.get("message")),
    ].join("\n"));

    setDraftPrepared(true);
    window.location.href = `mailto:${companyEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form action={`mailto:${companyEmail}`} method="post" encType="text/plain" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-evergreen-950">
          Name
          <input name="name" autoComplete="name" required className={fieldClass} />
        </label>
        <label className="text-sm font-semibold text-evergreen-950">
          Email
          <input name="email" type="email" autoComplete="email" required className={fieldClass} />
        </label>
        <label className="text-sm font-semibold text-evergreen-950">
          Phone <span className="font-normal text-[var(--muted)]">(optional)</span>
          <input name="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </label>
        <label className="text-sm font-semibold text-evergreen-950">
          Product category
          <select ref={productField} name="product" required defaultValue="" className={fieldClass}>
            <option value="" disabled>Select a category</option>
            {productCategories.map(({ id, name }) => (
              <option key={id} value={id}>{name}</option>
            ))}
            <option value="general">General enquiry</option>
          </select>
        </label>
      </div>

      <label className="mt-4 block text-sm font-semibold text-evergreen-950">
        Message
        <textarea name="message" required rows={4} className={`${fieldClass} block resize-y py-2.5`} />
      </label>
      <button type="submit" className="trade-button mt-4 cursor-pointer">
        Open email draft
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </button>
      <p role="status" className={draftPrepared ? "mt-3 text-sm font-medium text-evergreen-950" : "sr-only"}>
        {draftPrepared ? "Continue in your email app to send your enquiry." : ""}
      </p>
      <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
        Your email app opens with your enquiry.{" "}
        <Link href="/privacy-policy" prefetch={false} className="focus-ring font-semibold text-evergreen-800 underline underline-offset-2">
          Privacy Policy
        </Link>
      </p>
    </form>
  );
}
