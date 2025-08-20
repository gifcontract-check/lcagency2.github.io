import Link from "next/link";
import { Mail } from "lucide-react";
import Logo from "../Logo";
import SectionHeader from "../SectionHeader";

const Footer = () => {
  return (
    <footer className="bg-background border-t">
       <div id="contact" className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <SectionHeader
          title="Contactez-nous"
          subtitle="Une question, un projet ? N'hésitez pas à nous contacter. Mon équipe et moi sommes là pour vous aider."
        />

        <div className="mt-12 max-w-3xl mx-auto text-center">
            <div className="bg-card p-8 rounded-lg border space-y-6">
                <div>
                    <h3 className="font-headline text-2xl font-bold text-foreground">Prêt à commencer ?</h3>
                    <p className="text-muted-foreground mt-2">Contactez-moi directement par e-mail pour discuter de votre projet et donner vie à vos idées.</p>
                </div>
                <div className="flex items-center justify-center gap-4">
                    <Mail className="h-6 w-6 text-accent"/>
                    <a href="mailto:flex.bnb88@gmail.com" className="text-xl font-mono text-foreground hover:text-accent">flex.bnb88@gmail.com</a>
                </div>
                 <div className="mt-8 pt-6 border-t border-border/50">
                     <Logo />
                 </div>
            </div>
        </div>
      </div>
      <div className="bg-card">
        <div className="container mx-auto px-4 py-8 md:px-6 border-t">
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Vision Web. Tous droits réservés.</p>
             <ul className="flex gap-4">
              <li>
                <Link href="/#services" className="text-sm hover:text-accent">
                  Services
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
