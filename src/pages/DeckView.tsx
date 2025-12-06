import { useEffect, useRef, useState } from "react";
import type { Card, Deck } from "../App";
import { supabase } from "../lib/supabaseClient";
import StudyMode from "../components/StudyMode";

function DeckView({ deck, onBack }: { deck: Deck; onBack: () => void }) {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [studyMode, setStudyMode] = useState(false);

  const listRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLButtonElement | null>(null); // Ref for the dummy element


   useEffect(() => {
        if (bottomRef.current) {
          bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
  }, [cards.length]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('cards')
        .select('*')
        .eq('deck_id', deck.id)
        .order('created_at', { ascending: true });

      if (error) {
        console.error(error);
        setError('Failed to load cards');
      } else {
        setCards(data || []);
      }
      setLoading(false);
    };
    load();
  }, [deck.id]);

  const addCard = async () => {
    setError(null);
    setAdding(true);
    const { data, error } = await supabase
      .from('cards')
      .insert({ deck_id: deck.id, front: '', back: '' })
      .select()
      .single();

    setAdding(false);
    if (error) {
      console.error(error);
      setError('Failed to add card');
      return;
    }

    if (data) setCards((prev) => [...prev, data as Card]);
  };

  const saveCard = async (card: Card) => {
    setError(null);
    setSaving(card.id);

    const { error } = await supabase
      .from('cards')
      .update({ front: card.front, back: card.back })
      .eq('id', card.id);

    setSaving(null);

    if (error) {
      console.error(error);
      setError('Failed to save card');
    }
  };

  const deleteCard = async (id: string) => {
    setError(null);
    const { error } = await supabase.from('cards').delete().eq('id', id);

    if (error) {
      console.error(error);
      setError('Failed to delete card');
      return;
    }

    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  // 👉 If we're in study mode, render the StudyMode component instead
  if (studyMode) {
    return (
      <StudyMode
        deck={deck}
        cards={cards}
        loading={loading}
        onBackToEdit={() => setStudyMode(false)}
        onBackToDecks={onBack}
      />
    );
  }

  // Default: editor view
  return (
    <div className="max-w-4xl mx-auto p-4">
      <button className="btn btn-ghost btn-sm mb-3" onClick={onBack}>
        ← Back to decks
      </button>

      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-bold mb-1">{deck.title}</h1>
          {deck.description && (
            <p className="opacity-80 mb-1">{deck.description}</p>
          )}
        </div>

        <button
          className="btn btn-primary btn-sm"
          disabled={loading || cards.length === 0}
          onClick={() => setStudyMode(true)}
        >
          Study deck
        </button>
      </div>

      <p className="text-xs opacity-70 mb-4">
        {cards.length} card{cards.length === 1 ? '' : 's'} in this deck
      </p>

      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">Cards</h2>
        <button
          className={`btn btn-outline btn-sm ${
            adding ? 'btn-disabled' : ''
          }`}
          onClick={addCard}
        >
          {adding && (
            <span className="loading loading-spinner loading-sm mr-1" />
          )}
          + Add card
        </button>
      </div>

      {error && (
        <div className="alert alert-error py-2 text-sm mb-3">
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="flex items-center gap-2">
          <span className="loading loading-spinner loading-sm" />
          <span className="text-sm opacity-80">Loading cards…</span>
        </div>
      ) : cards.length === 0 ? (
        <p className="opacity-70 text-sm">
          No cards yet – click &quot;Add card&quot; to create your first one.
        </p>
      ) : (
        <div ref={listRef} className="space-y-4">
          {cards.map((card, idx) => (
            <div className="card bg-base-100 shadow" key={card.id}
            > 
              <div className="card-body w-full gap-4">
                <div className="flex w-full">
                <textarea
                  autoFocus={idx=== cards.length - 1 ? true : false}
                  className="textarea textarea-bordered w-full"
                  placeholder="Front"
                  value={card.front}
                  onChange={(e) =>
                    setCards((prev) =>
                      prev.map((c) =>
                        c.id === card.id
                          ? { ...c, front: e.target.value }
                          : c
                      )
                    )
                  }
                />
                <div className="divider divider-horizontal"></div>
                <textarea
                  className="textarea textarea-bordered w-full"
                  placeholder="Back"
                  value={card.back}
                  onChange={(e) =>
                    setCards((prev) =>
                      prev.map((c) =>
                        c.id === card.id
                          ? { ...c, back: e.target.value }
                          : c
                      )
                    )
                  }
                />
                </div>
                <div className="card-actions justify-end">
                  <button
                    className="btn btn-ghost btn-xs"
                    onClick={() => deleteCard(card.id)}
                  >
                    Delete
                  </button>

                  <button
                    className={`btn btn-outline btn-xs ${
                      saving === card.id ? 'btn-disabled' : ''
                    }`}
                    onClick={() => saveCard(card)}
                  >
                    {saving === card.id ? (
                      <span className="loading loading-spinner loading-xs mr-1" />
                    ) : null}
                    Save
                  </button>
                </div>
              </div>
            </div>
          ))}
        <button
          ref={bottomRef}
          className={`btn btn-outline btn-sm ${
            adding ? 'btn-disabled' : ''
          }`}
          onClick={addCard}
        >
          {adding && (
            <span className="loading loading-spinner loading-sm mr-1" />
          )}
          + Add card
        </button>
        </div>
      )}
    </div>
  );
}


export default DeckView;