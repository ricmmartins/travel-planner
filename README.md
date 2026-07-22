# ✈️ Travel Planner — Copilot CLI Extension

A multi-agent extension for GitHub Copilot CLI that deploys 5 parallel research agents to create comprehensive, well-sourced travel plans.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│              Travel Planner (Orchestrator)               │
└────────┬──────────┬──────────┬──────────┬──────────┬────┘
         │          │          │          │          │
    ┌────▼───┐ ┌────▼───┐ ┌────▼────┐ ┌──▼───┐ ┌───▼────┐
    │  trip  │ │  food  │ │logistics│ │local │ │budget  │
    │architect│ │explorer│ │ planner │ │intel │ │  calc  │
    └────────┘ └────────┘ └─────────┘ └──────┘ └────────┘
```

| Agent | Role |
|-------|------|
| 🏛️ **trip-architect** | Day-by-day itinerary, attractions, optimized routes |
| 🍽️ **food-explorer** | Local cuisine, restaurants, food markets |
| 🚗 **logistics-planner** | Transportation, hotels, parking, useful apps |
| 🛡️ **local-intel** | Safety, weather, cultural tips, emergencies |
| 💰 **budget-calculator** | Detailed budget, currency tips, savings |

## 🚀 Installation

### Copilot CLI (user extension)

```bash
# Copy the extension to Copilot's extensions directory
mkdir -p ~/.copilot/extensions/travel-planner
cp extension/extension.mjs ~/.copilot/extensions/travel-planner/
```

On Windows:
```powershell
mkdir "$env:USERPROFILE\.copilot\extensions\travel-planner" -Force
copy extension\extension.mjs "$env:USERPROFILE\.copilot\extensions\travel-planner\"
```

Restart Copilot CLI or use `/clear` to reload extensions.

## 📖 Usage

Simply ask Copilot to plan a trip:

```
"Plan a 5-day trip to Lisbon in October"
```

```
"Plan a road trip from Orlando to Nashville, 4 days in July"
```

```
"I want to drive from LA to Vegas, 3 days, family with kids"
```

The extension will:
1. Extract destination, duration, month, and preferences
2. Launch 5 research agents in parallel
3. Each agent searches the web in real-time
4. Compile results into organized markdown files

## 📁 Output

Plans are generated in `TRAVEL/[destination]/`:

```
TRAVEL/destination/
├── README.md              # Overview + checklist
├── itinerary.md           # Day-by-day schedule
├── food_guide.md          # Food & restaurant guide
├── hotels.md              # Hotel recommendations
├── transportation.md      # Routes, gas, tolls
├── safety_and_tips.md     # Safety and tips
├── budget.md              # Detailed budget
└── quick_reference.md     # Quick reference card
```

## 📋 Example: FL → KY Road Trip

See a complete example in [`examples/florida-kentucky-road-trip/`](examples/florida-kentucky-road-trip/) — a 4-day road trip from Winter Garden, FL to the Ark Encounter in Kentucky, with stops at Buc-ee's and Rocky Top Mountain Coaster.

## 🛠️ Parameters

| Parameter | Required | Description |
|-----------|:--------:|-------------|
| `destination` | ✅ | Destination (city or region) |
| `duration` | ✅ | Number of days |
| `month` | ✅ | Month or season |
| `preferences` | ❌ | Interests, travel style, restrictions |
| `budget` | ❌ | budget / moderate / luxury |
| `group` | ❌ | solo, couple, family, friends |
| `language` | ❌ | Output language (default: Portuguese BR) |

## 🔧 How It Works

1. The `plan_trip` tool is registered as a Copilot CLI extension
2. When triggered, it generates orchestration instructions
3. The Copilot agent launches 5 background `task` agents in parallel
4. Each agent uses `web_search` to find up-to-date information
5. Results are synthesized into structured markdown files

## 📄 License

MIT

