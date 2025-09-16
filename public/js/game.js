class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        
        this.physics = new Physics();
        this.dodo = new Dodo(50, this.height - 250);
        this.kiwi = new Kiwi(200, this.height - 150);
        
        this.gameState = 'menu';
        this.cameraX = 0;
        this.groundLevel = this.height - 100;
        
        this.power = 0;
        this.powerDirection = 1;
        this.powerSpeed = 2;
        this.maxPower = 100;
        this.isPowerCharging = false;
        
        this.angle = 45;
        this.bestScore = parseInt(localStorage.getItem('bestScore')) || 0;
        this.currentDistance = 0;
        
        this.snowflakes = this.createSnowflakes();
    }

    createSnowflakes() {
        const snowflakes = [];
        for (let i = 0; i < 50; i++) {
            snowflakes.push({
                x: Math.random() * this.width * 3,
                y: Math.random() * this.height,
                size: Math.random() * 3 + 1,
                speed: Math.random() * 1 + 0.5
            });
        }
        return snowflakes;
    }

    startPowerCharge() {
        if (this.gameState === 'ready' && !this.isPowerCharging) {
            this.isPowerCharging = true;
            this.power = 0;
            document.getElementById('powerMeter').style.display = 'block';
        }
    }

    updatePower() {
        if (this.isPowerCharging) {
            this.power += this.powerSpeed * this.powerDirection;
            
            if (this.power >= this.maxPower) {
                this.power = this.maxPower;
                this.powerDirection = -1;
            } else if (this.power <= 0) {
                this.power = 0;
                this.powerDirection = 1;
            }
            
            const powerBar = document.getElementById('powerBar');
            powerBar.style.width = this.power + '%';
        }
    }

    swing() {
        if (this.isPowerCharging) {
            this.isPowerCharging = false;
            document.getElementById('powerMeter').style.display = 'none';
            
            this.dodo.startSwing(this.power);
            this.gameState = 'swinging';
        }
    }

    hit() {
        const trajectory = this.physics.calculateTrajectory(this.power, this.angle);
        this.kiwi.launch(trajectory.velocityX, trajectory.velocityY);
        this.gameState = 'flying';
    }

    updateCamera() {
        if (this.kiwi.x > this.width * 0.4) {
            this.cameraX = this.kiwi.x - this.width * 0.4;
        }
    }

    update() {
        switch(this.gameState) {
            case 'ready':
                this.updatePower();
                break;
                
            case 'swinging':
                if (this.dodo.updateSwing()) {
                    this.hit();
                }
                break;
                
            case 'flying':
                this.physics.applyGravity(this.kiwi);
                this.physics.applyAirResistance(this.kiwi);
                this.physics.checkGroundCollision(this.kiwi, this.groundLevel);
                this.physics.updatePosition(this.kiwi);
                this.kiwi.update();
                
                this.currentDistance = this.kiwi.getDistance();
                document.getElementById('distance').textContent = this.currentDistance;
                
                if (!this.kiwi.stopped) {
                    this.updateCamera();
                } else {
                    this.gameState = 'ended';
                    if (this.currentDistance > this.bestScore) {
                        this.bestScore = this.currentDistance;
                        localStorage.setItem('bestScore', this.bestScore);
                        document.getElementById('bestScore').textContent = this.bestScore;
                    }
                    document.getElementById('restartButton').style.display = 'block';
                }
                break;
                
            case 'ended':
                // Do nothing, game is over
                break;
        }
        
        this.snowflakes.forEach(snow => {
            snow.y += snow.speed;
            if (snow.y > this.height) {
                snow.y = -10;
                snow.x = Math.random() * this.width * 3 - this.cameraX;
            }
        });
    }

    drawBackground() {
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#E0F6FF');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.snowflakes.forEach(snow => {
            this.ctx.beginPath();
            this.ctx.arc(snow.x - this.cameraX, snow.y, snow.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
        
        for (let i = 0; i < 5; i++) {
            const mountainX = i * 400 - this.cameraX * 0.3;
            this.ctx.fillStyle = '#E8E8E8';
            this.ctx.beginPath();
            this.ctx.moveTo(mountainX, this.height - 100);
            this.ctx.lineTo(mountainX + 200, this.height - 300);
            this.ctx.lineTo(mountainX + 400, this.height - 100);
            this.ctx.closePath();
            this.ctx.fill();
            
            this.ctx.fillStyle = '#FFFFFF';
            this.ctx.beginPath();
            this.ctx.moveTo(mountainX + 150, this.height - 250);
            this.ctx.lineTo(mountainX + 200, this.height - 300);
            this.ctx.lineTo(mountainX + 250, this.height - 250);
            this.ctx.closePath();
            this.ctx.fill();
        }
    }

    drawGround() {
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.fillRect(0, this.groundLevel, this.width, this.height - this.groundLevel);
        
        this.ctx.strokeStyle = '#E0E0E0';
        this.ctx.lineWidth = 1;
        for (let i = 0; i < this.width * 3; i += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(i - this.cameraX, this.groundLevel);
            this.ctx.lineTo(i - this.cameraX, this.groundLevel + 10);
            this.ctx.stroke();
            
            this.ctx.fillStyle = '#333';
            this.ctx.font = '12px Arial';
            if (i % 100 === 0) {
                this.ctx.fillText(i / 10 + 'm', i - this.cameraX - 10, this.groundLevel + 25);
            }
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        this.drawBackground();
        this.drawGround();
        
        this.ctx.save();
        this.ctx.translate(-this.cameraX, 0);
        
        if (this.gameState !== 'menu') {
            this.dodo.draw(this.ctx);
            this.kiwi.draw(this.ctx);
        }
        
        this.ctx.restore();
    }

    reset() {
        this.dodo.reset();
        this.kiwi.reset(200, this.height - 150);
        this.cameraX = 0;
        this.power = 0;
        this.powerDirection = 1;
        this.currentDistance = 0;
        this.gameState = 'ready';
        document.getElementById('distance').textContent = '0';
        document.getElementById('restartButton').style.display = 'none';
    }

    start() {
        this.gameState = 'ready';
        document.getElementById('startButton').style.display = 'none';
        document.getElementById('bestScore').textContent = this.bestScore;
    }
}