import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeader from "@/components/SectionHeader";

const projects = [
  { title: "Projet Alpha", category: "Site Vitrine", image: "https://placehold.co/600x400.png", hint: "corporate website" },
  { title: "Projet Beta", category: "E-commerce", image: "https://placehold.co/600x400.png", hint: "online store" },
  { title: "Projet Gamma", category: "Refonte", image: "https://placehold.co/600x400.png", hint: "portfolio redesign" },
  { title: "Projet Delta", category: "Site Vitrine", image: "https://placehold.co/600x400.png", hint: "startup landing" },
  { title: "Projet Epsilon", category: "E-commerce", image: "https://placehold.co/600x400.png", hint: "fashion boutique" },
  { title: "Projet Zeta", category: "Site Vitrine", image: "https://placehold.co/600x400.png", hint: "restaurant page" },
  { title: "Projet Eta", category: "Application Web", image: "https://placehold.co/600x400.png", hint: "dashboard ui" },
  { title: "Projet Theta", category: "Refonte", image: "https://placehold.co/600x400.png", hint: "agency website" },
];

export default function PortfolioPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <SectionHeader
          title="Nos Réalisations"
          subtitle="Explorez une sélection de nos projets et découvrez comment nous avons aidé nos clients à atteindre leurs objectifs."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden transition-transform hover:scale-105 hover:shadow-xl">
              <CardContent className="p-0">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                  data-ai-hint={project.hint}
                />
                <div className="p-6">
                  <h3 className="font-headline text-xl font-bold text-primary">{project.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{project.category}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
