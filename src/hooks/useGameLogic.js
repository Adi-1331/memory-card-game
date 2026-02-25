import { useEffect, useState } from "react";

export const useGameLogic = (cardValue) => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const suffleArray = (array) => {
    const suffled = [...array];
    for (let i = suffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [suffled[i], suffled[j]] = [suffled[j], suffled[i]];
    }
    return suffled;
  };

  const initializeGame = () => {
    // suffle the cards
    const suffled = suffleArray(cardValue);

    const finalCards = suffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(finalCards);
    setScore(0);
    setMoves(0);
    setMatchedCards([]);
    setFlippedCards([]);
    setIsLocked(false);
  };

  const handleCardClick = (card) => {
    // Don't clicking if card is already filpped or matched
    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      flippedCards.length === 2
    ) {
      return;
    }
    // update the card filpped state
    const newCards = cards.map((c) => {
      if (card.id === c.id) {
        return { ...c, isFlipped: true };
      }
      return c;
    });
    setCards(newCards);

    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    // check for a match if two cards are flipped
    if (flippedCards.length === 1) {
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];
      if (firstCard.value === card.value) {
        setTimeout(() => {
          setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
          setScore((prev) => prev + 1);
          setCards((prev) =>
            prev.map((c) => {
              if (card.id === c.id || c.id === firstCard.id) {
                return { ...c, isMatched: true };
              }
              return c;
            })
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        // flip back card 1, card 2
        setTimeout(() => {
          const flippedBackCards = newCards.map((c) => {
            if (newFlippedCards.includes(c.id) || c.id == card.id) {
              return { ...c, isFlipped: false };
            } else {
              return c;
            }
          });
          setCards(flippedBackCards);
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }
      setMoves((prev) => prev + 1);
    }
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const isGameComplete = matchedCards.length === cardValue.length;

  return {cards, score, moves, isGameComplete, initializeGame, handleCardClick}
};
