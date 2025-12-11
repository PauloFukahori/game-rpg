// Sistema de Itens
const ITEMS_DATA = {
    // ===== CONSUMÍVEIS =====
    pocao_hp_pequena: {
        id: 'pocao_hp_pequena',
        name: 'Poção de HP (P)',
        description: 'Restaura 50 HP',
        type: 'consumable',
        effect: { type: 'heal_hp', value: 50 },
        price: 25,
        stackable: true
    },
    pocao_hp_media: {
        id: 'pocao_hp_media',
        name: 'Poção de HP (M)',
        description: 'Restaura 100 HP',
        type: 'consumable',
        effect: { type: 'heal_hp', value: 100 },
        price: 50,
        stackable: true
    },
    pocao_hp_grande: {
        id: 'pocao_hp_grande',
        name: 'Poção de HP (G)',
        description: 'Restaura 200 HP',
        type: 'consumable',
        effect: { type: 'heal_hp', value: 200 },
        price: 100,
        stackable: true
    },
    pocao_mp_pequena: {
        id: 'pocao_mp_pequena',
        name: 'Poção de MP (P)',
        description: 'Restaura 30 MP',
        type: 'consumable',
        effect: { type: 'heal_mp', value: 30 },
        price: 30,
        stackable: true
    },
    pocao_mp_media: {
        id: 'pocao_mp_media',
        name: 'Poção de MP (M)',
        description: 'Restaura 60 MP',
        type: 'consumable',
        effect: { type: 'heal_mp', value: 60 },
        price: 60,
        stackable: true
    },
    elixir: {
        id: 'elixir',
        name: 'Elixir',
        description: 'Restaura todo HP e MP',
        type: 'consumable',
        effect: { type: 'full_restore' },
        price: 200,
        stackable: true
    },

    // ===== ARMAS =====
    espada_ferro: {
        id: 'espada_ferro',
        name: 'Espada de Ferro',
        description: 'Uma espada básica de ferro',
        type: 'weapon',
        stats: { atk: 5 },
        price: 50,
        stackable: false
    },
    espada_aco: {
        id: 'espada_aco',
        name: 'Espada de Aço',
        description: 'Espada resistente de aço',
        type: 'weapon',
        stats: { atk: 10 },
        price: 120,
        stackable: false
    },
    espada_mithril: {
        id: 'espada_mithril',
        name: 'Espada de Mithril',
        description: 'Espada leve e poderosa',
        type: 'weapon',
        stats: { atk: 18 },
        price: 300,
        stackable: false
    },
    espada_draconiana: {
        id: 'espada_draconiana',
        name: 'Espada Draconiana',
        description: 'Forjada com escamas de dragão',
        type: 'weapon',
        stats: { atk: 30 },
        price: 0, // Item de boss
        stackable: false
    },
    arco_longo: {
        id: 'arco_longo',
        name: 'Arco Longo',
        description: 'Arco de longo alcance',
        type: 'weapon',
        stats: { atk: 8, spd: 2 },
        price: 100,
        stackable: false
    },
    cajado_madeira: {
        id: 'cajado_madeira',
        name: 'Cajado de Madeira',
        description: 'Cajado mágico básico',
        type: 'weapon',
        stats: { atk: 6, mp: 10 },
        price: 80,
        stackable: false
    },
    cajado_cristal: {
        id: 'cajado_cristal',
        name: 'Cajado de Cristal',
        description: 'Amplifica poder mágico',
        type: 'weapon',
        stats: { atk: 15, mp: 20 },
        price: 250,
        stackable: false
    },
    cajado_profano: {
        id: 'cajado_profano',
        name: 'Cajado Profano',
        description: 'Cajado do Lich Rei',
        type: 'weapon',
        stats: { atk: 28, mp: 35 },
        price: 0, // Item de boss
        stackable: false
    },

    // ===== ARMADURAS =====
    armadura_couro: {
        id: 'armadura_couro',
        name: 'Armadura de Couro',
        description: 'Proteção básica',
        type: 'armor',
        stats: { def: 4 },
        price: 40,
        stackable: false
    },
    armadura_ferro: {
        id: 'armadura_ferro',
        name: 'Armadura de Ferro',
        description: 'Armadura pesada de ferro',
        type: 'armor',
        stats: { def: 8 },
        price: 100,
        stackable: false
    },
    armadura_aco: {
        id: 'armadura_aco',
        name: 'Armadura de Aço',
        description: 'Proteção superior',
        type: 'armor',
        stats: { def: 14 },
        price: 220,
        stackable: false
    },
    armadura_mithril: {
        id: 'armadura_mithril',
        name: 'Armadura de Mithril',
        description: 'Armadura lendária',
        type: 'armor',
        stats: { def: 22, spd: 2 },
        price: 500,
        stackable: false
    },

    // ===== ACESSÓRIOS =====
    anel_forca: {
        id: 'anel_forca',
        name: 'Anel da Força',
        description: 'Aumenta ATK',
        type: 'accessory',
        stats: { atk: 5 },
        price: 150,
        stackable: false
    },
    anel_vitalidade: {
        id: 'anel_vitalidade',
        name: 'Anel da Vitalidade',
        description: 'Aumenta HP',
        type: 'accessory',
        stats: { hp: 30 },
        price: 150,
        stackable: false
    },
    amuleto_sabedoria: {
        id: 'amuleto_sabedoria',
        name: 'Amuleto da Sabedoria',
        description: 'Aumenta MP',
        type: 'accessory',
        stats: { mp: 25 },
        price: 150,
        stackable: false
    }
};

// Inventário inicial do jogador
const INITIAL_INVENTORY = [
    { id: 'pocao_hp_pequena', quantity: 3 },
    { id: 'pocao_mp_pequena', quantity: 2 }
];

// Loja - Itens disponíveis para compra
const SHOP_ITEMS = [
    'pocao_hp_pequena',
    'pocao_hp_media',
    'pocao_hp_grande',
    'pocao_mp_pequena',
    'pocao_mp_media',
    'elixir',
    'espada_ferro',
    'espada_aco',
    'espada_mithril',
    'arco_longo',
    'cajado_madeira',
    'cajado_cristal',
    'armadura_couro',
    'armadura_ferro',
    'armadura_aco',
    'armadura_mithril',
    'anel_forca',
    'anel_vitalidade',
    'amuleto_sabedoria'
];
