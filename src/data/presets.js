export const presets = {
  blank: {
    id: "blank",
    name: "Monster Name",
    tier: "Tier 1",
    role: "Standard",
    flavor: "",
    motives: "",
    difficulty: 10,
    thresholds: "5/10",
    hp: { current: 0, max: 5 },
    stress: { current: 0, max: 2 },
    attack: {
      modifier: "+0",
      name: "Attack",
      range: "Melee",
      damageDice: "1d6",
      damageType: "PHYSICAL"
    },
    experience: "None",
    conditions: "No Active Conditions",
    features: [],
    artwork: {
      src: "",
      zoom: 1.0,
      panX: 0,
      panY: 0,
      isAnimatedGif: false
    }
  },
  "acid-burrower": {
    id: "acid-burrower",
    name: "ACID BURROWER",
    tier: "Tier 1",
    role: "Solo",
    flavor: "A horse-sized insect with digging claws and acidic blood.",
    motives: "Burrow, drag away, feed, reposition",
    difficulty: 14,
    thresholds: "8/15",
    hp: { current: 0, max: 8 },
    stress: { current: 0, max: 3 },
    attack: {
      modifier: "+3",
      name: "Claws",
      range: "Very Close",
      damageDice: "1d12+2",
      damageType: "PHYSICAL"
    },
    experience: "Tremor Sense +2",
    conditions: "No Active Conditions",
    features: [
      {
        id: "feat-1",
        title: "Relentless (3)",
        actionType: "Reaction",
        description: "This adversary can be spotlighted up to 3 times per GM turn. Spend Fear as usual to spotlight them."
      },
      {
        id: "feat-2",
        title: "Earth Eruption",
        actionType: "Action",
        description: "Mark a [1 STRESS] to have this adversary burst out of the ground. All creatures within Very Close range must succeed on an Agility Reaction Roll or be knocked over."
      }
    ],
    artwork: {
      src: "",
      zoom: 1.0,
      panX: 0,
      panY: 0,
      isAnimatedGif: false
    }
  },
  "ancient-skeleton": {
    id: "ancient-skeleton",
    name: "ANCIENT SKELETON",
    tier: "Tier 1",
    role: "Standard",
    flavor: "",
    motives: "Guard the tomb",
    difficulty: 12,
    thresholds: "7/0",
    hp: { current: 0, max: 3 },
    stress: { current: 0, max: 1 },
    attack: {
      modifier: "+0",
      name: "Rusted Sword",
      range: "Melee",
      damageDice: "1d6+1",
      damageType: "PHYSICAL"
    },
    experience: "None",
    conditions: "No Active Conditions",
    features: [
      {
        id: "feat-3",
        title: "Group Attack",
        actionType: "Action",
        description: "Spend a Fear to choose a target and spotlight all adversaries with this name within a certain range."
      }
    ],
    artwork: {
      src: "",
      zoom: 1.0,
      panX: 0,
      panY: 0,
      isAnimatedGif: false
    }
  }
};
