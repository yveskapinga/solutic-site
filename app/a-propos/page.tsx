import { Metadata } from "next";
import Image from "next/image";
import { SectionTitle } from "../components/SectionTitle";
import { FadeIn } from "../components/FadeIn";
import { Target, Lightbulb, Users, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "À Propos | SOLUTIC.TECH",
  description:
    "SOLUTIC est une société congolaise basée à Lubumbashi, spécialisée dans les services et solutions en technologies de l'information et de la communication.",
};

const values = [
  {
    icon: Target,
    title: "Engagement",
    description:
      "Nous nous engageons à fournir des services de haute qualité répondant aux besoins uniques de chaque client.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Nous proposons des solutions informatiques innovantes et efficaces pour aider les entreprises à prospérer.",
  },
  {
    icon: Users,
    title: "Proximité",
    description:
      "Une attention particulière portée à la satisfaction client et à l'amélioration continue de nos prestations.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Des professionnels chevronnés qui mettent leur expertise au service de la réussite de vos projets.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-solutic-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="À propos" title="Qui sommes-nous ?" />
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="relative">
                <div className="absolute inset-0 gradient-bg rounded-3xl rotate-3 opacity-20" />
                <div className="relative bg-solutic-light rounded-3xl p-8 md:p-12 flex items-center justify-center aspect-square">
                  <Image
                    src="/logo-solutic.png"
                    alt="SOLUTIC Logo"
                    width={400}
                    height={400}
                    className="object-contain"
                  />
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-solutic-black">
                  Votre partenaire technologique de confiance
                </h2>
                <p className="text-solutic-gray text-lg leading-relaxed">
                  Les services et solutions en technologies de l&apos;information et
                  de la communication, SOLUTIC en sigle, est une société
                  congolaise basée à Lubumbashi. Nous proposons une large gamme
                  de services dans le domaine des technologies de
                  l&apos;information, axée sur la fourniture de solutions sur mesure
                  pour améliorer l&apos;efficacité et la productivité des entreprises.
                </p>
                <p className="text-solutic-gray leading-relaxed">
                  Chez SOLUTIC, nous nous engageons à fournir des solutions
                  informatiques innovantes et efficaces pour aider les
                  entreprises à prospérer à l&apos;ère numérique. Notre équipe de
                  professionnels chevronnés s&apos;engage à fournir des services de
                  haute qualité répondant aux besoins et aux défis uniques de
                  chaque client.
                </p>
                <p className="text-solutic-gray leading-relaxed">
                  Avec une attention particulière portée sur la satisfaction
                  client et l&apos;amélioration continue, SOLUTIC est le partenaire
                  privilégié des entreprises qui cherchent à exploiter la
                  puissance de la technologie pour assurer leur réussite.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 lg:py-24 bg-solutic-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Nos valeurs"
            title="Ce qui guide notre action au quotidien"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <FadeIn key={value.title} delay={index * 0.1}>
                <div className="bg-white rounded-2xl p-8 shadow-sm h-full hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-6">
                    <value.icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-solutic-black mb-3">
                    {value.title}
                  </h3>
                  <p className="text-solutic-gray text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 sm:py-20 lg:py-24 bg-solutic-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-solutic-red rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-solutic-teal rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Notre mission
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              Permettre aux entreprises d&apos;exploiter pleinement le potentiel de
              la technologie en leur fournissant des solutions informatiques
              fiables, innovantes et parfaitement adaptées à leurs besoins. Nous
              croyons que la technologie bien maîtrisée est un levier puissant
              de croissance et de compétitivité.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
