import { Check, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/constants";

const plans = [
  {
    name: "Silver Package",
    price: "₹1,999",
    period: "/month",
    desc: "Kickstart your Instagram presence with consistent content.",
    features: [
      "15 days Insta Reels videos",
      "5 posters",
      "Insta Page Maintenance",
      "Content Creation with Script Writing",
    ],
  },
  {
    name: "Gold Package",
    price: "₹3,999",
    period: "/month",
    desc: "Daily content & full page management for growing brands.",
    popular: true,
    features: [
      "30 days Insta Reels Videos",
      "10 posters",
      "Insta Page Maintenance",
      "Content Creation & Script Writing",
    ],
  },
  {
    name: "Platinum Package",
    price: "₹9,999",
    period: "/month",
    desc: "Complete digital growth — content, website & paid ads.",
    features: [
      "30 days Insta Reels Videos",
      "10 posters",
      "Insta Page Maintenance",
      "Content Creation & Script Writing",
      "Website Creation",
      "1 Paid Campaign",
    ],
  },
];

const Pricing = () => {
  return (
    <>
      <section className="container py-16 text-center max-w-3xl">
        <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-5">
          <Sparkles className="w-4 h-4 text-primary-glow" />
          <span className="text-sm">Affordable for small businesses</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-5">
          Simple <span className="text-gradient">Pricing</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Transparent monthly plans. No hidden fees. Cancel anytime.
        </p>
      </section>

      <section className="container pb-20">
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div
              key={p.name}
              className={`glass-card flex flex-col relative animate-fade-in-up ${
                p.popular ? "border-primary-glow/40 glow-primary" : ""
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-primary text-xs font-semibold text-primary-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-gradient">{p.price}</span>
                <span className="text-muted-foreground text-sm">{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary-glow mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={`mt-8 rounded-xl ${
                  p.popular
                    ? "bg-gradient-primary border-0 glow-primary"
                    : "glass border-foreground/20 bg-transparent hover:bg-foreground/5"
                }`}
              >
                <a href={WHATSAPP_URL(`Hi, I'd like to start with the ${p.name} plan.`)} target="_blank" rel="noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" /> Choose {p.name}
                </a>
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-10">
          Need a custom plan?{" "}
          <a href={WHATSAPP_URL()} target="_blank" rel="noreferrer" className="text-primary-glow underline">
            Talk to us on WhatsApp
          </a>
          .
        </p>
      </section>
    </>
  );
};

export default Pricing;
