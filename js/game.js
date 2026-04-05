// 游戏核心逻辑模块 - 处理题目生成、答案检查等核心功能

/**
 * 重置游戏状态（不清除错题本）
 */
function resetGameState() {
    gameState.score = 0;
    gameState.correctCount = 0;
    gameState.wrongCount = 0;
    gameState.streak = 0;
    gameState.isAnswering = true;
    gameState.inWrongPractice = false;
    gameState.wrongPracticeQueue = [];
    gameState.currentPracticeIndex = 0;
    gameState.practiceStats = {
        total: 0,
        mastered: 0,
        practiced: 0
    };
    gameState.sessionQuestions = [];
    gameState.sessionWrongQuestions = [];
    gameState.sessionCorrectQuestions = [];
    gameState.currentQuestionIndex = 0;
    
    elements.score.textContent = gameState.score;
    elements.correctCount.textContent = gameState.correctCount;
    elements.wrongCount.textContent = gameState.wrongCount;
    elements.streakCount.textContent = gameState.streak;
    
    elements.practiceInfo.style.display = 'none';
    elements.practiceStats.style.display = 'none';
    
    elements.streakCount.parentElement.style.display = 'block';
    
    elements.answerContainer.style.display = 'flex';
    elements.controls.style.display = 'flex';
}

/**
 * 生成题目
 */
