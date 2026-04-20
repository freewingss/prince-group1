import { Eye, Target, Heart, Lightbulb, Users, Handshake } from "lucide-react";
import team from "@/assets/team.jpg";

const values = [
  { icon: Heart, title: "Trust & Integrity", desc: "Honest work, transparent pricing, every time." },
  { icon: Lightbulb, title: "Innovation", desc: "We test, learn and ship faster than the rest." },
  { icon: Users, title: "Client-Centric", desc: "Your goals shape every decision we make." },
  { icon: Handshake, title: "Collaboration", desc: "Your team + our team = compounding results." },
];

const timeline = [
  { year: "2010", title: "Company Founded", desc: "Started as documentation & registration services in Kanyakumari." },
  { year: "2015", title: "Financial & Banking Services", desc: "Expanded into financial advisory and banking support." },
  { year: "2021", title: "Event & Music Industry", desc: "Entered events with the Silver Tree partnership." },
  { year: "2025", title: "Major Milestones", desc: "Vijay Antony Concert, Rhythm of Kumari & Digital Marketing launch." },
  { year: "Future", title: "Going Global", desc: "Expansion across Tamil Nadu and a worldwide presence." },
];

const About = () => {
  return (
    <>
      <section className="container py-16 text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 animate-fade-in-up">
          About <span className="text-gradient">Prince Group</span>
        </h1>
        <p className="text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          A Nagercoil-born company on a mission to bring world-class digital marketing
          to every small and growing business in India.
        </p>
      </section>

      <section className="container pb-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <img
            src={team}
            alt="Prince Group team"
            loading="lazy"
            width={1280}
            height={896}
            className="rounded-2xl glass-strong p-2 w-full"
          />
          <div className="space-y-6">
            <div className="glass-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-primary-glow" />
                </div>
                <h2 className="text-2xl font-bold">Our Vision</h2>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                <li>Provide end-to-end digital marketing under one roof at cost-effective rates.</li>
                <li>Educate and support small-scale and local businesses.</li>
                <li>Bridge the digital gap by transforming traditional businesses into digital brands.</li>
                <li>Deliver measurable growth using data-driven strategies.</li>
              </ul>
            </div>
            <div className="glass-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary-glow" />
                </div>
                <h2 className="text-2xl font-bold">Our Mission</h2>
              </div>
              <p className="text-sm text-muted-foreground">
                To be the leading integrated business solutions provider, globally recognized for
                innovation and client success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="container py-16">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold">Our Core Values</h2>
          <p className="text-muted-foreground mt-2">The principles that guide every project we ship.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map((v, i) => (
            <div key={v.title} className="glass-card text-center animate-scale-in" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-primary flex items-center justify-center mb-3 glow-primary">
                <v.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold mb-1">{v.title}</h3>
              <p className="text-xs text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Our Journey</h2>
          <p className="text-muted-foreground mt-2">15+ years of building, expanding and reinventing.</p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary-glow to-transparent" />
          <div className="space-y-10">
            {timeline.map((t, i) => (
              <div
                key={t.year}
                className={`relative flex flex-col md:flex-row gap-6 md:gap-12 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="flex-1 pl-12 md:pl-0">
                  <div className="glass-card animate-fade-in-up">
                    <div className="text-primary-glow font-bold text-sm tracking-widest mb-1">{t.year}</div>
                    <h3 className="text-xl font-semibold mb-1">{t.title}</h3>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-primary glow-primary ring-4 ring-background" />
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
