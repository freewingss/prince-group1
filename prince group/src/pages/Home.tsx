import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Sparkles, Trophy, Users, Smile, MapPin, Briefcase, TrendingUp, BarChart3, Megaphone, Star, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { WHATSAPP_URL } from "@/lib/constants";
import heroBg from "@/assets/hero-bg.jpg";
import analytics from "@/assets/analytics.jpg";
import review1 from "@/assets/review-1.jpg";
import review2 from "@/assets/review-2.jpg";
import review3 from "@/assets/review-3.jpg";

const stats = [
  { icon: Trophy, value: "10+", label: "Years Experience" },
  { icon: Briefcase, value: "500+", label: "Projects Completed" },
  { icon: Smile, value: "99%", label: "Client Satisfaction" },
  { icon: Users, value: "1000+", label: "Happy Clients" },
  { icon: MapPin, value: "25+", label: "Districts Served" },
];

const clients = [
  "CSC", "Vimas International Hotel", "William Hospital",
  "William School of Nursing", "Shone Music Academy",
  "Uma's Beauty Parlour", "Broad Leaf Women's Parlour",
  "Aaish Beauty Parlour", "Bridal Gallery", "Trichy Diamonds",
  "Colors of Life Art Studio", "Alwin Physiotherapy", "Daaffodils",
  "Midbrain Activation Institute", "Zara Cakes & Desserts",
  "Vanavil Art Studio", "Evergreen Beauty Parlour",
  "VMV Suppaiah Nadar Silks", "Art Streak", "Lumara", "Subhlaxmi Silks",
];

const reviews = [
  {
    name: "Rajesh Kumar",
    role: "Owner, Vimas International Hotel",
    image: review1,
    text: "Prince Group transformed our online presence completely. Bookings doubled within 3 months and their team is always responsive on WhatsApp.",
  },
  {
    name: "Priya Sundaram",
    role: "Founder, Uma's Beauty Parlour",
    image: review2,
    text: "From posters to Instagram reels, every design they deliver is on-brand and on-time. Truly the best digital partner in Nagercoil.",
  },
  {
    name: "Arun Vijay",
    role: "Director, Shone Music Academy",
    image: review3,
    text: "Their data-driven approach helped us reach students across 5 districts. ROI is transparent and the reporting is genuinely helpful.",
  },
];

const features = [
  { icon: TrendingUp, title: "Data-Driven Growth", desc: "Strategies built on real analytics, not guesswork." },
  { icon: Megaphone, title: "Full-Stack Marketing", desc: "Social, SEO, ads, design & development under one roof." },
  { icon: BarChart3, title: "Transparent Reporting", desc: "Live dashboards so you always know your ROI." },
];

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative -mt-24 pt-24 overflow-hidden">
        <img
          src={heroBg}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-90 -z-10"
          width={1920}
          height={1280}
        />
        {/* Soft dark overlay so text stays readable while the image stays visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/20 to-background -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background)/0.55)_85%)] -z-10" />

        <div className="container py-20 md:py-32 text-center max-w-5xl">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary-glow" />
            <span className="text-sm">Trusted by 500+ Businesses</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] mb-6 animate-fade-in-up">
            Grow Your Business{" "}
            <span className="text-gradient">Digitally</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Prince Group helps small and growing businesses turn into powerful digital brands —
            with affordable, end-to-end marketing services from Nagercoil to the world.
          </p>

          <div className="flex flex-wrap justify-center gap-3 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <Button asChild size="lg" className="bg-gradient-primary border-0 rounded-xl glow-primary hover:opacity-90 h-12 px-6">
              <a href={WHATSAPP_URL("Hi Prince Group, I'd like a free sample.")} target="_blank" rel="noreferrer">
                <MessageCircle className="w-4 h-4 mr-2" /> Get Free Sample
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="glass border-foreground/20 rounded-xl h-12 px-6 hover:bg-foreground/5">
              <a href={WHATSAPP_URL("Hi Prince Group, I'd like a free consultation.")} target="_blank" rel="noreferrer">
                Free Consultation
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-xl h-12 px-6 hover:bg-foreground/5">
              <Link to="/about">Learn More <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="glass-card text-center animate-scale-in"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-primary flex items-center justify-center mb-3 glow-primary">
                <s.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="text-3xl font-extrabold text-gradient">{s.value}</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="container py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Marketing that <span className="text-gradient">actually moves</span> the needle.
            </h2>
            <p className="text-muted-foreground mb-8">
              From a simple poster to a full digital brand transformation — we obsess over outcomes,
              not vanity metrics.
            </p>
            <div className="space-y-4">
              {features.map((f) => (
                <div key={f.title} className="glass-card flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                    <f.icon className="w-5 h-5 text-primary-glow" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{f.title}</h3>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-primary opacity-30 blur-3xl rounded-full" />
            <img
              src={analytics}
              alt="Analytics growth chart"
              loading="lazy"
              width={1280}
              height={896}
              className="relative rounded-2xl glass-strong p-2 w-full"
            />
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="container py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">Trusted by industry leaders</h2>
          <p className="text-muted-foreground mt-2">A small selection of brands that grow with us.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {clients.map((c, i) => (
            <div
              key={c}
              className="glass-card text-center flex flex-col items-center justify-center gap-3 min-h-[140px] animate-fade-in"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center glow-primary">
                <Building2 className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="text-sm font-medium leading-tight">{c}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CLIENT REVIEWS */}
      <section className="container py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">Our Client <span className="text-gradient">Reviews</span></h2>
          <p className="text-muted-foreground mt-2">Real words from the businesses we proudly serve.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="glass-card flex flex-col gap-4 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-center gap-4">
                <Avatar className="w-14 h-14 ring-2 ring-primary/40">
                  <AvatarImage src={r.image} alt={`${r.name} portrait`} />
                  <AvatarFallback>{r.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </div>
              <div className="flex gap-1" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-primary-glow text-primary-glow" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">"{r.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-16">
        <div className="glass-strong rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/40 blur-3xl rounded-full" />
          <h2 className="text-3xl md:text-5xl font-bold mb-4 relative">Ready to grow digitally?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8 relative">
            Get a free consultation today and see how Prince Group can transform your business.
          </p>
          <Button asChild size="lg" className="bg-gradient-primary border-0 rounded-xl glow-primary h-12 px-8 relative">
            <a href={WHATSAPP_URL()} target="_blank" rel="noreferrer">
              <MessageCircle className="w-4 h-4 mr-2" /> Talk to us on WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Home;
