let game;
let animationId;

window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const startButton = document.getElementById('startButton');
    const restartButton = document.getElementById('restartButton');
    
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        if (game) {
            game.width = canvas.width;
            game.height = canvas.height;
            game.groundLevel = canvas.height - 100;
        }
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    game = new Game(canvas);
    
    // Display initial best score
    document.getElementById('bestScore').textContent = game.bestScore;
    
    function gameLoop() {
        game.update();
        game.draw();
        animationId = requestAnimationFrame(gameLoop);
    }
    
    startButton.addEventListener('click', () => {
        game.start();
        if (!animationId) {
            gameLoop();
        }
    });
    
    restartButton.addEventListener('click', () => {
        game.reset();
    });
    
    canvas.addEventListener('mousedown', (e) => {
        if (game.gameState === 'ready') {
            game.startPowerCharge();
        }
    });
    
    canvas.addEventListener('mouseup', (e) => {
        if (game.gameState === 'ready' && game.isPowerCharging) {
            game.swing();
        }
    });
    
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        if (game.gameState === 'ready') {
            game.startPowerCharge();
        }
    });
    
    canvas.addEventListener('touchend', (e) => {
        e.preventDefault();
        if (game.gameState === 'ready' && game.isPowerCharging) {
            game.swing();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            if (game.gameState === 'ready' && !game.isPowerCharging) {
                game.startPowerCharge();
            }
        }
    });
    
    document.addEventListener('keyup', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            if (game.gameState === 'ready' && game.isPowerCharging) {
                game.swing();
            }
        }
    });
});