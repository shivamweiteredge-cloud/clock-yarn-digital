import Layout from "@/components/Layout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";

interface PricingCardProps {
  category: string;
  title: string;
  price: string;
  period?: string;
  features: string[];
  popular?: boolean;
}

const PricingCard = ({ category, title, price, period, features, popular }: PricingCardProps) => (
  <div className={`rounded-lg p-8 h-full flex flex-col border ${popular ? "bg-brand-dark text-primary-foreground border-brand-teal ring-2 ring-brand-teal" : "bg-card text-card-foreground border-border"} transition-all duration-300 hover:shadow-lg`}>
    {popular && (
      <span className="text-xs font-semibold bg-brand-teal text-primary-foreground px-3 py-1 rounded-full self-start mb-4">Most Popular</span>
    )}
    <p className={`text-xs font-semibold tracking-widest uppercase mb-2 ${popular ? "text-brand-teal-light" : "text-brand-teal"}`}>{category}</p>
    <h3 className="font-display text-xl mb-4">{title}</h3>
    <div className="mb-6">
      <span className="font-display text-4xl">${price}</span>
      {period && <span className={`text-sm ml-1 ${popular ? "text-primary-foreground/50" : "text-muted-foreground"}`}>/{period}</span>}
    </div>
    <ul className="space-y-3 flex-1 mb-8">
      {features.map((f) => (
        <li key={f} className="flex items-start gap-3 text-sm">
          <Check size={16} className={`shrink-0 mt-0.5 ${popular ? "text-brand-teal-light" : "text-brand-teal"}`} />
          <span className={popular ? "text-primary-foreground/80" : "text-muted-foreground"}>{f}</span>
        </li>
      ))}
    </ul>
    <Link
      to="/contact"
      className={`text-center py-3 rounded-md font-semibold text-sm active:scale-[0.97] transition-all duration-200 ${
        popular
          ? "bg-brand-teal text-primary-foreground hover:brightness-110"
          : "border border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-primary-foreground"
      }`}
    >
      Contact Us
    </Link>
  </div>
);

const pricingData: PricingCardProps[] = [
  {
    category: "Content Generation",
    title: "Google Business Profile Optimization",
    price: "500",
    features: ["Profile setup & optimization", "Creation of first 3 GBP posts", "16-point GBP optimization checklist", "Local visibility boost"],
  },
  {
    category: "AI Integration",
    title: "Smarter Business with AI",
    price: "750",
    period: "month",
    features: ["Custom AI chatbots", "Automated customer support", "AI-driven analytics", "Enhanced web experiences", "SEO & marketing optimization"],
    popular: true,
  },
  {
    category: "Social Media",
    title: "Social Starter",
    price: "375",
    period: "month",
    features: ["4 organic posts per month", "Monthly strategy consultation", "Calendar & scheduler setup", "Inbox & message management", "Monthly growth report"],
  },
  {
    category: "Social Media",
    title: "Social Amplifier",
    price: "599",
    period: "month",
    features: ["4 organic + 2 paid ad posts", "$80 ad spend included", "Custom ad creatives", "Community engagement", "Monthly growth report"],
  },
  {
    category: "Hosting",
    title: "Managed Hosting",
    price: "100",
    period: "month",
    features: ["3-layer security firewall", "Daily database backups", "Unlimited SSL included", "Uptime monitoring", "Managed plugin & security updates", "Reduced-rate content updates"],
  },
  {
    category: "SEO",
    title: "Foundational SEO",
    price: "599",
    period: "month",
    features: ["Dedicated SEO manager", "1 new webpage or redesign", "Backlink outreach (2+ prospects/mo)", "Keyword tracking (up to 20)", "Technical SEO improvements", "Monthly progress reports"],
  },
  {
    category: "SEO",
    title: "Growth SEO",
    price: "999",
    period: "month",
    features: ["Dedicated SEO manager", "2 new webpages or redesigns", "Backlink outreach (4+ prospects/mo)", "Keyword tracking (up to 75)", "Technical SEO improvements", "Monthly progress reports"],
  },
  {
    category: "DIY",
    title: "Social Roadmap",
    price: "99",
    period: "month",
    features: ["Best posting times by platform", "Content generation matrix", "Industry-relevant holidays", "Current trends to leverage", "4 custom post ideas/month"],
  },
];

const Pricing = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-dark py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <ScrollReveal>
            <p className="text-brand-teal font-semibold text-sm tracking-widest uppercase mb-4">Pricing</p>
            <h1 className="font-display text-4xl md:text-5xl text-primary-foreground leading-[1.1] mb-6" style={{ textWrap: "balance" } as React.CSSProperties}>
              Transparent Pricing, Real Results
            </h1>
            <p className="text-primary-foreground/60 text-lg max-w-2xl mx-auto leading-relaxed">
              Choose a package that fits your budget and goals. Every plan includes personalized
              strategy and hands-on support.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pricingData.map((plan, i) => (
            <ScrollReveal key={plan.title} delay={i * 60}>
              <PricingCard {...plan} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Custom */}
      <section className="bg-brand-warm py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
              Need a Custom Package?
            </h2>
            <p className="text-muted-foreground mb-10 max-w-lg mx-auto">
              Every business is unique. Let's build a tailored marketing plan that perfectly fits your
              needs and budget.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md text-lg font-semibold hover:brightness-110 active:scale-[0.97] transition-all duration-200"
            >
              Request Custom Quote <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
