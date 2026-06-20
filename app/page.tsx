import Link from "next/link";
import { Hero } from "./components/Hero";
import { FadeIn } from "./components/FadeIn";
import { SectionTitle } from "./components/SectionTitle";
import { ServiceCard } from "./components/ServiceCard";
import { services, whyChooseUs } from "./lib/data";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  const featuredServices = services.slice(0, 6);

  return (
    <>
      <Hero />

      {/* Services Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-solutic-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Nos expertises"
            title="Des solutions IT complètes pour votre entreprise"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.shortDescription}
                index={index}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-solutic-red font-semibold hover:gap-3 transition-all"
            >
              Voir tous nos services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 lg:py-24 bg-solutic-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-solutic-red rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-solutic-teal rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle
            subtitle="Pourquoi nous choisir"
            title="Le partenaire IT de confiance de votre entreprise"
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <FadeIn
                key={item.title}
                delay={index * 0.1}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
              >
                <CheckCircle2 className="text-solutic-teal mb-4" size={32} />
                <h3 className="text-lg font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 gradient-bg-soft">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn className="bg-white rounded-3xl p-8 md:p-16 shadow-2xl shadow-solutic-black/10">
            <h2 className="text-3xl md:text-4xl font-bold text-solutic-black mb-6">
              Prêt à propulser votre entreprise ?
            </h2>
            <p className="text-solutic-gray text-lg mb-8 max-w-2xl mx-auto">
              Contactez-nous dès aujourd&apos;hui pour discuter de vos projets et
              découvrir comment SOLUTIC peut vous accompagner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white gradient-bg rounded-full hover:shadow-xl hover:shadow-solutic-red/25 transition-all duration-300 hover:-translate-y-1"
              >
                Nous contacter
                <ArrowRight size={20} />
              </Link>
              <a
                href="tel:+243992954874"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-solutic-black bg-solutic-light rounded-full hover:bg-slate-200 transition-all duration-300"
              >
                Appeler maintenant
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
