class Dodo {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 120;
        this.height = 150;
        this.isSwinging = false;
        this.swingAngle = 0;
        this.swingSpeed = 0;
        this.maxSwingAngle = 90;
        this.swingDirection = 1;
        this.batLength = 80;
        this.hasHit = false;
    }

    startSwing(power) {
        if (!this.isSwinging && !this.hasHit) {
            this.isSwinging = true;
            this.swingSpeed = power / 10;
            this.swingAngle = 0;
        }
    }

    updateSwing() {
        if (this.isSwinging) {
            this.swingAngle += this.swingSpeed * this.swingDirection;
            
            if (this.swingAngle >= this.maxSwingAngle) {
                this.swingAngle = this.maxSwingAngle;
                this.isSwinging = false;
                this.hasHit = true;
                return true;
            }
        }
        return false;
    }

    getBatPosition() {
        const angle = (45 - this.swingAngle) * Math.PI / 180;
        const batEndX = this.x + this.width/2 + Math.cos(angle) * this.batLength;
        const batEndY = this.y + this.height/2 - Math.sin(angle) * this.batLength;
        
        return {
            startX: this.x + this.width/2,
            startY: this.y + this.height/2,
            endX: batEndX,
            endY: batEndY,
            angle: this.swingAngle
        };
    }

    reset() {
        this.isSwinging = false;
        this.swingAngle = 0;
        this.swingSpeed = 0;
        this.hasHit = false;
    }

    draw(ctx) {
        // Main body - large and plump with light gray-beige color
        ctx.fillStyle = '#D2C4B0';
        ctx.beginPath();
        ctx.ellipse(this.x + this.width/2, this.y + this.height/2 + 30, 55, 65, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Feather texture on body
        ctx.strokeStyle = '#C4B5A0';
        ctx.lineWidth = 1;
        for(let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.arc(this.x + this.width/2 - 20 + i*8, this.y + this.height/2 + 20 + (i%2)*5, 12, 0, Math.PI * 0.8);
            ctx.stroke();
        }
        
        // Neck and head - smaller, connected to body
        ctx.fillStyle = '#D8CCBA';
        ctx.beginPath();
        ctx.ellipse(this.x + this.width/2 - 10, this.y + 35, 22, 28, 0.2, 0, Math.PI * 2);
        ctx.fill();
        
        // Large curved beak - dark gray/black like in image
        ctx.fillStyle = '#3A3A3A';
        ctx.beginPath();
        ctx.moveTo(this.x + this.width/2 - 32, this.y + 35);
        ctx.quadraticCurveTo(this.x + this.width/2 - 48, this.y + 30, this.x + this.width/2 - 45, this.y + 42);
        ctx.quadraticCurveTo(this.x + this.width/2 - 42, this.y + 48, this.x + this.width/2 - 30, this.y + 42);
        ctx.closePath();
        ctx.fill();
        
        // Beak highlight
        ctx.fillStyle = '#555555';
        ctx.beginPath();
        ctx.moveTo(this.x + this.width/2 - 35, this.y + 35);
        ctx.quadraticCurveTo(this.x + this.width/2 - 42, this.y + 33, this.x + this.width/2 - 40, this.y + 37);
        ctx.lineTo(this.x + this.width/2 - 33, this.y + 37);
        ctx.closePath();
        ctx.fill();
        
        // Eye - small and dark
        ctx.fillStyle = '#1A1A1A';
        ctx.beginPath();
        ctx.arc(this.x + this.width/2 - 15, this.y + 30, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Tiny wing stubs
        ctx.fillStyle = '#C8BAA8';
        ctx.beginPath();
        ctx.ellipse(this.x + this.width/2 + 40, this.y + this.height/2 + 20, 12, 20, -0.4, 0, Math.PI * 2);
        ctx.fill();
        
        // Fluffy tail feathers
        ctx.fillStyle = '#E5D9C8';
        ctx.beginPath();
        ctx.arc(this.x + this.width/2 + 45, this.y + this.height/2 + 50, 15, -Math.PI * 0.3, Math.PI * 0.3);
        ctx.fill();
        
        // Sturdy legs and feet
        ctx.fillStyle = '#8B7355';
        ctx.fillRect(this.x + 30, this.y + this.height - 25, 12, 25);
        ctx.fillRect(this.x + 65, this.y + this.height - 25, 12, 25);
        
        // Feet with claws
        ctx.fillStyle = '#6B5A45';
        ctx.beginPath();
        ctx.moveTo(this.x + 25, this.y + this.height);
        ctx.lineTo(this.x + 20, this.y + this.height + 5);
        ctx.lineTo(this.x + 36, this.y + this.height + 5);
        ctx.lineTo(this.x + 47, this.y + this.height);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(this.x + 60, this.y + this.height);
        ctx.lineTo(this.x + 55, this.y + this.height + 5);
        ctx.lineTo(this.x + 71, this.y + this.height + 5);
        ctx.lineTo(this.x + 82, this.y + this.height);
        ctx.closePath();
        ctx.fill();
        
        const bat = this.getBatPosition();
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(bat.startX, bat.startY);
        ctx.lineTo(bat.endX, bat.endY);
        ctx.stroke();
        
        ctx.fillStyle = '#654321';
        ctx.beginPath();
        ctx.arc(bat.endX, bat.endY, 12, 0, Math.PI * 2);
        ctx.fill();
    }
}