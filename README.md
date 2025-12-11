# PIXEL QUEST - RPG Web Game

## 📋 Descrição
Jogo RPG 2D estilo Pokémon Fire Red desenvolvido com HTML5, CSS3 e JavaScript puro (ES6+). Explore mapas, enfrente inimigos em batalhas por turnos e evolua seu personagem!

## ✨ Características

### 🎮 Sistema de Jogo
- **8 Classes Jogáveis**: Guerreiro, Arqueiro, Ladino, Clérigo, Bárbaro, Feiticeiro, Paladino e Necromante
- **Exploração de Mapa**: Movimento em grid estilo top-down
- **Sistema de Batalha**: Combate por turnos com skills únicas para cada classe
- **Sistema de Progressão**: XP, Level Up, Gold e equipamentos
- **Inventário Completo**: Itens consumíveis, armas, armaduras e acessórios
- **Loja**: Compre equipamentos e poções
- **Save/Load**: Sistema de salvamento automático

### ⚔️ Classes e Habilidades

#### **Guerreiro**
- Foco: Dano Físico/HP Alto
- Skills: Golpe Forte, Defesa Sólida, Investida

#### **Arqueiro**
- Foco: Dano à Distância/Velocidade
- Skills: Tiro Certeiro, Flecha Dupla, Fuga Rápida

#### **Ladino**
- Foco: Críticos/Agilidade
- Skills: Ataque Furtivo, Furto, Veneno

#### **Clérigo**
- Foco: Suporte/Cura
- Skills: Cura Básica, Escudo Divino, Luz Sagrada

#### **Bárbaro**
- Foco: HP Alto/Dano Bruto
- Skills: Ataque Selvagem, Grito de Guerra, Bater Cabeça

#### **Feiticeiro**
- Foco: Dano Mágico Alto
- Skills: Bola de Fogo, Nevasca, Raio do Trovão

#### **Paladino**
- Foco: Híbrido (Tank/Cura)
- Skills: Corte Sagrado, Cura Pequena, Defesa Aprimorada

#### **Necromante**
- Foco: Magia das Trevas/Efeitos
- Skills: Drenar Vida, Maldição, Evocar Esqueleto

## 🎯 Inimigos

### Mobs Normais
- **Slime**: Inimigo básico
- **Lobo**: Rápido e agressivo
- **Goblin**: Ladrão que pode roubar gold
- **Esqueleto**: Pode envenenar
- **Orc**: Forte e resistente

### Mobs Elite (Raros)
- **Cão Demônio**: Usa magia de fogo
- **Harpia**: Extremamente rápida

### Bosses
- **Dragão Sombrio**: Boss final com múltiplas habilidades
- **Lich Rei**: Boss mágico poderoso

## 🎲 Mecânicas

### Combate
- **Fórmula de Dano**: `Dano = max(1, (ATK + DanoSkill) - DEF)`
- **Turnos**: Baseado em velocidade (SPD)
- **Efeitos de Status**: Veneno, Buffs, Debuffs, Shield
- **Críticos**: Algumas skills têm chance de crítico
- **Lifesteal**: Drenar vida do inimigo

### Exploração
- **Movimento**: WASD ou Setas direcionais
- **Encontros Aleatórios**: 8-12% de chance em áreas de grama
- **Colisões**: Sistema de tile-based collision
- **NPCs**: Mercador e Curandeiro
- **Portais**: Transição entre mapas

### Progressão
- **Level Up**: Aumenta stats automaticamente
- **XP Formula**: `XP_Próximo_Nível = 100 * 1.5^(Nível - 1)`
- **Equipamentos**: 3 slots (Arma, Armadura, Acessório)
- **Inventário**: Ilimitado com items stackable

## 🎨 Estrutura do Projeto

