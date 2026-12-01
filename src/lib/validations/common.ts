import { z } from 'zod';

export const foundationCheckSchema = z.object({
  targetBand: z
    .string()
    .trim()
    .min(1, 'Enter a target band or study goal.')
    .max(80, 'Keep your goal under 80 characters.'),
  studyNotes: z
    .string()
    .trim()
    .max(300, 'Notes must be 300 characters or fewer.')
    .optional(),
});

export type FoundationCheckInput = z.infer<typeof foundationCheckSchema>;
