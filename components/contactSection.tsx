
"use client";

import {
  MailIcon,
  CheckCircle,
  MessageCircle,
  ArrowUpRight,
  ArrowRight,
  Loader2,
  Send,
} from "lucide-react";

import CenterButton from "./centerButton";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { cardVariants } from "@/utils/motionConfig";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#082629] px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#fdba80]/70 focus:ring-4 focus:ring-[#fdba80]/10";

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");
    setIsSuccess(false);

    try {
      const response = await fetch(
        "https://www.form-to-email.com/api/s/ZlZk3lJGEN95",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            name: name.trim(),
            message: message.trim(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setIsSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError(
        "Something went wrong. Please try again or contact us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactLinks = [
    {
      label: "Drop us an email",
      value: "createnew.reach@gmail.com",
      href: "mailto:createnew.reach@gmail.com",
      icon: MailIcon,
      external: false,
    },
    {
      label: "Chat on WhatsApp",
      value: "+91 70616 65034",
      href: "https://wa.me/917061665034",
      icon: MessageCircle,
      external: true,
    },
  ];

  return (
    <section className="relative w-full overflow-hidden py-12 text-white sm:py-16">

      

      <div className="relative">
      

        <div className="mx-auto mt-10 grid w-full max-w-7xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-12">

          {/* ================= LEFT SECTION ================= */}

          <motion.div
            className="min-w-0"
            custom="left"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >

            {/* Eyebrow */}
            <div className="mb-7 flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fdba80] opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#fdba80]" />
              </span>

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#fdba80] sm:text-xs">
                Available for new projects
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.045em]">
              Great things
              <br />
              begin with a
              <br />
              <span className="bg-gradient-to-r from-[#fdba80] to-[#ffe0bc] bg-clip-text text-transparent">
                conversation.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/55 sm:text-lg">
              Have an idea in mind? A project you&apos;re excited
              about? Let&apos;s turn it into something extraordinary.
            </p>

            {/* Decorative Divider */}
            <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/15 to-transparent" />

            {/* Contact Cards */}
            <div className="flex max-w-md flex-col gap-3">

              {contactLinks.map((contact) => {
                const Icon = contact.icon;

                return (
                  <motion.a
                    key={contact.label}
                    href={contact.href}
                    target={contact.external ? "_blank" : undefined}
                    rel={
                      contact.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    whileHover={{ x: 5 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 22,
                    }}
                    className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors duration-300 hover:border-[#fdba80]/30 hover:bg-[#fdba80]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fdba80]"
                  >

                    {/* Contact Icon */}
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#fdba80]/10 bg-[#fdba80]/10 transition-colors duration-300 group-hover:bg-[#fdba80]/20">
                      <Icon
                        size={21}
                        strokeWidth={1.7}
                        className="text-[#fdba80]"
                      />
                    </div>

                    {/* Contact Details */}
                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-xs text-white/40">
                        {contact.label}
                      </p>

                      <p className="break-all text-xs font-medium text-white/90 sm:text-sm">
                        {contact.value}
                      </p>
                    </div>

                    {/* External Arrow */}
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fdba80]"
                    />

                  </motion.a>
                );
              })}

            </div>
          </motion.div>

          {/* ================= RIGHT SECTION ================= */}

          <motion.div
            className="relative min-w-0"
            custom="right"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >

            {/* Outer Glow */}
            

            {/* Form Container */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#10383B] to-[#09282B] p-6 sm:p-9">

              

              {/* Form Header */}
              <div className="mb-8">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-[#fdba80]/15 bg-[#fdba80]/10">
                  <Send
                    size={21}
                    strokeWidth={1.7}
                    className="text-[#fdba80]"
                  />
                </div>

                <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Let&apos;s work together.
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-white/45">
                  Tell us a little about yourself and your project.
                </p>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-white/80"
                  >
                    Your name
                    <span className="ml-1 text-[#fdba80]">*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setIsSuccess(false);
                    }}
                    placeholder="John Smith"
                    className={inputClass}
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-white/80"
                  >
                    Email address
                    <span className="ml-1 text-[#fdba80]">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setIsSuccess(false);
                    }}
                    placeholder="john@example.com"
                    className={inputClass}
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-white/80"
                  >
                    Tell us about your project
                    <span className="ml-1 text-[#fdba80]">*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setIsSuccess(false);
                    }}
                    placeholder="I have an exciting idea..."
                    className={`${inputClass} min-h-[120px] resize-y`}
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300"
                  >
                    {error}
                  </div>
                )}

                {/* Success Message */}
                {isSuccess && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm text-emerald-300"
                  >
                    <CheckCircle size={20} className="shrink-0" />

                    <span>
                      Thank you! Your message has been sent successfully.
                    </span>
                  </motion.div>
                )}

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-xl bg-[#fdba80] px-6 py-4 text-sm font-bold text-[#09282B] transition-all duration-300 hover:bg-[#ffd0a8] hover:shadow-[0_0_30px_rgba(253,186,128,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fdba80] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09282B] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={19} className="animate-spin" />
                      Sending message...
                    </>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle size={19} />
                      Message sent
                    </>
                  ) : (
                    <>
                      Send message

                      <ArrowRight
                        size={19}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </>
                  )}
                </motion.button>

                {/* Alternative Contact Note */}
                <p className="text-center text-xs leading-relaxed text-white/35">
                  Prefer a quick chat?{" "}
                  <a
                    href="https://wa.me/917061665034"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#fdba80]/80 transition-colors hover:text-[#fdba80]"
                  >
                    Reach us on WhatsApp.
                  </a>
                </p>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
