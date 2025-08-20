import Hero from "@/components/sections/Hero";
import Testimonials from "@/components/sections/Testimonials";
import WhyUs from "@/components/sections/WhyUs";
import Image from "next/image";
import { MonitorSmartphone, ShoppingCart, Replace, Wrench } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { ProposalForm } from "@/components/ProposalForm";

const services = [
  {
    icon: <MonitorSmartphone className="h-10 w-10 text-accent" />,
    title: "Création de Sites Vitrine",
    description: "Un site vitrine est votre carte de visite numérique. Nous créons des sites web esthétiques, modernes et optimisés pour le référencement (SEO) afin de présenter votre entreprise, vos services et vos valeurs. L'objectif est de capter l'attention de vos visiteurs et de les transformer en clients.",
    image: "https://placehold.co/1200x600.png",
    hint: "modern website",
  },
  {
    icon: <ShoppingCart className="h-10 w-10 text-accent" />,
    title: "Solutions E-commerce",
    description: "Lancez votre boutique en ligne avec une plateforme e-commerce robuste, sécurisée et simple à gérer. Nous intégrons des systèmes de paiement fiables, une gestion de catalogue intuitive et un design optimisé pour la conversion afin de booster vos ventes en ligne.",
    image: "https://placehold.co/1200x600.png",
    hint: "online shopping",
  },
  {
    icon: <Replace className="h-10 w-10 text-accent" />,
    title: "Refonte de Sites Web",
    description: "Votre site actuel a besoin d'un coup de jeune ? Nous procédons à une refonte complète ou partielle pour moderniser son design, améliorer l'expérience utilisateur (UX/UI), optimiser ses performances et le rendre entièrement responsive sur tous les appareils.",
    image: "https://placehold.co/1200x600.png",
    hint: "website redesign",
  },
  {
    icon: <Wrench className="h-10 w-10 text-accent" />,
    title: "Maintenance et Support",
    description: "Un site web a besoin d'une attention constante. Nos contrats de maintenance vous assurent tranquillité d'esprit : mises à jour de sécurité, sauvegardes régulières, optimisations des performances et support technique réactif pour que votre site reste toujours opérationnel.",
    image: "https://placehold.co/1200x600.png",
    hint: "server maintenance",
  },
];


export default function Home() {
  return (
    <>
      <Hero />
      <section id="services" className="bg-background">
        <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
          <SectionHeader
            title="Nos Services"
            subtitle="Des solutions web sur-mesure pour accompagner votre croissance."
          />

          <div className="mt-16 space-y-16">
            {services.map((service, index) => (
              <div key={index} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                <div className={index % 2 === 1 ? "md:order-last" : ""}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={1200}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint={service.hint}
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    {service.icon}
                    <h3 className="font-headline text-2xl font-bold text-primary">{service.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <WhyUs />
      <Testimonials />
       <section id="proposal" className="bg-background">
        <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
          <SectionHeader
            title="Donnez vie à votre projet"
            subtitle="Utilisez notre outil intelligent pour obtenir une première ébauche de la structure de votre site web. C'est simple, rapide et gratuit."
          />
          <div className="mt-12 max-w-7xl mx-auto">
            <ProposalForm />
          </div>
        </div>
      </section>
    </>
  );
}