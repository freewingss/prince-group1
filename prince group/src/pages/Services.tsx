import { Globe, Instagram, Image as ImageIcon, Search, MapPin, Calendar, Smartphone, Palette, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/constants";

const services = [
  { icon: Globe, title: "Website Development", price: "₹4,500", desc: "Modern, responsive, SEO-ready websites." },
  { icon: Instagram, title: "Instagram Reels", price: "₹133", desc: "Scroll-stopping reels per video." },
  { icon: ImageIcon, title: "Poster Design", price: "₹99", desc: "On-brand posters delivered fast." },
  { icon: Search, title: "SEO Basic", price: "₹500", desc: "On-page SEO foundations." },
  { icon: MapPin, title: "Google Business Page", price: "₹500", desc: "Get found locally on Google Maps." },
  { icon: Calendar, title: "Instagram Page Maintenance", price: "₹500", desc: "Daily posts & engagement (per month)." },
  { icon: Smartphone, title: "App Development", price: "₹5,000", desc: "Custom Android/iOS app builds." },
  { icon: Palette, title: "Logo Design", price: "₹500", desc: "Unique, memorable brand marks." },
];

const Services = () => {
  return (
    <>
      <section className="container py-16 text-center max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Our <span className="text-gradient">Services</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Everything you need to grow online — at prices small businesses actually love.
        </p>
      </section>

      <section className="container pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="glass-card group flex flex-col animate-scale-in"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 glow-primary group-hover:scale-110 transition-transform">
                <s.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg">{s.title}</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-4 flex-1">{s.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-gradient">{s.price}</span>
                <Button
                  asChild
                  size="sm"
                  variant="ghost"
                  className="rounded-lg hover:bg-primary/20 hover:text-primary-glow"
                >
                  <a href={WHATSAPP_URL(`Hi, I'm interested in ${s.title}.`)} target="_blank" rel="noreferrer">
                    Order <ArrowRight className="w-3 h-3 ml-1" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Services;
