import { GameHeader } from "./Components/GameHeader"
import { Card } from "./Components/Card"
import {WinMessage} from "./Components/WinMessage"
import { useGameLogic } from "./hooks/useGameLogic"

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

  const {cards, 
    moves, 
    score, 
    isGameComplete, 
    initializeGame,
    handleCardClick }
   = useGameLogic(cardValues);
  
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
