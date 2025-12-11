// Definição dos Mobs (Inimigos normais e Bosses)
const MOBS_DATA = {
    // ===== MOBS NORMAIS =====
    slime: {
        id: 'slime',
        name: 'Slime',
        type: 'normal',
        sprite: 'https://opengameart.org/sites/default/files/slime_sprite.png',
        stats: {
            hp: 40,
            mp: 10,
            atk: 8,
            def: 4,
            spd: 5
        },
        skills: ['ataque_basico'],
        rewards: {
            xp: 15,
            gold: 10
        },
        encounterWeight: 25
    },

    lobo: {
        id: 'lobo',
        name: 'Lobo',
        type: 'normal',
        sprite: 'https://opengameart.org/sites/default/files/wolf_sprite.png',
        stats: {
            hp: 50,
            mp: 15,
            atk: 12,
            def: 6,
            spd: 12
        },
        skills: ['ataque_basico'],
        rewards: {
            xp: 20,
            gold: 15
        },
        encounterWeight: 20
    },

    goblin: {
        id: 'goblin',
        name: 'Goblin',
        type: 'normal',
        sprite: 'https://opengameart.org/sites/default/files/goblin_sprite.png',
        stats: {
            hp: 55,
            mp: 20,
            atk: 10,
            def: 7,
            spd: 8
        },
        skills: ['ataque_basico', 'furto'],
        rewards: {
            xp: 25,
            gold: 20
        },
        encounterWeight: 18
    },

    esqueleto: {
        id: 'esqueleto',
        name: 'Esqueleto',
        type: 'normal',
        sprite: 'https://opengameart.org/sites/default/files/skeleton_sprite.png',
        stats: {
            hp: 60,
            mp: 25,
            atk: 14,
            def: 8,
            spd: 7
        },
        skills: ['ataque_basico', 'veneno'],
        rewards: {
            xp: 30,
            gold: 25
        },
        encounterWeight: 15
    },

    orc: {
        id: 'orc',
        name: 'Orc',
        type: 'normal',
        sprite: 'https://opengameart.org/sites/default/files/orc_sprite.png',
        stats: {
            hp: 75,
            mp: 20,
            atk: 16,
            def: 10,
            spd: 6
        },
        skills: ['ataque_basico', 'golpe_forte'],
        rewards: {
            xp: 40,
            gold: 35
        },
        encounterWeight: 12
    },

    // ===== MOBS ESPECIAIS (MAIS RAROS) =====
    cao_demonio: {
        id: 'cao_demonio',
        name: 'Cão Demônio',
        type: 'elite',
        sprite: 'https://opengameart.org/sites/default/files/hellhound_sprite.png',
        stats: {
            hp: 90,
            mp: 30,
            atk: 20,
            def: 12,
            spd: 14
        },
        skills: ['ataque_basico', 'bola_fogo'],
        rewards: {
            xp: 60,
            gold: 50
        },
        encounterWeight: 5
    },

    harpia: {
        id: 'harpia',
        name: 'Harpia',
        type: 'elite',
        sprite: 'https://opengameart.org/sites/default/files/harpy_sprite.png',
        stats: {
            hp: 80,
            mp: 40,
            atk: 18,
            def: 8,
            spd: 18
        },
        skills: ['ataque_basico', 'flecha_dupla'],
        rewards: {
            xp: 55,
            gold: 45
        },
        encounterWeight: 5
    },

    // ===== BOSS =====
    dragao_sombrio: {
        id: 'dragao_sombrio',
        name: 'Dragão Sombrio',
        type: 'boss',
        sprite: 'https://opengameart.org/sites/default/files/dragon_boss.png',
        stats: {
            hp: 300,
            mp: 100,
            atk: 30,
            def: 20,
            spd: 10
        },
        skills: ['ataque_basico', 'bola_fogo', 'nevasca', 'grito_guerra'],
        rewards: {
            xp: 200,
            gold: 200,
            item: 'espada_draconiana'
        },
        encounterWeight: 0 // Bosses não aparecem aleatoriamente
    },

    lich_rei: {
        id: 'lich_rei',
        name: 'Lich Rei',
        type: 'boss',
        sprite: 'https://opengameart.org/sites/default/files/lich_boss.png',
        stats: {
            hp: 280,
            mp: 150,
            atk: 28,
            def: 18,
            spd: 12
        },
        skills: ['ataque_basico', 'drenar_vida', 'maldicao', 'raio_trovao'],
        rewards: {
            xp: 220,
            gold: 220,
            item: 'cajado_profano'
        },
        encounterWeight: 0
    }
};

// Tabela de encontros por zona do mapa
const ENCOUNTER_TABLES = {
    floresta_inicial: {
        mobs: ['slime', 'lobo', 'goblin'],
        encounterRate: 8 // Porcentagem por step
    },
    caverna_escura: {
        mobs: ['esqueleto', 'goblin', 'cao_demonio'],
        encounterRate: 12
    },
    montanha_perigosa: {
        mobs: ['orc', 'harpia', 'cao_demonio'],
        encounterRate: 10
    }
};
