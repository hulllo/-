// 主应用逻辑模块 - 处理初始化、事件监听和UI交互

/**
 * 全局DOM元素引用
 */
const elements = {
    // 设置区域
    settings: document.getElementById('settings'),
    startBtn: document.getElementById('startBtn'),
    
    // 游戏容器
    gameContainer: document.getElementById('gameContainer'),
    
    // 进度条
    progressContainer: document.getElementById('progressText')?.parentElement,
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    
    // 题目和答案
    question: document.getElementById('question'),
    answerInput: document.getElementById('answerInput'),
    answerContainer: document.getElementById('answerInput')?.parentElement,
    submitBtn: document.getElementById('submitBtn'),
    controls: document.getElementById('submitBtn')?.parentElement,
    
    // 统计信息
    score: document.getElementById('score'),
    correctCount: document.getElementById('correctCount'),
    wrongCount: document.getElementById('wrongCount'),
    streakCount: document.getElementById('streakCount'),
    
    // 练习信息
    practiceInfo: document.getElementById('practiceInfo'),
    practiceProgress: document.getElementById('practiceProgress'),
    practiceStats: document.getElementById('practiceStats'),
    practiceTotal: document.getElementById('practiceTotal'),
    practiceMastered: document.getElementById('practiceMastered'),
    
    // 结果页面
    sessionResult: document.getElementById('sessionResult'),
    sessionTotal: document.getElementById('sessionTotal'),
    sessionCorrect: document.getElementById('sessionCorrect'),
    sessionWrong: document.getElementById('sessionWrong'),
    sessionScore: document.getElementById('sessionScore'),
    sessionWrongQuestions: document.getElementById('sessionWrongQuestions'),
    sessionCorrectQuestions: document.getElementById('sessionCorrectQuestions'),
    restartSessionBtn: document.getElementById('restartSessionBtn'),
    practiceSessionBtn: document.getElementById('practiceWrongQuestionsBtn'),
    
    // 导航按钮
    homeBtn: document.getElementById('homeBtn'),
    wrongBookBtn: document.getElementById('wrongBookBtn'),
    
    // 错题本
    wrongBook: document.getElementById('wrongBook'),
    wrongItems: document.getElementById('wrongItems'),
    resetMasteryBtn: document.getElementById('resetMasteryBtn'),
    closeBookBtn: document.getElementById('closeBookBtn'),
    masteryMessage: document.getElementById('masteryMessage'),
    
    // 历史记录
    historyPanel: document.getElementById('historyPanel'),
    historyItems: document.getElementById('historyItems'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    closeHistoryBtn: document.getElementById('closeHistoryBtn'),
    
    // 音效
    cheerSound: document.getElementById('cheerSound'),
    
    // 庆祝动画
    confetti: document.getElementById('confetti')
};

/**
 * 游戏状态管理
 */
const gameState = {
    // 音效设置
    soundEnabled: true,
    
    // 基本设置
    maxValue: 20,
    rangeLimit: 20,
    questionCount: 30,
    operation: 'add', // 'add', 'subtract', 'both'
    unknownPositionMode: 'result', // 'result', 'first', 'second', 'random'
    level: 'two', // 'two', 'three'
    
    // 游戏状态
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    streak: 0,
    isAnswering: true,
    
    // 当前题目
    currentQuestion: null,
    
    // 进度跟踪
    currentQuestionIndex: 0,
    sessionStartTime: null,
    
    // 错题本相关
    wrongBook: [],
    
    // 练习模式
    inWrongPractice: false,
    wrongPracticeQueue: [],
    currentPracticeIndex: 0,
    practiceStats: {
        total: 0,
        mastered: 0,
        practiced: 0
    },
    
    // 本次练习记录
    sessionQuestions: [],
    sessionWrongQuestions: [],
    sessionCorrectQuestions: [],
    
    // 历史记录
    history: []
};

/**
 * 开始游戏
 */
function startGame() {
    resetGameState();
    elements.gameContainer.style.display = 'block';
    elements.sessionResult.style.display = 'none';
    
    const customRange = document.getElementById('customRange').value;
    gameState.maxValue = parseInt(customRange) || 20;
    gameState.rangeLimit = gameState.maxValue;
    
    const customQuestionCount = document.getElementById('questionCount').value;
    gameState.questionCount = parseInt(customQuestionCount) || 30;
    
    gameState.sessionStartTime = new Date();
    
    elements.settings.style.display = 'none';
    elements.startBtn.style.display = 'none';
    elements.progressContainer.style.display = 'block';

    generateQuestion();
    elements.answerInput.focus();
}

/**
 * 回到主页面
 */
function goToHomePage() {
    elements.gameContainer.style.display = 'none';
    elements.wrongBook.style.display = 'none';
    elements.settings.style.display = 'flex';
    elements.startBtn.style.display = 'block';
    elements.practiceInfo.style.display = 'none';
    elements.progressContainer.style.display = 'none';
    
    elements.streakCount.parentElement.style.display = 'block';
}

/**
 * 重置掌握状态
 */
function resetMastery() {
    gameState.wrongBook.forEach(question => {
        question.correctStreak = 0;
        question.mastered = false;
    });
    showWrongBook();
}

/**
 * 显示错题本
 */
function showWrongBook() {
    elements.gameContainer.style.display = 'none';
    elements.wrongBook.style.display = 'block';
    
    renderWrongBook();
}

/**
 * 渲染错题本
 */
function renderWrongBook() {
    elements.wrongItems.innerHTML = '';
    
    if (gameState.wrongBook.length === 0) {
        elements.wrongItems.innerHTML = '<div class="no-history">暂无错题</div>';
        return;
    }
    
    gameState.wrongBook.forEach((question, index) => {
        const item = document.createElement('div');
        item.className = `wrong-item ${question.mastered ? 'mastered-item' : ''}`;
        
        const streakDots = [];
        for (let i = 0; i < 3; i++) {
            streakDots.push(`<div class="streak-dot ${i < question.correctStreak ? 'active' : ''}"></div>`);
        }
        
        let displayExpression;
        if (question.num3 !== undefined && question.operator2 !== undefined) {
            displayExpression = question.originalExpression || 
                `${question.num1} ${question.operator} ${question.num2} ${question.operator2} ${question.num3} = ${question.answer}`;
        } else {
            displayExpression = question.originalExpression || 
                `${question.num1} ${question.operator} ${question.num2} = ${question.answer}`;
        }
        
        item.innerHTML = `
            <div>
                <strong>${displayExpression}</strong><br>
                <div class="streak-indicator">${streakDots.join('')}</div>
            </div>
            <div>${question.mastered ? '✓' : ''}</div>
        `;
        
        elements.wrongItems.appendChild(item);
    });
}

/**
 * 开始错题练习模式
 */
function startWrongPractice() {
    const unmasteredQuestions = gameState.wrongBook
        .map((q, index) => ({...q, originalIndex: index}))
        .filter(q => !q.mastered);
    
    if (unmasteredQuestions.length === 0) {
        elements.masteryMessage.style.display = 'block';
        return;
    }
    
    gameState.wrongPracticeQueue = shuffleArray(unmasteredQuestions);
    gameState.currentPracticeIndex = 0;
    gameState.inWrongPractice = true;
    
    gameState.practiceStats = {
        total: unmasteredQuestions.length,
        mastered: 0,
        practiced: 0
    };
    
    elements.practiceInfo.style.display = 'none';
    elements.practiceStats.style.display = 'none';
    
    elements.wrongBook.style.display = 'none';
    elements.gameContainer.style.display = 'block';
    elements.progressContainer.style.display = 'none';
    
    elements.streakCount.parentElement.style.display = 'none';

    generateQuestion();
}

/**
 * 数组洗牌算法
 */
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

/**
 * 更新练习进度
 */
function updatePracticeProgress() {
    elements.practiceProgress.textContent = 
        `${gameState.currentPracticeIndex + 1}/${gameState.wrongPracticeQueue.length}`;
    elements.practiceMastered.textContent = gameState.practiceStats.mastered;
}

/**
 * 练习本次错题
 */
function practiceSessionWrongQuestions() {
    if (gameState.sessionWrongQuestions.length === 0) {
        alert('本次练习没有错题！');
        return;
    }
    
    gameState.wrongPracticeQueue = gameState.sessionWrongQuestions.map((q, index) => ({
        ...q,
        originalIndex: index
    }));
    
    gameState.currentPracticeIndex = 0;
    gameState.inWrongPractice = true;
    
    gameState.practiceStats = {
        total: gameState.sessionWrongQuestions.length,
        mastered: 0,
        practiced: 0
    };
    
    elements.practiceInfo.style.display = 'block';
    elements.practiceStats.style.display = 'flex';
    elements.practiceTotal.textContent = gameState.practiceStats.total;
    elements.practiceMastered.textContent = gameState.practiceStats.mastered;
    
    elements.sessionResult.style.display = 'none';
    elements.progressContainer.style.display = 'none';
    elements.answerContainer.style.display = 'flex';
    elements.controls.style.display = 'flex';
    
    generateQuestion();
}

/**
 * 重新开始本次练习
 */
function restartSession() {
    resetGameState();
    elements.sessionResult.style.display = 'none';
    generateQuestion();
}

/**
 * 显示自定义对话框
 */
function showModal(message) {
    const modal = document.getElementById('customModal');
    const modalMessage = document.getElementById('modalMessage');
    const modalOkBtn = document.getElementById('modalOkBtn');
    const closeModalSpan = document.querySelector('.close-modal');
    
    modalMessage.textContent = message;
    modal.style.display = 'flex';
    
    modalOkBtn.onclick = function() {
        modal.style.display = 'none';
        elements.answerInput.focus();
    };
    
    closeModalSpan.onclick = function() {
        modal.style.display = 'none';
        elements.answerInput.focus();
    };
    
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            elements.answerInput.focus();
        }
    };
    
    modal.focus();
}

