import { z } from 'zod';
import { formSchema } from './validation';

export type FormValues = z.infer<typeof formSchema>;
