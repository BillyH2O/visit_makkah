"use client";
import { useI18n } from "@/components/i18n/I18nProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { 
  Users, 
  Calendar, 
  Languages, 
  Award, 
  BookOpen,
  Heart
} from "lucide-react";

type StatItem = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  value: string;
  description?: string;
};

const stats: StatItem[] = [
  {
    icon: Heart,
    title: "Omra effectuées",
    value: "~720",
    description: "Omra organisées avec Visit Makkah"
  },
  {
    icon: Users,
    title: "Pèlerins accompagnés",
    value: "7000+",
    description: "Pèlerins déjà pris en charge"
  },
  {
    icon: Calendar,
    title: "Expérience",
    value: "10 ans",
    description: "D'ancienneté dans la ville sainte"
  },
  {
    icon: Languages,
    title: "Langues parlées",
    value: "3",
    description: "Arabe, Français et Anglais"
  },
  {
    icon: Award,
    title: "Expertise",
    value: "Multi-domaines",
    description: "Logistique, rites et accompagnement spirituel"
  },
  {
    icon: BookOpen,
    title: "Formation",
    value: "Science religieuse",
    description: "Étudiant en science religieuse"
  }
];

export const WhyUs = ({ from = "#FFFFFF" }: { from?: string }) => {
  const { t } = useI18n();
  return (
    <section className="w-full py-14 md:py-20" style={{ background: `linear-gradient(to bottom, ${from}, #F7F5F1 320px)` }}>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-16 xl:px-24 2xl:px-0">
        <div className="w-full flex flex-col items-center justify-center gap-10">
          <SectionTitle
            label="Pourquoi nous ?"
            title="Notre expérience à votre service"
            text="Une équipe expérimentée et passionnée pour vous accompagner dans votre pèlerinage"
          />

          <div className="grid w-full grid-cols-2 gap-3 font-body sm:gap-5 lg:grid-cols-3">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="flex flex-col rounded-xl bg-white p-4 sm:p-6">
                  <Icon className="h-6 w-6 text-primary" />
                  <p className="mt-3 break-words font-display text-xl font-bold leading-tight text-ink sm:text-3xl"><bdi>{t(stat.value)}</bdi></p>
                  <h3 className="mt-1.5 text-sm font-semibold text-black sm:text-base">{t(stat.title)}</h3>
                  {stat.description && <p className="mt-0.5 text-sm text-stone-600">{t(stat.description)}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

