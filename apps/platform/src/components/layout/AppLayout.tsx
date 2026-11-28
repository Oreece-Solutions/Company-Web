import { ReactNode, useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { cn } from '@company-web/shared/utils';
import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const { roles, hasMfa, aal } = useAuth();
  const { pathname } = useLocation();
  // Admins see every record, so nudge them until 2-step verification is on.
  const nudge = !!roles?.includes('admin') && aal !== null && !hasMfa && pathname !== '/account';

  useEffect(() => {
    const handleResize = () => {
      const sidebar = document.querySelector('aside');
      if (sidebar) {
        setSidebarWidth(sidebar.offsetWidth);
      }
    };

    // Observe sidebar width changes
    const resizeObserver = new ResizeObserver(handleResize);
    const sidebar = document.querySelector('aside');
    if (sidebar) {
      resizeObserver.observe(sidebar);
    }

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main
        className="transition-all duration-200 ease-in-out"
        style={{ marginLeft: sidebarWidth }}
      >
        <div className="min-h-screen p-4 sm:p-6 lg:p-8">
          {nudge && (
            <div role="status" className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-sm">
              <ShieldAlert className="h-5 w-5 shrink-0 text-warning" />
              <span className="flex-1">Protect your admin account: turn on 2-step verification. It takes about a minute.</span>
              <Link to="/account" className="font-semibold text-primary hover:underline">Set it up</Link>
            </div>
          )}
          {children}
        </div>
      </main>
    </div>
  );
}
