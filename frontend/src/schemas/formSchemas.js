import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(15, 'Please write at least 15 characters'),
});

export const projectSchema = z.object({
  title: z.string().min(4, 'Title is required'),
  field: z.string().min(2, 'Development field is required'),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  participationType: z.enum(['Individual', 'Team', 'Both']),
  isPaid: z.boolean(),
  deadline: z.string().min(1, 'Deadline is required'),
  description: z.string().min(25, 'Provide a clear project description'),
});

export const submissionSchema = z.object({
  repoUrl: z.string().url('Must be a valid repository URL'),
  demoUrl: z.string().url('Must be a valid demo URL').optional().or(z.literal('')),
  summary: z.string().min(15, 'Summary must be at least 15 characters'),
});
