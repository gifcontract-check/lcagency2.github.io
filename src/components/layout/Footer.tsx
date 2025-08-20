import Link from "next/link";
import { Mail } from "lucide-react";
import Logo from "../Logo";
import SectionHeader from "../SectionHeader";
import { ContactForm } from "../ContactForm";

const Footer = () => {
  return (
    <footer className="bg-card text-card-foreground border-t">
       <div id="contact" className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <SectionHeader
          title="Contactez-nous"
          subtitle="Une question, un projet ? N'hésitez pas à nous contacter. Notre équipe est là pour vous aider."
        />

        <div className="mt-12 grid max-w-6xl mx-auto gap-12 md:grid-cols-2">
            <div className="bg-card p-8 rounded-lg shadow-lg border">
                <ContactForm />
            </div>

            <div className="space-y-8">
                <div>
                    <h3 className="font-headline text-2xl font-bold text-primary">Nos Coordonnées</h3>
                    <p className="text-muted-foreground mt-2">Contactez-nous directement via cet email.</p>
                </div>
                <div className="space-y-4">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                            <Mail className="h-6 w-6 text-accent"/>
                        </div>
                        <div>
                            <h4 className="font-semibold text-primary">Email</h4>
                            <a href="mailto:flex.bnb88@gmail.com" className="text-muted-foreground hover:text-accent">flex.bnb88@gmail.com</a>
                        </div>
                    </div>
                </div>
                 <div className="mt-8">
                     <Logo />
                 </div>
            </div>
        </div>
      </div>
      <div className="bg-background">
        <div className="container mx-auto px-4 py-8 md:px-6 border-t">
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Vision Web. Tous droits réservés.</p>
             <ul className="flex gap-4">
              <li>
                <Link href="/services" className="text-sm hover:text-accent">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm hover:text-accent">
                  À propos
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
