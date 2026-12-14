import { GameHeader } from "./Components/GameHeader"
import { Card } from "./Components/Card"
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
 
  const initializeGame = () => {
    const finalCards = cardValues.map((value, index) => ({
      id : index,
      value,
      isFlipped : false,
      isMatched : false,
    }))
    
    setCards(finalCards);
  }

  useEffect(()=>{
    initializeGame();
  }, []);

  const handleCardClick = (card) => {
    //Don't allow clicking if card is already flipped
    if(card.isFlipped || card.isMatched) {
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
  }
  
  return (
    <div className="app">
      <GameHeader score={2} moves={2} />

      <div className = "cards-grid">
        {cards.map((card)=>(
           <Card key={card.id} card={card} onCardClick={handleCardClick}/>
        ))}
      </div>
    </div>
  )
}

export default App
