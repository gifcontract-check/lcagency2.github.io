import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  className?: string;
}

const SectionHeader = ({ title, subtitle, className }: SectionHeaderProps) => {
  return (
    <div className={cn("text-center space-y-2", className)}>
      <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
        {subtitle}
      </p>
    </div>
  );
};

export default SectionHeader;
