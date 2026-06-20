"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] md:min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-solutic-red/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-solutic-teal/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-solutic-orange/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-solutic-light border border-solutic-teal/20 text-solutic-teal text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-solutic-teal animate-pulse" />
              Solutions IT pour entreprises
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-solutic-black leading-[1.1] mb-6"
            >
              Energize{" "}
              <span className="gradient-text">Your Business</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-base sm:text-lg md:text-xl text-solutic-gray mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              SOLUTIC propulse votre entreprise avec des solutions informatiques
              sur mesure : gestion de projets, infogérance, génie logiciel et
              formations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start w-full sm:w-auto"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-white gradient-bg rounded-full hover:shadow-xl hover:shadow-solutic-red/25 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto"
              >
                Démarrer un projet
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-solutic-black bg-white border-2 border-slate-200 rounded-full hover:border-solutic-teal hover:text-solutic-teal transition-all duration-300 w-full sm:w-auto"
              >
                <Play size={20} />
                Découvrir nos services
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-10 sm:mt-12 flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-8"
            >
              {[
                { value: "50+", label: "Projets accompagnés" },
                { value: "30+", label: "Entreprises clientes" },
                { value: "5+", label: "Années d'expertise" },
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-solutic-black">
                    {stat.value}
                  </div>
                  <div className="text-sm text-solutic-gray">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 gradient-bg rounded-3xl rotate-3 opacity-20" />
              <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center p-8">
                <Image
                  src="/logo-solutic.png"
                  alt="SOLUTIC - Energize Your Business"
                  width={400}
                  height={400}
                  className="object-contain w-full h-full"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
