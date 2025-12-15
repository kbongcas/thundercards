import { Outlet } from "react-router";
import login from "../assets/study.png"; // Adjust path as needed

const AuthPage = () => {
  return (
    <div className="hero min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card card-side bg-base-100 w-200 shadow-sm flex flex-row">
          <figure>
            <img src={login} alt="logo" />
          </figure>
          <div className="card-body w-200">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
