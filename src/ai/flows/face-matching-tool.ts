'use server';

/**
 * @fileOverview An AI agent to match uploaded photos with existing reports of missing people/pets.
 *
 * - matchFace - A function that handles the face matching process.
 * - MatchFaceInput - The input type for the matchFace function.
 * - MatchFaceOutput - The return type for the matchFace function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchFaceInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a person or pet, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type MatchFaceInput = z.infer<typeof MatchFaceInputSchema>;

const MatchFaceOutputSchema = z.object({
  message: z.string().describe("A message indicating whether a match was found.")
});
export type MatchFaceOutput = z.infer<typeof MatchFaceOutputSchema>;

export async function matchFace(input: MatchFaceInput): Promise<MatchFaceOutput> {
  return matchFaceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchFacePrompt',
  input: {schema: MatchFaceInputSchema},
  output: {schema: MatchFaceOutputSchema},
  prompt: `You are an AI assistant that specializes in matching faces in uploaded photos with existing reports of missing people and pets.

  For this prototype, you will not perform a real match. Instead, you will return a fixed response.

  If you receive a photo, return the message: "Match not found. This person does not match any missing persons on file."

  Photo: {{media url=photoDataUri}}
  `,
});

const matchFaceFlow = ai.defineFlow(
  {
    name: 'matchFaceFlow',
    inputSchema: MatchFaceInputSchema,
    outputSchema: MatchFaceOutputSchema,
  },
  async input => {
    // For the prototype, we will return a hardcoded response.
    // The prompt is defined but we will bypass the LLM call for this simplified version.
    return {
        message: "Match not found. This person does not match any missing persons on file."
    };
  }
);
