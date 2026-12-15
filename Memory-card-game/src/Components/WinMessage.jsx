export const WinMessage = ({moves}) =>{
    return(
        <div className="win-message">
            <h2>Congratulationss</h2>
            <p>you have completed the game in {moves} moves</p>
        </div>
    )
}