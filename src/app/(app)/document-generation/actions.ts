'use server';

import { generateDocumentFlow, type GenerateDocumentInput } from "@/ai/flows/generate-document";
import { z } from 'zod';

const generateDocumentSchema = z.object({
  templateName: z.string(),
  details: z.string().min(10, { message: "Les détails sont requis." }),
});

type State = {
  documentContent?: string;
  error?: string;
}

// Overload for reset action
export async function generateDocument(prevState: State, formData: FormData | { type: 'reset' }): Promise<State> {
  if (formData instanceof FormData) {
      const validatedFields = generateDocumentSchema.safeParse({
        templateName: formData.get('templateName'),
        details: formData.get('details'),
      });

      if (!validatedFields.success) {
        return {
          error: 'La validation a échoué.',
        };
      }

      try {
        const result = await generateDocumentFlow(validatedFields.data as GenerateDocumentInput);
        return { documentContent: result.documentContent };
      } catch (e) {
        console.error(e);
        return { error: 'Une erreur est survenue lors de la génération du document.' };
      }
  } else if (formData.type === 'reset') {
      return { documentContent: undefined, error: undefined };
  }
  return prevState;
}
