# 加减法小天才 - 项目结构

## 📁 目录树

```
加减法小天才/
│
├── 📄 index.html                    # 主HTML文件 (9.5KB, 230行)
│   └── 页面结构和模块引用
│
├── 📁 css/                          # 样式文件夹
│   ├── 📄 main.css                  # 主要样式 (9.4KB, 550行)
│   │   ├── 音效控制样式
│   │   ├── 历史记录面板样式
│   │   ├── 基础样式 (*, body, container)
│   │   ├── 设置区域样式
│   │   ├── 游戏容器样式
│   │   ├── 统计信息样式
│   │   ├── 错题本样式
│   │   ├── 练习信息和进度条
│   │   ├── 会话结果样式
│   │   └── 自定义对话框样式
│   │
│   ├── 📄 animations.css            # 动画效果 (1.5KB, 80行)
│   │   ├── 庆祝动画 (@keyframes scale, pulse)
│   │   ├── 错误动画 (@keyframes shake)
│   │   └── 特效容器 (.confetti, .particle, .firework等)
│   │
│   └── 📄 responsive.css            # 响应式设计 (0.7KB, 40行)
│       └── 移动端适配 (@media查询)
│
├── 📁 js/                           # JavaScript文件夹
│   ├── 📄 storage.js                # 本地存储管理 (2.0KB, 80行)
│   │   ├── saveWrongBookToLocalStorage()
│   │   ├── loadWrongBookFromLocalStorage()
│   │   ├── saveHistoryToLocalStorage()
│   │   ├── loadHistoryFromLocalStorage()
│   │   ├── clearAllHistory()
│   │   ├── clearWrongBook()
│   │   └── setupWrongBookProxy()
│   │
│   ├── 📄 sound.js                  # 音效管理 (1.4KB, 60行)
│   │   ├── toggleSound()
│   │   ├── playCheerSound()
│   │   └── playExplosionSound()
│   │
│   ├── 📄 effects.js                # 视觉特效 (13.5KB, 500行)
│   │   ├── showSimpleCelebration()
│   │   ├── createSimpleConfetti()
│   │   ├── showCelebration()
│   │   ├── createFireworks()
│   │   ├── createFireworkTrail()
│   │   ├── createExplosion()
│   │   ├── createStars()
│   │   ├── createSparkles()
│   │   ├── showWrongAnswerExplosion()
│   │   ├── createBigRedCross()
│   │   ├── createExplosionEffect()
│   │   └── getRandomColor()
│   │
│   ├── 📄 history.js                # 历史记录管理 (2.7KB, 100行)
│   │   ├── showHistory()
│   │   ├── renderHistory()
│   │   ├── clearHistory()
│   │   ├── formatDuration()
│   │   ├── getOperationName()
│   │   └── getLevelName()
│   │
│   ├── 📄 game.js                   # 游戏核心逻辑 (18.4KB, 600行)
│   │   ├── resetGameState()
│   │   ├── generateQuestion()
│   │   ├── updateProgressBar()
│   │   ├── checkAnswer()
│   │   ├── handleCorrectAnswer()
│   │   ├── handleWrongAnswer()
│   │   ├── nextQuestion()
│   │   └── showSessionResult()
│   │
│   └── 📄 app.js                    # 主应用逻辑 (11.5KB, 400行)
│       ├── startGame()
│       ├── goToHomePage()
│       ├── resetMastery()
│       ├── showWrongBook()
│       ├── renderWrongBook()
│       ├── startWrongPractice()
│       ├── shuffleArray()
│       ├── updatePracticeProgress()
│       ├── practiceSessionWrongQuestions()
│       ├── restartSession()
│       ├── showModal()
│       ├── showConfirmModal()
│       ├── initEvents()
│       └── window.onload
│
├── 📁 assets/                       # 资源文件夹（预留）
│   └── (可放置音频、图片等资源)
│
├── 📄 README.md                     # 优化说明文档
├── 📄 OPTIMIZATION.md               # 详细优化对比
├── 📄 USAGE.md                      # 用户使用指南
└── 📄 PROJECT_STRUCTURE.md          # 本文件
```

## 📊 文件统计

### HTML文件
- **数量**: 1个
- **总大小**: 9.5KB
- **总行数**: ~230行

### CSS文件
- **数量**: 3个
- **总大小**: 11.6KB
- **总行数**: ~670行
- **平均大小**: 3.9KB/文件

### JavaScript文件
- **数量**: 6个
- **总大小**: 49.5KB
- **总行数**: ~1,740行
- **平均大小**: 8.3KB/文件

### 文档文件
- **数量**: 4个
- README.md: 优化说明
- OPTIMIZATION.md: 详细对比
- USAGE.md: 使用指南
- PROJECT_STRUCTURE.md: 本文件

## 🔗 依赖关系

```
index.html
    ↓ (引入)
css/main.css
css/animations.css
css/responsive.css
    ↓ (引入)
js/storage.js      ← 最底层，无依赖
js/sound.js        ← 依赖 gameState
js/effects.js      ← 依赖 elements
js/history.js      ← 依赖 gameState, elements, storage.js
js/game.js         ← 依赖 storage.js, sound.js, effects.js
js/app.js          ← 依赖所有以上模块
```

## 📦 模块职责

| 模块 | 主要职责 | 导出函数 | 依赖 |
|------|---------|---------|------|
| storage.js | 数据持久化 | save/load/clear 函数 | 无 |
| sound.js | 音效控制 | toggleSound, playCheerSound | gameState |
| effects.js | 视觉特效 | showCelebration, createExplosion等 | elements |
| history.js | 历史记录 | showHistory, renderHistory | gameState, elements, storage |
| game.js | 游戏逻辑 | generateQuestion, checkAnswer等 | gameState, elements, 其他模块 |
| app.js | 应用初始化 | initEvents, startGame等 | 所有以上模块 |

## 🎯 代码组织原则

### 1. 单一职责 (Single Responsibility)
每个文件只负责一个功能领域：
- `storage.js` 只管数据存储
- `sound.js` 只管音频播放
- `effects.js` 只管视觉效果

### 2. 低耦合 (Low Coupling)
模块间通过全局状态（gameState, elements）通信，减少直接依赖

### 3. 高内聚 (High Cohesion)
相关功能放在同一文件：
- 所有动画效果在 `effects.js`
- 所有游戏逻辑在 `game.js`

### 4. 渐进增强 (Progressive Enhancement)
- HTML提供基本结构
- CSS添加样式和动画
- JavaScript增强交互

## 🚀 扩展建议

### 添加新功能示例

**如需添加新的视觉效果**：
```
只需修改 effects.js 文件
不影响其他模块
```

**如需添加新的存储类型**：
```
在 storage.js 中添加新函数
在相应模块中调用
```

**如需修改游戏逻辑**：
```
只修改 game.js 文件
保持接口不变即可
```

## 📝 命名规范

### 文件命名
- 小写字母
- 多个单词用连字符 `-` 连接
- 语义清晰

### 函数命名
- camelCase（驼峰命名）
- 动词开头（如 `show`, `create`, `update`）
- 描述性强

### 变量命名
- gameState: 游戏状态
- elements: DOM元素集合
- 语义明确，不使用缩写

---

**总结**: 项目结构清晰，模块化程度高，易于维护和扩展。✨
