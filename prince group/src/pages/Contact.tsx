import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { COMPANY, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/constants";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Prince Group!\n\nName: ${name}\nEmail: ${email}\n\n${message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <>
      <section className="container py-16 text-center max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-5">
          Get in <span className="text-gradient">Touch</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Have a project in mind? We reply on WhatsApp within minutes.
        </p>
      </section>

      <section className="container pb-20">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Form */}
          <form onSubmit={handleSend} className="glass-card space-y-4">
            <h2 className="text-2xl font-bold">Send a message</h2>
            <Input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="bg-foreground/5 border-foreground/10 rounded-xl h-11"
            />
            <Input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="bg-foreground/5 border-foreground/10 rounded-xl h-11"
            />
            <Textarea
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your project..."
              className="bg-foreground/5 border-foreground/10 rounded-xl min-h-[140px]"
            />
            <Button
              type="submit"
              size="lg"
              className="w-full bg-gradient-primary border-0 rounded-xl glow-primary h-12"
            >
              <Send className="w-4 h-4 mr-2" /> Send via WhatsApp
            </Button>
          </form>

          {/* Info + map */}
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={WHATSAPP_URL()}
                target="_blank"
                rel="noreferrer"
                className="glass-card flex flex-col items-start"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center mb-3 glow-primary">
                  <MessageCircle className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="text-sm text-muted-foreground">WhatsApp</div>
                <div className="font-semibold">+91 90032 20178</div>
              </a>
              <div className="glass-card">
                <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center mb-3">
                  <Phone className="w-5 h-5 text-primary-glow" />
                </div>
                <div className="text-sm text-muted-foreground">Call us</div>
                <div className="font-semibold">{COMPANY.phone}</div>
              </div>
              <div className="glass-card">
                <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center mb-3">
                  <Mail className="w-5 h-5 text-primary-glow" />
                </div>
                <div className="text-sm text-muted-foreground">Email</div>
                <div className="font-semibold text-sm break-all">{COMPANY.email}</div>
              </div>
              <div className="glass-card">
                <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center mb-3">
                  <MapPin className="w-5 h-5 text-primary-glow" />
                </div>
                <div className="text-sm text-muted-foreground">Office</div>
                <div className="font-semibold text-sm">Monday Market, Nagercoil</div>
              </div>
            </div>

            <div className="glass-strong rounded-2xl overflow-hidden">
              <iframe
                title="Prince Group location"
                src="https://www.google.com/maps?q=Monday+Market+Nagercoil&output=embed"
                width="100%"
                height="280"
                loading="lazy"
                style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) saturate(0.7)" }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
