import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  MonitorSmartphone,
  ShoppingCart,
  Replace,
  Wrench,
} from "lucide-react";
import SectionHeader from "../SectionHeader";

const services = [
  {
    icon: <MonitorSmartphone className="h-10 w-10 text-accent" />,
    title: "Sites Vitrine",
    description:
      "Des sites élégants et professionnels pour présenter votre activité et attirer de nouveaux clients.",
  },
  {
    icon: <ShoppingCart className="h-10 w-10 text-accent" />,
    title: "E-commerce",
    description:
      "Des boutiques en ligne performantes et sécurisées pour vendre vos produits 24h/24 et 7j/7.",
  },
  {
    icon: <Replace className="h-10 w-10 text-accent" />,
    title: "Refonte de Site",
    description:
      "Modernisez votre site existant pour améliorer l'expérience utilisateur, le design et le référencement.",
  },
  {
    icon: <Wrench className="h-10 w-10 text-accent" />,
    title: "Maintenance & Support",
    description:
      "Des forfaits de maintenance pour assurer la sécurité, les mises à jour et la performance de votre site.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader
          title="Nos Services"
          subtitle="Nous offrons une gamme complète de services pour répondre à tous vos besoins numériques."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index} className="text-center transition-transform hover:scale-105 hover:shadow-lg hover:shadow-accent/10 border-border hover:border-accent/50">
              <CardHeader className="items-center">
                {service.icon}
                <CardTitle className="font-headline pt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
