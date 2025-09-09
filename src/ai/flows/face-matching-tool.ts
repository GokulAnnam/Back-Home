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
  matchResults: z.array(
    z.object({
      reportId: z.string().describe('The ID of the matching report.'),
      confidence: z.number().describe('The confidence level of the match (0-1).'),
    })
  ).describe('A list of matching reports and their confidence levels.'),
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

  Given a photo, you will compare the face in the photo to a database of missing people and pets, and return a list of possible matches with a confidence level for each match.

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
    const {output} = await prompt(input);
    return output!;
  }
);
