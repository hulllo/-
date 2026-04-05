// 视觉特效模块 - 处理所有动画和视觉特效

/**
 * 显示简洁的庆祝效果
 */
function showSimpleCelebration() {
    elements.confetti.style.display = "block";
    elements.confetti.innerHTML = "";
    
    // 创建简洁的彩色圆点下落效果
    createSimpleConfetti();
    
    // 1秒后清理
    setTimeout(() => {
        elements.confetti.style.display = "none";
        elements.confetti.innerHTML = "";
    }, 1000);
}

/**
 * 创建简洁的彩色圆点
 */
function createSimpleConfetti() {
    const confettiCount = 40;
    const colors = ['#ff6b6b', '#4da6ff', '#4caf50', '#ffcd6b', '#ff8e41', '#a78bfa'];
    
    for (let i = 0; i < confettiCount; i++) {
        const particle = document.createElement("div");
        particle.style.position = "absolute";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = "-10px";
        particle.style.width = (Math.random() * 8 + 6) + "px";
        particle.style.height = (Math.random() * 8 + 6) + "px";
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = "50%";
        particle.style.pointerEvents = "none";
        
        elements.confetti.appendChild(particle);
        
        // 简单的下落动画
        const fallDuration = Math.random() * 500 + 800;
        const fallAnimation = particle.animate([
            { 
                transform: `translateY(0) rotate(0deg)`,
                opacity: 1
            },
            { 
                transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`,
                opacity: 0.8
            }
        ], {
            duration: fallDuration,
            easing: "ease-out"
        });
        
        fallAnimation.onfinish = () => {
            particle.remove();
        };
    }
}

/**
 * 显示完整的庆祝效果
 */
function showCelebration() {
    elements.confetti.style.display = "block";
    
    // 清除之前的粒子
    elements.confetti.innerHTML = "";
    
    // 创建多种类型的粒子效果
    createFireworks();
    createStars();
    createSparkles();
}

/**
 * 创建烟花效果
 */
function createFireworks() {
    const fireworkCount = 30;
    
    for (let i = 0; i < fireworkCount; i++) {
        setTimeout(() => {
            const startX = Math.random() * window.innerWidth;
            const startY = Math.random() * window.innerHeight / 2;
            
            // 创建烟花发射效果
            createFireworkTrail(startX, startY);
            
            // 爆炸效果
            setTimeout(() => {
                createExplosion(startX, startY);
            }, 500);
        }, i * 50);
    }
}

/**
 * 创建烟花轨迹
 */
function createFireworkTrail(x, y) {
    const trail = document.createElement("div");
    trail.className = "firework";
    trail.style.left = x + "px";
    trail.style.top = window.innerHeight + "px";
    trail.style.backgroundColor = getRandomColor();
    
    elements.confetti.appendChild(trail);
    
    // 发射动画
    const animation = trail.animate([
        { top: window.innerHeight + "px", opacity: 1 },
        { top: y + "px", opacity: 0.8 }
    ], {
        duration: 500,
        easing: "ease-out"
    });
    
    animation.onfinish = () => {
        trail.remove();
    };
}

/**
 * 创建爆炸效果
 */
function createExplosion(x, y) {
    const particles = 50;
    const colors = [getRandomColor(), getRandomColor(), getRandomColor()];
    
    for (let i = 0; i < particles; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.style.left = x + "px";
        particle.style.top = y + "px";
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        const size = Math.random() * 6 + 2;
        particle.style.width = size + "px";
        particle.style.height = size + "px";
        
        elements.confetti.appendChild(particle);
        
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 100 + 50;
        const duration = Math.random() * 1000 + 1000;
        
        const animation = particle.animate([
            { 
                transform: `translate(0, 0)`,
                opacity: 1
            },
            { 
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: "cubic-bezier(0, 0.9, 0.57, 0.98)"
        });
        
        animation.onfinish = () => {
            particle.remove();
        };
    }
}

/**
 * 创建星星闪烁效果
 */
function createStars() {
    const starCount = 30;
    
    for (let i = 0; i < starCount; i++) {
        setTimeout(() => {
            const star = document.createElement("div");
            star.className = "star";
            star.style.left = Math.random() * window.innerWidth + "px";
            star.style.top = Math.random() * window.innerHeight + "px";
            
            elements.confetti.appendChild(star);
            
            const blinkAnimation = star.animate([
                { opacity: 0.2, transform: "scale(0.8)" },
                { opacity: 1, transform: "scale(1.2)", boxShadow: "0 0 20px 5px #fff" },
                { opacity: 0.2, transform: "scale(0.8)" }
            ], {
                duration: 2000,
                iterations: 2
            });
            
            setTimeout(() => {
                star.remove();
            }, 4000);
        }, i * 200);
    }
}

/**
 * 创建光芒闪烁效果
 */
function createSparkles() {
    const sparkleCount = 40;
    
    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => {
            const sparkle = document.createElement("div");
            sparkle.className = "sparkle";
            sparkle.style.left = Math.random() * window.innerWidth + "px";
            sparkle.style.top = Math.random() * window.innerHeight + "px";
            sparkle.style.backgroundColor = getRandomColor();
            
            elements.confetti.appendChild(sparkle);
            
            const sparkleAnimation = sparkle.animate([
                { opacity: 0, transform: "scale(0)" },
                { opacity: 1, transform: "scale(1)" },
                { opacity: 0, transform: "scale(0)" }
            ], {
                duration: 2000,
                easing: "ease-in-out"
            });
            
            sparkleAnimation.onfinish = () => {
                sparkle.remove();
            };
        }, i * 150);
    }
}

/**
 * 显示错误答案的爆炸效果
 */
function showWrongAnswerExplosion() {
    elements.confetti.style.display = "block";
    elements.confetti.innerHTML = "";
    
    createBigRedCross();
    createExplosionEffect();
    
    document.body.style.animation = 'none';
    setTimeout(() => {
        document.body.style.animation = 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both';
    }, 10);
    
    setTimeout(() => {
        elements.confetti.style.display = "none";
        elements.confetti.innerHTML = "";
        document.body.style.animation = 'none';
    }, 1500);
}

/**
 * 创建大红叉效果
 */
function createBigRedCross() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    const crossContainer = document.createElement("div");
    crossContainer.style.position = "absolute";
    crossContainer.style.left = "0";
    crossContainer.style.top = "0";
    crossContainer.style.width = "100%";
    crossContainer.style.height = "100%";
    crossContainer.style.display = "flex";
    crossContainer.style.justifyContent = "center";
    crossContainer.style.alignItems = "center";
    crossContainer.style.zIndex = "1001";
    elements.confetti.appendChild(crossContainer);
    
    const cross = document.createElement("div");
    cross.style.position = "relative";
    cross.style.width = "200px";
    cross.style.height = "200px";
    cross.style.transform = "rotate(45deg)";
    cross.style.animation = "pulse 0.8s ease-in-out";
    crossContainer.appendChild(cross);
    
    const crossLine1 = document.createElement("div");
    crossLine1.style.position = "absolute";
    crossLine1.style.left = "50%";
    crossLine1.style.top = "50%";
    crossLine1.style.width = "100%";
    crossLine1.style.height = "20px";
    crossLine1.style.backgroundColor = "#FF5252";
    crossLine1.style.transform = "translate(-50%, -50%)";
    crossLine1.style.borderRadius = "10px";
    crossLine1.style.boxShadow = "0 0 15px rgba(255, 82, 82, 0.7)";
    cross.appendChild(crossLine1);
    
    const crossLine2 = document.createElement("div");
    crossLine2.style.position = "absolute";
    crossLine2.style.left = "50%";
    crossLine2.style.top = "50%";
    crossLine2.style.width = "20px";
    crossLine2.style.height = "100%";
    crossLine2.style.backgroundColor = "#FF5252";
    crossLine2.style.transform = "translate(-50%, -50%)";
    crossLine2.style.borderRadius = "10px";
    crossLine2.style.boxShadow = "0 0 15px rgba(255, 82, 82, 0.7)";
    cross.appendChild(crossLine2);
    
    const style = document.createElement("style");
    style.textContent = `
        @keyframes pulse {
            0% { transform: rotate(45deg) scale(0.5); opacity: 0; }
            50% { transform: rotate(45deg) scale(1.2); opacity: 1; }
            100% { transform: rotate(45deg) scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

/**
 * 创建爆炸动画效果
 */
function createExplosionEffect() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    const fireball = document.createElement("div");
    fireball.style.position = "absolute";
    fireball.style.left = centerX + "px";
    fireball.style.top = centerY + "px";
    fireball.style.width = "0px";
    fireball.style.height = "0px";
    fireball.style.background = "radial-gradient(circle, #FFEB3B, #FF9800, #FF5722)";
    fireball.style.borderRadius = "50%";
    fireball.style.boxShadow = "0 0 60px #FF5722, 0 0 100px #FF9800";
    fireball.style.zIndex = "1000";
    fireball.style.transform = "translate(-50%, -50%)";
    elements.confetti.appendChild(fireball);
    
    const fireballAnimation = fireball.animate([
        { width: "0px", height: "0px", opacity: 1 },
        { width: "300px", height: "300px", opacity: 0.8 },
        { width: "500px", height: "500px", opacity: 0 }
    ], {
        duration: 1200,
        easing: "ease-out"
    });
    
    const debrisCount = 150;
    for (let i = 0; i < debrisCount; i++) {
        setTimeout(() => {
            const debris = document.createElement("div");
            debris.style.position = "absolute";
            debris.style.left = centerX + "px";
            debris.style.top = centerY + "px";
            debris.style.width = (Math.random() * 15 + 5) + "px";
            debris.style.height = (Math.random() * 15 + 5) + "px";
            const colors = ["#FF5722", "#FF9800", "#FFEB3B", "#795548", "#FFC107"];
            debris.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            debris.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
            debris.style.zIndex = "999";
            
            elements.confetti.appendChild(debris);
            
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 400 + 150;
            const duration = Math.random() * 2000 + 1500;
            
            const debrisAnimation = debris.animate([
                { 
                    transform: `translate(0, 0) rotate(0deg) scale(1)`,
                    opacity: 1
                },
                { 
                    transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) rotate(${angle}rad) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: duration,
                easing: "cubic-bezier(0.2, 0.8, 0.4, 1)"
            });
            
            debrisAnimation.onfinish = () => {
                debris.remove();
            };
        }, i * 10);
    }
    
    for (let j = 0; j < 5; j++) {
        setTimeout(() => {
            const shockwave = document.createElement("div");
            shockwave.style.position = "absolute";
            shockwave.style.left = centerX + "px";
            shockwave.style.top = centerY + "px";
            shockwave.style.width = "0px";
            shockwave.style.height = "0px";
            shockwave.style.border = "2px solid #FF5722";
            shockwave.style.borderRadius = "50%";
            shockwave.style.transform = "translate(-50%, -50%)";
            shockwave.style.zIndex = "998";
            shockwave.style.opacity = "0.8";
            
            elements.confetti.appendChild(shockwave);
            
            const shockwaveAnimation = shockwave.animate([
                { 
                    width: "0px",
                    height: "0px",
                    opacity: 0.8
                },
                { 
                    width: (j * 100 + 150) + "px",
                    height: (j * 100 + 150) + "px",
                    opacity: 0
                }
            ], {
                duration: 2000,
                easing: "ease-out"
            });
            
            shockwaveAnimation.onfinish = () => {
                shockwave.remove();
            };
        }, j * 200);
    }
}

/**
 * 生成随机颜色
 */
function getRandomColor() {
    const colors = ['#ff6b6b', '#4da6ff', '#4caf50', '#ffcd6b', '#ff8e41', '#a78bfa'];
    return colors[Math.floor(Math.random() * colors.length)];
}
