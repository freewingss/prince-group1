import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

export const WhatsAppFab = () => (
  <a
    href={WHATSAPP_URL()}
    target="_blank"
    rel="noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center glow-primary animate-pulse-glow hover:scale-110 transition-transform"
  >
    <MessageCircle className="w-6 h-6 text-primary-foreground" />
  </a>
);
