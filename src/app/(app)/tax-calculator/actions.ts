'use server';

import { taxCalculationGuidance, type TaxCalculationGuidanceInput, type TaxCalculationGuidanceOutput } from "@/ai/flows/tax-calculation-guidance";
import { z } from "zod";

const taxCalculatorSchema = z.object({
  taxCriteria: z.string().min(10, { message: "Les critères fiscaux sont requis et doivent être détaillés." }),
  financialData: z.string().min(10, { message: "Les données financières sont requises." }),
  localParticularities: z.string().optional(),
  discountsCredits: z.string().optional(),
});

type State = {
  message?: string;
  errors?: {
    taxCriteria?: string[];
    financialData?: string[];
    localParticularities?: string[];
    discountsCredits?: string[];
  };
  result?: TaxCalculationGuidanceOutput;
}

export async function calculateTax(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = taxCalculatorSchema.safeParse({
    taxCriteria: formData.get('taxCriteria'),
    financialData: formData.get('financialData'),
    localParticularities: formData.get('localParticularities'),
    discountsCredits: formData.get('discountsCredits'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'La validation a échoué. Veuillez vérifier les champs.',
    };
  }

  try {
    const result = await taxCalculationGuidance(validatedFields.data as TaxCalculationGuidanceInput);
    return {
      message: 'Calcul des impôts réussi.',
      result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Une erreur est survenue lors du calcul des impôts.',
    };
  }
}
