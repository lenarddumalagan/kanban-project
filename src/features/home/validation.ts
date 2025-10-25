import { z } from 'zod';

export const formSchema = z.object({
  label: z.string().min(1, 'This field is required.'),
});
