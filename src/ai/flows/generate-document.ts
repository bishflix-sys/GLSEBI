'use server';
/**
 * @fileOverview Generates document content based on a template and user-provided details.
 *
 * - generateDocumentFlow - A function that handles document generation.
 * - GenerateDocumentInput - The input type for the generateDocument function.
 * - GenerateDocumentOutput - The return type for the generateDocument function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateDocumentInputSchema = z.object({
  templateName: z.string().describe("The name of the document template to use."),
  details: z.string().describe("The specific details to be included in the document."),
});
export type GenerateDocumentInput = z.infer<typeof GenerateDocumentInputSchema>;

const GenerateDocumentOutputSchema = z.object({
  documentContent: z.string().describe("The full content of the generated document."),
});
export type GenerateDocumentOutput = z.infer<typeof GenerateDocumentOutputSchema>;

export async function generateDocumentFlow(input: GenerateDocumentInput): Promise<GenerateDocumentOutput> {
  const prompt = ai.definePrompt({
    name: 'generateDocumentPrompt',
    input: { schema: GenerateDocumentInputSchema },
    output: { schema: GenerateDocumentOutputSchema },
    prompt: `Vous êtes un assistant de rédaction pour une municipalité française. Votre tâche est de générer le contenu d'un document officiel basé sur un modèle et des détails fournis.

Modèle de document : {{{templateName}}}

Détails à inclure :
{{{details}}}

Instructions :
1. Rédigez le contenu complet du document en utilisant un ton formel et professionnel.
2. Intégrez les détails fournis de manière cohérente et naturelle dans le document.
3. Assurez-vous que le document est prêt à être utilisé. Ne retournez que le contenu brut du document, sans en-têtes ou pieds de page superflus.
4. Le document doit être en français.

Générez maintenant le contenu du document.`,
  });

  const { output } = await prompt(input);
  return output!;
}
