import Link from "next/link";
import { Linkedin, Twitter, Instagram } from "lucide-react";
import Logo from "../Logo";
import { Button } from "../ui/button";

const Footer = () => {
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Créons ensemble votre vitrine numérique du futur.
            </p>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold text-primary">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/services" className="text-sm hover:text-accent">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-sm hover:text-accent">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm hover:text-accent">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-accent">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold text-primary">
              Suivez-nous
            </h3>
            <div className="mt-4 flex space-x-4">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Twitter">
                  <Twitter className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Instagram">
                  <Instagram className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Vision Web. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
