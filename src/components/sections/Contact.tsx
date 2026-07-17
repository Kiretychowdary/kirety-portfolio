"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Send } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { contactSchema, type ContactInput } from "@/lib/validations/contact";
import { siteConfig } from "@/content/site.config";

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactInput) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to send message");

      toast.success("Thanks! Your message has been sent.");
      reset();
    } catch {
      toast.error("Something went wrong. Please try again or email me directly.");
    }
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <Container className="max-w-2xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description={`Have a project in mind, or just want to say hi? Reach me at ${siteConfig.email}.`}
          align="center"
        />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-12 flex flex-col gap-5 rounded-2xl border border-border bg-surface p-8"
        >
          {/* Honeypot field, hidden from real users via CSS */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
            aria-hidden="true"
            {...register("company")}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                {...register("name")}
                className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent-violet"
                placeholder="Jane Doe"
              />
              {errors.name && (
                <p className="text-xs text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                {...register("email")}
                className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent-violet"
                placeholder="jane@example.com"
              />
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="subject" className="text-sm font-medium">
              Subject <span className="text-muted">(optional)</span>
            </label>
            <input
              id="subject"
              {...register("subject")}
              className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent-violet"
              placeholder="Project inquiry"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              {...register("message")}
              className="resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent-violet"
              placeholder="Tell me a bit about your project..."
            />
            {errors.message && (
              <p className="text-xs text-red-500">{errors.message.message}</p>
            )}
          </div>

          <Button type="submit" disabled={isSubmitting} className="mt-2 self-start">
            {isSubmitting ? "Sending..." : "Send message"}
            <Send size={16} />
          </Button>
        </form>
      </Container>
    </section>
  );
}
