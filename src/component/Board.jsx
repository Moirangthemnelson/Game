import Square from "./Square";
import "./Board.css";

function Board({ squares, onSquaresClick, winningLine }) {

  
  function renderSquare(index) {
    const isWinning = winningLine && winningLine.includes(index);

    return (
      <Square
        key={index}
        value={squares[index]}
        onClick={() => onSquaresClick(index)}
        isWinning={isWinning}
      />
    );
  }

  return (
    <div className="board">
      <div className="board-row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>

      <div className="board-row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>

      <div className="board-row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </div>
  );
}

export default Board;
