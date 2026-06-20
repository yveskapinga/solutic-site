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

interface ServiceIconProps {
  name: IconName;
  className?: string;
  size?: number;
}

export function ServiceIcon({ name, className = "", size = 24 }: ServiceIconProps) {
  const Icon = iconMap[name];
  return <Icon className={className} size={size} />;
}
