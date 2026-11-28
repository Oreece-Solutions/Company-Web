import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button, Input, Label } from '@company-web/shared/ui';
import { Eye, EyeOff, Loader2, MailCheck } from 'lucide-react';
import { AuthShell } from '@/components/auth/AuthShell';
import { MfaCodeForm } from '@/components/auth/MfaCodeForm';

type Step = 'signin' | 'forgot' | 'sent';

// Sign-in only: accounts are created by an admin (Supabase invite), never by the public.
export default function AuthPage() {
  const navigate = useNavigate();
  const { user, aal, needsMfa, signIn, sendPasswordReset, signOut, refreshAal } = useAuth();
  const [step, setStep] = useState<Step>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fully signed in (password, plus 2-step when it is turned on): go to the app.
  useEffect(() => {
    if (user && aal && !needsMfa) navigate('/', { replace: true });
  }, [user, aal, needsMfa, navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error: err } = await signIn(email.trim(), password);
    setBusy(false);
    if (err) {
      // One message for wrong email or wrong password, so the page never reveals which accounts exist.
      setError(err.message.toLowerCase().includes('invalid') ? 'Email or password is incorrect.' : err.message);
      return;
    }
    setPassword('');
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error: err } = await sendPasswordReset(email.trim());
    setBusy(false);
    if (err && !err.message.toLowerCase().includes('rate')) { setError(err.message); return; }
    if (err) { setError('Too many requests. Wait a minute and try again.'); return; }
    setStep('sent');
  };

  if (user && needsMfa) {
    return (
      <AuthShell title="2-step verification" subtitle={`Signed in as ${user.email}. Enter the code from your authenticator app.`}>
        <MfaCodeForm onVerified={() => refreshAal()} onCancel={() => signOut()} />
      </AuthShell>
    );
  }

  if (step === 'sent') {
    return (
      <AuthShell title="check your email">
        <div className="space-y-6">
          <div className="flex gap-3 rounded-xl bg-muted p-4 text-sm">
            <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p>If <b>{email}</b> has an Oreece HQ account, a link to set a new password is on its way. The link works once and expires in 1 hour.</p>
          </div>
          <Button variant="outline" className="h-11 w-full" onClick={() => { setStep('signin'); setError(null); }}>Back to sign in</Button>
        </div>
      </AuthShell>
    );
  }

  if (step === 'forgot') {
    return (
      <AuthShell title="reset your password" subtitle="Enter your work email and we'll send you a secure link.">
        <form onSubmit={handleForgot} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="reset-email">Work email</Label>
            <Input id="reset-email" type="email" autoComplete="email" className="h-11" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={busy} autoFocus />
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="h-11 w-full" disabled={busy}>
            {busy ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending…</> : 'Send reset link'}
          </Button>
          <button type="button" onClick={() => { setStep('signin'); setError(null); }} className="w-full text-sm text-muted-foreground hover:text-foreground">
            Back to sign in
          </button>
        </form>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="sign in" subtitle="Welcome back. Sign in with your Oreece work account.">
      <form onSubmit={handleSignIn} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="login-email">Work email</Label>
          <Input id="login-email" type="email" autoComplete="username" placeholder="name@oreece.co.nz" className="h-11" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={busy} autoFocus />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Password</Label>
            <button type="button" onClick={() => { setStep('forgot'); setError(null); }} className="text-sm font-medium text-primary hover:underline">
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <Input id="login-password" type={show ? 'text' : 'password'} autoComplete="current-password" className="h-11 pr-11" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={busy} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-foreground">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="h-11 w-full" disabled={busy}>
          {busy ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Signing in…</> : 'Sign in'}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          No account? Access is by invitation. Ask your Oreece admin.
        </p>
      </form>
    </AuthShell>
  );
}
