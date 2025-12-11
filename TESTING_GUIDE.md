# 🎮 GUIA DE TESTE DO JOGO

## ✅ Checklist de Funcionalidades

### 1. Tela Inicial
- [ ] Título do jogo aparece
- [ ] Botão "NOVO JOGO" funciona
- [ ] Botão "CARREGAR JOGO" aparece se houver save

### 2. Seleção de Classe
- [ ] 8 classes aparecem corretamente
- [ ] Cards mostram stats (HP, MP, ATK, DEF, SPD)
- [ ] Ao clicar em uma classe, o jogo inicia

### 3. Exploração do Mapa
- [ ] Canvas renderiza o mapa
- [ ] Personagem aparece no centro
- [ ] Movimento funciona com WASD/Setas
- [ ] Colisão impede passar por árvores/água
- [ ] HUD mostra HP, MP, Level, Gold, XP corretamente
- [ ] Coordenadas aparecem no canto

### 4. Sistema de Encontros
- [ ] Ao andar na grama, encontros acontecem
- [ ] Transição para tela de batalha funciona
- [ ] Mob aleatório é gerado

### 5. Sistema de Batalha
- [ ] Sprites de player e mob aparecem
- [ ] Barras de HP/MP são exibidas
- [ ] Botões "Atacar", "Item", "Fugir" funcionam
- [ ] Menu de skills aparece ao clicar em "Atacar"
- [ ] Skills consomem MP corretamente
- [ ] Dano é calculado e aplicado
- [ ] Turno do inimigo acontece automaticamente
- [ ] Log de batalha registra ações
- [ ] Vitória dá XP e Gold
- [ ] Derrota exibe "Game Over"

### 6. Sistema de Level Up
- [ ] XP acumula corretamente
- [ ] Level up aumenta stats
- [ ] HP/MP são restaurados no level up
- [ ] Mensagem de level up aparece

### 7. Inventário
- [ ] Abre com tecla "I"
- [ ] Mostra itens corretamente
- [ ] Poções podem ser usadas
- [ ] Equipamentos podem ser equipados
- [ ] Stats mudam ao equipar itens

### 8. Loja
- [ ] Mostra itens disponíveis
- [ ] Preços são exibidos
- [ ] Gold é descontado ao comprar
- [ ] Itens vão para inventário
- [ ] Botões ficam desabilitados se não houver gold

### 9. Menu de Pausa
- [ ] Abre com tecla ESC
- [ ] Opções: Continuar, Inventário, Loja, Salvar, Sair
- [ ] Todas as opções funcionam

### 10. Save/Load
- [ ] Salva automaticamente após batalhas
- [ ] Salva ao mudar de mapa
- [ ] Auto-save funciona
- [ ] Carregamento restaura estado do jogador

## 🐛 Erros Comuns e Soluções

### Erro: "CLASSES_DATA is not defined"
**Solução**: Verifique se todos os scripts estão sendo carregados na ordem correta no HTML.

### Erro: Canvas não renderiza
**Solução**: Verifique se o canvas tem ID correto ("game-canvas") e se o CSS não está escondendo.

### Erro: Batalha não inicia
**Solução**: Abra o console (F12) e verifique erros. Provavelmente um mob não foi encontrado nos dados.

### Erro: Inventário vazio ao comprar
**Solução**: Verifique se a função `addToInventory()` está sendo chamada corretamente.

### Erro: Skills não aparecem
**Solução**: Verifique se os IDs das skills na classe correspondem aos IDs em `skills.js`.

## 🧪 Testes Manuais

### Teste 1: Criar Personagem
1. Abra o jogo
2. Clique em "NOVO JOGO"
3. Escolha "Guerreiro"
4. Verifique se o mapa carrega

### Teste 2: Encontro de Batalha
1. Ande no mapa na área de grama
2. Aguarde até encontrar um mob
3. Teste todas as opções de batalha
4. Vença a batalha e verifique recompensas

### Teste 3: Sistema de Inventário
1. Pressione "I"
2. Use uma poção
3. Verifique se HP/MP aumentam
4. Feche o inventário

### Teste 4: Comprar na Loja
1. Pressione ESC
2. Selecione "Loja"
3. Compre uma poção
4. Verifique se gold foi descontado
5. Abra inventário e confirme item

### Teste 5: Save/Load
1. Jogue por alguns minutos
2. Feche o navegador
3. Reabra o jogo
4. Clique em "CARREGAR JOGO"
5. Verifique se tudo foi restaurado

## 📊 Testes de Performance

### FPS do Canvas
- Abra o console (F12)
- Digite: `console.time('frame')`
- Aguarde 1 segundo
- Digite: `console.timeEnd('frame')`
- Deve ser < 16ms (60 FPS)

### Tamanho do LocalStorage
- Abra o console
- Digite: `JSON.stringify(localStorage).length`
- Deve ser < 5MB

## 🔧 Ferramentas de Debug

### Console do Navegador
```javascript
// Ver estado do jogador
console.log(gameState.player);

// Ver inventário
console.log(gameState.player.inventory);

// Adicionar gold (trapaça para testes)
gameState.player.gold += 1000;

// Adicionar XP (trapaça para testes)
gameState.player.gainXP(1000);

// Curar completamente
gameState.player.hp = gameState.player.maxHp;
gameState.player.mp = gameState.player.maxMp;
```

### Atalhos de Teste
Adicione temporariamente no `main.js`:
```javascript
// Teclas de debug (remover em produção)
window.addEventListener('keydown', (e) => {
    if (e.key === 'G') { // G = Gold
        gameState.player.gold += 100;
        updateMapHUD();
    }
    if (e.key === 'X') { // X = XP
        gameState.player.gainXP(100);
        updateMapHUD();
    }
    if (e.key === 'H') { // H = Heal
        gameState.player.hp = gameState.player.maxHp;
        gameState.player.mp = gameState.player.maxMp;
        updateMapHUD();
    }
});
```

## 📱 Teste em Diferentes Navegadores

- [ ] Chrome (desktop)
- [ ] Firefox (desktop)
- [ ] Edge (desktop)
- [ ] Safari (Mac)
- [ ] Chrome Mobile
- [ ] Safari Mobile

## ✨ Resultado Esperado

Se tudo estiver funcionando:
1. ✅ Sem erros no console (F12)
2. ✅ Todas as telas carregam
3. ✅ Movimento e batalha funcionam
4. ✅ Save/Load funcionam
5. ✅ Inventário e loja funcionam

---

## 🎯 Próximos Passos Após Teste

1. **Adicionar Sprites Reais**
   - Baixe sprites do SPRITES_REFERENCE.md
   - Substitua os placeholders de cores

2. **Melhorar UI**
   - Adicionar mais animações CSS
   - Melhorar feedback visual

3. **Adicionar Mais Conteúdo**
   - Mais mapas
   - Mais mobs
   - Mais itens

4. **Som e Música**
   - Adicionar música de fundo
   - Efeitos sonoros de batalha

5. **Balanceamento**
   - Ajustar dificuldade
   - Balancear classes
   - Ajustar recompensas

---

**Boa sorte com os testes!** 🎮✨