function generateQuestion() {
    updateProgressBar();
    
    // 如果在错题练习模式，从队列中获取题目
    if (gameState.inWrongPractice && gameState.wrongPracticeQueue.length > 0) {
        if (gameState.currentPracticeIndex < gameState.wrongPracticeQueue.length) {
            const question = gameState.wrongPracticeQueue[gameState.currentPracticeIndex];
            gameState.currentQuestion = {
                num1: question.num1,
                num2: question.num2,
                num3: question.num3,
                operator: question.operator,
                operator2: question.operator2,
                answer: question.answer,
                expression: question.expression,
                unknownPosition: question.unknownPosition || 'result',
                originalExpression: question.originalExpression || question.expression,
                wrongBookIndex: question.originalIndex
            };
            
            elements.question.textContent = gameState.currentQuestion.expression;
            elements.answerInput.value = '';
            elements.answerInput.focus();
            elements.question.classList.remove('correct', 'wrong');
            
            updatePracticeProgress();
            return;
        }
    }
    
    // 检查是否完成所有题目
    if (gameState.currentQuestionIndex >= gameState.questionCount) {
        showSessionResult();
        return;
    }
    
    let num1, num2, num3, operator, operator2, answer, expression;
    
    // 根据运算级别生成题目
    if (gameState.level === 'three') {
        // 三级运算：num1 op1 num2 op2 num3 = ?
        const operationType = gameState.operation === 'both' ? 
            (Math.random() > 0.5 ? 'add' : 'subtract') : 
            gameState.operation;
        
        if (operationType === 'add') {
            num1 = Math.floor(Math.random() * (Math.floor(gameState.rangeLimit / 3) || 1)) + 1;
            num2 = Math.floor(Math.random() * (Math.floor((gameState.rangeLimit - num1) / 2) || 1)) + 1;
            num3 = Math.floor(Math.random() * (gameState.rangeLimit - num1 - num2)) + 1;
            
            answer = num1 + num2 + num3;
            operator = '+';
            operator2 = '+';
        } else if (operationType === 'subtract') {
            num1 = Math.floor(Math.random() * gameState.rangeLimit) + 3;
            num2 = Math.floor(Math.random() * (Math.floor(num1 / 2) || 1)) + 1;
            num3 = Math.floor(Math.random() * (num1 - num2)) + 1;
            
            answer = num1 - num2 - num3;
            operator = '-';
            operator2 = '-';
        } else {
            if (Math.random() > 0.5) {
                num1 = Math.floor(Math.random() * (gameState.rangeLimit - 2)) + 1;
                num2 = Math.floor(Math.random() * (gameState.rangeLimit - num1)) + 1;
                num3 = Math.floor(Math.random() * (num1 + num2 + 1)) + 1;
                if (num3 > num1 + num2) num3 = num1 + num2;
                
                answer = num1 + num2 - num3;
                operator = '+';
                operator2 = '-';
            } else {
                num1 = Math.floor(Math.random() * gameState.rangeLimit) + 1;
                num2 = Math.floor(Math.random() * num1) + 1;
                num3 = Math.floor(Math.random() * (gameState.rangeLimit - (num1 - num2) + 1)) + 1;
                
                answer = num1 - num2 + num3;
                operator = '-';
                operator2 = '+';
            }
        }
        
        expression = `${num1} ${operator} ${num2} ${operator2} ${num3} = ?`;
        
        gameState.currentQuestion = {
            num1, num2, num3, operator, operator2, answer, expression,
            originalExpression: `${num1} ${operator} ${num2} ${operator2} ${num3} = ${answer}`
        };
        
    } else {
        // 两级运算
        const maxValue = gameState.maxValue;
        const operationType = gameState.operation === 'both' ? 
            (Math.random() > 0.5 ? 'add' : 'subtract') : 
            gameState.operation;
        
        if (operationType === 'add') {
            num1 = Math.floor(Math.random() * (gameState.rangeLimit - 1)) + 1;
            num2 = Math.floor(Math.random() * (gameState.rangeLimit - num1)) + 1;
            answer = num1 + num2;
            operator = '+';
        } else {
            num1 = Math.floor(Math.random() * gameState.rangeLimit) + 1;
            num2 = Math.floor(Math.random() * num1) + 1;
            answer = num1 - num2;
            operator = '-';
        }
        
        if (gameState.unknownPositionMode === 'random') {
            const unknownPositions = ['first', 'second', 'result'];
            const unknownPosition = unknownPositions[Math.floor(Math.random() * unknownPositions.length)];
            
            if (unknownPosition === 'first') {
                if (operationType === 'add') {
                    expression = `? + ${num2} = ${answer}`;
                } else {
                    expression = `? - ${num2} = ${answer}`;
                }
                answer = num1;
            } else if (unknownPosition === 'second') {
                if (operationType === 'add') {
                    expression = `${num1} + ? = ${answer}`;
                } else {
                    expression = `${num1} - ? = ${answer}`;
                }
                answer = num2;
            } else {
                expression = `${num1} ${operator} ${num2} = ?`;
            }
            
            let originalExpression;
            if (unknownPosition === 'first') {
                if (operator === '+') {
                    originalExpression = `${num1} + ${num2} = ${num1 + num2}`;
                } else {
                    originalExpression = `${num1} - ${num2} = ${num1 - num2}`;
                }
            } else if (unknownPosition === 'second') {
                if (operator === '+') {
                    originalExpression = `${num1} + ${num2} = ${num1 + num2}`;
                } else {
                    originalExpression = `${num1} - ${num2} = ${num1 - num2}`;
                }
            } else {
                originalExpression = `${num1} ${operator} ${num2} = ${answer}`;
            }
            
            gameState.currentQuestion = {
                num1, num2, operator, answer, expression, unknownPosition, originalExpression
            };
        } else {
            expression = `${num1} ${operator} ${num2} = ?`;
            
            gameState.currentQuestion = {
                num1, num2, operator, answer, expression,
                originalExpression: `${num1} ${operator} ${num2} = ${answer}`
            };
        }
        
        gameState.sessionQuestions.push({
            ...gameState.currentQuestion,
            userAnswer: null,
            isCorrect: false
        });
        
        elements.question.textContent = gameState.currentQuestion.expression;
        elements.answerInput.value = '';
        elements.answerInput.focus();
        elements.question.classList.remove('correct', 'wrong');
        
        elements.practiceInfo.style.display = 'none';
        elements.practiceStats.style.display = 'none';
        return;
    }
    
    gameState.sessionQuestions.push({
        ...gameState.currentQuestion,
        userAnswer: null,
        isCorrect: false
    });
    
    elements.question.textContent = gameState.currentQuestion.expression;
    elements.answerInput.value = '';
    elements.answerInput.focus();
    elements.question.classList.remove('correct', 'wrong');
    
    elements.practiceInfo.style.display = 'none';
    elements.practiceStats.style.display = 'none';
}

/**
 * 更新进度条
 */
function updateProgressBar() {
    const progress = Math.min(100, (gameState.currentQuestionIndex / gameState.questionCount) * 100);
    elements.progressFill.style.width = `${progress}%`;
    elements.progressText.textContent = `第 ${gameState.currentQuestionIndex + 1} 题 / 共 ${gameState.questionCount} 题`;
}

/**
 * 检查答案
 */
function checkAnswer() {
    if (!gameState.isAnswering) return;
    
    gameState.isAnswering = false;
    
    const userAnswer = parseInt(elements.answerInput.value);
    
    if (isNaN(userAnswer)) {
        showModal('请输入一个有效的数字！');
        gameState.isAnswering = true;
        return;
    }
    
    const correctAnswer = gameState.currentQuestion.answer;
    const questionIndex = gameState.sessionQuestions.length - 1;
    
    gameState.sessionQuestions[questionIndex].userAnswer = userAnswer;
    
    if (userAnswer === correctAnswer) {
        handleCorrectAnswer();
    } else {
        handleWrongAnswer();
    }
}