```
rpg-web-game/
│
├── index.html              # HTML principal
├── css/
│   └── main.css           # Estilos do jogo
│
├── js/
│   ├── main.js            # Inicialização e controle principal
│   ├── classes.js         # Classes Player e Mob
│   ├── game_loop.js       # Motor de exploração do mapa
│   ├── battle_system.js   # Sistema de batalha
│   └── ui.js              # Sistema de interface de usuário
│
├── data/
│   ├── skills.js          # Todas as habilidades
│   ├── classes_data.js    # Dados das 8 classes
│   ├── mobs_data.js       # Dados dos mobs e bosses
│   ├── items_data.js      # Todos os itens do jogo
│   └── maps_data.js       # Mapas e configurações
│
├── utils/
│   └── helpers.js         # Funções auxiliares
│
└── img/                   # Pasta para imagens (criar depois)
    ├── sprites/
    ├── tiles/
    └── ui/
```

## 🚀 Como Jogar

### Instalação
1. Clone ou baixe este repositório
2. Abra o arquivo `index.html` no navegador
3. Não requer servidor - funciona localmente!

### Controles

#### No Mapa
- **W/↑**: Mover para cima
- **S/↓**: Mover para baixo
- **A/←**: Mover para esquerda
- **D/→**: Mover para direita
- **ESPAÇO**: Interagir com NPCs
- **I**: Abrir inventário
- **ESC**: Menu de pausa

#### Na Batalha
- **Mouse**: Clique nos botões de ação
- **Atacar**: Selecione uma habilidade
- **Item**: Use poções do inventário
- **Fugir**: Tente escapar da batalha

## 💾 Sistema de Save

O jogo salva automaticamente:
- Após cada batalha vitoriosa
- Ao mudar de mapa
- A cada 5 minutos (auto-save)
- Ao sair do jogo

Os dados são salvos no **localStorage** do navegador.

## 🔧 Melhorias Futuras

### Imagens (PRÓXIMO PASSO)
- [ ] Criar sprites de personagens (32x32px)
- [ ] Criar sprites de mobs (64x64px)
- [ ] Criar tiles de mapa (32x32px)
- [ ] Adicionar animações básicas

### Gameplay
- [ ] Mais mapas e dungeons
- [ ] Sistema de quests/missões
- [ ] Crafting de itens
- [ ] Sistema de party (múltiplos personagens)
- [ ] Pets/Companheiros
- [ ] Sistema de achievements

### Técnico
- [ ] Som e música
- [ ] Animações de skills
- [ ] Efeitos de partículas
- [ ] Sistema de diálogos completo
- [ ] Multiplayer (futuro distante)

## 📝 Onde Encontrar Sprites Pixel Art

### Sites Recomendados
1. **OpenGameArt.org** - Sprites gratuitos
2. **itch.io** - Assets pagos e gratuitos
3. **Kenney.nl** - Assets gratuitos de alta qualidade
4. **CraftPix.net** - Assets premium

### Especificações
- **Personagens**: 32x32px ou 48x48px
- **Mobs**: 48x48px ou 64x64px
- **Tiles**: 32x32px (padrão)
- **Formato**: PNG com transparência

## 🐛 Bugs Conhecidos

- [ ] Colisão pode falhar em cantos de tiles
- [ ] Alguns efeitos de status podem não expirar corretamente
- [ ] HUD pode não atualizar imediatamente após usar item

## 👨‍💻 Desenvolvimento

### Tecnologias
- HTML5 Canvas API
- CSS3 (Flexbox/Grid)
- JavaScript ES6+
- LocalStorage API

### Não Utiliza
- Frameworks (React, Vue, etc.)
- Bibliotecas externas
- Node.js ou build tools
- Banco de dados externo

## 📄 Licença

Este projeto foi criado para fins educacionais. Sinta-se livre para modificar e usar como base para seus próprios projetos!

## 🎮 Dicas de Gameplay

1. **Escolha sua classe com cuidado**: Cada classe tem um estilo único
2. **Explore bastante**: Encontros aleatórios dão XP e Gold
3. **Compre poções**: Sempre tenha poções de HP/MP
4. **Equipe itens**: Não esqueça de equipar armas e armaduras
5. **Use skills sabiamente**: Gerencie seu MP durante batalhas
6. **Salve frequentemente**: Embora tenha auto-save, salve manualmente antes de bosses
7. **Level up antes de bosses**: Grinde um pouco se necessário

---

**Desenvolvido por:** [Seu Nome]  
**Versão:** 1.0.0  
**Data:** Dezembro 2025

🎮 **Divirta-se jogando Pixel Quest!** 🎮
