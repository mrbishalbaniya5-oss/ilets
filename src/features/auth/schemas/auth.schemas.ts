import { z } from 'zod';

export const SUPPORTED_LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'zh', label: 'Chinese (Simplified)' },
  { value: 'hi', label: 'Hindi' },
  { value: 'ar', label: 'Arabic' },
  { value: 'vi', label: 'Vietnamese' },
] as const;

export const TARGET_BAND_OPTIONS = [
  5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0,
] as const;

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .max(254, 'Email address must be 254 characters or fewer.')
    .email('Enter a valid email address.'),
  password: z
    .string()
    .min(1, 'Password is required.')
    .max(128, 'Password is too long.'),
  rememberMe: z.boolean(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const passwordRequirementSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters long.')
  .max(128, 'Password must be 128 characters or fewer.')
  .regex(/[a-z]/, 'Include at least one lowercase letter.')
  .regex(/[A-Z]/, 'Include at least one uppercase letter.')
  .regex(/[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/, 'Include at least one number or symbol.');

export const registerSchema = z
  .object({
    displayName: z
      .string()
      .trim()
      .min(2, 'Full name must be at least 2 characters.')
      .max(100, 'Full name must be 100 characters or fewer.'),
    email: z
      .string()
      .trim()
      .min(1, 'Email address is required.')
      .max(254, 'Email address must be 254 characters or fewer.')
      .email('Enter a valid email address.'),
    password: passwordRequirementSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: 'Please acknowledge the Terms of Service and Privacy Policy to continue.',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .max(254, 'Email address must be 254 characters or fewer.')
    .email('Enter a valid email address.'),
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export const profileUpdateSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, 'Display name is required.')
    .max(100, 'Display name must be 100 characters or fewer.'),
  examType: z.enum(['academic', 'general']).nullable(),
  targetBand: z
    .number()
    .min(4.0, 'Minimum target band is 4.0.')
    .max(9.0, 'Maximum target band is 9.0.')
    .refine((value) => Math.round(value * 2) === value * 2, {
      message: 'Target band must be in 0.5 increments.',
    })
    .nullable(),
  preferredLanguage: z
    .string()
    .trim()
    .min(2, 'Select a preferred language.')
    .max(35, 'Preferred language code is too long.'),
  timezone: z
    .string()
    .trim()
    .min(1, 'Timezone is required.')
    .max(64, 'Timezone identifier must be 64 characters or fewer.'),
});

export type ProfileUpdateFormValues = z.infer<typeof profileUpdateSchema>;

export type PasswordStrengthLevel = 'empty' | 'weak' | 'fair' | 'good' | 'strong';

export interface PasswordStrengthResult {
  score: 0 | 1 | 2 | 3 | 4;
  level: PasswordStrengthLevel;
  label: string;
  checks: {
    minLength: boolean;
    hasLowercase: boolean;
    hasUppercase: boolean;
    hasNumberOrSymbol: boolean;
  };
}

export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
  const checks = {
    minLength: password.length >= 8,
    hasLowercase: /[a-z]/.test(password),
    hasUppercase: /[A-Z]/.test(password),
    hasNumberOrSymbol: /[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password),
  };

  if (!password) {
    return { score: 0, level: 'empty', label: 'Enter a password', checks };
  }

  const passedCount = Object.values(checks).filter(Boolean).length;
  const bonusLong = password.length >= 12 ? 1 : 0;
  const rawScore = Math.min(4, Math.max(1, passedCount + (passedCount === 4 ? bonusLong : 0) - (passedCount < 3 ? 0 : 0)));

  if (passedCount <= 1) {
    return { score: 1, level: 'weak', label: 'Weak', checks };
  }
  if (passedCount === 2) {
    return { score: 2, level: 'fair', label: 'Fair', checks };
  }
  if (passedCount === 3 || (passedCount === 4 && password.length < 10)) {
    return { score: 3, level: 'good', label: 'Good', checks };
  }
  return {
    score: rawScore === 4 ? 4 : 3,
    level: 'strong',
    label: 'Strong',
    checks,
  };
}
