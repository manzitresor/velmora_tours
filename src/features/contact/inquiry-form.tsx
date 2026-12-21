"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { destinations } from "@/content/destinations";
import { sendInquiry } from "./actions";
import { inquirySchema, type InquiryInput } from "./schema";

const field =
  "h-13 w-full rounded-xl border border-line bg-white px-4 text-abyss focus:border-abyss";
const label = "mb-2 block text-xs font-medium tracking-[0.2em] text-saddle uppercase";

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput>({ resolver: zodResolver(inquirySchema) });

  async function onSubmit(values: InquiryInput) {
    const res = await sendInquiry(values);
    if (res.ok) setStatus("sent");
    else {
      setErrorText(res.error);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="bg-sand rounded-3xl p-10">
        <h2 className="text-2xl">Thank you</h2>
        <p className="text-slate mt-3">A travel designer will reply within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6 sm:grid-cols-2">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div>
        <label htmlFor="name" className={label}>
          Name
        </label>
        <input
          id="name"
          autoComplete="name"
          className={field}
          aria-invalid={!!errors.name}
          {...register("name")}
        />
        {errors.name && <p className="text-terracotta mt-1 text-sm">{errors.name.message}</p>}
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className={field}
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        {errors.email && <p className="text-terracotta mt-1 text-sm">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="destination" className={label}>
          Destination
        </label>
        <select id="destination" className={field} {...register("destination")}>
          <option value="">Not sure yet</option>
          {destinations.map((d) => (
            <option key={d.slug} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="travellers" className={label}>
          Travellers
        </label>
        <input
          id="travellers"
          placeholder="2 adults"
          className={field}
          {...register("travellers")}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>
          Your trip
        </label>
        <textarea
          id="message"
          rows={5}
          className={`${field} h-auto py-3`}
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && <p className="text-terracotta mt-1 text-sm">{errors.message.message}</p>}
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2">
        <Button type="submit" disabled={isSubmitting} className="self-start">
          {isSubmitting ? "Sending…" : "Send inquiry"}
        </Button>
        {status === "error" && (
          <p role="alert" className="text-terracotta">
            {errorText || "Something went wrong. Please try again."}
          </p>
        )}
      </div>
    </form>
  );
}
