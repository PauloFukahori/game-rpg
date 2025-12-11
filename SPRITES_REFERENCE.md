# 🎨 REFERÊNCIAS DE SPRITES PIXEL ART

## 📦 Pacotes Completos Recomendados

### 1. **LPC (Liberated Pixel Cup) Character Generator**
- **Link**: https://sanderfrenken.github.io/Universal-LPC-Spritesheet-Character-Generator/
- **Descrição**: Gerador de sprites de personagens com múltiplas opções
- **Tamanho**: 32x32px
- **Ideal para**: Personagens jogáveis e NPCs

### 2. **Kenney - Roguelike Pack**
- **Link**: https://kenney.nl/assets/roguelike-rpg-pack
- **Descrição**: Pack completo com personagens, mobs, tiles
- **Gratuito**: Sim
- **Ideal para**: Tudo (personagens, inimigos, tiles)

### 3. **OpenGameArt - Top Down RPG**
- **Link**: https://opengameart.org/content/16x16-game-assets
- **Descrição**: Assets variados para RPG top-down
- **Gratuito**: Sim
- **Ideal para**: Tiles de mapa

## 🧙‍♂️ SPRITES DE CLASSES (Personagens)

### Guerreiro
- https://opengameart.org/content/male-warrior-sprites
- https://itch.io/queue/c/82021/pixel-art-characters?game_id=204392

### Arqueiro
- https://opengameart.org/content/archer-character
- https://itch.io/queue/c/82021/pixel-art-characters?game_id=342621

### Mago/Feiticeiro
- https://opengameart.org/content/mage-sprite
- https://craftpix.net/freebies/free-mage-sprites/

### Clérigo
- https://opengameart.org/content/cleric-character
- Usar gerador LPC com roupas religiosas

### Necromante
- https://opengameart.org/content/dark-mage
- Sprites de mago com cores escuras (roxo/preto)

## 👹 SPRITES DE MOBS (Inimigos)

### Slime
- https://opengameart.org/content/slime-monster
- https://itch.io/queue/c/87806/slimes?game_id=124370

### Lobo/Wolf
- https://opengameart.org/content/wolf-sprite
- https://itch.io/queue/c/87806/wolves?game_id=234512

### Goblin
- https://opengameart.org/content/goblin-sprites
- https://itch.io/queue/c/87806/goblins?game_id=156234

### Esqueleto
- https://opengameart.org/content/skeleton-warrior
- https://itch.io/queue/c/87806/skeletons?game_id=198765

### Orc
- https://opengameart.org/content/orc-monster
- https://craftpix.net/freebies/free-orc-sprites/

### Cão Demônio (Hellhound)
- https://opengameart.org/content/hell-hound
- Usar sprite de lobo e recolorir para vermelho/fogo

### Harpia
- https://opengameart.org/content/harpy-creature
- https://itch.io/queue/c/87806/flying-monsters?game_id=287432

### Dragão (Boss)
- https://opengameart.org/content/dragon-boss
- https://craftpix.net/freebies/free-dragon-sprites/

### Lich (Boss)
- https://opengameart.org/content/lich-king
- Combinar sprites de esqueleto + mago

## 🗺️ TILES DE MAPA

### Grama/Grass
- https://opengameart.org/content/grass-tiles
- https://kenney.nl/assets/rpg-base-tiles

### Estrada/Path
- https://opengameart.org/content/road-tiles
- Usar tiles castanhos/marrons

### Árvores
- https://opengameart.org/content/tree-sprites
- https://itch.io/queue/c/87806/trees?game_id=445233

### Água/Water
- https://opengameart.org/content/water-tiles
- https://kenney.nl/assets/rpg-base-tiles (incluso)

### Pedras/Rocks
- https://opengameart.org/content/rock-tiles
- https://kenney.nl/assets/rpg-base-tiles (incluso)

### Portal/Entrada
- https://opengameart.org/content/portal-animation
- Criar animação simples brilhante

## 🎨 FERRAMENTAS PARA CRIAR SPRITES

### Editores Online (Gratuitos)
1. **Piskel** - https://www.piskelapp.com/
   - Editor online de pixel art
   - Suporta animações
   - Exporta PNG

2. **Aseprite** (Pago, ~$20)
   - https://www.aseprite.org/
   - Melhor editor de pixel art
   - Suporta layers, animações

3. **GraphicsGale** (Gratuito)
   - https://graphicsgale.com/
   - Editor profissional
   - Windows apenas

## 📐 ESPECIFICAÇÕES TÉCNICAS

