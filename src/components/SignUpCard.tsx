import { useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../lib/supabaseClient";

const SignUpCard = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasFinishedSignUp, setHasFinishedSignUp] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      if (password !== confirmPassword) {
        throw new Error("Passwords do not match");
      }
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });
      if (error) throw error;
      else setHasFinishedSignUp(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message ?? "Something went wrong");
      } else {
        setErrorMsg("Something went wrong");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (hasFinishedSignUp) {
    return (
      <div className="w-85">
        <h2 className="text-3xl font-bold mb-4">Check your email</h2>
        <p className="mb-4">
          We've sent a confirmation link to <strong>{email}</strong>. Please
          check your inbox and click the link to complete your sign up.
        </p>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/signin", { replace: true })}
        >
          Back to Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="w-85">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-neutral-50">
          T
        </div>
        <div className="text-lg font-bold">ThunderCards</div>
      </div>

      <h2 className="text-3xl font-bold mb-1">Welcome </h2>
      <p className="text-sm opacity-70">
        Sign up to start creating and studying flashcards.
      </p>

      <form className="space-y-2" onSubmit={handleSubmit}>
        <div className="form-control">
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-sm">Email Address</legend>
            <input
              type="email"
              className="input input-bordered w-full"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </fieldset>
        </div>

        <div className="form-control">
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-sm"> Password</legend>
            <input
              type="password"
              className="input input-bordered w-full"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </fieldset>
        </div>

        <div className="form-control">
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-sm">
              Confirm Password
            </legend>
            <input
              type="password"
              className="input input-bordered w-full"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </fieldset>
        </div>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            className="checkbox checkbox-primary"
            checked={hasAcceptedTerms}
            onChange={(e) => setHasAcceptedTerms(e.target.checked)}
          />
          <span className="text-sm">
            I agree with{" "}
            <a className="link link-primary">terms and conditions</a>
          </span>
        </label>

        <button
          disabled={submitting || !hasAcceptedTerms}
          className="btn btn-primary w-full"
        >
          Sign Up →
        </button>

        {errorMsg && (
          <div className="alert alert-error py-2 text-sm">
            <span>{errorMsg}</span>
          </div>
        )}

        {/*
            <div className="text-center opacity-70">Or sign in with</div>
            <div className="flex gap-2 justify-center">
                <button className="btn btn-ghost">G</button>
                <button className="btn btn-ghost"></button>
                <button className="btn btn-ghost">GH</button>
                <button className="btn btn-ghost">X</button>
            </div>
            */}

        <div className="text-center text-sm opacity-80">
          Already have an account?{" "}
          <a
            onClick={() => navigate("/signin", { replace: true })}
            className="link link-primary"
          >
            Sign In
          </a>
        </div>
      </form>
    </div>
  );
};

export default SignUpCard;
