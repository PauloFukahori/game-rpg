// Motor de jogo - Exploração de mapa estilo Pokémon Fire Red

class GameLoop {
    constructor(canvasId, player, mapId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        
        this.player = player;
        this.currentMap = MAPS_DATA[mapId];
        
        // Configurações
        this.tileSize = this.currentMap.tileSize;
        this.viewportWidth = 15; // Tiles visíveis horizontalmente
        this.viewportHeight = 11; // Tiles visíveis verticalmente
        
        // Ajustar canvas
        this.canvas.width = this.viewportWidth * this.tileSize;
        this.canvas.height = this.viewportHeight * this.tileSize;
        
        // Posição do jogador no mapa
        if (!player.x || !player.y) {
            player.x = this.currentMap.spawnPoint.x;
            player.y = this.currentMap.spawnPoint.y;
        }
        
        // Controles
        this.keys = {};
        this.moveDelay = 150; // ms entre movimentos
        this.lastMoveTime = 0;
        this.stepCounter = 0;
        
        // Estado
        this.isRunning = false;
        this.isPaused = false;
        
        // NPCs no mapa
        this.npcs = this.currentMap.npcs || [];
        
        // Mobs andando no mapa
        this.wanderingMobs = [];
        this.initializeWanderingMobs();
        this.mobMoveDelay = 500; // ms entre movimentos dos mobs
        this.lastMobMoveTime = 0;
        
        // Sistema de partículas
        this.particles = [];
        
        // Efeitos visuais
        this.screenShake = 0;
        this.flashEffect = 0;
        
        // Callbacks
        this.onEncounter = null;
        this.onPortal = null;
        this.onPause = null;
        
        this.setupControls();
    }
    
    initializeWanderingMobs() {
        // Criar mobs aleatórios que andam pelo mapa
        const mobCount = 5; // Quantidade de mobs visíveis
        
        for (let i = 0; i < mobCount; i++) {
            let mobX, mobY;
            let attempts = 0;
            
            // Encontrar posição válida
            do {
                mobX = Math.floor(Math.random() * this.currentMap.width);
                mobY = Math.floor(Math.random() * this.currentMap.height);
                attempts++;
            } while ((checkCollision(this.currentMap, mobX, mobY) || 
                     (mobX === this.player.x && mobY === this.player.y)) && 
                     attempts < 100);
            
            if (attempts < 100) {
                const mobTypes = ['slime', 'lobo', 'goblin', 'morcego'];
                const randomType = mobTypes[Math.floor(Math.random() * mobTypes.length)];
                
                this.wanderingMobs.push({
                    id: `mob_${i}`,
                    type: randomType,
                    x: mobX,
                    y: mobY,
                    direction: ['up', 'down', 'left', 'right'][Math.floor(Math.random() * 4)],
                    sprite: IMAGE_PATHS.enemies[randomType] || null,
                    moveTimer: 0
                });
            }
        }
    }
    
