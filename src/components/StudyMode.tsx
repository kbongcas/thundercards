import { useState } from "react";
import type { Card, Deck } from "../App";
import thunderImage from '../assets/thunder.jpeg'; // Adjust path as needed


type StudyModeProps = {
  deck: Deck;
  cards: Card[];
  loading: boolean;
  onBackToEdit: () => void;
  onBackToDecks: () => void;
};

function StudyMode({
  deck,
  cards,
  loading,
  onBackToEdit,
  onBackToDecks,
}: StudyModeProps) {
  const [index, setIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const [gotItCount, setGotItCount] = useState(0);
  const [missedCount, setMissedCount] = useState(0);
  const [finished, setFinished] = useState(false);

  // If no cards or still loading
  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <button
          className="btn btn-ghost btn-sm mb-3"
          onClick={onBackToEdit}
        >
          ← Back to deck
        </button>
        <div className="flex items-center gap-2 mt-4">
          <span className="loading loading-spinner loading-sm" />
          <span className="text-sm opacity-80">Loading cards…</span>
        </div>
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <button
          className="btn btn-ghost btn-sm mb-3"
          onClick={onBackToEdit}
        >
          ← Back to deck
        </button>
        <h1 className="text-2xl font-bold mb-2">{deck.title}</h1>
        <p className="opacity-80 mb-4">This deck has no cards yet.</p>
      </div>
    );
  }

  const total = cards.length;
  const currentCard = cards[index];

  const handleResult = (gotIt: boolean) => {
    if (!showBack) return; // force them to flip first

    if (gotIt) {
      setGotItCount((c) => c + 1);
    } else {
      setMissedCount((c) => c + 1);
    }

    if (index === total - 1) {
      setFinished(true);
      return;
    }

    setIndex((i) => i + 1);
    setShowBack(false);
  };

  const restart = () => {
    setIndex(0);
    setShowBack(false);
    setGotItCount(0);
    setMissedCount(0);
    setFinished(false);
  };

  // If session finished, show summary
  if (finished) {
    const answered = gotItCount + missedCount;
    return (
      <div className="max-w-4xl mx-auto p-4">
        <button
          className="btn btn-ghost btn-sm mb-3"
          onClick={onBackToEdit}
        >
          ← Back to deck
        </button>

        <h1 className="text-2xl font-bold mb-2">{deck.title}</h1>
        <p className="opacity-80 mb-4">Study session summary</p>

        <div className="card bg-base-100 shadow mb-4">
          <div className="card-body">
            <p>
              <span className="font-semibold">Cards in deck:</span> {total}
            </p>
            <p>
              <span className="font-semibold">Answered:</span> {answered}
            </p>
            <p className="text-success">
              <span className="font-semibold">Correct:</span> {gotItCount}
            </p>
            <p className="text-error">
              <span className="font-semibold">Wrong:</span>{' '}
              {missedCount}
            </p>
             <img src={thunderImage} alt="logo"  width={200}/>
          </div>
        </div>

        <div className="flex gap-2">
          <button className="btn btn-primary btn-sm" onClick={restart}>
            Restart session
          </button>
          <button
            className="btn btn-outline btn-sm"
            onClick={onBackToDecks}
          >
            Back to decks
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="flex items-center justify-between mb-3">
        <button
          className="btn btn-ghost btn-sm"
          onClick={onBackToEdit}
        >
          ← Back to deck
        </button>
        <span className="text-xs opacity-70">
          Card {index + 1} of {total}
        </span>
      </div>

      <h1 className="text-2xl font-bold mb-4">{deck.title}</h1>

      {/* Progress + stats */}
      <div className="flex items-center justify-between mb-3 text-xs opacity-80">
        <span>
          Correct: <span className="text-success font-semibold">{gotItCount}</span>
        </span>
        <span>
          Wrong: <span className="text-error font-semibold">{missedCount}</span>
        </span>
      </div>

      {/* Flashcard using DaisyUI swap */}
      <div className="card bg-base-100 shadow-xl mb-4">
        <div className="card-body items-center justify-center">
          <label className="swap swap-flip w-full cursor-pointer">
            {/* DaisyUI swap state is driven by showBack */}
            <input
              type="checkbox"
              checked={showBack}
              onChange={() => setShowBack((v) => !v)}
            />

            {/* Back side (answer) */}
            <div className="swap-on w-full">
              <div className="p-4 min-h-[140px] flex items-center justify-center text-center">
                <p className="whitespace-pre-wrap">
                  {currentCard.back || (
                    <span className="opacity-60">No back text yet.</span>
                  )}
                </p>
              </div>
            </div>

            {/* Front side (question) */}
            <div className="swap-off w-full">
              <div className="p-4 min-h-[140px] flex items-center justify-center text-center">
                <p className="whitespace-pre-wrap">
                  {currentCard.front || (
                    <span className="opacity-60">No front text yet.</span>
                  )}
                </p>
              </div>
            </div>
          </label>

          <p className="text-xs opacity-70 mt-2">
            Tap the card to flip between question and answer.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-2 justify-between items-center">
        <button
          className="btn btn-outline btn-sm w-full sm:w-auto"
          onClick={() => setShowBack((v) => !v)}
        >
          {showBack ? 'Show question' : 'Show answer'}
        </button>

        <div className="flex gap-2 w-full sm:w-auto">
          <button
            className="btn btn-error btn-sm flex-1"
            onClick={() => handleResult(false)}
            disabled={!showBack}
          >
            I'm so dumb!
          </button>
          <button
            className="btn btn-success btn-sm flex-1"
            onClick={() => handleResult(true)}
            disabled={!showBack}
          >
            I'm so smart!
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudyMode;