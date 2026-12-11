import {
  Accessibility, Activity, Armchair, Baby, BedDouble, Bone, Brain, CircleAlert, Dumbbell, Hand, HeartPulse,
  PersonStanding, Pill, Puzzle, ScanSearch, Scissors, Stethoscope, TrendingUp, Waves, Zap, ShieldCheck, Sparkles,
  Gauge, Dna, Speech, BicepsFlexed, Siren, Clock, type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  Accessibility, Activity, Armchair, Baby, BedDouble, Bone, Brain, CircleAlert, Dumbbell, Hand, HeartPulse,
  PersonStanding, Pill, Puzzle, ScanSearch, Scissors, Stethoscope, TrendingUp, Waves, Zap, ShieldCheck, Sparkles,
  Gauge, Dna, Speech, BicepsFlexed, Siren, Clock,
};

export const ICON_NAMES = Object.keys(MAP);

export function Icon({ name, className }: { name?: string | null; className?: string }) {
  const C = (name && MAP[name]) || Sparkles;
  return <C className={className} aria-hidden="true" />;
}
