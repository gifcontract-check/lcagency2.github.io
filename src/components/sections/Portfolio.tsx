import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeader from "../SectionHeader";
import { Button } from "../ui/button";

const projects = [
  {
    title: "Projet Alpha",
    category: "Site Vitrine",
    image: "https://placehold.co/600x400.png",
    hint: "corporate website"
  },
  {
    title: "Projet Beta",
    category: "E-commerce",
    image: "https://placehold.co/600x400.png",
    hint: "online store"
  },
  {
    title: "Projet Gamma",
    category: "Refonte",
    image: "https://placehold.co/600x400.png",
    hint: "portfolio redesign"
  },
  {
    title: "Projet Delta",
    category: "Site Vitrine",
    image: "https://placehold.co/600x400.png",
    hint: "startup landing"
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader
          title="Nos Réalisations"
          subtitle="Découvrez quelques-uns des projets que nous avons eu le plaisir de réaliser pour nos clients."
        />
        <div className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {projects.map((project, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <CardContent className="p-0">
                        <Image
                          src={project.image}
                          alt={project.title}
                          width={600}
                          height={400}
                          className="h-auto w-full object-cover transition-transform duration-300 hover:scale-105"
                          data-ai-hint={project.hint}
                        />
                         <div className="p-4">
                            <h3 className="font-headline text-xl font-bold">{project.title}</h3>
                            <p className="text-sm text-muted-foreground">{project.category}</p>
                         </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
        <div className="mt-12 text-center">
            <Button asChild variant="outline">
                <Link href="/portfolio">Voir plus de projets</Link>
            </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
