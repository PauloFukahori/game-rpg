// Sistema de UI - Menus, Inventário e Loja

class UIManager {
    constructor() {
        // Telas
        this.startScreen = document.getElementById('start-screen');
        this.classSelectionScreen = document.getElementById('class-selection-screen');
        this.mapScreen = document.getElementById('map-screen');
        this.battleScreen = document.getElementById('battle-screen');
        this.menuScreen = document.getElementById('menu-screen');
        this.inventoryScreen = document.getElementById('inventory-screen');
        this.shopScreen = document.getElementById('shop-screen');
        
        this.currentScreen = 'start';
    }
    
    showScreen(screenName) {
        // Esconder todas as telas
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
            screen.style.display = 'none';
        });
        
        // Mostrar tela solicitada
        this.currentScreen = screenName;
        const targetScreen = document.getElementById(screenName);
        
        if (targetScreen) {
            targetScreen.style.display = 'flex';
            targetScreen.classList.add('active');
        }
    }
    
    // ===== TELA INICIAL =====
    setupStartScreen(onStart, onLoad) {
        const startBtn = document.getElementById('start-btn');
        const loadBtn = document.getElementById('load-btn');
        
        startBtn.addEventListener('click', onStart);
        
        if (hasSaveData()) {
            loadBtn.style.display = 'block';
            loadBtn.addEventListener('click', onLoad);
        } else {
            loadBtn.style.display = 'none';
        }
    }
    
    // ===== SELEÇÃO DE CLASSE =====
    setupClassSelection(onClassSelected) {
        const container = document.getElementById('classes-container');
        container.innerHTML = '';
        
        Object.keys(CLASSES_DATA).forEach(classId => {
            const classData = CLASSES_DATA[classId];
            
            const classCard = document.createElement('div');
            classCard.classList.add('class-card');
            
            // Buscar caminho da imagem
            const imagePath = IMAGE_PATHS && IMAGE_PATHS.classes ? IMAGE_PATHS.classes[classId] : null;
            
            // Criar HTML com imagem real ou fallback
            let spriteHTML = '';
            if (imagePath) {
                spriteHTML = `<img src="${imagePath}" alt="${classData.name}" class="class-sprite-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                             <div class="class-sprite-fallback" style="display:none; background-color: ${getColorFromSprite(classData.sprite)}"></div>`;
            } else {
                spriteHTML = `<div class="class-sprite-fallback" style="background-color: ${getColorFromSprite(classData.sprite)}"></div>`;
            }
            
            classCard.innerHTML = `
                <div class="class-sprite">
                    ${spriteHTML}
                </div>
                <h3>${classData.name}</h3>
                <p>${classData.description}</p>
                <div class="class-stats">
                    <span>HP: ${classData.stats.hp}</span>
                    <span>MP: ${classData.stats.mp}</span>
                    <span>ATK: ${classData.stats.atk}</span>
                    <span>DEF: ${classData.stats.def}</span>
                    <span>SPD: ${classData.stats.spd}</span>
                </div>
            `;
            
            // Adicionar evento de clique
            classCard.addEventListener('click', () => {
                console.log('Classe selecionada:', classId);
                if (typeof onClassSelected === 'function') {
                    onClassSelected(classId);
                } else {
                    console.error('onClassSelected não é uma função:', onClassSelected);
                }
            });
            
            container.appendChild(classCard);
        });
    }
    
    // ===== HUD DO MAPA =====
    updateMapHUD(player) {
        const playerHpText = document.getElementById('hud-hp');
        const playerMpText = document.getElementById('hud-mp');
        const playerLevelText = document.getElementById('hud-level');
        const playerGoldText = document.getElementById('hud-gold');
        const playerXpText = document.getElementById('hud-xp');
        
        if (playerHpText) playerHpText.textContent = `HP: ${player.hp}/${player.maxHp}`;
        if (playerMpText) playerMpText.textContent = `MP: ${player.mp}/${player.maxMp}`;
        if (playerLevelText) playerLevelText.textContent = `Lv: ${player.level}`;
        if (playerGoldText) playerGoldText.textContent = `Gold: ${player.gold}`;
        if (playerXpText) playerXpText.textContent = `XP: ${player.xp}/${player.xpToNextLevel}`;
    }
    
    // ===== INVENTÁRIO =====
    showInventory(player, onClose, onUseItem, onEquipItem) {
        this.showScreen('inventory');
        
        const container = document.getElementById('inventory-container');
        const equipmentContainer = document.getElementById('equipment-container');
        
        // Limpar
        container.innerHTML = '';
        equipmentContainer.innerHTML = '';
        
        // Equipamentos atuais
        equipmentContainer.innerHTML = '<h3>Equipamentos</h3>';
        
        ['weapon', 'armor', 'accessory'].forEach(slot => {
            const itemId = player.equipment[slot];
            const slotDiv = document.createElement('div');
            slotDiv.classList.add('equipment-slot');
            
            if (itemId) {
                const item = ITEMS_DATA[itemId];
                slotDiv.innerHTML = `
                    <strong>${slot.toUpperCase()}:</strong> ${item.name}
                    <button class="small-btn" data-action="unequip-${slot}">Desequipar</button>
                `;
            } else {
                slotDiv.innerHTML = `<strong>${slot.toUpperCase()}:</strong> Vazio`;
            }
            
            equipmentContainer.appendChild(slotDiv);
        });
        
        // Inventário
        container.innerHTML = '<h3>Inventário</h3>';
        
        if (player.inventory.length === 0) {
            container.innerHTML += '<p>Inventário vazio</p>';
        } else {
            player.inventory.forEach(invItem => {
                const item = ITEMS_DATA[invItem.id];
                if (!item) return;
                
                const itemDiv = document.createElement('div');
                itemDiv.classList.add('inventory-item');
                
                itemDiv.innerHTML = `
                    <div>
                        <strong>${item.name}</strong> ${item.stackable ? `(${invItem.quantity})` : ''}
                        <p class="item-desc">${item.description}</p>
                    </div>
                    <div class="item-actions">
                        ${item.type === 'consumable' ? '<button class="small-btn" data-action="use">Usar</button>' : ''}
                        ${item.type === 'weapon' ? '<button class="small-btn" data-action="equip-weapon">Equipar</button>' : ''}
                        ${item.type === 'armor' ? '<button class="small-btn" data-action="equip-armor">Equipar</button>' : ''}
                        ${item.type === 'accessory' ? '<button class="small-btn" data-action="equip-accessory">Equipar</button>' : ''}
                    </div>
                `;
                
                // Event listeners
                const useBtn = itemDiv.querySelector('[data-action="use"]');
                if (useBtn) {
                    useBtn.addEventListener('click', () => {
                        const result = player.useItem(invItem.id);
                        alert(result.message);
                        this.showInventory(player, onClose, onUseItem, onEquipItem);
                    });
                }
                
                ['weapon', 'armor', 'accessory'].forEach(slot => {
                    const equipBtn = itemDiv.querySelector(`[data-action="equip-${slot}"]`);
                    if (equipBtn) {
                        equipBtn.addEventListener('click', () => {
                            const result = player.equipItem(invItem.id, slot);
                            alert(result.message);
                            this.showInventory(player, onClose, onUseItem, onEquipItem);
                        });
                    }
                });
                
                container.appendChild(itemDiv);
            });
        }
        
        // Botão fechar
        const closeBtn = document.getElementById('inventory-close-btn');
        if (closeBtn) {
            closeBtn.onclick = onClose;
        }
    }
    
    // ===== LOJA =====
    showShop(player, onClose, onPurchase) {
        this.showScreen('shop');
        
        const container = document.getElementById('shop-container');
        const goldDisplay = document.getElementById('shop-gold');
        
        // Atualizar gold
        goldDisplay.textContent = `Seu Gold: ${player.gold}`;
        
        // Limpar
        container.innerHTML = '<h3>Loja</h3>';
        
        SHOP_ITEMS.forEach(itemId => {
            const item = ITEMS_DATA[itemId];
            if (!item) return;
            
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('shop-item');
            
            itemDiv.innerHTML = `
                <div>
                    <strong>${item.name}</strong> - ${item.price} Gold
                    <p class="item-desc">${item.description}</p>
                    ${item.stats ? `<p class="item-stats">Stats: ${JSON.stringify(item.stats)}</p>` : ''}
                </div>
                <button class="buy-btn" ${player.gold < item.price ? 'disabled' : ''}>
                    Comprar
                </button>
            `;
            
            const buyBtn = itemDiv.querySelector('.buy-btn');
            buyBtn.addEventListener('click', () => {
                if (player.gold >= item.price) {
                    player.gold -= item.price;
                    player.addToInventory(itemId, 1);
                    alert(`Você comprou ${item.name}!`);
                    this.showShop(player, onClose, onPurchase);
                } else {
                    alert('Gold insuficiente!');
                }
            });
            
            container.appendChild(itemDiv);
        });
        
        // Botão fechar
        const closeBtn = document.getElementById('shop-close-btn');
        if (closeBtn) {
            closeBtn.onclick = onClose;
        }
    }
    
    // ===== MENU DE PAUSA =====
    showPauseMenu(player, onResume, onInventory, onShop, onSave, onQuit) {
        this.showScreen('menu');
        
        const container = document.getElementById('pause-menu-container');
        container.innerHTML = '';
        
        const buttons = [
            { text: 'Continuar', action: onResume },
            { text: 'Inventário', action: onInventory },
            { text: 'Loja', action: onShop },
            { text: 'Salvar Jogo', action: onSave },
            { text: 'Sair do Jogo', action: onQuit }
        ];
        
        buttons.forEach(btn => {
            const button = document.createElement('button');
            button.textContent = btn.text;
            button.classList.add('menu-btn');
            button.addEventListener('click', btn.action);
            container.appendChild(button);
        });
    }
}
