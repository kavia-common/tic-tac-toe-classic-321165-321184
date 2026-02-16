import React, { useMemo, useState } from "react";
import "./App.css";

const PLAYER_X = "X";
const PLAYER_O = "O";

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // cols
  [0, 4, 8],
  [2, 4, 6], // diagonals
];

// PUBLIC_INTERFACE
function App() {
  /**
   * Main Tic Tac Toe application component.
   *
   * - Renders a centered responsive 3x3 board
   * - Manages alternating turns between X and O
   * - Detects win/draw and displays status
   * - Allows restarting the game
   */
  const [squares, setSquares] = useState(() => Array(9).fill(null));
  const [nextPlayer, setNextPlayer] = useState(PLAYER_X);

  const result = useMemo(() => {
    // Determine winner and winning line (if any)
    for (const [a, b, c] of WIN_LINES) {
      const v = squares[a];
      if (v && v === squares[b] && v === squares[c]) {
        return { winner: v, winningLine: [a, b, c], isDraw: false };
      }
    }

    const isDraw = squares.every((s) => s !== null);
    return { winner: null, winningLine: [], isDraw };
  }, [squares]);

  const isGameOver = Boolean(result.winner) || result.isDraw;

  const statusText = useMemo(() => {
    if (result.winner) return `Winner: ${result.winner}`;
    if (result.isDraw) return "Draw — no more moves.";
    return `Next turn: ${nextPlayer}`;
  }, [result.winner, result.isDraw, nextPlayer]);

  // PUBLIC_INTERFACE
  function handleSquareClick(index) {
    /** Handles a player's move by placing X/O if the move is legal. */
    if (isGameOver) return;
    if (squares[index] !== null) return;

    setSquares((prev) => {
      const copy = prev.slice();
      copy[index] = nextPlayer;
      return copy;
    });
    setNextPlayer((p) => (p === PLAYER_X ? PLAYER_O : PLAYER_X));
  }

  // PUBLIC_INTERFACE
  function handleRestart() {
    /** Restarts the game to the initial empty board state. */
    setSquares(Array(9).fill(null));
    setNextPlayer(PLAYER_X);
  }

  return (
    <div className="App">
      <main className="appShell">
        <header className="header">
          <h1 className="title">Tic Tac Toe</h1>
          <p className="subtitle">Two players, one device. Take turns and win with three in a row.</p>
        </header>

        <section className="gameCard" aria-label="Tic Tac Toe game">
          <div className="statusRow">
            <div className="statusPill" role="status" aria-live="polite">
              <span className="statusLabel">{statusText}</span>
            </div>

            <div className="turnLegend" aria-label="Player legend">
              <span className="legendItem">
                <span className="mark markX" aria-hidden="true">
                  X
                </span>
                <span className="legendText">Player X</span>
              </span>
              <span className="legendDivider" aria-hidden="true">
                ·
              </span>
              <span className="legendItem">
                <span className="mark markO" aria-hidden="true">
                  O
                </span>
                <span className="legendText">Player O</span>
              </span>
            </div>
          </div>

          <div className="boardWrap">
            <div className="board" role="grid" aria-label="3 by 3 Tic Tac Toe board">
              {squares.map((value, idx) => {
                const isWinning = result.winningLine.includes(idx);
                const isDisabled = isGameOver || value !== null;

                return (
                  <button
                    key={idx}
                    type="button"
                    className={[
                      "square",
                      value === PLAYER_X ? "isX" : "",
                      value === PLAYER_O ? "isO" : "",
                      isWinning ? "isWinning" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => handleSquareClick(idx)}
                    disabled={isDisabled}
                    role="gridcell"
                    aria-label={`Square ${idx + 1}${value ? `, ${value}` : ""}${isWinning ? ", winning square" : ""}`}
                  >
                    <span className="squareValue" aria-hidden="true">
                      {value ?? ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="controls">
            <button type="button" className="btnPrimary" onClick={handleRestart}>
              Restart game
            </button>
          </div>

          <footer className="hint" aria-label="Hint">
            Tip: The first move is <strong>X</strong>. Tap any empty square to play.
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
