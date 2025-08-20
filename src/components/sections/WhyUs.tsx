import { Award, Palette, Users, TrendingUp } from "lucide-react";
import SectionHeader from "../SectionHeader";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: <Award className="h-8 w-8 text-accent" />,
    title: "Expertise Technique",
    description: "Nous maîtrisons les dernières technologies pour des sites web performants et modernes.",
  },
  {
    icon: <Palette className="h-8 w-8 text-accent" />,
    title: "Design Sur-Mesure",
    description: "Chaque site est unique, conçu pour refléter votre identité de marque et séduire votre audience.",
  },
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    title: "Accompagnement Client",
    description: "Nous sommes à votre écoute à chaque étape, de la conception à la mise en ligne et au-delà.",
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-accent" />,
    title: "Orienté Résultats",
    description: "Nos sites sont optimisés pour le référencement (SEO) afin de maximiser votre visibilité.",
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader
          title="Pourquoi Nous Choisir ?"
          subtitle="Notre engagement : transformer votre vision en une réalité numérique exceptionnelle."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
             <div key={index} className="flex flex-col items-center text-center p-4">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    {feature.icon}
                </div>
                <h3 className="font-headline text-xl font-bold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
