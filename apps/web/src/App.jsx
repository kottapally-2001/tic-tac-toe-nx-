import { useState } from "react";

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true);

  const winnerCombo = wins.find(c =>
    c.every(i => board[i] && board[i] === board[c[0]])
  );

  const winner = winnerCombo ? board[winnerCombo[0]] : null;
  const draw = board.every(Boolean) && !winner;

  const play = (i) => {
    if (board[i] || winner) return;

    const updated = [...board];
    updated[i] = xTurn ? "X" : "O";
    setBoard(updated);
    setXTurn(!xTurn);
  };

  const restart = () => {
    setBoard(Array(9).fill(null));
    setXTurn(true);
  };

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>

      <div className="board">
        {board.map((v, i) => (
          <div key={i} className="cell" onClick={() => play(i)}>
            {v}
          </div>
        ))}
      </div>

      {winner && <h2>🎉 Winner: {winner}</h2>}
      {draw && <h2>😮 It's a Draw!</h2>}

      <button onClick={restart}>Restart</button>
    </div>
  );
}
