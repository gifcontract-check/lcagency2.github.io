import Link from "next/link";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative flex h-[calc(100vh-80px)] min-h-[500px] w-full items-center justify-center bg-background py-12 md:py-24 lg:py-32">
       <div className="absolute inset-0 bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
       <div className="container relative z-10 mx-auto px-4 text-center md:px-6">
        <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="font-headline text-4xl font-extrabold tracking-tighter text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Créons votre <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">vitrine numérique</span> du futur.
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
            Vision Web transforme vos idées en sites web performants, esthétiques et sur-mesure. Donnez vie à votre présence en ligne.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="font-headline">
                <Link href="/#services">Découvrir nos services</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-headline">
                <Link href="/#contact">Commencer</Link>
            </Button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
