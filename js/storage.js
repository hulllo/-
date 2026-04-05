// 本地存储管理模块 - 处理所有数据持久化功能

/**
 * 保存错题本到 localStorage
 */
function saveWrongBookToLocalStorage() {
    localStorage.setItem('wrongBook', JSON.stringify(gameState.wrongBook));
}

/**
 * 从 localStorage 加载错题本
 * @returns {Array} 错题本数据
 */
function loadWrongBookFromLocalStorage() {
    const savedWrongBook = localStorage.getItem('wrongBook');
    return savedWrongBook ? JSON.parse(savedWrongBook) : [];
}

/**
 * 保存历史记录到 localStorage
 */
function saveHistoryToLocalStorage() {
    localStorage.setItem('practiceHistory', JSON.stringify(gameState.history));
}

/**
 * 从 localStorage 加载历史记录
 * @returns {Array} 历史记录数据
 */
function loadHistoryFromLocalStorage() {
    const savedHistory = localStorage.getItem('practiceHistory');
    return savedHistory ? JSON.parse(savedHistory) : [];
}

/**
 * 清除所有历史记录
 */
function clearAllHistory() {
    gameState.history = [];
    saveHistoryToLocalStorage();
}

/**
 * 清除错题本
 */
function clearWrongBook() {
    gameState.wrongBook = [];
    saveWrongBookToLocalStorage();
}

/**
 * 使用 Proxy 监控错题本的变动
 */
function setupWrongBookProxy() {
    gameState.wrongBook = new Proxy(gameState.wrongBook, {
        set(target, property, value) {
            console.log("target", target);
            console.log("property", property);
            console.log("value", value);
            
            // 设置属性值
            target[property] = value;
            
            // 保存到 localStorage
            saveWrongBookToLocalStorage();
            
            // 返回 true 表示成功设置属性
            return true;
        },
        deleteProperty(target, property) {
            // 删除属性
            const success = delete target[property];
            
            // 保存到 localStorage
            if (success) {
                saveWrongBookToLocalStorage();
            }
            
            return success;
        }
    });
}
