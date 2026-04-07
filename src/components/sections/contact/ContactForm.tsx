"use client";

import { useActionState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { submitContact, type ContactState } from "@/lib/actions/contact";

const initialState: ContactState = { success: false };

export const ContactForm = () => {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );

  if (state.success) {
    return (
      <div className="rounded-lg border border-teal-500/30 bg-teal-500/5 p-8 text-center">
        <div className="mb-3 text-3xl">&#10003;</div>
        <h3 className="text-text-primary text-lg font-semibold">
          Message Sent!
        </h3>
        <p className="text-text-secondary mt-2 text-sm">
          Thanks for reaching out. I&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-400">
          {state.error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Name"
          name="name"
          type="text"
          placeholder="Your name"
          error={state.fieldErrors?.name}
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          error={state.fieldErrors?.email}
        />
      </div>

      <FormField
        label="Subject"
        name="subject"
        type="text"
        placeholder="Project inquiry"
        error={state.fieldErrors?.subject}
      />

      <div>
        <label
          htmlFor="message"
          className="text-text-primary mb-1.5 block text-sm font-medium"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell me about your project..."
          className={cn(
            "bg-surface-2 text-text-primary placeholder:text-text-muted w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:border-teal-500 focus:outline-none",
            state.fieldErrors?.message ? "border-red-500/50" : "border-border",
          )}
        />
        {state.fieldErrors?.message && (
          <p className="mt-1 text-xs text-red-400">
            {state.fieldErrors.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
};

const FormField = ({
  label,
  name,
  type,
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  error?: string;
}) => (
  <div>
    <label
      htmlFor={name}
      className="text-text-primary mb-1.5 block text-sm font-medium"
    >
      {label}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      className={cn(
        "bg-surface-2 text-text-primary placeholder:text-text-muted w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:border-teal-500 focus:outline-none",
        error ? "border-red-500/50" : "border-border",
      )}
    />
    {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
  </div>
);
