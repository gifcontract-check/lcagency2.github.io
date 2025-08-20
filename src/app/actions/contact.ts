"use server";

import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
  email: z.string().email("L'adresse e-mail n'est pas valide."),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères."),
});

export async function submitContactForm(values: z.infer<typeof contactFormSchema>) {
    const parsed = contactFormSchema.safeParse(values);

    if (!parsed.success) {
        return { success: false, error: "Invalid input." };
    }

    try {
        // C'est ici que vous intégreriez la logique d'envoi d'e-mail
        // Par exemple, avec un service comme Resend, Nodemailer, etc.
        console.log("Nouveau message reçu:", parsed.data);
        
        return { success: true };
    } catch (error) {
        console.error("Erreur lors de la soumission du formulaire:", error);
        return { success: false, error: "Une erreur est survenue lors de l'envoi du message." };
    }
}
