import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import { BiCog, BiHome } from "react-icons/bi";

const Layout = () => {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="drawer lg:drawer-open flex fex-1 overflow-hidden">
        <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
        <div className="drawer-side is-drawer-close:overflow-visible">
          <label
            htmlFor="my-drawer-4"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
            {/* Sidebar content here */}
            <ul className="menu w-full grow bg-amber-100">
              {/* List item */}
              <li>
                <button
                  className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="Homepage"
                >
                  {/* Home icon */}
                  <BiHome className="my-1.5 inline-block size-4" />
                  <span className="is-drawer-close:hidden">Homepage</span>
                </button>
              </li>

              {/* List item */}
              <li>
                <button
                  className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="Settings"
                >
                  {/* Settings icon */}
                  <BiCog className="my-1.5 inline-block size-4" />
                  <span className="is-drawer-close:hidden">Settings</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="drawer-content overflow-y-auto w-full">
          <div className="flex flex-col justify-between">
            {/* Page content here */}
            <div className="flex flex-col">
              <Outlet />
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-gray-200 bg-gray-50 text-xs text-gray-500">
              © {new Date().getFullYear()} My App
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
