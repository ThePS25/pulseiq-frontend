import { Link } from 'react-router-dom';
import { Radar } from 'lucide-react';
import { APP_NAME, TAGLINE, ROUTES } from '@/constants';

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg-mid/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                <Radar className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold">{APP_NAME}</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-text-muted">{TAGLINE}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Product</h4>
            <ul className="mt-3 space-y-2 text-sm text-text-muted">
              <li><Link to={ROUTES.HOME} className="hover:text-white transition-colors">Features</Link></li>
              <li><Link to={ROUTES.HISTORY} className="hover:text-white transition-colors">Reports</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Account</h4>
            <ul className="mt-3 space-y-2 text-sm text-text-muted">
              <li><Link to={ROUTES.HOME} className="hover:text-white transition-colors">Login</Link></li>
              <li><Link to={ROUTES.SIGNUP} className="hover:text-white transition-colors">Sign Up</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-text-muted">
          © {new Date().getFullYear()} {APP_NAME}. Built for the future of web intelligence.
        </div>
      </div>
    </footer>
  );
}
