"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Clock, CheckCircle2, Loader2, Send } from "lucide-react";

const EMAILJS_SERVICE_ID = "service_38pn3lg";
const EMAILJS_TEMPLATE_ID = "template_7l1639y";
const EMAILJS_PUBLIC_KEY = "CeH4SN7hG9N1U4GPd";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setError("Failed to send message. Please try again or email directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen apple-canvas-ambient text-foreground">
      <Navbar />

      <section className="pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            Contact
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-foreground mb-5">
            Get in touch.
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Questions, bug reports, or feedback? Send a note and expect a reply
            within 24 hours.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Info */}
            <div className="space-y-4">
              <div className="surface-card rounded-2xl p-5 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <a
                    href="mailto:nsaivighnesh@zohomail.in"
                    className="text-sm font-medium text-foreground hover:text-primary transition-colors truncate block"
                  >
                    nsaivighnesh@zohomail.in
                  </a>
                </div>
              </div>

              <div className="surface-card rounded-2xl p-5">
                <h2 className="font-semibold text-sm text-foreground mb-2">
                  Response Hours
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Monday – Friday: 9am – 6pm IST
                  <br />
                  Saturday: 10am – 4pm IST
                  <br />
                  Sunday: Closed
                </p>
              </div>

              <div className="surface-card rounded-2xl p-5 apple-intelligence-aura">
                <div className="flex items-center gap-2 mb-1.5">
                  <Clock className="w-4 h-4 text-primary" />
                  <h2 className="font-semibold text-sm text-foreground">
                    Quick Response
                  </h2>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Most inquiries receive a response within one business day.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 surface-card rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  </div>
                  <h2 className="text-lg font-semibold text-foreground mb-2">
                    Message sent
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Thanks for reaching out. We will get back to you soon.
                  </p>
                  <Button
                    variant="outline"
                    className="rounded-full apple-glass-pill text-xs"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {error && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs">
                      {error}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-medium text-foreground mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full h-10 px-3.5 rounded-xl surface-input text-sm"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-foreground mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full h-10 px-3.5 rounded-xl surface-input text-sm"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-medium text-foreground mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full h-10 px-3.5 rounded-xl surface-input text-sm"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-foreground mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full p-3.5 rounded-xl surface-input text-sm resize-none"
                      placeholder="Tell us more about your feedback or question..."
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto h-10 px-6 rounded-full apple-button-prominent text-sm font-medium"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
