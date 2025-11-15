import type { Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import type { Deck } from "../App";

type DashboardProps = {
  session: Session;
  onOpenDeck: (deck: Deck) => void;
};

function Dashboard({
  session,
  onOpenDeck,
}: DashboardProps) {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [creating, setCreating] = useState(false);
  const [loading, setLoading] = useState(true);

  const userId = session.user.id;

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from('decks')
        .select('*')
        .eq('owner_id', userId)
        .order('created_at', { ascending: false });

      setDecks(data || []);
      setLoading(false);
    };
    load();
  }, [userId]);

  const createDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    setCreating(true);

    const { data } = await supabase
      .from('decks')
      .insert({
        title,
        description: desc || null,
        owner_id: userId,
      })
      .select()
      .single();

    setCreating(false);

    if (data) {
      setDecks((prev) => [data as Deck, ...prev]);
      setTitle('');
      setDesc('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">My Decks</h1>

      <div className="card bg-base-100 shadow mb-6">
        <div className="card-body">
          <form className="grid gap-2" onSubmit={createDeck}>
            <input
              className="input input-bordered w-full"
              placeholder="Deck title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="textarea textarea-bordered w-full"
              placeholder="Description (optional)"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />

            <button className="btn btn-primary btn-sm">
              {creating ? <span className="loading loading-spinner" /> : null}
              Create deck
            </button>
          </form>
        </div>
      </div>

      {loading ? (
        <span className="loading loading-spinner" />
      ) : decks.length === 0 ? (
        <p>No decks yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {decks.map((deck) => (
            <div key={deck.id} className="card bg-base-100 shadow">
              <div className="card-body">
                <h2 className="card-title">{deck.title}</h2>
                {deck.description && (
                  <p className="opacity-70 text-sm">{deck.description}</p>
                )}
                <button
                  className="btn btn-outline btn-sm mt-3"
                  onClick={() => onOpenDeck(deck)}
                >
                  Open
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


export default Dashboard;