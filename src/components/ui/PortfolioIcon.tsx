import {
  Award,
  BookOpen,
  Camera,
  Code2,
  Coffee,
  Compass,
  Cpu,
  Globe,
  Layers,
  MessageSquare,
  Shield,
  Sparkles,
  Target,
  Terminal,
  Users,
  Zap,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";
import type { IconKey } from "@/types/portfolio";

const ICON_MAP: Record<IconKey, ComponentType<LucideProps>> = {
  code: Code2,
  layers: Layers,
  sparkles: Sparkles,
  compass: Compass,
  users: Users,
  terminal: Terminal,
  globe: Globe,
  zap: Zap,
  shield: Shield,
  target: Target,
  message: MessageSquare,
  book: BookOpen,
  coffee: Coffee,
  camera: Camera,
  cpu: Cpu,
  award: Award,
};

interface PortfolioIconProps {
  name: IconKey;
  size?: 16 | 20 | 24;
  className?: string;
}

export function PortfolioIcon({
  name,
  size = 20,
  className = "",
}: PortfolioIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon size={size} className={className} aria-hidden="true" />;
}
