import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@company-web/shared/data-access';
import { useAuth } from '@/contexts/AuthContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, Input, InputOTP, InputOTPGroup, InputOTPSlot, Label } from '@company-web/shared/ui';
import { KeyRound, Loader2, LogOut, ShieldCheck, ShieldAlert, Smartphone } from 'lucide-react';
import { toast } from 'sonner';
import { PasswordRules, passwordProblem } from '@/components/auth/PasswordRules';

type Factor = { id: string; friendly_name?: string; status: string; created_at: string };

// Each person manages their own sign-in security here: 2-step verification,
// password, and signing out other devices.
export default function AccountPage() {
  const { user, roles, refreshAal, signOut } = useAuth();
  const [factors, setFactors] = useState<Factor[] | null>(null);
  const [enrol, setEnrol] = useState<{ id: string; qr: string; secret: string } | null>(null);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');

  const load = useCallback(async () => {
    const { data } = await supabase.auth.mfa.listFactors();
    setFactors((data?.all ?? []) as Factor[]);
  }, []);
  useEffect(() => { load(); }, [load]);

  const verified = (factors ?? []).filter((f) => f.status === 'verified');
  const isAdmin = roles?.includes('admin');

  const startEnrol = async () => {
    setBusy(true);
    // Remove half-finished set-ups first, so the new QR code is the only pending one.
    for (const f of (factors ?? []).filter((x) => x.status !== 'verified')) await supabase.auth.mfa.unenroll({ factorId: f.id });
    const { data, error } = await supabase.auth.mfa.enroll({ factorType: 'totp', friendlyName: `Authenticator ${new Date().toISOString().slice(0, 10)}` });
    setBusy(false);
    if (error || !data) { toast.error(error?.message ?? 'Could not start set-up'); return; }
    setEnrol({ id: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
    setCode('');
  };

  const finishEnrol = async (value: string) => {
    if (!enrol || value.length !== 6) return;
    setBusy(true);
    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: enrol.id, code: value });
    setBusy(false);
    if (error) { toast.error('That code is not right. Wait for a new code and try again.'); setCode(''); return; }
    toast.success('2-step verification is on.');
    setEnrol(null);
    await load();
    await refreshAal();
  };

  const remove = async (f: Factor) => {
    setBusy(true);
    const { error } = await supabase.auth.mfa.unenroll({ factorId: f.id });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success('Authenticator removed.');
    await load();
    await refreshAal();
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const problem = passwordProblem(pw) ?? (pw !== pw2 ? 'The two passwords do not match.' : null);
    if (problem) { toast.error(problem); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    setPw(''); setPw2('');
    toast.success('Password changed.');
  };

  const signOutOthers = async () => {
    const { error } = await supabase.auth.signOut({ scope: 'others' });
    if (error) toast.error(error.message); else toast.success('Signed out of every other device.');
  };

  return (
    <AppLayout>
      <PageHeader title="Account & security" description={user?.email ?? undefined} />
      <div className="grid max-w-5xl gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex gap-3">
              {verified.length ? <ShieldCheck className="mt-0.5 h-6 w-6 text-success" /> : <ShieldAlert className="mt-0.5 h-6 w-6 text-warning" />}
              <div>
                <h2 className="text-lg font-semibold">2-step verification</h2>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                  After your password, HQ asks for a 6-digit code from an app on your phone, so a stolen password alone can't open your account.
                  {isAdmin && !verified.length && ' Admins can see everything, so please turn this on now.'}
                </p>
              </div>
            </div>
            <Badge variant={verified.length ? 'default' : 'secondary'}>{verified.length ? 'On' : 'Off'}</Badge>
          </div>

          {factors === null ? (
            <Loader2 className="mt-6 h-5 w-5 animate-spin text-muted-foreground" />
          ) : enrol ? (
            <div className="mt-6 grid gap-6 rounded-lg bg-muted/60 p-5 sm:grid-cols-[auto_minmax(0,1fr)]">
              <img src={enrol.qr} alt="QR code for your authenticator app" className="h-44 w-44 rounded-md bg-white p-2" />
              <div className="space-y-4 text-sm">
                <ol className="list-decimal space-y-1 pl-5">
                  <li>Open Google Authenticator, Microsoft Authenticator or 1Password on your phone.</li>
                  <li>Add an account and scan this QR code.</li>
                  <li>Type the 6-digit code it shows.</li>
                </ol>
                <p className="text-xs text-muted-foreground">Can't scan? Enter this key instead: <code className="break-all rounded bg-background px-1.5 py-0.5">{enrol.secret}</code></p>
                <InputOTP maxLength={6} value={code} onChange={(v) => { setCode(v); if (v.length === 6) finishEnrol(v); }} disabled={busy} inputMode="numeric" autoComplete="one-time-code">
                  <InputOTPGroup>{[0, 1, 2, 3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} className="h-11 w-10" />)}</InputOTPGroup>
                </InputOTP>
                <div className="flex gap-2">
                  <Button onClick={() => finishEnrol(code)} disabled={busy || code.length !== 6}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Turn on'}</Button>
                  <Button variant="ghost" onClick={() => setEnrol(null)} disabled={busy}>Cancel</Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {verified.map((f) => (
                <div key={f.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3">
                  <span className="flex items-center gap-3 text-sm"><Smartphone className="h-4 w-4 text-muted-foreground" />{f.friendly_name || 'Authenticator app'}<span className="text-muted-foreground">· added {new Date(f.created_at).toLocaleDateString('en-NZ')}</span></span>
                  <Button variant="outline" size="sm" onClick={() => remove(f)} disabled={busy}>Remove</Button>
                </div>
              ))}
              {!verified.length && <Button onClick={startEnrol} disabled={busy}>{busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}Set up 2-step verification</Button>}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold"><KeyRound className="h-5 w-5 text-muted-foreground" />Change password</h2>
          <form onSubmit={changePassword} className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="acc-pw">New password</Label>
              <Input id="acc-pw" type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} disabled={busy} />
              <PasswordRules value={pw} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="acc-pw2">Type it again</Label>
              <Input id="acc-pw2" type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} disabled={busy} />
            </div>
            <Button type="submit" disabled={busy || !pw}>Save password</Button>
          </form>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold"><LogOut className="h-5 w-5 text-muted-foreground" />Sessions</h2>
          <p className="mt-2 text-sm text-muted-foreground">HQ signs you out after 2 hours without activity. If you used HQ on a shared or lost device, sign it out from here.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" onClick={signOutOthers}>Sign out other devices</Button>
            <Button variant="ghost" onClick={() => signOut()}>Sign out here</Button>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
