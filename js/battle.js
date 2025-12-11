let jogadorAtual;
let inimigoAtual;
let turnoAtual = "player";
let currentMobIndex = 0; // Para controlar o progresso no mapa

const DOMElements = {
    battleScreen: document.getElementById('battle-screen'),
    log: document.getElementById('battle-log'),
    menu: document.getElementById('battle-menu'),
    skillsMenu: document.getElementById('skills-menu'),
    // Jogador UI
    playerSprite: document.getElementById('player-sprite'),
    playerHPFill: document.getElementById('player-health-bar').querySelector('.bar-fill'),
    playerHPText: document.getElementById('player-hp-text'),
    playerMPFill: document.getElementById('player-mp-bar').querySelector('.bar-fill'),
    playerMPText: document.getElementById('player-mp-text'),
    playerClassName: document.getElementById('player-class-name'),
    playerGold: document.getElementById('player-gold'),
    // Inimigo UI
    enemySprite: document.getElementById('enemy-sprite'),
    enemyHPFill: document.getElementById('enemy-health-bar').querySelector('.bar-fill'),
    enemyHPText: document.getElementById('enemy-hp-text'),
};

// --- Funções de UI ---

function logBatalha(msg) {
    const p = document.createElement('p');
    p.textContent = msg;
    DOMElements.log.prepend(p);
    // Limita o log a 5 mensagens
    if (DOMElements.log.children.length > 5) {
        DOMElements.log.removeChild(DOMElements.log.lastChild);
    }
}

function atualizarUIBatalha() {
    // Jogador
    const pHP = jogadorAtual.currentHP;
    const pMaxHP = jogadorAtual.maxHP;
    const pMP = jogadorAtual.currentMP;
    const pMaxMP = jogadorAtual.maxMP;

    DOMElements.playerHPFill.style.width = `${(pHP / pMaxHP) * 100}%`;
    DOMElements.playerHPText.textContent = `${pHP} / ${pMaxHP}`;
    DOMElements.playerMPFill.style.width = `${(pMP / pMaxMP) * 100}%`;
    DOMElements.playerMPText.textContent = `${pMP} / ${pMaxMP}`;
    DOMElements.playerGold.textContent = jogadorAtual.gold;

    // Inimigo
    const eHP = inimigoAtual.currentHP;
    const eMaxHP = inimigoAtual.maxHP;
    DOMElements.enemyHPFill.style.width = `${(eHP / eMaxHP) * 100}%`;
    DOMElements.enemyHPText.textContent = `${eHP} / ${eMaxHP}`;
    
    // Atualiza a cor de alerta na barra de HP
    DOMElements.enemyHPFill.style.backgroundColor = eHP / eMaxHP > 0.3 ? 'limegreen' : 'red';
}

function mostrarMenu(menuId) {
    DOMElements.menu.classList.add('hidden-menu');
    DOMElements.skillsMenu.classList.add('hidden-menu');
    document.getElementById(menuId).classList.remove('hidden-menu');
}

// --- Lógica de Batalha ---

export function iniciarBatalha(player) {
    jogadorAtual = player;
    currentMobIndex = 0; // Reinicia o progresso
    
    // Inicializa a batalha contra o primeiro mob
    prepararProximaBatalha();
    
    // Configura UI inicial
    DOMElements.playerSprite.src = jogadorAtual.sprite;
    DOMElements.playerClassName.textContent = jogadorAtual.nome;
    
    // Troca de tela (simulação)
    document.querySelector('.screen.active').classList.add('hidden');
    document.querySelector('.screen.active').classList.remove('active');
    DOMElements.battleScreen.classList.remove('hidden');
    DOMElements.battleScreen.classList.add('active');
}

