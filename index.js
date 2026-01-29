// Ойын мәліметтері
let gameState = {
    scoreA: 0,
    scoreB: 0,
    quarter: 1,
    gameClock: 600, // секундпен (10 минут)
    gameActive: false,
    gameTimer: null,
    totalGameTime: 0,
    selectedPlayer: "player1",
    players: {
        player1: { name: "Аслан Жұмабаев (#7)", points: 0, assists: 0, rebounds: 0, steals: 0, blocks: 0, minutes: 0 },
        player2: { name: "Мәди Бектанов (#11)", points: 0, assists: 0, rebounds: 0, steals: 0, blocks: 0, minutes: 0 },
        player3: { name: "Данияр Сағитов (#23)", points: 0, assists: 0, rebounds: 0, steals: 0, blocks: 0, minutes: 0 },
        player4: { name: "Ерлан Қасымов (#9)", points: 0, assists: 0, rebounds: 0, steals: 0, blocks: 0, minutes: 0 },
        player5: { name: "Нұрлан Омаров (#15)", points: 0, assists: 0, rebounds: 0, steals: 0, blocks: 0, minutes: 0 }
    }
};

// DOM элементтері
const scoreAElement = document.getElementById('scoreA');
const scoreBElement = document.getElementById('scoreB');
const quarterElement = document.getElementById('quarter');
const gameClockElement = document.getElementById('game-clock');
const totalGameTimeElement = document.getElementById('totalGameTime');
const totalScoreElement = document.getElementById('totalScore');
const playerSelectElement = document.getElementById('playerSelect');
const selectedPlayerNameElement = document.getElementById('selectedPlayerName');
const gameLogElement = document.getElementById('gameLog');

// Бастапқы күй
function initializeGame() {
    updateScoreboard();
    updatePlayerStats();
    formatClockDisplay();
    updateTotalStats();
}

// Есеп таблоын жаңарту
function updateScoreboard() {
    scoreAElement.textContent = gameState.scoreA;
    scoreBElement.textContent = gameState.scoreB;
    quarterElement.textContent = gameState.quarter;
    totalScoreElement.textContent = gameState.scoreA + gameState.scoreB;
}

// Ойыншы статистикасын жаңарту
function updatePlayerStats() {
    const player = gameState.players[gameState.selectedPlayer];
    
    document.getElementById('statPoints').textContent = player.points;
    document.getElementById('statAssists').textContent = player.assists;
    document.getElementById('statRebounds').textContent = player.rebounds;
    document.getElementById('statSteals').textContent = player.steals;
    document.getElementById('statBlocks').textContent = player.blocks;
    
    // Минуттарды форматтау
    const minutes = Math.floor(player.minutes / 60);
    const seconds = player.minutes % 60;
    document.getElementById('statMinutes').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    selectedPlayerNameElement.textContent = player.name;
}

// Уақытты форматтау
function formatClockDisplay() {
    const minutes = Math.floor(gameState.gameClock / 60);
    const seconds = gameState.gameClock % 60;
    gameClockElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    // Жалпы ойын уақыты
    const totalMinutes = Math.floor(gameState.totalGameTime / 60);
    const totalSeconds = gameState.totalGameTime % 60;
    totalGameTimeElement.textContent = `${totalMinutes.toString().padStart(2, '0')}:${totalSeconds.toString().padStart(2, '0')}`;
}

// Жалпы статистиканы жаңарту
function updateTotalStats() {
    totalScoreElement.textContent = gameState.scoreA + gameState.scoreB;
}

