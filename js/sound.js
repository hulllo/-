// 音效管理模块 - 处理所有音效相关功能

/**
 * 切换音效开关
 */
function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    
    // 更新按钮样式
    const btn = document.getElementById('soundToggle');
    const icon = btn.querySelector('.sound-icon');
    
    if (gameState.soundEnabled) {
        btn.classList.remove('muted');
        icon.textContent = '🔊';
        // 预加载音频
        elements.cheerSound.load();
    } else {
        btn.classList.add('muted');
        icon.textContent = '🔇';
    }
}

/**
 * 播放欢呼音效
 */
function playCheerSound() {
    try {
        elements.cheerSound.currentTime = 0; // 重置播放位置
        elements.cheerSound.play().catch(e => {
            console.warn("音效播放失败:", e);
        });
    } catch (e) {
        console.warn("音效播放错误:", e);
    }
}

/**
 * 播放爆炸音效（预留）
 */
function playExplosionSound() {
    try {
        const audio = document.getElementById('cheerSound');
        if(audio) {
            // 暂时禁用庆祝音效，可以替换成爆炸音效
            // audio.play();
        }
    } catch(e) {
        console.log("无法播放音效:", e);
    }
}

// 导出函数（如果使用模块化方式）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toggleSound,
        playCheerSound,
        playExplosionSound
    };
}
