// ===== MAIN.JS - Controle Principal do Jogo =====

// Estado global do jogo
const gameState = {
    player: null,
    gameLoop: null,
    battleSystem: null,
    currentMap: 'mapa1',
    uiManager: null,
    imagesLoaded: false,
    audioEnabled: true,
    bgMusic: null
};

// Inicialização do jogo
function init() {
    console.log('🎮 Iniciando Pixel Quest...');
    
    // Mostrar loading
    showLoading();
    
    // Pré-carregar todas as imagens
    preloadImages()
        .then(loadedImages => {
            LOADED_IMAGES = loadedImages;
            gameState.imagesLoaded = true;
            console.log('✅ Imagens carregadas:', Object.keys(loadedImages).length);
            hideLoading();
            setupStartScreen();
        })
        .catch(error => {
            console.warn('⚠️ Algumas imagens não carregaram:', error);
            gameState.imagesLoaded = false;
            hideLoading();
            setupStartScreen();
        });
    
    // Inicializar UI Manager
    gameState.uiManager = new UIManager();
    
    // Tentar carregar música de fundo
    initAudio();
}

function showLoading() {
    const startScreen = document.getElementById('start-screen');
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'loading-screen';
    loadingDiv.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <h2 style="color: #FFD700; font-size: 2rem; margin-bottom: 20px;">Carregando...</h2>
            <div style="width: 200px; height: 20px; background: rgba(0,0,0,0.5); border: 2px solid #FFD700; border-radius: 10px; margin: 0 auto; overflow: hidden;">
                <div id="loading-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #FFD700, #FFA500); transition: width 0.3s;"></div>
            </div>
            <p style="color: #FFF; margin-top: 20px; font-size: 0.8rem;">Preparando sua aventura...</p>
        </div>
    `;
    startScreen.appendChild(loadingDiv);
    
    // Animação de progresso
    let progress = 0;
    const interval = setInterval(() => {
        progress += 5;
        const bar = document.getElementById('loading-bar');
        if (bar) bar.style.width = progress + '%';
        if (progress >= 100) clearInterval(interval);
    }, 100);
}

function hideLoading() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) loadingScreen.remove();
}

function initAudio() {
    try {
        gameState.bgMusic = new Audio('audio/bgm_menu.mp3');
        gameState.bgMusic.loop = true;
        gameState.bgMusic.volume = 0.3;
        
        // Tentar tocar quando usuário interagir
        document.addEventListener('click', () => {
            if (gameState.audioEnabled && gameState.bgMusic.paused) {
                gameState.bgMusic.play().catch(e => console.log('Áudio bloqueado:', e));
            }
        }, { once: true });
    } catch (error) {
        console.warn('Áudio não disponível:', error);
    }
}

function setupStartScreen() {
    const startBtn = document.getElementById('start-btn');
    const loadBtn = document.getElementById('load-btn');
    
    // Verificar se existe save
    if (localStorage.getItem('pixelquest_save')) {
        loadBtn.style.display = 'block';
    }
    
    startBtn.onclick = () => {
        console.log('Novo jogo iniciado');
        gameState.uiManager.showScreen('class-selection-screen');
        gameState.uiManager.setupClassSelection(onClassSelected);
    };
    
    loadBtn.onclick = () => {
        console.log('Carregando jogo salvo');
        const savedData = loadGame();
        if (savedData) {
            gameState.player = savedData.player;
            gameState.currentMap = savedData.currentMap || 'mapa1';
            startExploration();
        } else {
            alert('Erro ao carregar o jogo!');
        }
    };
}

function onClassSelected(classId) {
    console.log('🎯 onClassSelected chamado com:', classId);
    
    if (!classId || !CLASSES_DATA[classId]) {
        console.error('❌ Classe inválida:', classId);
        alert('Erro ao selecionar classe!');
        return;
    }
    
    // Criar player
    const classData = CLASSES_DATA[classId];
    console.log('📋 Dados da classe:', classData);
    
    // Construtor Player agora só recebe classId
    gameState.player = new Player(classId);
    
    // Adicionar propriedades necessárias para o mapa
    gameState.player.direction = 'down';
    gameState.player.x = 0;
    gameState.player.y = 0;
    
    // Adicionar inventário inicial
    if (typeof INITIAL_INVENTORY !== 'undefined') {
        INITIAL_INVENTORY.forEach(itemId => {
            gameState.player.addToInventory(itemId);
        });
    }
    
    console.log('✅ Player criado:', gameState.player);
    
    // Iniciar exploração
    setTimeout(() => {
        startExploration();
    }, 100);
}

function startExploration() {
    console.log('🗺️ Iniciando exploração do mapa:', gameState.currentMap);
    
    // Validações
    if (!gameState.player) {
        console.error('❌ Player não existe!');
        return;
    }
    
    if (!MAPS_DATA || !MAPS_DATA[gameState.currentMap]) {
        console.error('❌ Mapa não encontrado:', gameState.currentMap);
        return;
    }
    
    // Mostrar tela do mapa
    console.log('📺 Mostrando tela do mapa...');
    gameState.uiManager.showScreen('map-screen');
    
    // Aguardar um frame para garantir que o DOM está pronto
    setTimeout(() => {
        try {
            // Inicializar loop do jogo
            console.log('🎮 Inicializando GameLoop...');
            gameState.gameLoop = new GameLoop('game-canvas', gameState.player, gameState.currentMap);
            gameState.gameLoop.onEncounter = onEncounterTriggered;
            gameState.gameLoop.onPause = (action) => {
                if (action === 'inventory') {
                    gameState.gameLoop.stop();
                    gameState.uiManager.showInventory(gameState.player, () => {
                        updateMapHUD();
                        gameState.uiManager.showScreen('map-screen');
                        gameState.gameLoop.start();
                    });
                }
            };
            
            // Iniciar o loop
            console.log('▶️ Iniciando game loop...');
            gameState.gameLoop.start();
            
            // Atualizar HUD
            updateMapHUD();
            
            // Configurar controles de menu
            setupMapControls();
            
            console.log('✅ Exploração iniciada com sucesso!');
        } catch (error) {
            console.error('❌ Erro ao iniciar exploração:', error);
            alert('Erro ao iniciar o jogo: ' + error.message);
        }
    }, 50);
}

function onEncounterTriggered(mob) {
    console.log('💥 Encontro de batalha!', mob);
    
    // Se não tiver mob (encontro aleatório), gerar um
    if (!mob) {
        mob = generateRandomMob(gameState.currentMap);
    }
    
    if (!mob) {
        console.error('Erro ao gerar mob!');
        if (gameState.gameLoop) gameState.gameLoop.start();
        return;
    }
    
    // Iniciar batalha
    gameState.battleSystem = new BattleSystem(gameState.player, mob);
    gameState.battleSystem.onBattleEnd = onBattleEnd;
    gameState.battleSystem.start();
}

function onBattleEnd(victory, escaped = false) {
    console.log('Batalha finalizada. Vitória:', victory, 'Fugiu:', escaped);
    
    if (escaped) {
        // Jogador fugiu
        console.log('Player fugiu da batalha');
        updateMapHUD();
        gameState.uiManager.showScreen('map-screen');
        if (gameState.gameLoop) gameState.gameLoop.start();
        return;
    }
    
    if (victory) {
        // Vitória
        console.log('Player venceu!');
        
        // Salvar automaticamente
        saveGame({
            player: gameState.player,
            currentMap: gameState.currentMap,
            timestamp: Date.now()
        });
        
        updateMapHUD();
        
        // Voltar ao mapa
        setTimeout(() => {
            gameState.uiManager.showScreen('map-screen');
            if (gameState.gameLoop) gameState.gameLoop.start();
        }, 2000);
        
    } else {
        // Derrota
        console.log('Player foi derrotado...');
        
        setTimeout(() => {
            if (confirm('Você foi derrotado! Deseja tentar novamente?')) {
                // Restaurar HP/MP
                gameState.player.hp = gameState.player.maxHp;
                gameState.player.mp = gameState.player.maxMp;
                
                // Perder gold
                const goldLost = Math.floor(gameState.player.gold * 0.1);
                gameState.player.gold -= goldLost;
                if (gameState.player.gold < 0) gameState.player.gold = 0;
                
                alert(`Você perdeu ${goldLost} gold!`);
                
                updateMapHUD();
                gameState.uiManager.showScreen('map-screen');
                if (gameState.gameLoop) gameState.gameLoop.start();
            } else {
                // Voltar ao menu
                location.reload();
            }
        }, 1000);
    }
}

function updateMapHUD() {
    if (!gameState.player) return;
    
    document.getElementById('hud-level').textContent = `Lv: ${gameState.player.level}`;
    document.getElementById('hud-hp').textContent = `HP: ${gameState.player.hp}/${gameState.player.maxHp}`;
    document.getElementById('hud-mp').textContent = `MP: ${gameState.player.mp}/${gameState.player.maxMp}`;
    document.getElementById('hud-gold').textContent = `Gold: ${gameState.player.gold}`;
    document.getElementById('hud-xp').textContent = `XP: ${gameState.player.xp}/${gameState.player.xpToNextLevel}`;
}

function setupMapControls() {
    // Tecla I - Inventário
    document.addEventListener('keydown', (e) => {
        if (e.key === 'i' || e.key === 'I') {
            if (document.getElementById('map-screen').classList.contains('active')) {
                gameState.gameLoop.stop();
                gameState.uiManager.showInventory(gameState.player, () => {
                    updateMapHUD();
                    gameState.gameLoop.start();
                });
            }
        }
        
        // Tecla ESC - Menu de Pausa
        if (e.key === 'Escape') {
            if (document.getElementById('map-screen').classList.contains('active')) {
                gameState.gameLoop.stop();
                gameState.uiManager.showPauseMenu(
                    () => {
                        // Continuar
                        gameState.gameLoop.start();
                    },
                    () => {
                        // Inventário
                        gameState.uiManager.showInventory(gameState.player, () => {
                            updateMapHUD();
                            gameState.uiManager.showPauseMenu(null, null, null, () => gameState.gameLoop.start(), null);
                        });
                    },
                    () => {
                        // Loja
                        gameState.uiManager.showShop(gameState.player, () => {
                            updateMapHUD();
                            gameState.uiManager.showPauseMenu(null, null, null, () => gameState.gameLoop.start(), null);
                        });
                    },
                    () => {
                        // Salvar
                        saveGame({
                            player: gameState.player,
                            currentMap: gameState.currentMap,
                            timestamp: Date.now()
                        });
                        alert('Jogo salvo com sucesso!');
                        gameState.gameLoop.start();
                    },
                    () => {
                        // Sair
                        if (confirm('Deseja salvar antes de sair?')) {
                            saveGame({
                                player: gameState.player,
                                currentMap: gameState.currentMap,
                                timestamp: Date.now()
                            });
                        }
                        location.reload();
                    }
                );
            }
        }
    });
}

// Auto-save a cada 5 minutos
setInterval(() => {
    if (gameState.player) {
        saveGame({
            player: gameState.player,
            currentMap: gameState.currentMap,
            timestamp: Date.now()
        });
        console.log('💾 Auto-save realizado');
    }
}, 5 * 60 * 1000);

// Iniciar o jogo quando a página carregar
window.addEventListener('DOMContentLoaded', init);

console.log('📜 Main.js carregado!');
