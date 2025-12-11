// Mapeamento de todas as imagens do jogo
const IMAGE_PATHS = {
    // Classes de Personagens
    classes: {
        'guerreiro': 'img/classes/guerreiro-leao.png',
        'arqueiro': 'img/classes/cacador-elemental.png',
        'ladino': 'img/classes/ladino-ondas.png',
        'clerigo': 'img/classes/guardiao-rocha.png',
        'barbaro': 'img/classes/mino-cristal.png',
        'feiticeiro': 'img/classes/mago-draconico.png',
        'paladino': 'img/classes/guardiao-rocha.png',
        'necromante': 'img/classes/mago-draconico.png'
    },

    // Inimigos
    enemies: {
        'slime': 'img/enemies/verme.png',
        'lobo': 'img/enemies/morcego.png',
        'goblin': 'img/enemies/gargula.png',
        'orc': 'img/enemies/golem-cristal.png',
        'esqueleto': 'img/enemies/gargula.png',
        'morcego': 'img/enemies/morcego.png',
        'harpia': 'img/enemies/harpia.png',
        'sereia': 'img/enemies/sereia.png',
        'piranha': 'img/enemies/piranha.png',
        // Bosses
        'golem_anciao': 'img/enemies/golem-cristal.png',
        'dragao_sombrio': 'img/enemies/dragao-fantasma.png'
    },

    // Cenários de Batalha por Tipo de Terreno
    battlegrounds: {
        'grass': 'img/scenarios/bg_earth.jpg',
        'water': 'img/scenarios/bg_water.jpg',
        'forest': 'img/scenarios/bg_earth.jpg',
        'mountain': 'img/scenarios/bg_earth.jpg',
        'cave': 'img/scenarios/bg_earth.jpg',
        'fire': 'img/scenarios/bg_fire.gif',
        'air': 'img/scenarios/bg_air.jpg',
        'final': 'img/scenarios/bg_final.jpg',
        'default': 'img/scenarios/bg_earth.jpg'
    },

    // UI
    ui: {
        'logo': 'img/ui/logo.png'
    }
};

// Função para pré-carregar imagens
function preloadImages() {
    const imagesToLoad = [];
    
    // Carregar classes
    Object.values(IMAGE_PATHS.classes).forEach(path => {
        if (!imagesToLoad.includes(path)) imagesToLoad.push(path);
    });
    
    // Carregar inimigos
    Object.values(IMAGE_PATHS.enemies).forEach(path => {
        if (!imagesToLoad.includes(path)) imagesToLoad.push(path);
    });
    
    // Carregar cenários
    Object.values(IMAGE_PATHS.battlegrounds).forEach(path => {
        if (!imagesToLoad.includes(path)) imagesToLoad.push(path);
    });
    
    // Carregar UI
    Object.values(IMAGE_PATHS.ui).forEach(path => {
        if (!imagesToLoad.includes(path)) imagesToLoad.push(path);
    });
    
    const loadedImages = {};
    const promises = [];
    
    imagesToLoad.forEach(path => {
        const promise = new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                loadedImages[path] = img;
                resolve();
            };
            img.onerror = () => {
                console.warn(`Falha ao carregar: ${path}`);
                resolve(); // Não rejeitamos para não travar o carregamento
            };
            img.src = path;
        });
        promises.push(promise);
    });
    
    return Promise.all(promises).then(() => loadedImages);
}

// Cache global de imagens
let LOADED_IMAGES = {};

// Função para obter imagem carregada
function getLoadedImage(category, id) {
    const path = IMAGE_PATHS[category]?.[id] || IMAGE_PATHS[category]?.['default'];
    return LOADED_IMAGES[path] || null;
}
