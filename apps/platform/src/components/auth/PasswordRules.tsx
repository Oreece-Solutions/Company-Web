import { Check, Circle } from 'lucide-react';
import { cn } from '@company-web/shared/utils';

// Same rules as the Supabase project setting (minimum 12 characters, letters and digits).
const rules = [
  { label: 'At least 12 characters', test: (v: string) => v.length >= 12 },
  { label: 'Upper and lower case letters', test: (v: string) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
  { label: 'At least one number', test: (v: string) => /\d/.test(v) },
];

export function passwordProblem(v: string): string | null {
  const failed = rules.find((r) => !r.test(v));
  return failed ? `Password needs: ${failed.label.toLowerCase()}.` : null;
}

export function PasswordRules({ value }: { value: string }) {
  return (
    <ul className="space-y-1 pt-1 text-xs">
      {rules.map((r) => {
        const ok = r.test(value);
        return (
          <li key={r.label} className={cn('flex items-center gap-2', ok ? 'text-success' : 'text-muted-foreground')}>
            {ok ? <Check className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
            {r.label}
          </li>
        );
      })}
    </ul>
  );
}
