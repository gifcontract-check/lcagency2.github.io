"use server";

import { suggestProjectStructure, SuggestProjectStructureInput } from "@/ai/flows/suggest-project-structure";
import { z } from "zod";

const SuggestProjectStructureSchema = z.object({
  industry: z.string(),
  keyProductsServices: z.string(),
  goals: z.string(),
});

export async function getSuggestion(input: SuggestProjectStructureInput) {
    const parsed = SuggestProjectStructureSchema.safeParse(input);
    if (!parsed.success) {
        return { error: "Invalid input." };
    }

    try {
        const result = await suggestProjectStructure(parsed.data);
        return { data: result };
    } catch (error) {
        console.error(error);
        return { error: "An error occurred while generating the suggestion." };
    }
}
