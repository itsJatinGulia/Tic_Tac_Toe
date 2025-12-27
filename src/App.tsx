import React, { useState } from 'react';
import Block from './components/block';
import './App.css';



function App() {
  const [state,setState] = useState<Array<string>>(Array(9).fill(null));
  const[currentPlayer,setCurrentPlayer] = useState("X");

  const resetGame = () => {
  setState(Array(9).fill(null));
  setCurrentPlayer("X");
};
  const winCheck= () =>{
    const winConditions = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6],
    ];
    
    for(let i=0;i<winConditions.length;i++){
      const [a,b,c] = winConditions[i];
      if(state[a] && state[a] === state[b] && state[a] === state[c]){
        return state[a];
      }
    }
  };

  const handleClick = (index:number) =>{
    const stateCopy = Array.from(state);
    
    if(stateCopy[index] === null){
      stateCopy[index] = currentPlayer;
      setState(stateCopy);
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
    const winner = winCheck();
    
    if(winner){
      alert(`Player ${winner} has won the game!`);
      return;
    }
    if (!winner && stateCopy.every(cell => cell !== null)) {
      alert("It's a Draw!");
    }
  }  

  return (
    
    <div className="board">
       <h1 className="title">Tic Tac Toe</h1>

      <div className="row">
        <Block onClick = {() => handleClick(0)} value = {state[0]}/>
        <Block onClick = {() => handleClick(1)} value = {state[1]}/>
        <Block onClick = {() => handleClick(2)} value = {state[2]}/>
      </div>
      <div className="row">
        <Block onClick = {() => handleClick(3)} value = {state[3]}/>
        <Block onClick = {() => handleClick(4)} value = {state[4]}/>
        <Block onClick = {() => handleClick(5)} value = {state[5]} />
        
      </div>
      <div className="row">
        <Block onClick = {() => handleClick(6)} value = {state[6]}/>
        <Block onClick = {() => handleClick(7)} value = {state[7]}/>
        <Block onClick = {() => handleClick(8)} value = {state[8]}/>
        
      </div>
      <button className="reset-btn" onClick={resetGame}>
             Reset Game
      </button>

      
    </div>
  );
}

export default App;
