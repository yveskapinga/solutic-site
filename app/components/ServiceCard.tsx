"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Settings,
  Server,
  Puzzle,
  Code2,
  GraduationCap,
  ShoppingCart,
  LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { IconName } from "../lib/data";

const iconMap: Record<IconName, LucideIcon> = {
  Briefcase,
  Settings,
  Server,
  Puzzle,
  Code2,
  GraduationCap,
  ShoppingCart,
};

interface ServiceCardProps {
  icon: IconName;
  title: string;
  description: string;
  index?: number;
  href?: string;
}

export function ServiceCard({
  icon,
  title,
  description,
  index = 0,
  href = "/services",
}: ServiceCardProps) {
  const Icon = iconMap[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl p-6 sm:p-8 shadow-lg shadow-solutic-black/5 border border-slate-100 hover:shadow-xl hover:shadow-solutic-teal/10 transition-all duration-300"
    >
      <Link href={href} className="block h-full">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl gradient-bg flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
          <Icon className="text-white" size={24} />
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-solutic-black mb-3 sm:mb-4 group-hover:text-solutic-red transition-colors">
          {title}
        </h3>
        <p className="text-solutic-gray leading-relaxed text-sm">{description}</p>
      </Link>
    </motion.div>
  );
}
