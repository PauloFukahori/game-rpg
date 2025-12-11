// Sistema de Habilidades
const SKILLS = {
    // ===== GUERREIRO =====
    golpe_forte: {
        id: 'golpe_forte',
        name: 'Golpe Forte',
        description: 'Um ataque poderoso que causa dano físico elevado',
        mpCost: 10,
        damage: 25,
        damageType: 'physical',
        target: 'enemy',
        effect: null
    },
    defesa_solida: {
        id: 'defesa_solida',
        name: 'Defesa Sólida',
        description: 'Aumenta a defesa temporariamente',
        mpCost: 8,
        damage: 0,
        damageType: 'buff',
        target: 'self',
        effect: { type: 'def_buff', value: 15, duration: 3 }
    },
    investida: {
        id: 'investida',
        name: 'Investida',
        description: 'Ataque em área que causa dano médio',
        mpCost: 15,
        damage: 20,
        damageType: 'physical',
        target: 'enemy',
        effect: null
    },

    // ===== ARQUEIRO =====
    tiro_certeiro: {
        id: 'tiro_certeiro',
        name: 'Tiro Certeiro',
        description: 'Um tiro preciso com alta chance de crítico',
        mpCost: 12,
        damage: 22,
        damageType: 'physical',
        target: 'enemy',
        effect: { type: 'crit_chance', value: 50 }
    },
    flecha_dupla: {
        id: 'flecha_dupla',
        name: 'Flecha Dupla',
        description: 'Dispara duas flechas consecutivas',
        mpCost: 18,
        damage: 15,
        damageType: 'physical',
        target: 'enemy',
        effect: { type: 'double_hit' }
    },
    fuga_rapida: {
        id: 'fuga_rapida',
        name: 'Fuga Rápida',
        description: 'Aumenta a chance de fuga da batalha',
        mpCost: 5,
        damage: 0,
        damageType: 'utility',
        target: 'self',
        effect: { type: 'escape', value: 80 }
    },

    // ===== LADINO =====
    ataque_furtivo: {
        id: 'ataque_furtivo',
        name: 'Ataque Furtivo',
        description: 'Ataque surpresa com chance de crítico alto',
        mpCost: 14,
        damage: 28,
        damageType: 'physical',
        target: 'enemy',
        effect: { type: 'crit_chance', value: 70 }
    },
    furto: {
        id: 'furto',
        name: 'Furto',
        description: 'Rouba gold ou item do inimigo',
        mpCost: 10,
        damage: 5,
        damageType: 'physical',
        target: 'enemy',
        effect: { type: 'steal_gold', value: 50 }
    },
    veneno: {
        id: 'veneno',
        name: 'Veneno',
        description: 'Envenena o inimigo causando dano ao longo do tempo',
        mpCost: 12,
        damage: 10,
        damageType: 'physical',
        target: 'enemy',
        effect: { type: 'poison', value: 5, duration: 4 }
    },

    // ===== CLÉRIGO =====
    cura_basica: {
        id: 'cura_basica',
        name: 'Cura Básica',
        description: 'Restaura HP do jogador',
        mpCost: 15,
        damage: -30,
        damageType: 'heal',
        target: 'self',
        effect: null
    },
    escudo_divino: {
        id: 'escudo_divino',
        name: 'Escudo Divino',
        description: 'Cria uma barreira mágica que absorve dano',
        mpCost: 20,
        damage: 0,
        damageType: 'buff',
        target: 'self',
        effect: { type: 'shield', value: 40, duration: 3 }
    },
    luz_sagrada: {
        id: 'luz_sagrada',
        name: 'Luz Sagrada',
        description: 'Ataque mágico sagrado',
        mpCost: 18,
        damage: 24,
        damageType: 'magic',
        target: 'enemy',
        effect: null
    },

    // ===== BÁRBARO =====
    ataque_selvagem: {
        id: 'ataque_selvagem',
        name: 'Ataque Selvagem',
        description: 'Ataque brutal que consome HP ao invés de MP',
        mpCost: 0,
        damage: 35,
        damageType: 'physical',
        target: 'enemy',
        effect: { type: 'hp_cost', value: 15 }
    },
    grito_guerra: {
        id: 'grito_guerra',
        name: 'Grito de Guerra',
        description: 'Aumenta o ataque temporariamente',
        mpCost: 12,
        damage: 0,
        damageType: 'buff',
        target: 'self',
        effect: { type: 'atk_buff', value: 20, duration: 3 }
    },
    bater_cabeca: {
        id: 'bater_cabeca',
        name: 'Bater Cabeça',
        description: 'Ataque caótico que pode acertar crítico ou errar',
        mpCost: 8,
        damage: 30,
        damageType: 'physical',
        target: 'enemy',
        effect: { type: 'chaos', missChance: 30, critChance: 40 }
    },

    // ===== FEITICEIRO =====
    bola_fogo: {
        id: 'bola_fogo',
        name: 'Bola de Fogo',
        description: 'Lança uma bola de fogo explosiva',
        mpCost: 20,
        damage: 32,
        damageType: 'magic',
        target: 'enemy',
        effect: null
    },
    nevasca: {
        id: 'nevasca',
        name: 'Nevasca',
        description: 'Tempestade de gelo em área',
        mpCost: 25,
        damage: 28,
        damageType: 'magic',
        target: 'enemy',
        effect: { type: 'slow', value: 30, duration: 2 }
    },
    raio_trovao: {
        id: 'raio_trovao',
        name: 'Raio do Trovão',
        description: 'Invoca um raio devastador',
        mpCost: 30,
        damage: 40,
        damageType: 'magic',
        target: 'enemy',
        effect: null
    },

    // ===== PALADINO =====
    corte_sagrado: {
        id: 'corte_sagrado',
        name: 'Corte Sagrado',
        description: 'Ataque físico com poder divino',
        mpCost: 16,
        damage: 26,
        damageType: 'physical',
        target: 'enemy',
        effect: null
    },
    cura_pequena: {
        id: 'cura_pequena',
        name: 'Cura Pequena',
        description: 'Restaura um pouco de HP',
        mpCost: 12,
        damage: -20,
        damageType: 'heal',
        target: 'self',
        effect: null
    },
    defesa_aprimorada: {
        id: 'defesa_aprimorada',
        name: 'Defesa Aprimorada',
        description: 'Aumenta significativamente a defesa',
        mpCost: 14,
        damage: 0,
        damageType: 'buff',
        target: 'self',
        effect: { type: 'def_buff', value: 20, duration: 4 }
    },

    // ===== NECROMANTE =====
    drenar_vida: {
        id: 'drenar_vida',
        name: 'Drenar Vida',
        description: 'Rouba HP do inimigo',
        mpCost: 18,
        damage: 24,
        damageType: 'magic',
        target: 'enemy',
        effect: { type: 'lifesteal', value: 50 }
    },
    maldicao: {
        id: 'maldicao',
        name: 'Maldição',
        description: 'Reduz os atributos do inimigo',
        mpCost: 15,
        damage: 8,
        damageType: 'magic',
        target: 'enemy',
        effect: { type: 'debuff', atk: -15, def: -10, duration: 3 }
    },
    evocar_esqueleto: {
        id: 'evocar_esqueleto',
        name: 'Evocar Esqueleto',
        description: 'Evoca um esqueleto para um ataque extra',
        mpCost: 22,
        damage: 20,
        damageType: 'magic',
        target: 'enemy',
        effect: { type: 'summon_attack', value: 15 }
    },

    // ===== ATAQUE BÁSICO (TODAS AS CLASSES) =====
    ataque_basico: {
        id: 'ataque_basico',
        name: 'Ataque Básico',
        description: 'Ataque físico simples',
        mpCost: 0,
        damage: 10,
        damageType: 'physical',
        target: 'enemy',
        effect: null
    }
};
