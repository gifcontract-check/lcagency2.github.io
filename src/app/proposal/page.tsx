import SectionHeader from "@/components/SectionHeader";
import { ProposalForm } from "@/components/ProposalForm";

export default function ProposalPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <SectionHeader
          title="Donnez vie à votre projet"
          subtitle="Utilisez notre outil intelligent pour obtenir une première ébauche de la structure de votre site web. C'est simple, rapide et gratuit."
        />
        <div className="mt-12 max-w-7xl mx-auto">
          <ProposalForm />
        </div>
      </div>
    </div>
  );
}
