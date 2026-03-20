import Layout from "@/components/Layout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import { Globe, Search, Palette, Share2, Mail, Shield, ArrowRight, CheckCircle } from "lucide-react";
import servicesHero from "@/assets/services-hero.jpg";

const services = [
  {
    icon: Globe,
    title: "Website Design & Maintenance",
    desc: "Our web design experts create and maintain attractive, user-friendly websites that work hard for your business 24/7. We focus on responsive design, fast loading speeds, and conversion-optimized layouts.",
    features: ["Custom responsive design", "E-commerce solutions", "Performance optimization", "Ongoing maintenance & updates"],
  },
  {
    icon: Search,
    title: "SEO Services",
    desc: "Increase your organic traffic with optimized content and technical SEO improvements. We track keyword positions, build quality backlinks, and ensure your site is search-engine friendly.",
    features: ["On-page & off-page optimization", "Technical SEO audits", "Keyword research & tracking", "Monthly progress reports"],
  },
  {
    icon: Palette,
    title: "Graphic Design & Branding",
    desc: "Create a lasting impression with professional graphic and logo design services. We craft a visual identity that stands out and connects with your audience.",
    features: ["Logo creation & brand identity", "Business cards & brochures", "Social media graphics", "Brand style guides"],
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    desc: "Connect with your community through customized social media strategies that make a real impact. We create and curate content that fosters authentic customer relationships.",
    features: ["Content creation & scheduling", "Community management", "Paid social advertising", "Analytics & reporting"],
  },
  {
    icon: Mail,
    title: "Email Marketing",
    desc: "Strengthen customer loyalty and drive repeat business with personalized email marketing. We create targeted campaigns that keep your audience engaged and informed.",
    features: ["Campaign design & copywriting", "Audience segmentation", "Automation workflows", "A/B testing & optimization"],
  },
  {
    icon: Shield,
    title: "Reputation Management",
    desc: "Strengthen your online reputation through effective management of reviews and feedback. We help you build credibility and trust, attracting more customers.",
    features: ["Review monitoring & response", "Review generation campaigns", "Crisis management", "Brand sentiment analysis"],
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 md:py-32 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img src={servicesHero} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-dark/85" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <ScrollReveal>
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-4">Our Services</p>
            <h1 className="font-display text-4xl md:text-5xl text-primary-foreground leading-[1.1] mb-6 max-w-3xl" style={{ textWrap: "balance" } as React.CSSProperties}>
              Comprehensive Digital Marketing Strategies
            </h1>
            <p className="text-primary-foreground/60 text-lg max-w-2xl leading-relaxed mb-8">
              Grow your business with the help of a full-service digital marketing company.
              We implement tactics that attract new customers and retain loyal ones.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-md font-semibold hover:brightness-110 active:scale-[0.97] transition-all duration-200"
            >
              Contact Us <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-20">
          {services.map((svc, i) => (
            <ScrollReveal key={svc.title}>
              <div className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:[direction:rtl] md:*:[direction:ltr]" : ""}`}>
                <div>
                  <svc.icon size={32} className="text-brand-teal mb-4" />
                  <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4">{svc.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">{svc.desc}</p>
                  <ul className="space-y-3">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-foreground">
                        <CheckCircle size={16} className="text-brand-teal shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-brand-dark/5 border border-border rounded-lg aspect-[4/3] flex items-center justify-center">
                  <svc.icon size={80} className="text-brand-teal/20" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-6">
              Ready to Partner With Us?
            </h2>
            <p className="text-primary-foreground/60 mb-10">
              Schedule a free consultation and let's discuss how we can accelerate your growth.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md text-lg font-semibold hover:brightness-110 active:scale-[0.97] transition-all duration-200"
            >
              Schedule Consultation <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