/**
 * 处理答对的情况
 */
function handleCorrectAnswer() {
    gameState.correctCount++;
    
    const { num1, num2, num3, operator, operator2, answer: correctAnswer, unknownPosition, originalExpression, expression } = gameState.currentQuestion;
    let fullExpression;
    
    if (num3 !== undefined && operator2 !== undefined) {
        fullExpression = originalExpression;
    } else {
        if (gameState.inWrongPractice || (gameState.unknownPositionMode === 'random' && unknownPosition && unknownPosition !== 'result')) {
            fullExpression = originalExpression;
        } else {
            fullExpression = `${num1} ${operator} ${num2} = ${correctAnswer}`;
        }
    }
    
    elements.question.textContent = fullExpression;
    elements.question.classList.add('correct');

    if (gameState.soundEnabled) {
        playCheerSound();
    }

    const questionIndex = gameState.sessionQuestions.length - 1;
    gameState.sessionQuestions[questionIndex].isCorrect = true;
    
    if (gameState.inWrongPractice && gameState.currentQuestion.wrongBookIndex !== undefined) {
        const questionIndex = gameState.currentQuestion.wrongBookIndex;
        const question = gameState.wrongBook[questionIndex];
        
        question.correctStreak = (question.correctStreak || 0) + 1;

        if (question.correctStreak >= 3) {
            question.mastered = true;
            
            let masteredExpression;
            if (question.num3 !== undefined && question.operator2 !== undefined) {
                masteredExpression = question.originalExpression + " ✓ 已掌握！";
            } else {
                masteredExpression = question.originalExpression + " ✓ 已掌握！";
            }
            
            elements.question.textContent = masteredExpression;
            
            gameState.practiceStats.mastered++;
            updatePracticeProgress();
        }

        gameState.wrongBook[questionIndex] = question;
        gameState.practiceStats.practiced++;
    }
    
    setTimeout(() => {
        nextQuestion();
    }, 1500);
    
    elements.score.textContent = gameState.score;
    elements.correctCount.textContent = gameState.correctCount;
    elements.wrongCount.textContent = gameState.wrongCount;
    
    showSimpleCelebration();
}

/**
 * 处理答错的情况
 */
function handleWrongAnswer() {
    gameState.wrongCount++;
    
    elements.question.classList.add('wrong');
    elements.answerInput.value = '';
    setTimeout(() => {
        elements.question.classList.remove('wrong');
    }, 500);
    
    elements.wrongCount.textContent = gameState.wrongCount;
    
    const questionIndex = gameState.sessionQuestions.length - 1;
    gameState.sessionQuestions[questionIndex].isCorrect = false;
    
    const { num1, num2, num3, operator, operator2, answer, expression, originalExpression, unknownPosition } = gameState.currentQuestion;
    
    let existingIndex;
    if (num3 !== undefined && operator2 !== undefined) {
        existingIndex = gameState.wrongBook.findIndex(item => 
            item.num1 === num1 && 
            item.num2 === num2 && 
            item.num3 === num3 &&
            item.operator === operator &&
            item.operator2 === operator2
        );
    } else {
        existingIndex = gameState.wrongBook.findIndex(item => 
            item.num1 === num1 && 
            item.num2 === num2 && 
            item.operator === operator
        );
    }
    
    if (existingIndex === -1) {
        gameState.wrongBook.push({
            num1, num2, num3, operator, operator2, answer, expression,
            originalExpression, unknownPosition,
            correctStreak: 0,
            mastered: false
        });
    } else if (gameState.inWrongPractice) {
        gameState.wrongBook[existingIndex].correctStreak = 0;
    }
    
    setTimeout(() => {
        nextQuestion();
    }, 1000);
}

/**
 * 下一题
 */
function nextQuestion() {
    gameState.currentQuestionIndex++;
    
    if (gameState.inWrongPractice) {
        gameState.currentPracticeIndex++;
        
        if (gameState.currentPracticeIndex >= gameState.wrongPracticeQueue.length) {
            const allMastered = gameState.wrongBook.every(q => q.mastered);
            
            if (allMastered) {
                elements.question.innerHTML = '<div class="mastery-message">恭喜！所有错题都已掌握！</div>';
                elements.answerContainer.style.display = 'none';
                elements.controls.style.display = 'none';
                
                elements.streakCount.parentElement.style.display = 'block';
                
                const homeButton = document.createElement('button');
                homeButton.className = 'btn action-btn';
                homeButton.textContent = '回到主页面';
                homeButton.addEventListener('click', goToHomePage);
                elements.question.appendChild(homeButton);
                return;
            } else {
                startWrongPractice();
                return;
            }
        }
    }
    
    generateQuestion();
    gameState.isAnswering = true;
}

