const gameArea = document.getElementById('gameArea');
const resultArea = document.getElementById('resultArea');
const resultMessage = document.getElementById('resultMessage');

function playGame(choice) {
    // Hide game area
    gameArea.classList.add('hidden');
    
    // Determine result (50% chance)
    const isWin = Math.random() >= 0.5;
    
    if (isWin) {
        resultMessage.textContent = "¡Has ganado!";
        resultMessage.className = "win";
    } else {
        resultMessage.textContent = "¡Has perdido!";
        resultMessage.className = "lose";
    }
    
    // Show result area
    resultArea.classList.remove('hidden');
}

function resetGame() {
    // Hide result area
    resultArea.classList.add('hidden');
    
    // Show game area
    gameArea.classList.remove('hidden');
}
