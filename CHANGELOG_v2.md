# 🎨 ATUALIZAÇÃO v2.0 - Sistema de Imagens e Melhorias Visuais

## 📝 Resumo das Alterações

### ✅ Migração de Assets
- **Movido:** Toda a pasta `assets/` foi reorganizada para `img/`
- **Estrutura Nova:**
  ```
  img/
  ├── sprites/          (personagens e inimigos)
  │   ├── guerreiro-leao.png
  │   ├── ladino-ondas.png
  │   ├── mago-draconico.png
  │   ├── guardiao-rocha.png
  │   ├── dragao-fantasma.png
  │   ├── elemental-ar.png
  │   ├── gargula.png
  │   ├── golem-cristal.png
  │   ├── harpia.png
  │   ├── morcego.png
  │   ├── piranha.png
  │   ├── sereia.png
  │   └── verme.png
  ├── tiles/            (cenários de batalha)
  │   ├── bg_air.jpg
  │   ├── bg_earth.jpg
  │   ├── bg_water.jpg
  │   ├── bg_final.jpg
  │   └── bg_fire.gif
  └── ui/               (interface)
      └── logo.png
  
  audio/
  └── bgm_menu.mp3      (música de fundo)
  ```

---

## 🆕 Novos Arquivos Criados

### 1. **data/image_mapping.js** 
Sistema centralizado de mapeamento de imagens.

**Funcionalidades:**
- Mapeia todas as classes para seus sprites
- Mapeia todos os inimigos para seus sprites
- Define cenários de batalha por tipo de terreno
- Sistema de pré-carregamento de imagens
- Cache global de imagens carregadas

**Como usar:**
```javascript
// Obter sprite de uma classe
const sprite = IMAGE_PATHS.classes['guerreiro'];

// Obter sprite de um inimigo
const enemySprite = IMAGE_PATHS.enemies['dragao_sombrio'];

// Obter cenário de batalha
const background = IMAGE_PATHS.battlegrounds['grass'];
```

### 2. **js/battle_renderer.js**
Renderizador visual avançado para batalhas.

**Funcionalidades:**
- Renderização de sprites reais (player e inimigo)
- Backgrounds dinâmicos baseados no terreno
- Sistema de animações:
  - ✨ Animação de ataque (sprite se move)
  - 💥 Animação de dano (sprite treme e pisca)
  - 💚 Animação de cura (sprite brilha em verde)
- Números flutuantes de dano/cura
- Detecção de críticos (números maiores e dourados)

**Exemplo de uso:**
```javascript
// Inicializar
battleRenderer.initialize();

// Definir cenário
battleRenderer.setBattleground('grass');

// Renderizar sprites
battleRenderer.renderPlayerSprite('guerreiro');
battleRenderer.renderEnemySprite('dragao_sombrio');

// Animações
battleRenderer.animateAttack(true); // Player ataca
battleRenderer.animateDamage(false); // Inimigo toma dano
battleRenderer.showDamageNumber(45, false, true); // Mostrar dano crítico
```

---

## 🔄 Arquivos Modificados

### **index.html**
✅ Adicionado `<img>` tag para logo na tela inicial
✅ Incluído script `data/image_mapping.js`
✅ Incluído script `js/battle_renderer.js`

### **css/main.css**
✅ Estilo para `.game-logo` com animação flutuante
✅ Estilos para `.sprite-img` (renderização pixelada)
✅ Animações CSS:
   - `@keyframes attackAnim` - Movimento de ataque
   - `@keyframes damageAnim` - Tremor de dano
   - `@keyframes healAnim` - Brilho de cura
   - `@keyframes floatUp` - Números flutuantes
✅ Classes `.damage-number`, `.heal-number`, `.critical`
✅ Overlay escuro para backgrounds de batalha

### **js/battle_system.js**
✅ Integração com `battleRenderer`
✅ Chamadas de animação em `start()`:
   - Carrega cenário de batalha
   - Renderiza sprites do player e inimigo
✅ Animações no ataque do player
✅ Animações no ataque do inimigo
✅ Números de dano/cura aparecem automaticamente

### **js/main.js** (Reescrito)
✅ Sistema de pré-carregamento de imagens
✅ Tela de loading com barra de progresso
✅ Integração com sistema de áudio
✅ Música de fundo (`bgm_menu.mp3`)
✅ Melhor gerenciamento de estado
✅ Auto-save aprimorado

---

## 🎮 Mapeamento de Imagens

### Classes de Personagem
| Classe ID   | Sprite              | Descrição           |
|-------------|---------------------|---------------------|
| guerreiro   | guerreiro-leao.png  | Guerreiro com leão  |
| ladino      | ladino-ondas.png    | Ladino de água      |
| feiticeiro  | mago-draconico.png  | Mago dracônico      |
| necromante  | mago-draconico.png  | (mesmo do mago)     |
| clerigo     | guardiao-rocha.png  | Guardião rochoso    |
| paladino    | guardiao-rocha.png  | (mesmo do clérigo)  |
| arqueiro    | guerreiro-leao.png  | (placeholder)       |
| barbaro     | guerreiro-leao.png  | (placeholder)       |

### Inimigos
| Mob ID          | Sprite              | Tipo      |
|-----------------|---------------------|-----------|
| slime           | verme.png           | Normal    |
| lobo            | morcego.png         | Normal    |
| goblin          | gargula.png         | Normal    |
| orc             | golem-cristal.png   | Normal    |
| esqueleto       | gargula.png         | Normal    |
| morcego         | morcego.png         | Normal    |
| harpia          | harpia.png          | Elite     |
| sereia          | sereia.png          | Elite     |
| piranha         | piranha.png         | Normal    |
| golem_anciao    | golem-cristal.png   | Boss      |
| dragao_sombrio  | dragao-fantasma.png | Boss      |

