import { ReactNode } from 'react';
import { ShieldCheck } from 'lucide-react';

// Branded frame for sign-in, 2-step and password screens: Oreece Red field on the
// left (hidden on phones), the form on the right.
export function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex">
        <img src="/oreece-logo-white.png" alt="Oreece." className="h-10 w-auto self-start" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/75">Oreece HQ</p>
          <h1 className="mt-4 text-6xl font-extrabold lowercase leading-[0.92] tracking-[-0.045em]">
            run the company
            <span className="block text-white/55">from one place.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg font-medium text-white/90">
            Sales, delivery, billing and your team: the internal system for Oreece Limited.
          </p>
        </div>
        <p className="flex items-center gap-2 text-sm text-white/75">
          <ShieldCheck className="h-4 w-4" />
          Authorised staff only. Access is logged.
        </p>
      </aside>

      <main className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <img src="/oreece-mono-white.png" alt="" className="h-5 w-auto" />
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground">Oreece HQ</span>
          </div>
          <h2 className="text-3xl font-extrabold lowercase tracking-[-0.03em]">{title}</h2>
          {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          <p className="mt-10 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Oreece Limited · New Zealand ·{' '}
            <a href="https://www.oreece.co.nz/privacy" className="underline underline-offset-2 hover:text-foreground">Privacy</a>
          </p>
        </div>
      </main>
    </div>
  );
}
