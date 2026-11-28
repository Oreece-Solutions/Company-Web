import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@company-web/shared/data-access';
import { useAuth } from '@/contexts/AuthContext';
import { Button, Input, Label } from '@company-web/shared/ui';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { AuthShell } from '@/components/auth/AuthShell';
import { MfaCodeForm } from '@/components/auth/MfaCodeForm';
import { PasswordRules, passwordProblem } from '@/components/auth/PasswordRules';

// Opened from the "reset password" or invitation email. Supabase signs the person in from
// the link in the address bar; they then choose a new password here.
export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const { user, isLoading, needsMfa, refreshAal } = useAuth();
  const [waited, setWaited] = useState(false);
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setWaited(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const problem = passwordProblem(pw) ?? (pw !== pw2 ? 'The two passwords do not match.' : null);
    if (problem) { setError(problem); return; }
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (err) { setError(err.message); return; }
    toast.success('Password saved. You are signed in.');
    navigate('/', { replace: true });
  };

  if (!user) {
    if (isLoading || !waited) {
      return <AuthShell title="one moment"><Loader2 className="h-6 w-6 animate-spin text-primary" /></AuthShell>;
    }
    return (
      <AuthShell title="link expired" subtitle="This password link has already been used or is more than an hour old.">
        <Button className="h-11 w-full" onClick={() => navigate('/auth')}>Request a new link</Button>
      </AuthShell>
    );
  }

  if (needsMfa) {
    return (
      <AuthShell title="2-step verification" subtitle="Enter the code from your authenticator app before changing your password.">
        <MfaCodeForm onVerified={() => refreshAal()} />
      </AuthShell>
    );
  }

  return (
    <AuthShell title="choose a new password" subtitle={`For ${user.email}`}>
      <form onSubmit={submit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="new-password">New password</Label>
          <Input id="new-password" type="password" autoComplete="new-password" className="h-11" value={pw} onChange={(e) => setPw(e.target.value)} required disabled={busy} autoFocus />
          <PasswordRules value={pw} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-password-2">Type it again</Label>
          <Input id="new-password-2" type="password" autoComplete="new-password" className="h-11" value={pw2} onChange={(e) => setPw2(e.target.value)} required disabled={busy} />
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="h-11 w-full" disabled={busy}>
          {busy ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving…</> : 'Save password and continue'}
        </Button>
      </form>
    </AuthShell>
  );
}
