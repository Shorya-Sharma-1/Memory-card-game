import { GameHeader } from "./Components/GameHeader"
import { Card } from "./Components/Card"
import {WinMessage} from "./Components/WinMessage"
import { useState, useEffect } from "react";


const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",

]
function App() {

  const [ cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const shuffleArray = (array) =>{
     const shuffled = [...array];
     for( let i=shuffled.length -1; i>0; i--){
      const j=(Math.floor(Math.random() * i+1));
      [shuffled[i], shuffled[j]] = [shuffled[j] , shuffled[i]];
     }
     return shuffled;
  }
 
  const initializeGame = () => {

    const shuffled = shuffleArray(cardValues);
    const finalCards = shuffled.map((value, index) => ({
      id : index,
      value,
      isFlipped : false,
      isMatched : false,
    }))
    
    
    setCards(finalCards);
    setIsLocked(false);
    setMoves(0);
    setScore(0);
    setFlippedCards([]);
    setMatchedCards([]);
  }

  useEffect(()=>{
    initializeGame();
  }, []);

  const handleCardClick = (card) => {
    //Don't allow clicking if card is already flipped
    if(card.isFlipped || card.isMatched || isLocked || flippedCards.length===2) {
      return; 
    }
    const newCards = cards.map((selectedCard)=> {
      if(selectedCard.id === card.id){
        return {...selectedCard, isFlipped: true}
      }
      else {
        return selectedCard;
      }
    });

    setCards(newCards);

    const NewFlippedCards = [...flippedCards,card.id];
    setFlippedCards(NewFlippedCards);
    
    if(flippedCards.length === 1){
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];

      if(firstCard.value === card.value){
        setTimeout(()=>{
          setMatchedCards((prev)=> [...prev, firstCard.id, card.id]);
          
          setScore((finalScore) => finalScore+1)
          setCards ((prev) => prev.map((selectedCard)=> {
            if(selectedCard.id === card.id || selectedCard.id === firstCard.id){
              return {...selectedCard, isMatched: true}
            }
            else {
              return selectedCard;
            }
          }
         ))
         setFlippedCards([])
         setIsLocked(false);

        }, 500)
        

      }
      else {
        setTimeout(()=>{
          const flippedBackCards = newCards.map((selectedCard)=>{
             if(NewFlippedCards.includes(selectedCard.id) || card.id === selectedCard.id){
              return {...selectedCard,isFlipped: false }
             }
             else {
              return selectedCard
             }
          })
          setCards(flippedBackCards)

          setFlippedCards([]);
          setIsLocked(false);
        }, 1000)

      }
    }

    setMoves((finalMoves)=> finalMoves+1)
  }

  const isGameComplete = matchedCards.length === cardValues.length
  
  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame}/>

      {isGameComplete && <WinMessage moves = {moves}/>}

      <div className = "cards-grid">
        {cards.map((card)=>(
           <Card key={card.id} card={card} onCardClick={handleCardClick} />
        ))}
      </div>
    </div>
  )
}

export default App
