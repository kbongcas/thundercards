import { useNavigate } from "react-router";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const SignInCard = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const { user, signInWithPassword } = useAuth();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      if (!signInWithPassword) {
        throw new Error("Sign in function not available");
      }
      const { error } = await signInWithPassword(email, password);

      if (error) throw error;
      else navigate("/", { replace: true });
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

  if (user) {
    console.log("User is already signed in:", user);
    return (
      <div className="w-85 h-full flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold mb-4 text-center">
          You are already signed in
        </h2>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/", { replace: true })}
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  console.log("Rendering SignInCard");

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
        Sign in to use your flashcards anywhere, anytime.
      </p>

      <form className="space-y-2" onSubmit={handleSignIn}>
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
            <span className="text-xs opacity-70 text-right">
              <a className="link link-primary">Forgot your password?</a>
            </span>
          </fieldset>
        </div>

        <button disabled={submitting} className="btn btn-primary w-full">
          {!submitting ? (
            "Sign In →"
          ) : (
            <span className="loading loading-spinner loading-xs"></span>
          )}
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
          Don't have an account?{" "}
          <a
            onClick={() => navigate("/auth/signup", { replace: true })}
            className="link link-primary"
          >
            Create One
          </a>
        </div>
      </form>
    </div>
  );
};

export default SignInCard;
