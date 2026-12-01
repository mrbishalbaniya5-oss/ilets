'use client';

import * as React from 'react';
import { Check, Circle } from 'lucide-react';
import { evaluatePasswordStrength } from '@/features/auth/schemas/auth.schemas';
import { cn } from '@/lib/utils/cn';

interface PasswordStrengthMeterProps {
  password: string;
}

const SEGMENT_TONES: Record<number, string> = {
  1: 'bg-destructive',
  2: 'bg-warning',
  3: 'bg-info',
  4: 'bg-success',
};

const LABEL_TONES: Record<number, string> = {
  0: 'text-muted-foreground',
  1: 'text-destructive',
  2: 'text-warning',
  3: 'text-info',
  4: 'text-success',
};

export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const result = React.useMemo(() => evaluatePasswordStrength(password), [password]);

  const criteria = [
    { key: 'minLength', label: 'At least 8 characters', met: result.checks.minLength },
    { key: 'hasUppercase', label: 'Uppercase letter (A–Z)', met: result.checks.hasUppercase },
    { key: 'hasLowercase', label: 'Lowercase letter (a–z)', met: result.checks.hasLowercase },
    {
      key: 'hasNumberOrSymbol',
      label: 'Number or symbol (0–9, !@#...)',
      met: result.checks.hasNumberOrSymbol,
    },
  ] as const;

  return (
    <div className="space-y-2.5 pt-1" aria-live="polite">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Password strength</span>
        <span className={cn('font-semibold', LABEL_TONES[result.score])}>
          {result.label}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => {
          const active = result.score >= segment;
          return (
            <span
              key={segment}
              className={cn(
                'h-1.5 rounded-full transition-colors duration-150',
                active ? SEGMENT_TONES[result.score] : 'bg-secondary'
              )}
            />
          );
        })}
      </div>

      <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        {criteria.map((item) => (
          <li
            key={item.key}
            className={cn(
              'flex items-center gap-1.5 text-xs transition-colors',
              item.met ? 'text-success' : 'text-muted-foreground'
            )}
          >
            {item.met ? (
              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Circle className="h-3 w-3 shrink-0" aria-hidden="true" />
            )}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
