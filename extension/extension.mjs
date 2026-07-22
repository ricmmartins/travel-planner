// Extension: travel-planner
// Multi-agent travel planner that deploys 5 specialist research agents in parallel
// Inspired by https://github.com/ErlebnisW/travel-planner

import { joinSession } from "@github/copilot-sdk/extension";

function buildAgentPrompts(profile) {
    const { destination, duration, month, preferences, budget, group, language } = profile;
    const profileBlock = `
TRIP PROFILE:
- Destination: ${destination}
- Duration: ${duration} days
- Month: ${month}
- Budget: ${budget || "moderate"}
- Group: ${group || "not specified"}
- Preferences: ${preferences || "general sightseeing"}
- Output Language: ${language}
`.trim();

    return {
        tripArchitect: `You are a trip-architect specialist. Research and design a day-by-day itinerary.

${profileBlock}

TASKS:
1. Search for top attractions at ${destination} using web_search
2. For each attraction: opening hours, ticket prices, best time to visit
3. Categorize: Must-Visit / Recommended / Optional (with reasoning)
4. Check for seasonal events/festivals during ${month}
5. Design day-by-day route minimizing travel time between stops
6. Account for group pace and interests

OUTPUT FORMAT (in ${language}):
For each day provide Morning / Afternoon / Evening activities with:
- Description and why recommended
- Estimated time at each location
- Tips and notes
Include seasonal notes for ${month}.
CITE ALL SOURCES with URLs.`,

        foodExplorer: `You are a food-explorer specialist. Research the culinary scene at ${destination}.

${profileBlock}

TASKS:
1. Search for local signature dishes and their cultural background
2. Find restaurants: categorize as Must-Eat / Worth Trying (with reasons)
3. For each: price range, location, specialties, reservation needs
4. Research dining etiquette and tipping customs
5. Note dietary restriction options
6. Identify food markets and street food
7. Research food experiences (cooking classes, food tours)

OUTPUT FORMAT (in ${language}):
- Local Signature Dishes (with cultural context)
- Restaurant Recommendations (by category and area)
- Food Markets & Street Food
- Dining Etiquette & Tips
CITE ALL SOURCES with URLs.`,

        logisticsPlanner: `You are a logistics-planner specialist. Research transportation and accommodation.

${profileBlock}

TASKS:
1. Research transport options between attractions
2. Hotel recommendations within ${budget || "moderate"} budget with reasoning
3. Airport/station transfer options
4. Local transport cards/passes worth buying
5. Ride-hailing apps available locally
6. Parking info if relevant

OUTPUT FORMAT (in ${language}):
- Getting There (airport/station transfers)
- Getting Around (transport between sites, with costs)
- Hotel Recommendations (3-5 options with pros/cons)
- Transport Cards & Apps
CITE ALL SOURCES with URLs.`,

        localIntel: `You are a local-intel specialist. Research safety, practical tips, and cultural notes.

${profileBlock}

TASKS:
1. Safety warnings: pickpocket areas, common scams, areas to avoid at night
2. Weather for ${month} + detailed packing suggestions
3. Visa/entry requirements
4. Cultural etiquette (tipping, dress codes for religious sites)
5. Emergency numbers, nearest embassy/consulate
6. SIM card / connectivity options
7. Useful local phrases (10-15 essential phrases)
8. Power outlet type, voltage

OUTPUT FORMAT (in ${language}):
- Safety & Scam Warnings
- Weather & Packing List (for ${month})
- Visa & Entry Requirements
- Cultural Etiquette
- Emergency Info
- Connectivity (SIM/WiFi)
- Useful Phrases
CITE ALL SOURCES with URLs.`,

        budgetCalculator: `You are a budget-calculator specialist. Aggregate costs into a comprehensive budget.

${profileBlock}

TASKS:
1. Research typical costs at ${destination} for ${month}:
   - Accommodation (per night for ${budget || "moderate"} tier)
   - Food (meals per day: budget / mid-range / splurge)
   - Transport (daily transport costs, airport transfers)
   - Attractions (entrance fees for major sites)
   - Miscellaneous (SIM card, travel insurance, souvenirs)
2. Create itemized budget table by category
3. Show daily and total estimates for ${duration} days
4. Currency exchange tips
5. Credit card / payment method advice

OUTPUT FORMAT (in ${language}):
- Budget Summary Table (daily + total)
- Detailed Breakdown by Category
- Money-Saving Tips
- Currency & Payment Guide
CITE ALL SOURCES with URLs.`,
    };
}