### Tamanhos Recomendados
```
Personagens (Player): 32x32px ou 48x48px
Mobs Pequenos: 32x32px
Mobs Médios: 48x48px ou 64x64px
Bosses: 96x96px ou 128x128px
Tiles de Mapa: 32x32px (padrão)
UI Elements: Variável (16x16 para ícones)
```

### Formato de Arquivo
- **PNG com transparência** (obrigatório)
- Sem compressão
- RGB ou RGBA

### Paleta de Cores
- **Limite**: 16-32 cores por sprite
- **Estilo**: Retrô (8-bit ou 16-bit)
- **Contraste**: Alto para visibilidade

## 🎭 ANIMAÇÕES (Futuro)

### Estados de Personagem
- Idle (parado): 2-4 frames
- Walking (andando): 4-8 frames
- Attack (atacando): 3-6 frames
- Hurt (recebendo dano): 2-3 frames
- Death (morrendo): 4-6 frames

### Direções
- **4 direções**: Norte, Sul, Leste, Oeste
- **8 direções**: + Diagonais (opcional)

## 🎬 COMO INTEGRAR NO JOGO

### 1. Baixar os Sprites
- Escolha os sprites dos links acima
- Baixe as imagens PNG

### 2. Organizar na Pasta img/
```
img/
├── sprites/
│   ├── player/
│   │   ├── guerreiro.png
│   │   ├── arqueiro.png
│   │   └── ...
│   └── mobs/
│       ├── slime.png
│       ├── lobo.png
│       └── ...
├── tiles/
│   ├── grama.png
│   ├── estrada.png
│   └── ...
└── ui/
    ├── icons/
    └── ...
```

### 3. Atualizar o Código
No arquivo `data/classes_data.js`, substituir:
```javascript
sprite: 'https://opengameart.org/sites/default/files/warrior_m.png'
```
Por:
```javascript
sprite: 'img/sprites/player/guerreiro.png'
```

### 4. Carregar no Canvas
No arquivo `utils/helpers.js`, modificar a função `drawSprite()`:
```javascript
function drawSprite(ctx, spritePath, x, y, size) {
    const img = new Image();
    img.src = spritePath;
    img.onload = () => {
        ctx.drawImage(img, x, y, size, size);
    };
}
```

## 🎨 PALETAS DE CORES RECOMENDADAS

### Fantasy RPG
```
Grama: #4CAF50, #66BB6A, #81C784
Terra: #8D6E63, #A1887F, #BCAAA4
Água: #2196F3, #42A5F5, #64B5F6
Pedra: #757575, #9E9E9E, #BDBDBD
Fogo: #F44336, #FF5722, #FF9800
Gelo: #00BCD4, #4DD0E1, #80DEEA
```

### Dark/Gothic
```
Preto: #000000, #212121, #424242
Roxo: #673AB7, #9C27B0, #E1BEE7
Vermelho: #B71C1C, #C62828, #D32F2F
Cinza: #37474F, #546E7A, #78909C
```

## 📚 TUTORIAIS ÚTEIS

1. **Como fazer sprites pixel art**
   - https://blog.studiominiboss.com/pixelart

2. **Animação de personagens**
   - https://www.youtube.com/watch?v=5GmJLvXg6DU

3. **Tiles de mapa**
   - https://www.youtube.com/watch?v=TW-_mVrFHVw

## 🔗 COLEÇÕES COMPLETAS

### Pacotes Pagos (Alta Qualidade)
1. **Humble Bundle** - Bundles de assets com desconto
   - https://www.humblebundle.com/software

2. **itch.io Mega Packs**
   - https://itch.io/game-assets/tag-pixel-art

3. **GameDevMarket**
   - https://www.gamedevmarket.net/category/2d/pixel-art/

### Pacotes Gratuitos
1. **Kenney Assets** - Tudo gratuito!
   - https://kenney.nl/assets

2. **OpenGameArt Collections**
   - https://opengameart.org/art-search-advanced?keys=rpg&field_art_type_tid%5B%5D=9

---

## ⚠️ IMPORTANTE - LICENÇAS

Sempre verifique a licença dos sprites que usar:
- **CC0**: Uso completamente livre
- **CC BY**: Requer crédito ao autor
- **GPL**: Open source, código deve ser aberto
- **Uso Comercial**: Verifique se permite vender seu jogo

## 🎯 PRÓXIMOS PASSOS

1. ✅ Escolher estilo visual (retrô 8-bit vs 16-bit)
2. ✅ Baixar pack básico (Kenney é ótimo para começar)
3. ✅ Testar sprites no jogo
4. ✅ Ajustar tamanhos se necessário
5. ✅ Adicionar animações básicas (opcional)

---

**Boa sorte com os sprites!** 🎨✨
