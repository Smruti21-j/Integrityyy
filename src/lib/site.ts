import logo from "@/assets/integriti-logo.png";

export const SITE = {
  name: "Integriti Consulting",
  short: "Integriti",
  tagline: "Welcome to Integriti Consulting",
  description:
    "One of India's leading suppliers of machinery for printing, converting, label, flexible, folding carton and corrugated industries. Founded in 2014 in Mumbai, present across India, Sri Lanka and Bangladesh.",
  logo,
  phone: "+91 84593 79203",
  email: "sales@intergriticonsulting.in",
  address: {
    line1: "M/s Integriti Consulting",
    line2: "K-3, G 301 Udyog Bhuvan Number 2",
    line3: "Additional Ambernath Industrial Area, Anand Nagar",
    line4: "Ambernath East, Ambernath 421 506",
    line5: "Maharashtra, India",
  },
  partners: ["KAS", "Pakea", "Blema"],
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Service & Support" },
  { to: "/products", label: "Machinery Range" },
  { to: "/contact", label: "Contact" },
] as const;
