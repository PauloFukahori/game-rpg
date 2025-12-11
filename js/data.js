// Placeholder de caminhos de imagens. Você deve substituir com seus próprios arquivos.
const ASSETS = {
    SPRITE_GUERREIRO: 'assets/images/guerreiro.png',
    SPRITE_FEITICEIRO: 'assets/images/feiticeiro.png',
    SPRITE_SLIME: 'assets/images/mob_slime.png',
    SPRITE_GOBLIN: 'assets/images/mob_goblin.png',
    // ... adicione mais sprites aqui
};

// --- HABILIDADES ---
const HABILIDADES = {
    // ID: { nome: 'Nome', danoBase: 20, custoMP: 0, efeito: (player, target) => {} }
    
    ATAQUE_BASICO: { nome: "Ataque Básico", danoBase: 15, custoMP: 0, tipo: "fisico" },
    
    // Guerreiro
    CORTE_PODEROSO: { nome: "Corte Poderoso", danoBase: 35, custoMP: 10, tipo: "fisico" },
    DEFESA_TOTAL: { nome: "Defesa Total", danoBase: 0, custoMP: 5, tipo: "buff" },

    // Feiticeiro
    BOLA_DE_FOGO: { nome: "Bola de Fogo", danoBase: 50, custoMP: 20, tipo: "magico" },
    RAIO_GELADO: { nome: "Raio Gelado", danoBase: 30, custoMP: 10, tipo: "magico" },
    
    // ... adicione as habilidades para Ladino, Clérigo, etc.
};


// --- CLASSES ---
const CLASSES = {
    GUERREIRO: { 
        id: 'guerreiro', nome: "Guerreiro", hpBase: 150, mpBase: 20, ataqueBase: 20, defesaBase: 10, 
        sprite: ASSETS.SPRITE_GUERREIRO, 
        skills: [HABILIDADES.ATAQUE_BASICO, HABILIDADES.CORTE_PODEROSO, HABILIDADES.DEFESA_TOTAL]
    },
    FEITICEIRO: { 
        id: 'feiticeiro', nome: "Feiticeiro", hpBase: 90, mpBase: 100, ataqueBase: 10, defesaBase: 5, 
        sprite: ASSETS.SPRITE_FEITICEIRO, 
        skills: [HABILIDADES.ATAQUE_BASICO, HABILIDADES.BOLA_DE_FOGO, HABILIDADES.RAIO_GELADO]
    },
    // Aqui você adicionaria as outras 6 classes com suas habilidades.
    // ARQUEIRO, LADINO, CLÉRIGO, BÁRBARO, PALADINO, NECROMANTE
};

// --- MOBS ---
const MOBS = [
    // Mapa 1 Mobs
    { nome: "Slime", hp: 40, ataque: 8, defesa: 2, xp: 5, gold: 2, sprite: ASSETS.SPRITE_SLIME },
    { nome: "Morcego", hp: 30, ataque: 12, defesa: 1, xp: 6, gold: 3, sprite: ASSETS.SPRITE_SLIME },
    
    // Mapa 1 Boss
    { nome: "Goblin Rei", hp: 150, ataque: 25, defesa: 8, xp: 50, gold: 30, sprite: ASSETS.SPRITE_GOBLIN, isBoss: true }
];