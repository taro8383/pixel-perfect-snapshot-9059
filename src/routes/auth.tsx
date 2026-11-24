import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable/index';
import { Button } from '@/components/ui/button';
import { Wordmark } from './index';

const safe = (value: unknown) => typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : '/admin';
export const Route = createFileRoute('/auth')({
  validateSearch: (search: Record<string, unknown>) => ({ redirect: typeof search['redirect'] === 'string' ? search['redirect'] : undefined }),
  head: () => ({ meta: [{ title: 'Owner sign in | Montenegro Landing Pad' }, { name: 'description', content: 'Private owner access for Montenegro Landing Pad availability and bookings.' }, { property: 'og:title', content: 'Owner sign in | Montenegro Landing Pad' }, { property: 'og:description', content: 'Private owner access for availability and bookings.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: AuthPage,
});
function AuthPage() {
  const search = Route.useSearch(); const navigate = useNavigate(); const target = safe(search.redirect);
  const [mode, setMode] = useState<'in' | 'up'>('in'); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => { supabase.auth.getUser().then(({ data }) => { if (data.user) navigate({ to: target, replace: true }); }); }, [navigate, target]);
  const oauth = async (provider: 'google' | 'lovable') => { sessionStorage.setItem('owner-return', target); const r = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` }); if (r.error) setMsg('Sign-in did not complete. Please try again.'); else if (!r.redirected) navigate({ to: target }); };
  useEffect(() => { const saved = sessionStorage.getItem('owner-return'); if (!saved) return; supabase.auth.getUser().then(({ data }) => { if (data.user) { sessionStorage.removeItem('owner-return'); navigate({ to: safe(saved), replace: true }); } }); }, [navigate]);
  return <main className="auth-page"><Wordmark/><span className="eyebrow mt-12 block">Owner access</span><h1 className="drawer-title">Your calendar, privately.</h1><p className="drawer-description">Sign in with your owner email to manage call times and bookings.</p>
  <div className="grid gap-3"><Button variant="outline" className="auth-google drawer-next mt-0" onClick={() => oauth('google')}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google</Button><Button variant="outline" className="drawer-next mt-0" onClick={() => oauth('lovable')}><LovableMark/>Continue with Lovable</Button></div>
  <div className="auth-divider"/><form onSubmit={async e => { e.preventDefault(); setBusy(true); setMsg(''); if (mode === 'in') { const { error } = await supabase.auth.signInWithPassword({ email, password }); if (error) setMsg('Email or password is incorrect.'); else navigate({ to: target }); } else { const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth` } }); if (error) setMsg(error.message); else if (!data.session) setMsg('Check your email to confirm your account, then sign in.'); else navigate({ to: target }); } setBusy(false); }}>
  <label className="field-label" htmlFor="owner-email">Email</label><input id="owner-email" className="field-input" type="email" required value={email} onChange={e => setEmail(e.target.value)}/><label className="field-label" htmlFor="owner-password">Password</label><input id="owner-password" className="field-input" type="password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)}/>{msg && <p className="form-error" role="alert">{msg}</p>}<Button variant="editorial" className="drawer-next" disabled={busy}>{mode === 'in' ? 'Sign in' : 'Create owner account'}<ArrowRight/></Button></form><Button variant="ghost" className="drawer-back" onClick={() => setMode(mode === 'in' ? 'up' : 'in')}>{mode === 'in' ? 'First time? Create your account' : 'Already have an account? Sign in'}</Button></main>;
}