    setupControls() {
        // Teclas
        window.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;
            
            // Tecla ESC para pausar
            if (e.key === 'Escape') {
                this.togglePause();
            }
            
            // Tecla I para inventário
            if (e.key.toLowerCase() === 'i' && this.onPause) {
                this.onPause('inventory');
            }
            
            // Tecla M para mapa
            if (e.key.toLowerCase() === 'm' && this.onPause) {
                this.onPause('map');
            }
        });
        
        window.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
        });
    }
    
    start() {
        this.isRunning = true;
        this.gameLoop();
    }
    
    stop() {
        this.isRunning = false;
    }
    
    togglePause() {
        this.isPaused = !this.isPaused;
        if (this.onPause) {
            this.onPause(this.isPaused ? 'pause' : 'resume');
        }
    }
    
    gameLoop() {
        if (!this.isRunning) return;
        
        if (!this.isPaused) {
            this.update();
            this.render();
        }
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    update() {
        const currentTime = Date.now();
        
        // Atualizar partículas
        this.updateParticles();
        
        // Atualizar efeitos
        if (this.screenShake > 0) this.screenShake *= 0.9;
        if (this.flashEffect > 0) this.flashEffect -= 0.05;
        
        // Atualizar mobs andando
        if (currentTime - this.lastMobMoveTime > this.mobMoveDelay) {
            this.updateWanderingMobs();
            this.lastMobMoveTime = currentTime;
        }
        
        // Verificar movimento
        if (currentTime - this.lastMoveTime > this.moveDelay) {
            let moved = false;
            let newX = this.player.x;
            let newY = this.player.y;
            let newDirection = this.player.direction;
            
            if (this.keys['arrowup'] || this.keys['w']) {
                newY--;
                newDirection = 'up';
                moved = true;
            } else if (this.keys['arrowdown'] || this.keys['s']) {
                newY++;
                newDirection = 'down';
                moved = true;
            } else if (this.keys['arrowleft'] || this.keys['a']) {
                newX--;
                newDirection = 'left';
                moved = true;
            } else if (this.keys['arrowright'] || this.keys['d']) {
                newX++;
                newDirection = 'right';
                moved = true;
            }
            
            if (moved) {
                // Atualizar direção sempre
                this.player.direction = newDirection;
                
                // Verificar colisão
                if (!checkCollision(this.currentMap, newX, newY)) {
                    this.player.x = newX;
                    this.player.y = newY;
                    this.lastMoveTime = currentTime;
                    this.stepCounter++;
                    
                    // Verificar portal
                    this.checkPortal();
                    
                    // Verificar encontro
                    if (checkForEncounter(this.currentMap, newX, newY)) {
                        this.triggerEncounter();
                    }
                    
                    // Verificar NPC
                    this.checkNPC();
                }
            }
        }
    }
    
    render() {
        // Aplicar screen shake
        this.ctx.save();
        if (this.screenShake > 0) {
            const shakeX = (Math.random() - 0.5) * this.screenShake;
            const shakeY = (Math.random() - 0.5) * this.screenShake;
            this.ctx.translate(shakeX, shakeY);
        }
        
        // Limpar canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Calcular offset da câmera (centralizar player)
        const cameraX = this.player.x - Math.floor(this.viewportWidth / 2);
        const cameraY = this.player.y - Math.floor(this.viewportHeight / 2);
        
        // Renderizar tiles
        for (let y = 0; y < this.viewportHeight; y++) {
            for (let x = 0; x < this.viewportWidth; x++) {
                const mapX = cameraX + x;
                const mapY = cameraY + y;
                
                // Verificar se está dentro do mapa
                if (mapY >= 0 && mapY < this.currentMap.height && 
                    mapX >= 0 && mapX < this.currentMap.width) {
                    
                    const tileId = this.currentMap.tiles[mapY][mapX];
                    this.renderTile(tileId, x * this.tileSize, y * this.tileSize);
                } else {
                    // Renderizar tile preto fora do mapa
                    this.ctx.fillStyle = '#000';
                    this.ctx.fillRect(x * this.tileSize, y * this.tileSize, this.tileSize, this.tileSize);
                }
            }
        }
        
        // Renderizar mobs andando
        this.renderWanderingMobs(cameraX, cameraY);
        
        // Renderizar NPCs
        this.npcs.forEach(npc => {
            const screenX = (npc.x - cameraX) * this.tileSize;
            const screenY = (npc.y - cameraY) * this.tileSize;
            
            if (screenX >= 0 && screenX < this.canvas.width && 
                screenY >= 0 && screenY < this.canvas.height) {
                this.renderNPC(npc, screenX, screenY);
            }
        });
        
        // Renderizar player (sempre no centro)
        const playerScreenX = Math.floor(this.viewportWidth / 2) * this.tileSize;
        const playerScreenY = Math.floor(this.viewportHeight / 2) * this.tileSize;
        this.renderPlayer(playerScreenX, playerScreenY);
        
        // Renderizar partículas
        this.renderParticles();
        
        // Renderizar UI do mapa
        this.renderMapUI();
        
        // Restaurar transformações
        this.ctx.restore();
        
        // Efeito de flash
        if (this.flashEffect > 0) {
            this.ctx.fillStyle = `rgba(255, 255, 255, ${this.flashEffect * 0.5})`;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
    
    renderTile(tileId, x, y) {
        const tileConfig = TILE_CONFIG[tileId];
        if (!tileConfig) return;
        
        // Por enquanto usar cores, depois sprites
        this.ctx.fillStyle = tileConfig.color;
        this.ctx.fillRect(x, y, this.tileSize, this.tileSize);
        
        // Adicionar textura simples
        if (tileId === 0) { // Grama
            this.ctx.fillStyle = 'rgba(0, 100, 0, 0.2)';
            this.ctx.fillRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4);
        } else if (tileId === 3) { // Água
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            this.ctx.fillRect(x, y, this.tileSize, 4);
        }
    }
    
    renderPlayer(x, y) {
        // Tentar carregar sprite do player
        const playerSprite = getLoadedImage('classes', this.player.classId);
        
        if (playerSprite && gameState && gameState.imagesLoaded) {
            // Renderizar sprite real
            this.ctx.save();
            
            // Adicionar sombra
            this.ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
            this.ctx.shadowBlur = 8;
            this.ctx.shadowOffsetY = 4;
            
            this.ctx.drawImage(
                playerSprite,
                x,
                y,
                this.tileSize,
                this.tileSize
            );
            
            this.ctx.restore();
            
            // Barra de HP sobre o player
            const hpPercent = this.player.hp / this.player.maxHp;
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            this.ctx.fillRect(x + 4, y - 4, this.tileSize - 8, 4);
            this.ctx.fillStyle = hpPercent > 0.5 ? '#4CAF50' : hpPercent > 0.25 ? '#FFA500' : '#FF0000';
            this.ctx.fillRect(x + 4, y - 4, (this.tileSize - 8) * hpPercent, 4);
            
        } else {
            // Fallback: renderizar sprite simples
            const color = '#4A90E2';
            
            // Sombra
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.beginPath();
            this.ctx.ellipse(x + 16, y + 28, 12, 4, 0, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Corpo
            this.ctx.fillStyle = color;
            this.ctx.fillRect(x + 6, y + 8, 20, 20);
            
            // Cabeça
            this.ctx.fillStyle = '#FFD700';
            this.ctx.beginPath();
            this.ctx.arc(x + 16, y + 10, 8, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Direção (seta simples)
            this.ctx.fillStyle = '#FFF';
            this.ctx.beginPath();
            
            switch (this.player.direction) {
                case 'up':
                    this.ctx.moveTo(x + 16, y + 5);
                    this.ctx.lineTo(x + 12, y + 10);
                    this.ctx.lineTo(x + 20, y + 10);
                    break;
                case 'down':
                    this.ctx.moveTo(x + 16, y + 27);
                    this.ctx.lineTo(x + 12, y + 22);
                    this.ctx.lineTo(x + 20, y + 22);
                    break;
                case 'left':
                    this.ctx.moveTo(x + 5, y + 16);
                    this.ctx.lineTo(x + 10, y + 12);
                    this.ctx.lineTo(x + 10, y + 20);
                    break;
                case 'right':
                    this.ctx.moveTo(x + 27, y + 16);
                    this.ctx.lineTo(x + 22, y + 12);
                    this.ctx.lineTo(x + 22, y + 20);
                    break;
            }
            
            this.ctx.fill();
            
            // Borda
            this.ctx.strokeStyle = '#000';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(x + 6, y + 8, 20, 20);
        }
    }
    
    renderNPC(npc, x, y) {
        // Renderizar NPC simples
        this.ctx.fillStyle = '#E91E63';
        this.ctx.fillRect(x + 6, y + 8, 20, 20);
        
        // Indicador de diálogo
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '16px Arial';
        this.ctx.fillText('!', x + 14, y + 6);
    }
    
    renderMapUI() {
        // Nome do mapa (canto superior esquerdo)
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        this.ctx.fillRect(5, 5, 250, 35);
        this.ctx.strokeStyle = '#FFD700';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(5, 5, 250, 35);
        
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.fillText(this.currentMap.name, 15, 28);
        
        // Contador de passos
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '10px Arial';
        this.ctx.fillText(`Passos: ${this.stepCounter}`, 165, 28);
        
        // Coordenadas (debug)
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        this.ctx.fillRect(this.canvas.width - 105, 5, 100, 35);
        this.ctx.strokeStyle = '#FFD700';
        this.ctx.strokeRect(this.canvas.width - 105, 5, 100, 35);
        
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '10px Arial';
        this.ctx.fillText(`X:${this.player.x} Y:${this.player.y}`, this.canvas.width - 95, 20);
        this.ctx.fillText(`Mobs: ${this.wanderingMobs.length}`, this.canvas.width - 95, 33);
        
        // Dica de controles (canto inferior)
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(5, this.canvas.height - 25, 300, 20);
        
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '9px Arial';
        this.ctx.fillText('WASD: Mover | I: Inventário | ESC: Menu', 10, this.canvas.height - 10);
    }
    
    checkPortal() {
        const portal = this.currentMap.portals.find(p => p.x === this.player.x && p.y === this.player.y);
        if (portal && this.onPortal) {
            this.onPortal(portal);
        }
    }
    
    triggerEncounter() {
        if (this.onEncounter) {
            const mob = generateRandomMob(this.currentMap.encounterZone);
            if (mob) {
                this.stop();
                this.onEncounter(mob);
            }
        }
    }
    
    checkNPC() {
        // Verificar se há NPC adjacente na direção que o player está olhando
        let checkX = this.player.x;
        let checkY = this.player.y;
        
        switch (this.player.direction) {
            case 'up': checkY--; break;
            case 'down': checkY++; break;
            case 'left': checkX--; break;
            case 'right': checkX++; break;
        }
        
        const npc = this.npcs.find(n => n.x === checkX && n.y === checkY);
        if (npc && this.keys[' ']) { // Espaço para interagir
            this.interactWithNPC(npc);
        }
    }
    
    interactWithNPC(npc) {
        console.log(`${npc.id}: ${npc.dialog}`);
        
        // Aqui você pode chamar um callback ou mostrar um diálogo
        if (npc.id === 'merchant' && this.onPause) {
            this.onPause('shop');
        } else if (npc.id === 'healer') {
            this.healPlayer();
        }
    }
    
    healPlayer() {
        if (this.player.gold >= 20) {
            this.player.gold -= 20;
            this.player.hp = this.player.maxHp;
            this.player.mp = this.player.maxMp;
            console.log('Você foi curado!');
        } else {
            console.log('Gold insuficiente!');
        }
    }
    
    updateWanderingMobs() {
        this.wanderingMobs.forEach(mob => {
            // 70% chance de se mover
            if (Math.random() < 0.7) {
                // 30% chance de mudar de direção
                if (Math.random() < 0.3) {
                    const directions = ['up', 'down', 'left', 'right'];
                    mob.direction = directions[Math.floor(Math.random() * directions.length)];
                }
                
                let newX = mob.x;
                let newY = mob.y;
                
                switch (mob.direction) {
                    case 'up': newY--; break;
                    case 'down': newY++; break;
                    case 'left': newX--; break;
                    case 'right': newX++; break;
                }
                
                // Verificar se a nova posição é válida
                if (!checkCollision(this.currentMap, newX, newY)) {
                    // Verificar colisão com outros mobs
                    const collision = this.wanderingMobs.some(otherMob => 
                        otherMob.id !== mob.id && otherMob.x === newX && otherMob.y === newY
                    );
                    
                    if (!collision) {
                        mob.x = newX;
                        mob.y = newY;
                        
                        // Se colidir com o player, iniciar batalha
                        if (mob.x === this.player.x && mob.y === this.player.y) {
                            this.triggerMobEncounter(mob);
                        }
                    }
                }
            }
        });
    }
    
    triggerMobEncounter(mob) {
        if (this.onEncounter) {
            // Efeito visual de encontro
            this.screenShake = 10;
            this.flashEffect = 1;
            this.createEncounterParticles(mob.x, mob.y);
            
            // Remover mob do mapa temporariamente
            const mobIndex = this.wanderingMobs.findIndex(m => m.id === mob.id);
            if (mobIndex !== -1) {
                this.wanderingMobs.splice(mobIndex, 1);
            }
            
            // Criar mob de batalha baseado no tipo
            const mobData = MOBS_DATA[mob.type];
            if (mobData) {
                const battleMob = new Mob(
                    mobData.name,
                    mobData.stats.hp,
                    mobData.stats.mp,
                    mobData.stats.atk,
                    mobData.stats.def,
                    mobData.stats.spd,
                    mobData.skills,
                    mobData.rewards.xp,
                    mobData.rewards.gold
                );
                battleMob.id = mob.type;
                
                setTimeout(() => {
                    this.stop();
                    this.onEncounter(battleMob);
                }, 300);
            }
        }
    }
    
    createEncounterParticles(x, y) {
        const cameraX = this.player.x - Math.floor(this.viewportWidth / 2);
        const cameraY = this.player.y - Math.floor(this.viewportHeight / 2);
        const screenX = (x - cameraX) * this.tileSize + this.tileSize / 2;
        const screenY = (y - cameraY) * this.tileSize + this.tileSize / 2;
        
        for (let i = 0; i < 20; i++) {
            const angle = (Math.PI * 2 * i) / 20;
            const speed = 2 + Math.random() * 3;
            
            this.particles.push({
                x: screenX,
                y: screenY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                decay: 0.02,
                color: '#FF' + Math.floor(Math.random() * 100).toString(16) + '00',
                size: 4 + Math.random() * 4
            });
        }
    }
    
    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= p.decay;
            
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }
    
    renderParticles() {
        this.particles.forEach(p => {
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = p.life;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.globalAlpha = 1;
        });
    }
    
    renderWanderingMobs(cameraX, cameraY) {
        this.wanderingMobs.forEach(mob => {
            const screenX = (mob.x - cameraX) * this.tileSize;
            const screenY = (mob.y - cameraY) * this.tileSize;
            
            // Só renderizar se estiver na tela
            if (screenX >= -this.tileSize && screenX < this.canvas.width && 
                screenY >= -this.tileSize && screenY < this.canvas.height) {
                
                // Tentar carregar sprite do mob
                const mobSprite = getLoadedImage('enemies', mob.type);
                
                if (mobSprite && gameState.imagesLoaded) {
                    // Renderizar sprite real
                    this.ctx.drawImage(
                        mobSprite,
                        screenX,
                        screenY,
                        this.tileSize,
                        this.tileSize
                    );
                } else {
                    // Fallback: renderizar forma simples
                    this.ctx.fillStyle = '#8B0000';
                    this.ctx.fillRect(screenX + 4, screenY + 4, this.tileSize - 8, this.tileSize - 8);
                    
                    // Olhos
                    this.ctx.fillStyle = '#FF0000';
                    this.ctx.fillRect(screenX + 8, screenY + 8, 4, 4);
                    this.ctx.fillRect(screenX + 20, screenY + 8, 4, 4);
                    
                    // Borda
                    this.ctx.strokeStyle = '#000';
                    this.ctx.lineWidth = 2;
                    this.ctx.strokeRect(screenX + 4, screenY + 4, this.tileSize - 8, this.tileSize - 8);
                }
                
                // Indicador de perigo
                this.ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
                this.ctx.beginPath();
                this.ctx.arc(screenX + this.tileSize/2, screenY + this.tileSize/2, this.tileSize/2, 0, Math.PI * 2);
                this.ctx.fill();
            }
        });
    }
    
    changeMap(mapId, x, y) {
        this.currentMap = MAPS_DATA[mapId];
        this.player.x = x;
        this.player.y = y;
        this.npcs = this.currentMap.npcs || [];
        this.wanderingMobs = [];
        this.initializeWanderingMobs();
    }
}
