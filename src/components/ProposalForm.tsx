"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSuggestion } from "@/app/actions/suggest";
import type { SuggestProjectStructureOutput } from "@/ai/flows/suggest-project-structure";
import { Lightbulb, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

const formSchema = z.object({
  industry: z.string().min(3, "Veuillez décrire votre secteur d'activité."),
  keyProductsServices: z.string().min(10, "Veuillez décrire vos produits ou services clés."),
  goals: z.string().min(10, "Veuillez décrire les objectifs de votre site web."),
});

export function ProposalForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestProjectStructureOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      industry: "",
      keyProductsServices: "",
      goals: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);
    setResult(null);

    const response = await getSuggestion(values);

    if (response.error) {
      setError(response.error);
    } else if (response.data) {
      setResult(response.data);
    }
    
    setLoading(false);
  }

  return (
    <div className="grid gap-12 md:grid-cols-2">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Décrivez votre projet</CardTitle>
          <CardDescription>
            Remplissez ce formulaire pour obtenir une suggestion de structure de site web générée par IA.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="industry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Votre secteur d'activité</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: Restauration, conseil, artisanat..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="keyProductsServices"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vos produits/services clés</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Ex: Vente de vêtements, services de comptabilité..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="goals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Objectifs de votre site web</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Ex: Trouver de nouveaux clients, vendre en ligne, présenter mon portfolio..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Génération en cours...
                  </>
                ) : (
                  "Obtenir ma suggestion"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center">
        {loading && (
            <div className="text-center">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">Notre IA réfléchit à la meilleure structure pour vous...</p>
            </div>
        )}
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Erreur</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {result && (
          <Card className="w-full bg-primary/5">
             <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Lightbulb className="text-accent" />
                    Proposition de Structure
                </CardTitle>
                <CardDescription>Voici une suggestion de pages et de structure pour votre futur site web.</CardDescription>
             </CardHeader>
             <CardContent>
                <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap font-body">
                    {result.websiteStructureSuggestion}
                </div>
             </CardContent>
          </Card>
        )}
         {!loading && !error && !result && (
            <div className="text-center p-8 border-2 border-dashed rounded-lg">
                <Lightbulb className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Votre proposition personnalisée apparaîtra ici.</p>
            </div>
         )}
      </div>
    </div>
  );
}
