import Layout from "@/components/Layout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="section-dark py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-4">Contact Us</p>
            <h1 className="font-display text-4xl md:text-5xl text-primary-foreground leading-[1.1] mb-6 max-w-2xl" style={{ textWrap: "balance" } as React.CSSProperties}>
              Let's Discuss Your Growth
            </h1>
            <p className="text-primary-foreground/60 text-lg max-w-2xl leading-relaxed">
              Schedule a free consultation. We'll discuss your marketing challenges and how we can
              help you achieve real results. Typically these calls take 15–30 minutes.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-16">
          {/* Form */}
          <ScrollReveal className="lg:col-span-3">
            <div className="bg-card border border-border rounded-lg p-8 md:p-10 shadow-sm">
              <h2 className="font-display text-2xl text-foreground mb-2">Schedule a Consultation</h2>
              <p className="text-sm text-muted-foreground mb-8">Fill out the form and we'll get back to you within 24 hours.</p>

              {submitted ? (
                <div className="py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-brand-teal/10 flex items-center justify-center mx-auto mb-5">
                    <Mail size={28} className="text-brand-teal" />
                  </div>
                  <h3 className="font-display text-xl text-foreground mb-2">Thank You!</h3>
                  <p className="text-muted-foreground text-sm">We've received your message and will be in touch shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-md border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-md border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                        placeholder="you@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-md border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                        placeholder="(555) 000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Marketing Goals</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-md border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow resize-none"
                      placeholder="Tell us about your business goals and current marketing challenges..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground py-3.5 rounded-md font-semibold hover:brightness-110 active:scale-[0.98] transition-all duration-200"
                  >
                    Schedule a Call Now
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal delay={150} className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-xl text-foreground mb-6">Get In Touch</h3>
                <ul className="space-y-5">
                  {[
                    { icon: Phone, label: "(864) 555-0127", sub: "Call us during business hours" },
                    { icon: Mail, label: "info@cloakandyarn.com", sub: "We'll respond within 24 hours" },
                    { icon: MapPin, label: "Spartanburg, SC", sub: "Serving businesses nationwide" },
                    { icon: Clock, label: "Mon – Fri: 9AM – 6PM", sub: "Eastern Standard Time" },
                  ].map((item) => (
                    <li key={item.label} className="flex gap-4">
                      <div className="w-10 h-10 rounded-md bg-brand-teal/10 flex items-center justify-center shrink-0">
                        <item.icon size={18} className="text-brand-teal" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.sub}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-brand-dark rounded-lg p-8">
                <h4 className="font-display text-lg text-primary-foreground mb-3">Our Process</h4>
                <ol className="space-y-4">
                  {[
                    { step: "1", title: "Introductory Call", desc: "15–30 minute discovery session" },
                    { step: "2", title: "Custom Proposal", desc: "Tailored strategy for your goals" },
                    { step: "3", title: "Launch & Grow", desc: "We execute and you see results" },
                  ].map((item) => (
                    <li key={item.step} className="flex gap-4">
                      <span className="w-7 h-7 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal text-xs font-bold shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <p className="font-medium text-sm text-primary-foreground">{item.title}</p>
                        <p className="text-xs text-primary-foreground/50">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
