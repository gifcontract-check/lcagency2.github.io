import SectionHeader from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <SectionHeader
          title="Contactez-nous"
          subtitle="Une question, un projet ? N'hésitez pas à nous contacter. Notre équipe est là pour vous aider."
        />

        <div className="mt-12 grid max-w-6xl mx-auto gap-12 md:grid-cols-2">
            <div className="bg-card p-8 rounded-lg shadow-lg">
                <ContactForm />
            </div>

            <div className="space-y-8">
                <div>
                    <h3 className="font-headline text-2xl font-bold text-primary">Nos Coordonnées</h3>
                    <p className="text-muted-foreground mt-2">Retrouvez-nous ou contactez-nous directement via ces canaux.</p>
                </div>
                <div className="space-y-4">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                            <Mail className="h-6 w-6 text-accent"/>
                        </div>
                        <div>
                            <h4 className="font-semibold text-primary">Email</h4>
                            <a href="mailto:contact@visionweb.com" className="text-muted-foreground hover:text-accent">contact@visionweb.com</a>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                            <Phone className="h-6 w-6 text-accent"/>
                        </div>
                        <div>
                            <h4 className="font-semibold text-primary">Téléphone</h4>
                            <a href="tel:+33123456789" className="text-muted-foreground hover:text-accent">+33 1 23 45 67 89</a>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                            <MapPin className="h-6 w-6 text-accent"/>
                        </div>
                        <div>
                            <h4 className="font-semibold text-primary">Adresse</h4>
                            <p className="text-muted-foreground">123 Rue de la Toile, 75001 Paris, France</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
