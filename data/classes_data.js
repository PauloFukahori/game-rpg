// Definição das 8 Classes
const CLASSES_DATA = {
    guerreiro: {
        id: 'guerreiro',
        name: 'Guerreiro',
        description: 'Mestre em combate físico e resistência',
        sprite: 'https://opengameart.org/sites/default/files/warrior_m.png',
        stats: {
            hp: 120,
            mp: 40,
            atk: 18,
            def: 15,
            spd: 8,
            luck: 5
        },
        skills: ['ataque_basico', 'golpe_forte', 'defesa_solida', 'investida'],
        growthRate: {
            hp: 12,
            mp: 3,
            atk: 2.5,
            def: 2,
            spd: 0.8
        }
    },

    arqueiro: {
        id: 'arqueiro',
        name: 'Arqueiro',
        description: 'Atirador preciso com ataques à distância',
        sprite: 'https://opengameart.org/sites/default/files/archer_m.png',
        stats: {
            hp: 90,
            mp: 50,
            atk: 20,
            def: 10,
            spd: 14,
            luck: 12
        },
        skills: ['ataque_basico', 'tiro_certeiro', 'flecha_dupla', 'fuga_rapida'],
        growthRate: {
            hp: 8,
            mp: 4,
            atk: 2.8,
            def: 1.5,
            spd: 1.5
        }
    },

    ladino: {
        id: 'ladino',
        name: 'Ladino',
        description: 'Especialista em ataques furtivos e críticos',
        sprite: 'https://opengameart.org/sites/default/files/rogue_m.png',
        stats: {
            hp: 85,
            mp: 45,
            atk: 22,
            def: 8,
            spd: 16,
            luck: 18
        },
        skills: ['ataque_basico', 'ataque_furtivo', 'furto', 'veneno'],
        growthRate: {
            hp: 7,
            mp: 3.5,
            atk: 3,
            def: 1.2,
            spd: 1.8
        }
    },

    clerigo: {
        id: 'clerigo',
        name: 'Clérigo',
        description: 'Curandeiro sagrado com magia divina',
        sprite: 'https://opengameart.org/sites/default/files/cleric_m.png',
        stats: {
            hp: 95,
            mp: 80,
            atk: 12,
            def: 12,
            spd: 10,
            luck: 8
        },
        skills: ['ataque_basico', 'cura_basica', 'escudo_divino', 'luz_sagrada'],
        growthRate: {
            hp: 9,
            mp: 8,
            atk: 1.5,
            def: 1.8,
            spd: 1
        }
    },

    barbaro: {
        id: 'barbaro',
        name: 'Bárbaro',
        description: 'Guerreiro selvagem de força brutal',
        sprite: 'https://opengameart.org/sites/default/files/barbarian_m.png',
        stats: {
            hp: 140,
            mp: 30,
            atk: 22,
            def: 12,
            spd: 7,
            luck: 6
        },
        skills: ['ataque_basico', 'ataque_selvagem', 'grito_guerra', 'bater_cabeca'],
        growthRate: {
            hp: 15,
            mp: 2,
            atk: 3,
            def: 1.5,
            spd: 0.6
        }
    },

    feiticeiro: {
        id: 'feiticeiro',
        name: 'Feiticeiro',
        description: 'Mago poderoso com magia devastadora',
        sprite: 'https://opengameart.org/sites/default/files/mage_m.png',
        stats: {
            hp: 70,
            mp: 100,
            atk: 28,
            def: 6,
            spd: 11,
            luck: 10
        },
        skills: ['ataque_basico', 'bola_fogo', 'nevasca', 'raio_trovao'],
        growthRate: {
            hp: 6,
            mp: 10,
            atk: 3.5,
            def: 1,
            spd: 1.2
        }
    },

    paladino: {
        id: 'paladino',
        name: 'Paladino',
        description: 'Cavaleiro sagrado híbrido de ataque e cura',
        sprite: 'https://opengameart.org/sites/default/files/paladin_m.png',
        stats: {
            hp: 110,
            mp: 60,
            atk: 16,
            def: 16,
            spd: 9,
            luck: 7
        },
        skills: ['ataque_basico', 'corte_sagrado', 'cura_pequena', 'defesa_aprimorada'],
        growthRate: {
            hp: 11,
            mp: 5,
            atk: 2,
            def: 2.5,
            spd: 0.9
        }
    },

    necromante: {
        id: 'necromante',
        name: 'Necromante',
        description: 'Mago das trevas com poderes profanos',
        sprite: 'https://opengameart.org/sites/default/files/necromancer_m.png',
        stats: {
            hp: 80,
            mp: 90,
            atk: 24,
            def: 8,
            spd: 12,
            luck: 14
        },
        skills: ['ataque_basico', 'drenar_vida', 'maldicao', 'evocar_esqueleto'],
        growthRate: {
            hp: 7,
            mp: 9,
            atk: 3.2,
            def: 1.3,
            spd: 1.3
        }
    }
};
