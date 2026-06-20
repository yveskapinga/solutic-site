import { Metadata } from "next";
import { SectionTitle } from "../components/SectionTitle";
import { ServiceCard } from "../components/ServiceCard";
import { FadeIn } from "../components/FadeIn";
import { ServiceIcon } from "../components/ServiceIcon";
import { services } from "../lib/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nos Services | SOLUTIC.TECH",
  description:
    "Découvrez l'ensemble des services IT proposés par SOLUTIC : gestion de projets, infogérance, génie logiciel, intégration de systèmes, formations et vente d'accessoires informatiques.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-solutic-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Nos services"
            title="Une gamme complète de solutions informatiques"
          />
          <p className="text-center text-solutic-gray max-w-3xl mx-auto -mt-6 mb-8 text-lg">
            De la gestion de projets à l&apos;infogérance, en passant par le génie
            logiciel et les formations, SOLUTIC accompagne les entreprises à
            chaque étape de leur transformation numérique.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.fullDescription}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-16 sm:py-20 lg:py-24 bg-solutic-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="En détail"
            title="Comment SOLUTIC intervient pour vous"
          />

          <div className="space-y-12">
            {services.map((service, index) => (
              <FadeIn
                key={service.id}
                delay={index * 0.05}
                className={`flex flex-col lg:flex-row gap-8 items-start p-8 bg-white rounded-2xl shadow-sm ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="w-16 h-16 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                  <ServiceIcon name={service.icon} className="text-white" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-solutic-black mb-4">
                    {service.title}
                  </h3>
                  <p className="text-solutic-gray leading-relaxed">
                    {service.fullDescription}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 gradient-bg-soft">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn className="bg-white rounded-3xl p-8 md:p-16 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-solutic-black mb-6">
              Besoin d&apos;un service sur mesure ?
            </h2>
            <p className="text-solutic-gray text-lg mb-8">
              Parlons ensemble de vos besoins spécifiques et construisons la
              solution adaptée à votre entreprise.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white gradient-bg rounded-full hover:shadow-xl hover:shadow-solutic-red/25 transition-all duration-300 hover:-translate-y-1"
            >
              Demander un devis
              <ArrowRight size={20} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
