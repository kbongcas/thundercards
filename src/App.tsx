import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './lib/supabaseClient';
import Navbar from './components/Navbar';
import AuthCard from './components/AuthCard';
import Dashboard from './pages/Dashboard';
import DeckView from './pages/DeckView';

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
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200" data-theme="light">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200" data-them="light">
      <Navbar session={session} onBack={() => setSelectedDeck(null)}/>

      {!session ? (
        <AuthCard />
      ) : selectedDeck ? (
        <DeckView deck={selectedDeck} onBack={() => setSelectedDeck(null)} />
      ) : (
        <Dashboard session={session} onOpenDeck={(d) => setSelectedDeck(d)} />
      )}
    </div>
  );
}

export default App;
