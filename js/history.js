// 历史记录管理模块 - 处理历史记录的显示和管理

/**
 * 显示历史记录面板
 */
function showHistory() {
    elements.settings.style.display = 'none';
    elements.startBtn.style.display = 'none';
    elements.historyPanel.style.display = 'block';
    
    renderHistory();
}

/**
 * 渲染历史记录列表
 */
function renderHistory() {
    elements.historyItems.innerHTML = '';
    
    if (gameState.history.length === 0) {
        elements.historyItems.innerHTML = '<div class="no-history">暂无练习记录</div>';
        return;
    }
    
    gameState.history.forEach((record, recordIndex) => {
        const item = document.createElement('div');
        item.className = 'history-item';
        
        // 基本信息
        let html = `
            <div class="history-item-header" onclick="toggleHistoryDetail(${recordIndex})">
                <span>${record.date}</span>
                <span>${formatDuration(record.duration)}</span>
                <span class="expand-icon">▼</span>
            </div>
            <div class="history-item-details">
                <div class="history-stat">总题数: ${record.totalQuestions}</div>
                <div class="history-stat">正确: ${record.correct}</div>
                <div class="history-stat">错误: ${record.wrong}</div>
                <div class="history-stat">得分: ${record.score}%</div>
                <div class="history-stat">范围: ${record.range}以内</div>
                <div class="history-stat">类型: ${getOperationName(record.operation)}</div>
                <div class="history-stat">级别: ${getLevelName(record.level)}</div>
            </div>
        `;
        
        // 题目详情（默认隐藏）
        if (record.questions && record.questions.length > 0) {
            html += `<div class="history-questions" id="history-questions-${recordIndex}" style="display: none;">`;
            html += `<h4>练习题目：</h4>`;
            
            record.questions.forEach((q, qIndex) => {
                const statusClass = q.isCorrect ? 'question-correct' : 'question-wrong';
                const statusIcon = q.isCorrect ? '✓' : '✗';
                
                html += `
                    <div class="question-item ${statusClass}">
                        <div class="question-header">
                            <span class="question-number">第${q.index}题</span>
                            <span class="question-status">${statusIcon}</span>
                        </div>
                        <div class="question-content">
                            <div class="question-expression">${q.expression}</div>
                            ${!q.isCorrect ? `<div class="question-answer">你的答案: ${q.userAnswer} | 正确答案: ${q.correctAnswer}</div>` : ''}
                        </div>
                    </div>
                `;
            });
            
            html += `</div>`;
        }
        
        item.innerHTML = html;
        elements.historyItems.appendChild(item);
    });
}

/**
 * 切换题目详情的显示/隐藏
 * @param {number} recordIndex - 历史记录的索引
 */
function toggleHistoryDetail(recordIndex) {
    const questionsDiv = document.getElementById(`history-questions-${recordIndex}`);
    const expandIcon = questionsDiv?.previousElementSibling?.querySelector('.expand-icon');
    
    if (questionsDiv) {
        if (questionsDiv.style.display === 'none') {
            questionsDiv.style.display = 'block';
            if (expandIcon) expandIcon.textContent = '▲';
        } else {
            questionsDiv.style.display = 'none';
            if (expandIcon) expandIcon.textContent = '▼';
        }
    }
}

/**
 * 清除历史记录
 */
function clearHistory() {
    if (confirm('确定要清除所有历史记录吗？')) {
        gameState.history = [];
        saveHistoryToLocalStorage();
        renderHistory();
    }
}

/**
 * 格式化时长
 * @param {number} seconds - 秒数
 * @returns {string} 格式化后的时长字符串
 */
function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}分${secs}秒`;
}

/**
 * 获取运算类型名称
 * @param {string} operation - 运算类型
 * @returns {string} 运算类型名称
 */
function getOperationName(operation) {
    switch(operation) {
        case 'add': return '加法';
        case 'subtract': return '减法';
        case 'both': return '加减混合';
        default: return operation;
    }
}

/**
 * 获取运算级别名称
 * @param {string} level - 运算级别
 * @returns {string} 运算级别名称
 */
function getLevelName(level) {
    switch(level) {
        case 'two': return '两级';
        case 'three': return '三级';
        default: return level;
    }
}