/**
 * 显示自定义确认对话框
 */
function showConfirmModal(message, onConfirm) {
    const modal = document.getElementById('customModal');
    const modalMessage = document.getElementById('modalMessage');
    const modalOkBtn = document.getElementById('modalOkBtn');
    const closeModalSpan = document.querySelector('.close-modal');
    
    modalMessage.textContent = message;
    modalOkBtn.textContent = '确定';
    modal.style.display = 'flex';
    
    modalOkBtn.onclick = function() {
        modal.style.display = 'none';
        if (onConfirm && typeof onConfirm === 'function') {
            onConfirm();
        }
        modalOkBtn.textContent = '确定';
    };
    
    closeModalSpan.onclick = function() {
        modal.style.display = 'none';
        modalOkBtn.textContent = '确定';
    };
    
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            modalOkBtn.textContent = '确定';
        }
    };
    
    modal.focus();
}

/**
 * 按钮事件监听
 */
function initEvents() {
    // 音效开关监听
    document.getElementById('soundToggle').addEventListener('click', toggleSound);

    // 运算类型选择按钮
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            gameState.operation = btn.dataset.value;
        });
    });
    
    // 未知数位置选择按钮
    document.querySelectorAll('.position-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.position-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            gameState.unknownPositionMode = btn.dataset.value;
        });
    });
    
    // 运算级别选择按钮
    document.querySelectorAll('.level-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            gameState.level = btn.dataset.value;
        });
    });
    
    // 开始游戏按钮
    elements.startBtn.addEventListener('click', startGame);
    
    // 提交答案按钮
    elements.submitBtn.addEventListener('click', checkAnswer);
    
    // 按回车提交答案
    elements.answerInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter' && gameState.isAnswering) {
            checkAnswer();
        }
    });
    
    // 回到主页面按钮
    if (elements.homeBtn) {
        elements.homeBtn.addEventListener('click', () => {
            showConfirmModal('确定要回到主页面吗？当前练习进度将会丢失。', goToHomePage);
        });
    }
    
    // 错题本按钮
    if (elements.wrongBookBtn) {
        elements.wrongBookBtn.addEventListener('click', showWrongBook);
    }
    
    // 练习错题按钮
    if (elements.practiceBtn) {
        elements.practiceBtn.addEventListener('click', startWrongPractice);
    }
    
    // 结果页面的回到主页面按钮
    const homeFromResultBtn = document.getElementById('homeFromResultBtn');
    if (homeFromResultBtn) {
        homeFromResultBtn.addEventListener('click', () => {
            showConfirmModal('确定要回到主页面吗？', goToHomePage);
        });
    }
    
    // 重置掌握状态按钮
    if (elements.resetMasteryBtn) {
        elements.resetMasteryBtn.addEventListener('click', resetMastery);
    }
    
    // 关闭错题本按钮
    if (elements.closeBookBtn) {
        elements.closeBookBtn.addEventListener('click', () => {
            goToHomePage();
        });
    }
    
    // 练习本次错题按钮
    if (elements.practiceSessionBtn) {
        elements.practiceSessionBtn.addEventListener('click', practiceSessionWrongQuestions);
    }
    
    // 重新开始本次练习按钮
    if (elements.restartSessionBtn) {
        elements.restartSessionBtn.addEventListener('click', restartSession);
    }
    
    // 查看历史记录按钮
    const viewHistoryBtn = document.createElement('button');
    viewHistoryBtn.className = 'btn';
    viewHistoryBtn.id = 'viewHistoryBtn';
    viewHistoryBtn.textContent = '查看历史记录';
    elements.settings.appendChild(viewHistoryBtn);
    elements.viewHistoryBtn = viewHistoryBtn;
    
    if (elements.viewHistoryBtn) {
        elements.viewHistoryBtn.addEventListener('click', showHistory);
    }
    
    if (elements.clearHistoryBtn) {
        elements.clearHistoryBtn.addEventListener('click', clearHistory);
    }
    
    if (elements.closeHistoryBtn) {
        elements.closeHistoryBtn.addEventListener('click', () => {
            elements.historyPanel.style.display = 'none';
            elements.settings.style.display = 'flex';
            elements.startBtn.style.display = 'block';
        });
    }
}

/**
 * 初始化游戏
 */
window.onload = function() {
    // 初始化音效系统
    initSoundSystem();
    
    // 预加载音频
    elements.cheerSound.load();
    
    // 从 localStorage 加载数据
    gameState.wrongBook = loadWrongBookFromLocalStorage();
    gameState.history = loadHistoryFromLocalStorage();
    
    // 设置错题本代理
    setupWrongBookProxy();
    
    // 初始化事件监听
    initEvents();
};
