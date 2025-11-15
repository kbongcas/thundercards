import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

function AuthCard() {
  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      if (mode === 'signIn') {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
      }
    } catch (err: unknown) {
        if(err instanceof Error )
        {
            setErrorMsg(err.message ?? 'Something went wrong');
        }
        else 
        {
            setErrorMsg('Something went wrong');
        }
    } finally {
      setSubmitting(false);
    }
  };

  const toggleMode = () => {
    setMode((prev) => (prev === 'signIn' ? 'signUp' : 'signIn'));
    setErrorMsg(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title justify-center mb-2">
            {mode === 'signIn' ? 'Sign in' : 'Create an account'}
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                className="input input-bordered w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                className="input input-bordered w-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                autoComplete={
                  mode === 'signIn' ? 'current-password' : 'new-password'
                }
              />
            </div>

            {errorMsg && (
              <div className="alert alert-error py-2 text-sm">
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="form-control mt-4">
              <button
                type="submit"
                className={`btn btn-primary ${submitting ? 'btn-disabled' : ''}`}
              >
                {submitting && (
                  <span className="loading loading-spinner loading-sm mr-2" />
                )}
                {mode === 'signIn' ? 'Sign in' : 'Sign up'}
              </button>
            </div>
          </form>

          <div className="mt-4 text-center text-sm">
            {mode === 'signIn' ? (
              <>
                <span>New here? </span>
                <button
                  className="link link-primary"
                  type="button"
                  onClick={toggleMode}
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                <span>Already have an account? </span>
                <button
                  className="link link-primary"
                  type="button"
                  onClick={toggleMode}
                >
                  Sign in
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


export default AuthCard;