import { GiHamburgerMenu } from "react-icons/gi";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const navigator = useNavigate();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut?.();
  };

  return (
    <nav className="navbar w-full bg-base-100 shadow-sm">
      <label
        htmlFor="my-drawer-4"
        aria-label="open sidebar"
        className="btn btn-square btn-ghost"
      >
        <GiHamburgerMenu className="size-5" />
      </label>
      <div className="flex-1">
        <button
          className="btn btn-ghost normal-case text-xl"
          onClick={() => navigator("/")}
        >
          ThunderCards Lite
        </button>
      </div>
      <div className="flex gap-2 items-center">
        {user && (
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-neutral-50">
            {user?.email?.charAt(0).toUpperCase()}
          </div>
        )}
        {user ? (
          <button className="btn btn-outline btn-sm" onClick={handleSignOut}>
            Sign Out
          </button>
        ) : (
          <button
            className="btn btn-outline btn-sm"
            onClick={() => navigator("/signin")}
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