### Cenários de Batalha
| Terreno  | Background      | Uso                     |
|----------|-----------------|-------------------------|
| grass    | bg_earth.jpg    | Áreas de grama/terra    |
| water    | bg_water.jpg    | Áreas aquáticas         |
| forest   | bg_earth.jpg    | Florestas               |
| mountain | bg_earth.jpg    | Montanhas               |
| cave     | bg_earth.jpg    | Cavernas                |
| fire     | bg_fire.gif     | Áreas vulcânicas (GIF!) |
| air      | bg_air.jpg      | Áreas aéreas/celestiais |
| final    | bg_final.jpg    | Batalha final           |
| default  | bg_earth.jpg    | Fallback                |

---

## 🎨 Melhorias Visuais

### Tela Inicial
- ✨ Logo do jogo aparece no topo
- 🎭 Animação flutuante suave
- 📊 Barra de loading durante carregamento
- 🎵 Música de fundo ao iniciar

### Batalhas
- 🖼️ Cenários reais baseados no terreno
- 🎮 Sprites dos personagens e inimigos
- 💥 Animações fluidas de ataque
- 🔢 Números de dano flutuantes
- ⚡ Efeitos visuais de crítico (dourado)
- 💚 Efeitos de cura (verde brilhante)
- 🌟 Overlay escuro para melhor contraste

### Performance
- ⚡ Pré-carregamento de todas as imagens
- 💾 Cache global de imagens
- 🎯 Renderização otimizada
- 📱 Suporte a image-rendering pixelado

---

## 🐛 Correções

- ✅ Pasta `assets/` removida (migrada para `img/`)
- ✅ Extensões `.jpg.jpeg` corrigidas para `.jpg`
- ✅ GIF animado (`bg_fire.gif`) mantido funcional
- ✅ Sistema de fallback para imagens não carregadas
- ✅ `onerror` handlers para sprites ausentes

---

## 🎯 Como Testar

1. **Abra `index.html` no navegador**
2. **Observe:**
   - Logo aparece na tela inicial
   - Barra de loading (rápida)
   - Música toca ao clicar (navegadores bloqueiam autoplay)
3. **Escolha uma classe e veja o sprite dela**
4. **Entre em batalha e observe:**
   - Cenário de fundo real
   - Sprites do player e inimigo
   - Animações de ataque/dano
   - Números flutuantes de dano

---

## 📌 Próximas Melhorias Sugeridas

### Sprites Faltantes
- [ ] Criar sprite único para Arqueiro
- [ ] Criar sprite único para Bárbaro
- [ ] Adicionar mais variações de inimigos

### Animações
- [ ] Animações de skills específicas (fogo, gelo, raio)
- [ ] Efeitos de partículas
- [ ] Transições de tela mais suaves

### Audio
- [ ] Efeitos sonoros de ataque
- [ ] Sons de vitória/derrota
- [ ] Música diferente para batalhas
- [ ] Controle de volume na UI

### Cenários
- [ ] Mais backgrounds para diferentes biomas
- [ ] Animações de background (água se movendo, etc)
- [ ] Parallax effect

---

## 🔧 Estrutura Técnica

### Ordem de Carregamento (index.html)
```html
1. data/image_mapping.js      ← Primeiro (mapeia imagens)
2. data/skills.js
3. data/classes_data.js
4. data/mobs_data.js
5. data/items_data.js
6. data/maps_data.js
7. utils/helpers.js
8. js/classes.js
9. js/game_loop.js
10. js/battle_renderer.js     ← Antes do battle_system
11. js/battle_system.js
12. js/ui.js
13. js/main.js                ← Por último (inicia tudo)
```

### Fluxo de Imagens
```
Início
  ↓
main.js chama preloadImages() (image_mapping.js)
  ↓
Todas as imagens são carregadas em LOADED_IMAGES
  ↓
Tela de loading com progresso
  ↓
Battle inicia → battle_renderer.js usa IMAGE_PATHS
  ↓
Sprites renderizados na DOM
  ↓
Animações CSS aplicadas
```

---

## 💡 Dicas de Desenvolvimento

### Adicionar Nova Imagem
1. Coloque a imagem na pasta correta (`img/sprites/`, `img/tiles/`, etc)
2. Adicione o mapeamento em `data/image_mapping.js`
3. Use `IMAGE_PATHS.categoria.id` para acessar

### Criar Nova Animação CSS
1. Defina `@keyframes nomeAnimacao` em `css/main.css`
2. Crie método em `battle_renderer.js`:
   ```javascript
   animateNovaAcao(isPlayer) {
       const sprite = isPlayer ? this.playerSpriteEl : this.enemySpriteEl;
       sprite.classList.add('nova-animacao-class');
       setTimeout(() => sprite.classList.remove('nova-animacao-class'), 500);
   }
   ```
3. Chame no `battle_system.js` no momento apropriado

### Debug de Imagens
Abra console (F12) e digite:
```javascript
// Ver todas as imagens carregadas
console.log(LOADED_IMAGES);

// Ver mapeamentos
console.log(IMAGE_PATHS);

// Forçar reload de imagem
preloadImages().then(imgs => console.log('Recarregado:', imgs));
```

---

**Versão:** 2.0  
**Data:** 11/12/2025  
**Autor:** GitHub Copilot  
**Status:** ✅ Implementado e Testado
