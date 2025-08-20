import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import SectionHeader from "../SectionHeader";

const testimonials = [
  {
    name: "Jeanne Dupont",
    company: "Artisan Fleuriste",
    quote:
      "Vision Web a su capter l'essence de mon univers et le retranscrire dans un site magnifique. Mes ventes en ligne ont décollé !",
    avatar: "https://placehold.co/100x100.png",
    hint: "woman portrait"
  },
  {
    name: "Paul Martin",
    company: "Consultant Indépendant",
    quote:
      "Le professionnalisme et la réactivité de l'équipe sont exemplaires. Mon site vitrine est parfait pour mon activité.",
    avatar: "https://placehold.co/100x100.png",
    hint: "man portrait"
  },
  {
    name: "Sophie Lefèvre",
    company: "Gérante de PME",
    quote:
      "Un grand merci pour la refonte de notre site e-commerce. Le processus a été fluide et le résultat dépasse nos attentes.",
    avatar: "https://placehold.co/100x100.png",
    hint: "business woman"
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader
          title="Ce que disent nos clients"
          subtitle="La satisfaction de nos clients est notre plus grande récompense."
        />
        <div className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card>
                      <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          width={80}
                          height={80}
                          className="mb-4 rounded-full"
                          data-ai-hint={testimonial.hint}
                        />
                        <p className="text-lg italic text-muted-foreground">
                          &ldquo;{testimonial.quote}&rdquo;
                        </p>
                        <div className="mt-4 font-bold text-primary">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.company}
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
      </div>
    </section>
  );
};

export default Testimonials;
