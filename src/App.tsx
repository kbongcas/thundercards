import { BrowserRouter, Route, Routes } from "react-router";
import AuthPage from "./pages/AuthPage";
import ProtectedRoute from "./pages/ProtectedRoute";
import NotFoundPage from "./pages/NotFoundPage";
import SignInCard from "./components/SIgnInCard";
import SignUpCard from "./components/SignUpCard";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";

export type Deck = {
  id: string;
  title: string;
  description: string | null;
  created_at: string;
};

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  created_at: string;
};

function App() {
  return (
    <div className="min-h-screen flex flex-col" data-them="light">
      {/* Header */}
      <div className="min-h-screen bg-base-200 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px]">
        <BrowserRouter>
          <Routes>
            <Route element={<AuthPage />}>
              <Route path="signin" element={<SignInCard />} />
              <Route path="signup" element={<SignUpCard />} />
            </Route>
            <Route path="/" element={<Layout />}>
              <Route path="" element={<div>Default</div>} />
              <Route element={<ProtectedRoute />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="cards" element={<div>Cards</div>} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
