import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { hasSupabaseConfig, supabase } from '../../lib/supabase';

export function AdminLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasSupabaseConfig) {
      setError('Add Supabase environment variables before admin login.');
      return;
    }

    const form = new FormData(event.currentTarget);
    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: String(form.get('email')),
      password: String(form.get('password')),
    });

    if (loginError) setError(loginError.message);
    else navigate('/admin');
  }

  return (
    <main className="grid min-h-screen place-items-center bg-paper px-4">
      <form className="w-full max-w-md rounded-md bg-white p-8 shadow-soft" onSubmit={login}>
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-md bg-trust text-white">
          <Lock size={22} />
        </div>
        <h1 className="mt-5 text-center text-3xl font-black">Admin login</h1>
        <input className="field mt-6" name="email" type="email" placeholder="Email" required />
        <input className="field mt-3" name="password" type="password" placeholder="Password" required />
        <button className="btn-primary mt-5 w-full justify-center py-3" type="submit">Login</button>
        {error && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      </form>
    </main>
  );
}
