import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabaseClient";

type NavbarProps = {
  session: Session | null;
};

function Navbar({ session }: NavbarProps) {
  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <span className="btn btn-ghost normal-case text-xl">
          ThunderCards
        </span>
      </div>
      <div className="flex-none gap-2">
        {session && (
          <>
            <span className="hidden sm:inline text-sm opacity-70 mr-2">
              {session.user.email}
            </span>
            <button className="btn btn-sm" onClick={handleSignOut}>
              Sign out
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;