/**
 * 显示本次练习结果
 */
function showSessionResult() {
    // 隐藏进度条和答题相关元素
    elements.progressContainer.style.display = 'none';
    elements.answerContainer.style.display = 'none';
    elements.controls.style.display = 'none';
    
    const total = gameState.sessionQuestions.length;
    const correct = gameState.sessionQuestions.filter(q => q.isCorrect).length;
    const wrong = total - correct;
    const score = Math.round((correct / total) * 100);
    
    gameState.sessionCorrectQuestions = gameState.sessionQuestions.filter(q => q.isCorrect);
    gameState.sessionWrongQuestions = gameState.sessionQuestions.filter(q => !q.isCorrect);
    
    elements.sessionTotal.textContent = total;
    elements.sessionCorrect.textContent = correct;
    elements.sessionWrong.textContent = wrong;
    elements.sessionScore.textContent = score;
    
    // 显示错题列表
    elements.sessionWrongQuestions.innerHTML = '';
    gameState.sessionWrongQuestions.forEach(question => {
        const item = document.createElement('div');
        item.className = 'session-question wrong';
        
        let originalExpression;
        if (question.num3 !== undefined && question.operator2 !== undefined) {
            originalExpression = question.originalExpression || 
                `${question.num1} ${question.operator} ${question.num2} ${question.operator2} ${question.num3} = ${question.answer}`;
        } else {
            originalExpression = question.originalExpression || 
                `${question.num1} ${question.operator} ${question.num2} = ${question.answer}`;
        }
        
        item.innerHTML = `
            <div>${originalExpression}</div>
            <div>你的答案: ${question.userAnswer} | 正确答案: ${question.answer}</div>
        `;
        elements.sessionWrongQuestions.appendChild(item);
    });
    
    // 显示正确题目列表
    elements.sessionCorrectQuestions.innerHTML = '';
    gameState.sessionCorrectQuestions.forEach(question => {
        const item = document.createElement('div');
        item.className = 'session-question correct';
        
        let originalExpression;
        if (question.num3 !== undefined && question.operator2 !== undefined) {
            originalExpression = question.originalExpression || 
                `${question.num1} ${question.operator} ${question.num2} ${question.operator2} ${question.num3} = ${question.answer}`;
        } else {
            originalExpression = question.originalExpression || 
                `${question.num1} ${question.operator} ${question.num2} = ${question.answer}`;
        }
        
        item.innerHTML = `
            <div>${originalExpression}</div>
            <div>你的答案: ${question.userAnswer} | 正确答案: ${question.answer}</div>
        `;
        elements.sessionCorrectQuestions.appendChild(item);
    });
    
    elements.sessionResult.style.display = 'block';

    gameState.sessionEndTime = new Date();
    const duration = Math.round((gameState.sessionEndTime - gameState.sessionStartTime) / 1000);
    
    // 准备题目列表用于保存
    const questionsList = gameState.sessionQuestions.map((q, index) => ({
        index: index + 1,
        expression: q.originalExpression || `${q.num1} ${q.operator} ${q.num2} = ${q.answer}`,
        userAnswer: q.userAnswer,
        correctAnswer: q.answer,
        isCorrect: q.isCorrect,
        num1: q.num1,
        num2: q.num2,
        operator: q.operator,
        num3: q.num3,
        operator2: q.operator2,
        unknownPosition: q.unknownPosition
    }));
    
    const historyRecord = {
        id: Date.now(),
        date: gameState.sessionStartTime.toLocaleString('zh-CN'),
        duration: duration,
        totalQuestions: gameState.sessionQuestions.length,
        correct: gameState.sessionQuestions.filter(q => q.isCorrect).length,
        wrong: gameState.sessionQuestions.filter(q => !q.isCorrect).length,
        score: Math.round((gameState.sessionQuestions.filter(q => q.isCorrect).length / gameState.sessionQuestions.length) * 100),
        range: gameState.maxValue,
        operation: gameState.operation,
        level: gameState.level,
        questions: questionsList  // 添加题目列表
    };
    
    gameState.history.unshift(historyRecord);
    saveHistoryToLocalStorage();
}
