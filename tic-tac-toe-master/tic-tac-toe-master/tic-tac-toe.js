document.addEventListener('DOMContentLoaded', () => {
  const board = document.getElementById('board');
  const statusDiv = document.getElementById('status');
  const originalStatus = statusDiv.innerHTML;

  const squares = board.querySelectorAll(':scope > div');

  const boardState = Array(9).fill(null);

  let currentPlayer = 'X';
  let gameOver = false;

  squares.forEach((sq, i) => {
    sq.classList.add('square');
    sq.dataset.index = i;
    sq.setAttribute('role', 'button');
    sq.tabIndex = 0;

    sq.addEventListener('mouseenter', () => {
      if (!gameOver && boardState[i] === null) {
        sq.classList.add('hover');
      }
    });

    sq.addEventListener('mouseleave', () => {
      sq.classList.remove('hover');
    });

    sq.addEventListener('click', onSquareActivate);

    sq.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSquareActivate.call(sq);
      }
    });
  });

  const newGameBtn = document.querySelector('.btn');
  newGameBtn.addEventListener('click', resetGame);

  function onSquareActivate() {
    if (gameOver) return;

    const sq = this;
    const idx = Number(sq.dataset.index);

    if (boardState[idx] !== null) return;

    boardState[idx] = currentPlayer;

    sq.textContent = currentPlayer;
    sq.classList.add(currentPlayer);
    sq.classList.remove('hover');

    if (checkWinner(currentPlayer)) {
      gameOver = true;
      statusDiv.innerHTML = `Congratulations! <strong>${currentPlayer}</strong> is the Winner!`;
      statusDiv.classList.add('you-won');
      return;
    }

    if (boardState.every(v => v !== null)) {
      gameOver = true;
      statusDiv.innerHTML = `It's a draw!`;
      statusDiv.classList.remove('you-won');
      return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  }


  function checkWinner(player) {
    const wins = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];
    return wins.some(line => line.every(i => boardState[i] === player));
  }

  function resetGame() {
    boardState.fill(null);
    currentPlayer = 'X';
    gameOver = false;

    squares.forEach(sq => {
      sq.textContent = '';
      sq.classList.remove('X', 'O', 'hover');
      sq.removeAttribute('aria-label');
    });

    statusDiv.innerHTML = originalStatus;
    statusDiv.classList.remove('you-won');
  }
});
