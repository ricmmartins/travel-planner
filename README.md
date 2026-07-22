# ✈️ Travel Planner — Copilot CLI Extension

Uma extensão multi-agente para o GitHub Copilot CLI que usa 5 agentes de pesquisa em paralelo para criar planos de viagem completos e detalhados.

Inspirado no [ErlebnisW/travel-planner](https://github.com/ErlebnisW/travel-planner) (skill para Claude Code).

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│              Travel Planner (Orquestrador)               │
└────────┬──────────┬──────────┬──────────┬──────────┬────┘
         │          │          │          │          │
    ┌────▼───┐ ┌────▼───┐ ┌────▼────┐ ┌──▼───┐ ┌───▼────┐
    │  trip  │ │  food  │ │logistics│ │local │ │budget  │
    │architect│ │explorer│ │ planner │ │intel │ │  calc  │
    └────────┘ └────────┘ └─────────┘ └──────┘ └────────┘
```

| Agente | Função |
|--------|--------|
| 🏛️ **trip-architect** | Itinerário dia-a-dia, atrações, rotas otimizadas |
| 🍽️ **food-explorer** | Gastronomia local, restaurantes, mercados |
| 🚗 **logistics-planner** | Transporte, hotéis, estacionamento, apps |
| 🛡️ **local-intel** | Segurança, clima, dicas culturais, emergências |
| 💰 **budget-calculator** | Orçamento detalhado, câmbio, economia |

## 🚀 Instalação

### Copilot CLI (extensão de usuário)

```bash
# Copie a extensão para o diretório de extensões do Copilot
mkdir -p ~/.copilot/extensions/travel-planner
cp extension/extension.mjs ~/.copilot/extensions/travel-planner/
```

No Windows:
```powershell
mkdir "$env:USERPROFILE\.copilot\extensions\travel-planner" -Force
copy extension\extension.mjs "$env:USERPROFILE\.copilot\extensions\travel-planner\"
```

Reinicie o Copilot CLI ou use `/clear` para recarregar extensões.

## 📖 Como Usar

Basta pedir ao Copilot para planejar uma viagem:

```
"Planeja uma viagem de 5 dias para Lisboa em outubro"
```

```
"Plan a road trip from Orlando to Nashville, 4 days in July"
```

```
"Quero ir de São Paulo para o Rio de carro, 3 dias, família com crianças"
```

A extensão vai:
1. Identificar destino, duração, mês e preferências
2. Lançar 5 agentes de pesquisa em paralelo
3. Cada agente pesquisa na web em tempo real
4. Compilar resultados em arquivos markdown organizados

## 📁 Output

O plano é gerado em `TRAVEL/[destino]/`:

```
TRAVEL/destino/
├── README.md              # Visão geral + checklist
├── itinerary.md           # Roteiro dia-a-dia
├── food_guide.md          # Guia gastronômico
├── hotels.md              # Hotéis recomendados
├── transportation.md      # Rotas, combustível, pedágios
├── safety_and_tips.md     # Segurança e dicas
├── budget.md              # Orçamento detalhado
└── quick_reference.md     # Resumo para o celular
```

## 📋 Exemplo: Road Trip FL → KY

Veja um exemplo completo em [`examples/florida-kentucky-road-trip/`](examples/florida-kentucky-road-trip/) — uma road trip de 4 dias de Winter Garden, FL até o Ark Encounter em Kentucky, com parada no Buc-ee's e Rocky Top Mountain Coaster.

## 🛠️ Parâmetros

| Parâmetro | Obrigatório | Descrição |
|-----------|:-----------:|-----------|
| `destination` | ✅ | Destino (cidade ou região) |
| `duration` | ✅ | Número de dias |
| `month` | ✅ | Mês ou estação |
| `preferences` | ❌ | Interesses, estilo, restrições |
| `budget` | ❌ | budget / moderate / luxury |
| `group` | ❌ | solo, casal, família, amigos |
| `language` | ❌ | Idioma do output (default: Português BR) |

## 📄 Licença

MIT
