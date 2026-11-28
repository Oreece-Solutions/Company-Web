import { useEffect, useState } from 'react';
import { supabase } from '@company-web/shared/data-access';
import { Button, InputOTP, InputOTPGroup, InputOTPSlot } from '@company-web/shared/ui';
import { Loader2 } from 'lucide-react';

// Asks for the 6-digit code from the person's authenticator app and upgrades the
// session to 2-step (aal2). Calls onVerified when done.
export function MfaCodeForm({ onVerified, onCancel }: { onVerified: () => void; onCancel?: () => void }) {
  const [factorId, setFactorId] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.mfa.listFactors().then(({ data, error: e }) => {
      if (e) { setError(e.message); return; }
      const totp = data?.totp?.find((f) => f.status === 'verified');
      if (totp) setFactorId(totp.id);
      else setError('No authenticator app is set up for this account.');
    });
  }, []);

  const verify = async (value: string) => {
    if (!factorId || value.length !== 6) return;
    setBusy(true);
    setError(null);
    const { error: e } = await supabase.auth.mfa.challengeAndVerify({ factorId, code: value });
    setBusy(false);
    if (e) {
      setError(e.message.toLowerCase().includes('invalid') ? 'That code is not right. Check your app and try again.' : e.message);
      setCode('');
      return;
    }
    onVerified();
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); verify(code); }} className="space-y-5">
      <div className="space-y-2">
        <p className="text-sm font-medium">6-digit code</p>
        <InputOTP
          maxLength={6}
          value={code}
          onChange={(v) => { setCode(v); if (v.length === 6) verify(v); }}
          disabled={busy || !factorId}
          autoFocus
          inputMode="numeric"
          autoComplete="one-time-code"
        >
          <InputOTPGroup>
            {[0, 1, 2, 3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} className="h-12 w-11 text-lg" />)}
          </InputOTPGroup>
        </InputOTP>
        <p className="text-xs text-muted-foreground">Open Google Authenticator, Microsoft Authenticator or 1Password and enter the code for Oreece HQ.</p>
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button type="submit" className="h-11 w-full" disabled={busy || code.length !== 6}>
        {busy ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Checking…</> : 'Verify'}
      </Button>
      {onCancel && (
        <button type="button" onClick={onCancel} className="w-full text-sm text-muted-foreground hover:text-foreground">
          Use a different account
        </button>
      )}
    </form>
  );
}
