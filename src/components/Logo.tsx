import Link from "next/link";
import { Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <Rocket className="h-6 w-6 text-accent" />
      <span className="font-headline text-2xl font-bold text-foreground">
        Vision Web
      </span>
    </Link>
  );
};

export default Logo;
