import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";

const teamMembers = [
    { name: "Alice Durand", role: "Fondatrice & Développeuse Full-Stack", avatar: "https://placehold.co/400x400.png", hint: "woman smiling" },
    { name: "Bruno Petit", role: "Designer UX/UI", avatar: "https://placehold.co/400x400.png", hint: "man glasses" },
    { name: "Carla Moreau", role: "Cheffe de Projet", avatar: "https://placehold.co/400x400.png", hint: "business woman" },
]

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <SectionHeader
          title="À Propos de Vision Web"
          subtitle="Nous sommes une agence passionnée par le web et dédiée à la réussite de nos clients."
        />
        
        <div className="mt-12 grid max-w-5xl mx-auto items-center gap-8 md:grid-cols-2 md:gap-12">
            <div className="space-y-4">
                <h3 className="font-headline text-2xl font-bold text-primary">Notre Histoire</h3>
                <p className="text-muted-foreground">
                    Fondée en 2020, Vision Web est née d'une ambition simple : rendre la création de sites web professionnels accessible à tous, des PME aux entrepreneurs indépendants. Nous croyons qu'une présence en ligne de qualité est un levier de croissance essentiel.
                </p>
                <h3 className="font-headline text-2xl font-bold text-primary mt-6">Notre Mission</h3>
                <p className="text-muted-foreground">
                    Notre mission est de concevoir des expériences numériques qui allient esthétique, fonctionnalité et performance. Nous travaillons en étroite collaboration avec nos clients pour comprendre leurs besoins et créer des solutions sur-mesure qui génèrent des résultats concrets.
                </p>
            </div>
            <div>
                <Image 
                    src="https://placehold.co/800x600.png"
                    alt="L'équipe de Vision Web en réunion"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="team brainstorming"
                />
            </div>
        </div>

        <div className="mt-24">
             <SectionHeader
                title="Notre Équipe"
                subtitle="Des experts passionnés à votre service."
            />
            <div className="mt-12 grid gap-8 md:grid-cols-3">
                {teamMembers.map((member, index) => (
                    <Card key={index} className="text-center">
                        <CardContent className="p-6">
                            <Image
                                src={member.avatar}
                                alt={member.name}
                                width={120}
                                height={120}
                                className="mx-auto mb-4 rounded-full"
                                data-ai-hint={member.hint}
                            />
                            <h4 className="font-headline text-lg font-bold text-primary">{member.name}</h4>
                            <p className="text-sm text-accent">{member.role}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
