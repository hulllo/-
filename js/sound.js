// 音效管理模块 - 处理所有音效相关功能

/**
 * 初始化音效系统
 */
function initSoundSystem() {
    const btn = document.getElementById('soundToggle');
    const icon = btn?.querySelector('.sound-icon');
    
    // 默认启用音效
    if (gameState.soundEnabled === undefined) {
        gameState.soundEnabled = true;
    }
    
    // 设置初始图标状态
    if (icon) {
        icon.textContent = gameState.soundEnabled ? '🔊' : '🔇';
        if (!gameState.soundEnabled) {
            btn.classList.add('muted');
        }
    }
    
    console.log('音效系统初始化:', gameState.soundEnabled ? '已开启' : '已关闭');
}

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
        console.log('音效已开启');
    } else {
        btn.classList.add('muted');
        icon.textContent = '🔇';
        console.log('音效已关闭');
    }
}

/**
 * 播放欢呼音效
 */
function playCheerSound() {
    if (!gameState.soundEnabled) {
        console.log('音效已关闭，跳过播放');
        return;
    }
    
    try {
        elements.cheerSound.currentTime = 0; // 重置播放位置
        elements.cheerSound.play().catch(e => {
            console.warn("音效播放失败:", e.message);
            console.log('提示: 可能需要用户交互才能播放音频');
        });
    } catch (e) {
        console.warn("音效播放错误:", e.message);
    }
}

/**
 * 播放爆炸音效（预留）
 */
function playExplosionSound() {
    if (!gameState.soundEnabled) {
        return;
    }
    // 预留实现
}

// 导出函数（如果使用模块化方式）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initSoundSystem,
        toggleSound,
        playCheerSound,
        playExplosionSound
    };
}
