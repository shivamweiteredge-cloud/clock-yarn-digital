import Layout from "@/components/Layout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import { Globe, Search, Palette, Share2, Mail, Shield, ArrowRight, Star, Users, Award, TrendingUp } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  { icon: Globe, title: "Web Design & Maintenance", desc: "User-friendly, professionally designed websites that turn visitors into customers." },
  { icon: Search, title: "On-Page & Off-Page SEO", desc: "Rank higher on search engines, attracting more organic traffic and converting leads." },
  { icon: Palette, title: "Graphic Design & Branding", desc: "Craft a visual identity that stands out and connects with your audience." },
  { icon: Share2, title: "Social Media Marketing", desc: "Customized social media strategies that foster authentic customer relationships." },
  { icon: Mail, title: "Email Marketing", desc: "Personalized campaigns that keep your audience engaged and drive repeat business." },
  { icon: Shield, title: "Reputation Management", desc: "Build credibility and trust through effective management of reviews and feedback." },
];

const testimonials = [
  { name: "Rachel K.", role: "Boutique Owner", text: "Cloak & Yarn completely transformed our online presence. Our traffic increased by 340% in just four months." },
  { name: "Marcus D.", role: "Restaurant CEO", text: "Their team truly understands small business marketing. The ROI on our ad campaigns has been phenomenal." },
  { name: "Priya S.", role: "Healthcare Director", text: "Professional, responsive, and genuinely creative. They treat our brand as their own." },
  { name: "Tom L.", role: "Real Estate Broker", text: "Best marketing investment we've made. Our lead generation tripled since partnering with Cloak & Yarn." },
];

const stats = [
  { value: "340%", label: "Avg. Traffic Increase" },
  { value: "127+", label: "Clients Served" },
  { value: "98%", label: "Client Retention" },
  { value: "4.9", label: "Google Rating" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-dark/80" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
          <div className="max-w-2xl">
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-4 reveal">
              Driving Results, Amplifying Growth
            </p>
            <h1
              className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-[1.1] mb-6 reveal reveal-delay-1"
              style={{ textWrap: "balance" } as React.CSSProperties}
            >
              Your Digital Marketing Partner for Real Growth
            </h1>
            <p className="text-primary-foreground/70 text-lg md:text-xl leading-relaxed mb-10 reveal reveal-delay-2 max-w-xl">
              Custom SEO, web design, and digital advertising solutions that connect your brand with
              the customers who matter most.
            </p>
            <div className="flex flex-wrap gap-4 reveal reveal-delay-3">
              <Link
                to="/contact"
                className="bg-primary text-primary-foreground px-7 py-3.5 rounded-md font-semibold hover:brightness-110 active:scale-[0.97] transition-all duration-200"
              >
                Schedule Free Consultation
              </Link>
              <Link
                to="/services"
                className="border border-primary-foreground/20 text-primary-foreground px-7 py-3.5 rounded-md font-semibold hover:border-brand-teal hover:text-brand-teal active:scale-[0.97] transition-all duration-200"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-dark border-t border-brand-teal/10">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 80} className="text-center">
              <p className="font-display text-3xl md:text-4xl text-brand-teal mb-2">{stat.value}</p>
              <p className="text-primary-foreground/50 text-sm">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Welcome */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-3">Welcome to Cloak & Yarn</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6 leading-tight">
              Where Strategy Meets Craft
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We're a full-service digital marketing agency that helps small to mid-sized businesses
              thrive online. From custom SEO to responsive web design, we weave data-driven strategies
              with creative execution to deliver real, measurable results.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Dramatically increase brand awareness with targeted advertising",
                "Drive more organic traffic through expert SEO solutions",
                "Boost credibility with customer-centric website design",
                "Build a cohesive marketing system that grows over time",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <ArrowRight size={16} className="text-brand-teal shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover:brightness-110 active:scale-[0.97] transition-all duration-200"
            >
              Request Free Marketing Audit <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, title: "Professional Team", desc: "Quick response to calls and emails" },
                { icon: Award, title: "Google Ads Certified", desc: "Better ROI with our experts" },
                { icon: TrendingUp, title: "Competitive Rates", desc: "Plans that fit your budget" },
                { icon: Star, title: "5-Star Reviews", desc: "Trusted by 127+ businesses" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-card border border-border rounded-lg p-5 shadow-sm hover:shadow-md hover:border-brand-teal/30 transition-all duration-300"
                >
                  <item.icon size={24} className="text-brand-teal mb-3" />
                  <p className="font-semibold text-sm text-foreground mb-1">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="section-dark py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-3">What We Do</p>
            <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-4">
              Full-Service Digital Marketing
            </h2>
            <p className="text-primary-foreground/60 max-w-2xl mx-auto">
              From strategy to execution, we provide everything your business needs to dominate online.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <ScrollReveal key={svc.title} delay={i * 80}>
                <div className="bg-brand-navy/50 border border-brand-teal/10 rounded-lg p-8 hover:border-brand-teal/30 transition-all duration-300 h-full group">
                  <svc.icon size={28} className="text-brand-teal mb-5 group-hover:scale-105 transition-transform duration-300" />
                  <h3 className="font-display text-lg text-primary-foreground mb-3">{svc.title}</h3>
                  <p className="text-primary-foreground/60 text-sm leading-relaxed">{svc.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-brand-teal text-brand-teal px-6 py-3 rounded-md font-semibold hover:bg-brand-teal hover:text-primary-foreground active:scale-[0.97] transition-all duration-200"
            >
              View All Services <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-3">Our Process</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">How We Work</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Schedule a Free Consultation", desc: "We'll send you a questionnaire and discuss your goals. It only takes 15–30 minutes." },
              { step: "02", title: "We Learn Your Business", desc: "Our team takes time to understand your company, competitors, and growth opportunities." },
              { step: "03", title: "Achieve Real Results", desc: "We launch tailored campaigns, track performance, and optimize for maximum ROI." },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 120}>
                <div className="relative">
                  <span className="font-display text-6xl text-brand-teal/15 absolute -top-4 -left-2">{item.step}</span>
                  <div className="pt-10">
                    <h3 className="font-display text-xl text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-warm py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-3">What Our Clients Say</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">Trusted & Loved</h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 80}>
                <div className="bg-card rounded-lg p-8 shadow-sm border border-border">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={16} className="fill-brand-teal text-brand-teal" />
                    ))}
                  </div>
                  <p className="text-foreground text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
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
              Ready to Grow Your Business?
            </h2>
            <p className="text-primary-foreground/60 mb-10 max-w-lg mx-auto">
              Let's discuss your marketing challenges and craft a strategy that delivers real results.
              Your first consultation is completely free.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md text-lg font-semibold hover:brightness-110 active:scale-[0.97] transition-all duration-200"
            >
              Start Growing Today <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