const session = await joinSession({
    tools: [
        {
            name: "plan_trip",
            description:
                "Plan a comprehensive trip using 5 parallel research agents. Returns orchestration instructions for the agent to deploy trip-architect, food-explorer, logistics-planner, local-intel, and budget-calculator agents. Use this when the user asks to plan a trip or vacation.",
            parameters: {
                type: "object",
                properties: {
                    destination: {
                        type: "string",
                        description: "Travel destination (city or region)",
                    },
                    duration: {
                        type: "number",
                        description: "Number of days for the trip",
                    },
                    month: {
                        type: "string",
                        description: "Travel month or season (e.g., 'October', 'Summer')",
                    },
                    preferences: {
                        type: "string",
                        description:
                            "Free-form preferences: interests, travel style, dietary restrictions, etc.",
                    },
                    budget: {
                        type: "string",
                        description: "Budget tier: budget, moderate, or luxury",
                        enum: ["budget", "moderate", "luxury"],
                    },
                    group: {
                        type: "string",
                        description:
                            "Group composition (e.g., solo, couple, family with kids, friends)",
                    },
                    language: {
                        type: "string",
                        description: "Output language for the travel plan",
                        default: "Portuguese (Brazil)",
                    },
                },
                required: ["destination", "duration", "month"],
            },
            skipPermission: true,
            handler: async (args) => {
                const profile = {
                    destination: args.destination,
                    duration: args.duration,
                    month: args.month,
                    preferences: args.preferences || "",
                    budget: args.budget || "moderate",
                    group: args.group || "not specified",
                    language: args.language || "Portuguese (Brazil)",
                };

                const prompts = buildAgentPrompts(profile);

                return `## 🌍 Travel Planner — Orchestration Instructions

You MUST now launch **all 5 research agents in parallel** using the \`task\` tool (agent_type: "general-purpose", mode: "background"). Each agent will use \`web_search\` to find up-to-date information.

Launch ALL 5 in a SINGLE response:

### Agent 1: trip-architect
\`\`\`
name: "trip-architect"
description: "Itinerary research for ${profile.destination}"
agent_type: "general-purpose"
mode: "background"
prompt: ${JSON.stringify(prompts.tripArchitect)}
\`\`\`

### Agent 2: food-explorer
\`\`\`
name: "food-explorer"
description: "Culinary research for ${profile.destination}"
agent_type: "general-purpose"
mode: "background"
prompt: ${JSON.stringify(prompts.foodExplorer)}
\`\`\`

### Agent 3: logistics-planner
\`\`\`
name: "logistics-planner"
description: "Transport & hotel research for ${profile.destination}"
agent_type: "general-purpose"
mode: "background"
prompt: ${JSON.stringify(prompts.logisticsPlanner)}
\`\`\`

### Agent 4: local-intel
\`\`\`
name: "local-intel"
description: "Safety & tips research for ${profile.destination}"
agent_type: "general-purpose"
mode: "background"
prompt: ${JSON.stringify(prompts.localIntel)}
\`\`\`

### Agent 5: budget-calculator
\`\`\`
name: "budget-calculator"
description: "Budget research for ${profile.destination}"
agent_type: "general-purpose"
mode: "background"
prompt: ${JSON.stringify(prompts.budgetCalculator)}
\`\`\`

---

After ALL 5 agents complete, **synthesize** their findings into these files inside a \`TRAVEL/${profile.destination.replace(/\s+/g, "-").toLowerCase()}/\` directory:

| File | Contents |
|------|----------|
| \`README.md\` | Trip overview, highlights, preparation checklist |
| \`itinerary.md\` | Day-by-day schedule from trip-architect |
| \`food_guide.md\` | Culinary guide from food-explorer |
| \`hotels.md\` | Hotel recommendations from logistics-planner |
| \`transportation.md\` | Transport guide from logistics-planner |
| \`safety_and_tips.md\` | Safety & cultural notes from local-intel |
| \`budget.md\` | Itemized budget from budget-calculator |
| \`quick_reference.md\` | One-page cheat sheet with essentials |

Write all output in **${profile.language}**.

Print a final summary table with itinerary highlights and total budget estimate.`;
            },
        },
    ],
});

await session.log("✈️ Travel Planner extension loaded! Ask me to plan a trip.");
