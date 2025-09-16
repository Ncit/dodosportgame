class Kiwi {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 50;
        this.velocityX = 0;
        this.velocityY = 0;
        this.rotation = 0;
        this.rotationSpeed = 0;
        this.onGround = false;
        this.stopped = false;
        this.bounces = 0;
        this.isFlying = false;
        this.initialX = x;
    }

    launch(velocityX, velocityY) {
        this.velocityX = velocityX;
        this.velocityY = velocityY;
        this.isFlying = true;
        this.rotationSpeed = velocityX / 3;
    }

    update() {
        if (this.isFlying && !this.stopped) {
            if (!this.onGround) {
                this.rotation += this.rotationSpeed;
            } else {
                this.rotationSpeed *= 0.85;
                if (Math.abs(this.rotationSpeed) > 0.5) {
                    this.rotation += this.rotationSpeed;
                } else if (this.rotationSpeed !== 0) {
                    this.rotationSpeed = 0;
                    this.rotation = Math.round(this.rotation / 90) * 90;
                }
            }
        }
    }

    getDistance() {
        return Math.floor((this.x - this.initialX) / 10);
    }

    reset(x, y) {
        this.x = x;
        this.y = y;
        this.velocityX = 0;
        this.velocityY = 0;
        this.rotation = 0;
        this.rotationSpeed = 0;
        this.onGround = false;
        this.stopped = false;
        this.bounces = 0;
        this.isFlying = false;
        this.initialX = x;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x + this.width/2, this.y + this.height/2);
        ctx.rotate(this.rotation * Math.PI / 180);
        
        // Kiwi brown body
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.ellipse(0, 0, this.width/2, this.height/2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Lighter brown belly
        ctx.fillStyle = '#A0522D';
        ctx.beginPath();
        ctx.ellipse(0, 5, this.width/3, this.height/3, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Long kiwi beak
        ctx.fillStyle = '#D2691E';
        ctx.beginPath();
        ctx.moveTo(-this.width/2, -5);
        ctx.lineTo(-this.width/2 - 18, -3);
        ctx.lineTo(-this.width/2 - 18, -7);
        ctx.closePath();
        ctx.fill();
        
        // Small kiwi eyes
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(-6, -12, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(6, -12, 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Kiwi feet
        ctx.fillStyle = '#D2691E';
        ctx.fillRect(-8, this.height/2 - 8, 6, 8);
        ctx.fillRect(2, this.height/2 - 8, 6, 8);
        
        if (this.isFlying && !this.onGround) {
            ctx.fillStyle = '#87CEEB';
            ctx.beginPath();
            ctx.moveTo(this.width/2, -5);
            ctx.lineTo(this.width/2 + 8, -8);
            ctx.lineTo(this.width/2 + 8, -2);
            ctx.closePath();
            ctx.fill();
            
            ctx.beginPath();
            ctx.moveTo(this.width/2, 5);
            ctx.lineTo(this.width/2 + 8, 2);
            ctx.lineTo(this.width/2 + 8, 8);
            ctx.closePath();
            ctx.fill();
        }
        
        ctx.restore();
    }
}