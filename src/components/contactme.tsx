"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { FaEnvelope, FaMapMarkedAlt, FaPhoneAlt } from "react-icons/fa";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const contactDetails = [
  { Icon: FaPhoneAlt, label: "Phone", value: "+92 323 4533030" },
  { Icon: FaEnvelope, label: "Email", value: "rafiakhurshid00@gmail.com" },
  {
    Icon: FaMapMarkedAlt,
    label: "Address",
    value: "Al Rehman Garden Phase II, Lahore",
  },
];

const initialFormData = {
  name: "",
  lastname: "",
  email: "",
  message: "",
  phoneNo: "",
  service: "",
};

const fields = [
  { name: "name", label: "First name", type: "text", autoComplete: "given-name", required: true },
  { name: "lastname", label: "Last name", type: "text", autoComplete: "family-name", required: true },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", required: true },
  { name: "phoneNo", label: "Phone number (optional)", type: "tel", autoComplete: "tel", required: false },
] as const;

const fieldClassName =
  "w-full rounded-xl border border-[#737b9a] bg-[var(--portfolio-bg)] text-[color:var(--portfolio-text)] placeholder:text-[color:var(--portfolio-muted)] focus-visible:border-[color:var(--portfolio-accent)]";

export default function Contactme() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData(initialFormData);
        setStatus({ type: "success", message: "Message sent successfully!" });
        return;
      }

      const result: { error?: unknown } | null = await response
        .json()
        .catch(() => null);

      setStatus({
        type: "error",
        message:
          typeof result?.error === "string" && result.error.trim()
            ? `Failed to send message: ${result.error}`
            : "Failed to send message. Please try again later.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Failed to send message. Please try again later.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="container mx-auto px-5 sm:px-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Let&apos;s connect
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--portfolio-muted)] sm:text-base">
          Have a project in mind? Send me a message about what you&apos;d like to build.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 sm:p-8">
          <fieldset disabled={isSending} className="min-w-0 space-y-5">
            <legend className="sr-only">Send a message</legend>

            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map(({ name, label, type, autoComplete, required }) => (
                <div key={name} className="space-y-2">
                  <label htmlFor={name} className="block text-sm font-medium">
                    {label}
                  </label>
                  <Input
                    id={name}
                    name={name}
                    type={type}
                    autoComplete={autoComplete}
                    value={formData[name]}
                    onChange={handleChange}
                    required={required}
                    className={`${fieldClassName} min-h-12`}
                  />
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-service" className="block text-sm font-medium">
                Service (optional)
              </label>
              <Select
                value={formData.service}
                disabled={isSending}
                onValueChange={(service) =>
                  setFormData((previous) => ({ ...previous, service }))
                }
              >
                <SelectTrigger
                  id="contact-service"
                  className={`${fieldClassName} min-h-12`}
                >
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent className="border-[color:var(--portfolio-border)] bg-[var(--portfolio-surface)] text-[color:var(--portfolio-text)]">
                  <SelectItem
                    value="Web Development"
                    className="focus:bg-[var(--portfolio-accent)] focus:text-[color:var(--portfolio-bg)]"
                  >
                    Web Development
                  </SelectItem>
                  <SelectItem
                    value="AWS Cloud Deployment"
                    className="focus:bg-[var(--portfolio-accent)] focus:text-[color:var(--portfolio-bg)]"
                  >
                    AWS Cloud Deployment
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="block text-sm font-medium">
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className={`${fieldClassName} min-h-32 resize-y`}
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--portfolio-accent)] px-5 text-sm font-semibold text-[color:var(--portfolio-bg)] hover:bg-[var(--portfolio-text)] disabled:cursor-wait disabled:opacity-70 motion-safe:transition-colors"
            >
              {isSending ? "Sending…" : "Send message"}
            </button>
          </fieldset>

          <div role="status" aria-atomic="true">
            {status && (
              <p
                className={`mt-4 text-sm ${
                  status.type === "error"
                    ? "text-rose-300"
                    : "text-[color:var(--portfolio-accent)]"
                }`}
              >
                {status.message}
              </p>
            )}
          </div>
        </form>

        <aside className="glass-card rounded-2xl p-5 sm:p-8">
          <h3 className="text-lg font-semibold">Contact details</h3>

          <dl className="mt-5 space-y-5">
            {contactDetails.map(({ Icon, label, value }) => (
              <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
                <span
                  aria-hidden="true"
                  className="row-span-2 flex h-10 w-10 items-center justify-center rounded-lg border border-[color:var(--portfolio-border)] bg-[var(--portfolio-bg)] text-[color:var(--portfolio-accent)]"
                >
                  <Icon />
                </span>
                <dt className="text-sm font-medium">{label}</dt>
                <dd className="mt-1 break-words text-sm text-[color:var(--portfolio-muted)]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}