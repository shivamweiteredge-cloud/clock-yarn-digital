import Layout from "@/components/Layout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Users, Lightbulb, Heart } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";

const values = [
  { icon: Target, title: "Results-Driven", desc: "Every strategy we craft is tied to measurable outcomes. No vanity metrics — just real growth." },
  { icon: Users, title: "Client-First", desc: "We treat your business as our own. Your goals become our mission, and your wins are our wins." },
  { icon: Lightbulb, title: "Innovative", desc: "We stay ahead of trends and algorithm changes so your marketing is always cutting-edge." },
  { icon: Heart, title: "Passionate", desc: "We love what we do. That energy shows in the quality of work we deliver for every client." },
];

const team = [
  { name: "Sarah Mitchell", role: "Founder & CEO", initials: "SM" },
  { name: "David Chen", role: "Head of SEO", initials: "DC" },
  { name: "Amara Johnson", role: "Creative Director", initials: "AJ" },
  { name: "James Rivera", role: "Ad Strategist", initials: "JR" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-dark py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-4">About Us</p>
            <h1 className="font-display text-4xl md:text-5xl text-primary-foreground leading-[1.1] mb-6 max-w-2xl" style={{ textWrap: "balance" } as React.CSSProperties}>
              The Team Behind Your Digital Growth
            </h1>
            <p className="text-primary-foreground/60 text-lg max-w-2xl leading-relaxed">
              At Cloak & Yarn, we combine creativity, strategy, and data to help businesses of all
              sizes thrive in the digital landscape.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <img src={aboutTeam} alt="Our team analyzing data" className="rounded-lg shadow-lg w-full object-cover aspect-[4/3]" />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-3">Our Story</p>
            <h2 className="font-display text-3xl text-foreground mb-6 leading-tight">
              Born From a Belief in Better Marketing
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Cloak & Yarn was founded on a simple idea: small and mid-sized businesses deserve
              enterprise-level marketing without the enterprise-level price tag.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We noticed too many agencies delivering cookie-cutter solutions that left businesses
              feeling unheard. So we built something different — a marketing partner that listens
              first, strategizes second, and delivers results third.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we serve over 127 clients across diverse industries, helping each one connect
              meaningfully with their audience and grow sustainably.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-warm py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-3">Our Values</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">What Guides Us</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 80}>
                <div className="bg-card border border-border rounded-lg p-7 h-full hover:shadow-md hover:border-brand-teal/30 transition-all duration-300">
                  <v.icon size={24} className="text-brand-teal mb-4" />
                  <h3 className="font-display text-lg text-foreground mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-3">Meet The Team</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">The People Behind the Magic</h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((person, i) => (
              <ScrollReveal key={person.name} delay={i * 80}>
                <div className="text-center group">
                  <div className="w-28 h-28 mx-auto rounded-full bg-brand-dark flex items-center justify-center mb-4 group-hover:ring-2 group-hover:ring-brand-teal transition-all duration-300">
                    <span className="font-display text-2xl text-brand-teal">{person.initials}</span>
                  </div>
                  <p className="font-semibold text-sm text-foreground">{person.name}</p>
                  <p className="text-xs text-muted-foreground">{person.role}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-6">
              Let's Build Something Great Together
            </h2>
            <p className="text-primary-foreground/60 mb-10">
              Ready to partner with a team that cares about your success as much as you do?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md text-lg font-semibold hover:brightness-110 active:scale-[0.97] transition-all duration-200"
            >
              Get In Touch <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default About;
