export const WHATSAPP_NUMBER = "919003220178";
export const WHATSAPP_URL = (msg = "Hi Prince Group, I'd like to know more about your services.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const COMPANY = {
  name: "Prince Group",
  tagline: "Grow Your Business Digitally",
  city: "Nagercoil, Tamil Nadu",
  address: "Head Office, Monday Market, Nagercoil",
  phone: "+91 95591 55535",
  email: "princegroupkannyakumari@gmail.com",
};