// Журналға жазба қосу
function addLogEntry(message) {
    const timestamp = new Date().toLocaleTimeString('kk-KZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    logEntry.textContent = `[${timestamp}] ${message}`;
    
    gameLogElement.appendChild(logEntry);
    gameLogElement.scrollTop = gameLogElement.scrollHeight;
}

// Есепті жаңарту
function updateScore(team, points) {
    if (!gameState.gameActive) {
        alert("Ойын басталмаған! Алдымен 'Ойынды бастау' батырмасын басыңыз.");
        return;
    }
    
    if (team === 'A') {
        gameState.scoreA += points;
        scoreAElement.textContent = gameState.scoreA;
        addLogEntry(`Алматы Тайгерс ${points} ұпай қосты. Жалпы: ${gameState.scoreA}`);
    } else {
        gameState.scoreB += points;
        scoreBElement.textContent = gameState.scoreB;
        addLogEntry(`Астана Волфс ${points} ұпай қосты. Жалпы: ${gameState.scoreB}`);
    }
    
    updateTotalStats();
}

// Статистиканы жаңарту
function updateStat(stat, value) {
    if (!gameState.gameActive) {
        alert("Ойын басталмаған! Алдымен 'Ойынды бастау' батырмасын басыңыз.");
        return;
    }
    
    const player = gameState.players[gameState.selectedPlayer];
    player[stat] += value;
    
    // Минуттарды жаңарту (әрбір статистикалық әрекет үшін 10 секунд қосу)
    if (gameState.gameActive) {
        player.minutes += 10;
    }
    
    updatePlayerStats();
    
    const statNames = {
        points: "ұпай",
        assists: "ассист",
        rebounds: "ребаунд",
        steals: "ұрлық",
        blocks: "блок-шот"
    };
    
    addLogEntry(`${player.name} ${value} ${statNames[stat]} қосты.`);
}

// Ойыншы таңдау
playerSelectElement.addEventListener('change', function() {
    gameState.selectedPlayer = this.value;
    updatePlayerStats();
});

// Ойыншы қосу функциясы
function addPlayer() {
    const playerName = prompt("Жаңа ойыншының атын енгізіңіз:");
    if (playerName) {
        const playerNumber = prompt("Ойыншының нөмірін енгізіңіз:");
        if (playerNumber) {
            const playerId = `player${Object.keys(gameState.players).length + 1}`;
            gameState.players[playerId] = {
                name: `${playerName} (#${playerNumber})`,
                points: 0,
                assists: 0,
                rebounds: 0,
                steals: 0,
                blocks: 0,
                minutes: 0
            };
            
            // Ойыншылар тізіміне қосу
            const option = document.createElement('option');
            option.value = playerId;
            option.textContent = `${playerName} (#${playerNumber})`;
            playerSelectElement.appendChild(option);
            
            addLogEntry(`Жаңа ойыншы қосылды: ${playerName} (#${playerNumber})`);
        }
    }
}

// Ойынды бастау
function startGame() {
    if (gameState.gameActive) {
        alert("Ойын қазірдің өзінде жүріп жатыр!");
        return;
    }
    
    gameState.gameActive = true;
    addLogEntry("Ойын басталды!");
    
    // Ойын таймерын қосу
    gameState.gameTimer = setInterval(function() {
        if (gameState.gameClock > 0) {
            gameState.gameClock--;
            gameState.totalGameTime++;
            formatClockDisplay();
            
            // Әр ойыншының минуттарын жаңарту (тек белсенді ойыншылар үшін)
            if (gameState.gameClock % 10 === 0) {
                gameState.players[gameState.selectedPlayer].minutes += 10;
                updatePlayerStats();
            }
            
            // Период аяқталды
            if (gameState.gameClock === 0) {
                addLogEntry(`${gameState.quarter}-ші период аяқталды!`);
                clearInterval(gameState.gameTimer);
                gameState.gameActive = false;
            }
        }
    }, 1000);
}

// Ойынды тоқтату
function pauseGame() {
    if (!gameState.gameActive) {
        alert("Ойын тоқтатылған немесе басталмаған!");
        return;
    }
    
    gameState.gameActive = false;
    clearInterval(gameState.gameTimer);
    addLogEntry("Ойын тоқтатылды.");
}

// Келесі период
function nextQuarter() {
    if (gameState.quarter >= 4) {
        alert("Ойын аяқталды! Төрт период ойналды.");
        return;
    }
    
    gameState.quarter++;
    gameState.gameClock = 600; // 10 минут
    quarterElement.textContent = gameState.quarter;
    formatClockDisplay();
    
    addLogEntry(`${gameState.quarter}-ші период басталды.`);
    
    // Егер ойын тоқтатылған болса, қайта бастау
    if (!gameState.gameActive) {
        startGame();
    }
}

// Ойынды қайта бастау
function resetGame() {
    // Таймерды тоқтату
    clearInterval(gameState.gameTimer);
    
    // Барлық мәліметтерді қалпына келтіру
    gameState = {
        scoreA: 0,
        scoreB: 0,
        quarter: 1,
        gameClock: 600,
        gameActive: false,
        gameTimer: null,
        totalGameTime: 0,
        selectedPlayer: "player1",
        players: {
            player1: { name: "Аслан Жұмабаев (#7)", points: 0, assists: 0, rebounds: 0, steals: 0, blocks: 0, minutes: 0 },
            player2: { name: "Мәди Бектанов (#11)", points: 0, assists: 0, rebounds: 0, steals: 0, blocks: 0, minutes: 0 },
            player3: { name: "Данияр Сағитов (#23)", points: 0, assists: 0, rebounds: 0, steals: 0, blocks: 0, minutes: 0 },
            player4: { name: "Ерлан Қасымов (#9)", points: 0, assists: 0, rebounds: 0, steals: 0, blocks: 0, minutes: 0 },
            player5: { name: "Нұрлан Омаров (#15)", points: 0, assists: 0, rebounds: 0, steals: 0, blocks: 0, minutes: 0 }
        }
    };
    
    // Интерфейсті жаңарту
    updateScoreboard();
    updatePlayerStats();
    formatClockDisplay();
    updateTotalStats();
    
    // Журналды тазалау
    gameLogElement.innerHTML = '<div class="log-entry">Ойын қайта басталды...</div>';
    
    addLogEntry("Ойын толығымен қайта басталды.");
}

// Журналды тазалау
function clearLog() {
    gameLogElement.innerHTML = '<div class="log-entry">Журнал тазаланды.</div>';
}

// Дәйексөз жүктеген кезде бастапқы күйді орнату
document.addEventListener('DOMContentLoaded', initializeGame);