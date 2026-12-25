import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/profile";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";

import { SectionHeading, ToAdd } from "./SectionHeading";

type Field = "name" | "email" | "subject" | "message";
const empty = { name: "", email: "", subject: "", message: "", trap: "" };
const fieldClass =
  "h-12 rounded-xl border-input bg-card px-4 text-base shadow-none focus-visible:ring-2 focus-visible:ring-ring";

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setValues(empty);
        toast.success("Message sent. Thank you for reaching out.");
      } else {
        setFailed(true);
        toast.error("Your message could not be sent. Please try again.");
      }
    },
    onError: () => {
      setFailed(true);
      toast.error("Your message could not be sent. Please try again.");
    },
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSent(false);
    setFailed(false);
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors = z.flattenError(parsed.error).fieldErrors;
      const next: Partial<Record<Field, string>> = {};
      for (const key of ["name", "email", "subject", "message"] as const) {
        const first = fieldErrors[key]?.[0];
        if (first) next[key] = first;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: values });
  }

  const set = (key: keyof typeof empty) => (value: string) =>
    setValues((v) => ({ ...v, [key]: value }));

  const field = (key: Field, label: string, type = "text", autoComplete?: string) => (
    <div>
      <Label htmlFor={`contact-${key}`} className="text-[0.72rem] uppercase tracking-[0.2em]">
        {label}
      </Label>
      <Input
        id={`contact-${key}`}
        type={type}
        value={values[key]}
        onChange={(e) => set(key)(e.target.value)}
        aria-invalid={errors[key] ? true : undefined}
        aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
        {...(autoComplete ? { autoComplete } : {})}
        className={`mt-2 ${fieldClass}`}
      />
      {errors[key] ? (
        <p id={`contact-${key}-error`} className="mt-2 text-sm text-destructive">
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <section id="contact" className="bg-secondary/50 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
        <div>
          <SectionHeading
            index="09"
            eyebrow="Contact"
            title="Have an Opportunity? Let's Connect."
          />
          <p className="reveal mt-7 max-w-md leading-relaxed text-muted-foreground sm:text-lg">
            I am currently open to exploring professional opportunities, connecting with
            organizations, and meeting people who can help me grow professionally.
          </p>
          <ul className="reveal mt-10 space-y-5">
            <li className="flex items-center gap-4">
              <MapPin className="size-5 shrink-0 text-rose-deep" aria-hidden="true" />
              <span>{profile.location}</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="size-5 shrink-0 text-rose-deep" aria-hidden="true" />
              <a
                href={`mailto:${profile.email}`}
                className="break-all underline-offset-4 transition-colors hover:text-rose-deep hover:underline"
              >
                {profile.email}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="size-5 shrink-0 text-rose-deep" aria-hidden="true" />
              {profile.phone ? (
                <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              ) : (
                <ToAdd>Phone number to be added</ToAdd>
              )}
            </li>
            {profile.linkedin ? (
              <li className="flex items-center gap-4">
                <Linkedin className="size-5 shrink-0 text-rose-deep" aria-hidden="true" />
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="reveal rounded-3xl border border-border bg-background p-7 shadow-soft sm:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {field("name", "Full Name", "text", "name")}
            {field("email", "Email Address", "email", "email")}
          </div>
          <div className="mt-6">{field("subject", "Subject")}</div>
          <div className="mt-6">
            <Label htmlFor="contact-message" className="text-[0.72rem] uppercase tracking-[0.2em]">
              Message
            </Label>
            <Textarea
              id="contact-message"
              rows={6}
              value={values.message}
              onChange={(e) => set("message")(e.target.value)}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              className={`mt-2 ${fieldClass} h-auto py-3`}
            />
            {errors.message ? (
              <p id="contact-message-error" className="mt-2 text-sm text-destructive">
                {errors.message}
              </p>
            ) : null}
          </div>
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label>
              Company
              <input
                tabIndex={-1}
                autoComplete="off"
                value={values.trap}
                onChange={(e) => set("trap")(e.target.value)}
              />
            </label>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button type="submit" size="xl" disabled={mutation.isPending}>
              {mutation.isPending ? "Sending…" : "Send Message"} <Send />
            </Button>
            <div role="status" aria-live="polite" className="text-sm">
              {sent ? (
                <p className="flex items-center gap-2 text-foreground">
                  <CheckCircle2 className="size-4 text-rose-deep" aria-hidden="true" />
                  Thank you. Your message has been sent.
                </p>
              ) : null}
              {failed ? (
                <p className="text-destructive">
                  Your message could not be sent. Please try again.
                </p>
              ) : null}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