function prepararProximaBatalha() {
    if (currentMobIndex >= MOBS.length) {
        logBatalha("Fase concluída! Parabéns!");
        // TODO: Implementar transição de mapa ou tela de vitória final
        alert("Parabéns! Você completou esta fase do jogo!");
        return;
    }

    const mobData = MOBS[currentMobIndex];
    inimigoAtual = new Mob(mobData);
    
    // Configura UI do Inimigo
    DOMElements.enemySprite.src = inimigoAtual.sprite;
    DOMElements.enemySprite.style.backgroundColor = mobData.isBoss ? '#800000' : '#ff5555'; // Cor diferente para Boss
    
    atualizarUIBatalha();
    logBatalha(`Um ${inimigoAtual.nome} selvagem apareceu!`);
    
    turnoAtual = "player";
    proximoTurno();
}

function proximoTurno() {
    if (jogadorAtual.currentHP <= 0) {
        logBatalha("Você foi derrotado! Fim de Jogo.");
        mostrarMenu('battle-menu');
        // TODO: Implementar tela de Game Over
        alert("Fim de Jogo!");
        return;
    }
    
    if (inimigoAtual.currentHP <= 0) {
        vitoria();
        return;
    }

    if (turnoAtual === "player") {
        logBatalha("Sua vez. Escolha uma ação:");
        mostrarMenu('battle-menu');
    } else {
        mostrarMenu('battle-menu'); // Oculta menus antes do turno do inimigo
        logBatalha(`É a vez do ${inimigoAtual.nome}...`);
        setTimeout(executarTurnoInimigo, 1500); 
    }
}

function executarTurnoInimigo() {
    const resultado = inimigoAtual.atacar(jogadorAtual);
    logBatalha(resultado.msg);
    atualizarUIBatalha();
    
    turnoAtual = "player";
    proximoTurno();
}

function vitoria() {
    logBatalha(`Você derrotou o ${inimigoAtual.nome}!`);
    jogadorAtual.xp += inimigoAtual.xpDrop;
    jogadorAtual.gold += inimigoAtual.goldDrop;
    logBatalha(`Você ganhou ${inimigoAtual.xpDrop} XP e ${inimigoAtual.goldDrop} Gold!`);
    
    // TODO: Adicionar lógica de ganho de item/arma
    
    // Avança para o próximo mob
    currentMobIndex++;
    
    // Pequeno delay antes de ir para o próximo
    setTimeout(prepararProximaBatalha, 3000);
}

// --- Ação do Jogador ---

function onSkillSelect(skill) {
    if (turnoAtual !== 'player') return;
    
    const resultado = jogadorAtual.causarDano(inimigoAtual, skill);

    if (!resultado.sucesso) {
        logBatalha(resultado.msg);
        // Permanece no turno do jogador
        mostrarMenu('skills-menu');
        return;
    }

    logBatalha(resultado.msg);
    atualizarUIBatalha(); 
    
    turnoAtual = "enemy";
    proximoTurno();
}

// Lida com cliques no menu de batalha principal
DOMElements.battleScreen.addEventListener('click', (e) => {
    if (turnoAtual !== 'player' || !e.target.dataset.action) return;

    const action = e.target.dataset.action;

    switch (action) {
        case 'attack':
            // Ataque básico é a primeira habilidade
            onSkillSelect(jogadorAtual.skills[0]); 
            break;
        case 'skill':
            renderizarSkillsMenu();
            mostrarMenu('skills-menu');
            break;
        case 'back':
            mostrarMenu('battle-menu');
            break;
        // case 'item': // Implementar depois
        // case 'flee': // Implementar depois
    }
});

function renderizarSkillsMenu() {
    DOMElements.skillsMenu.innerHTML = '';
    
    // Adiciona o botão de voltar primeiro
    const backButton = document.createElement('button');
    backButton.textContent = "Voltar";
    backButton.dataset.action = "back";
    DOMElements.skillsMenu.appendChild(backButton);
    
    // Adiciona os botões de habilidades
    jogadorAtual.skills.forEach(skill => {
        // Ignora o Ataque Básico (já tem botão dedicado)
        if (skill.nome === HABILIDADES.ATAQUE_BASICO.nome) return;

        const btn = document.createElement('button');
        btn.textContent = `${skill.nome} (MP: ${skill.custoMP})`;
        btn.addEventListener('click', () => onSkillSelect(skill));
        DOMElements.skillsMenu.appendChild(btn);
    });
}