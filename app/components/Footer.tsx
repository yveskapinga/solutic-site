import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

const footerLinks = {
  services: [
    { label: "Gestion de projets", href: "/services" },
    { label: "Conseil & Optimisation", href: "/services" },
    { label: "Infogérance", href: "/services" },
    { label: "Génie logiciel", href: "/services" },
    { label: "Formations", href: "/services" },
  ],
  company: [
    { label: "À propos", href: "/a-propos" },
    { label: "Nos services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-solutic-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10 bg-white rounded-lg p-1">
                <Image
                  src="/logo-solutic.png"
                  alt="SOLUTIC"
                  fill
                  className="object-contain p-0.5"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight">
                  SOLUTIC<span className="text-solutic-teal">.</span>TECH
                </span>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 -mt-1">
                  Energize Your Business
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre partenaire technologique de confiance pour propulser la
              croissance de votre entreprise à l&apos;ère numérique.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-solutic-red transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-solutic-teal transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-solutic-orange transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Entreprise</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+243992954874"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm"
                >
                  <Phone size={18} className="text-solutic-teal" />
                  +243 992 954 874
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@solutic.tech"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm"
                >
                  <Mail size={18} className="text-solutic-orange" />
                  info@solutic.tech
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin size={18} className="text-solutic-red shrink-0 mt-0.5" />
                  <span>
                    27 Av. Sakanya - Q. Kilobelobe
                    <br />
                    C. Annexe - Lubumbashi, RDC
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 sm:mt-12 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} SOLUTIC.TECH. Tous droits réservés.
          </p>
          <p className="text-gray-500 text-sm">
            Conçu avec expertise pour propulser votre entreprise.
          </p>
        </div>
      </div>
    </footer>
  );
}
