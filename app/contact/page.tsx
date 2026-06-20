import { Metadata } from "next";
import { SectionTitle } from "../components/SectionTitle";
import { FadeIn } from "../components/FadeIn";
import { ContactForm } from "../components/ContactForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | SOLUTIC.TECH",
  description:
    "Contactez SOLUTIC à Lubumbashi pour vos projets informatiques. Téléphone, email, adresse et formulaire de contact.",
};

const contactInfo = [
  {
    icon: Phone,
    title: "Téléphone",
    content: "+243 992 954 874",
    href: "tel:+243992954874",
    color: "text-solutic-teal",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@solutic.tech",
    href: "mailto:info@solutic.tech",
    color: "text-solutic-orange",
  },
  {
    icon: MapPin,
    title: "Adresse",
    content: "27 Av. Sakanya - Q. Kilobelobe\nC. Annexe - Lubumbashi, RDC",
    href: "#",
    color: "text-solutic-red",
  },
  {
    icon: Clock,
    title: "Disponibilité",
    content: "Lun - Ven : 08h00 - 17h00\nSam : 09h00 - 13h00",
    href: "#",
    color: "text-solutic-teal",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-solutic-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Contact"
            title="Discutons de votre projet"
          />
          <p className="text-center text-solutic-gray max-w-3xl mx-auto -mt-6 mb-8 text-lg">
            Besoin d&apos;un devis, d&apos;informations ou d&apos;un accompagnement ?
            Remplissez le formulaire ci-dessous ou contactez-nous directement.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <FadeIn direction="right">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-solutic-black mb-4">
                    Nos coordonnées
                  </h2>
                  <p className="text-solutic-gray leading-relaxed">
                    Notre équipe est à votre écoute pour étudier vos besoins et
                    vous proposer les solutions les plus adaptées à votre
                    entreprise.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {contactInfo.map((info) => (
                    <a
                      key={info.title}
                      href={info.href}
                      className="group bg-solutic-light rounded-2xl p-6 hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-slate-100"
                    >
                      <info.icon
                        className={`${info.color} mb-4 group-hover:scale-110 transition-transform`}
                        size={28}
                      />
                      <h3 className="text-lg font-semibold text-solutic-black mb-2">
                        {info.title}
                      </h3>
                      <p className="text-solutic-gray text-sm whitespace-pre-line">
                        {info.content}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Contact Form */}
            <FadeIn direction="left">
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16 sm:py-20 lg:py-24 bg-solutic-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="bg-white rounded-3xl p-4 shadow-lg">
              <div className="bg-solutic-dark rounded-2xl h-[400px] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-solutic-red rounded-full blur-3xl" />
                  <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-solutic-teal rounded-full blur-3xl" />
                </div>
                <div className="text-center relative z-10">
                  <MapPin className="text-solutic-red mx-auto mb-4" size={48} />
                  <h3 className="text-2xl font-bold text-white mb-2">
                    SOLUTIC à Lubumbashi
                  </h3>
                  <p className="text-gray-300 max-w-md mx-auto px-4">
                    27 Av. Sakanya - Q. Kilobelobe, C. Annexe - Lubumbashi,
                    République Démocratique du Congo
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
