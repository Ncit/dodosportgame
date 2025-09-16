class Physics {
    constructor() {
        this.gravity = 0.5;
        this.airResistance = 0.99;
        this.bounceDecay = 0.7;
        this.friction = 0.98;
    }

    applyGravity(object) {
        if (!object.onGround) {
            object.velocityY += this.gravity;
        } else if (object.velocityY < 0) {
            // If on ground but still has upward velocity, stop it
            object.velocityY = 0;
        }
    }

    applyAirResistance(object) {
        object.velocityX *= this.airResistance;
        object.velocityY *= this.airResistance;
    }

    checkGroundCollision(object, groundLevel) {
        if (object.y + object.height >= groundLevel) {
            object.y = groundLevel - object.height;
            
            // Only process ground collision if kiwi is actually falling down
            if (object.velocityY >= 0) {
                object.onGround = true;
                
                // Higher threshold to stop tiny bounces
                if (Math.abs(object.velocityY) > 3) {
                    object.velocityY *= -this.bounceDecay;
                    object.velocityX *= this.friction;
                    object.bounces++;
                } else {
                    // Stop bouncing completely
                    object.velocityY = 0;
                    object.velocityX *= this.friction;
                    
                    if (Math.abs(object.velocityX) < 0.5) {
                        object.velocityX = 0;
                        object.velocityY = 0;
                        object.stopped = true;
                    }
                }
            }
        } else {
            object.onGround = false;
        }
    }

    calculateTrajectory(power, angle) {
        const radians = angle * Math.PI / 180;
        const initialVelocity = power * 0.3;
        
        return {
            velocityX: Math.cos(radians) * initialVelocity,
            velocityY: -Math.sin(radians) * initialVelocity
        };
    }

    updatePosition(object) {
        if (!object.stopped) {
            object.x += object.velocityX;
            object.y += object.velocityY;
        }
    }
}