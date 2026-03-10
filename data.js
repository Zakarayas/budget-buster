/** Budget Buster — Federal, states, counties, and settlements */
var BUDGET_BUSTER_DATA = {
  federal: {
    name: "United Provinces",
    period: "FY 2025 (YTD)",
    states: ["meridian", "northern", "southern"]
  },
  states: {
    meridian: {
      name: "Meridian State",
      period: "FY 2025 (YTD)",
      counties: ["green", "north", "valley"]
    },
    northern: {
      name: "Northern Reach",
      period: "FY 2025 (YTD)",
      counties: ["frostfall", "highland", "pinecrest"]
    },
    southern: {
      name: "Southern Vale",
      period: "FY 2025 (YTD)",
      counties: ["suncoast", "riverbend", "baycounty"]
    }
  },
  state: {
    name: "Meridian State",
    period: "FY 2025 (YTD)",
    counties: ["green", "north", "valley"]
  },
  counties: {
    green: {
      name: "Green County",
      settlements: ["lakeside", "riverside", "millbrook", "pinevale", "oakhills"]
    },
    north: {
      name: "North County",
      settlements: ["hillcrest", "northgate", "brookside"]
    },
    valley: {
      name: "Valley County",
      settlements: ["westfield", "fairview", "cedarcreek"]
    },
    frostfall: {
      name: "Frostfall County",
      settlements: ["frostholm", "icebrook", "snowdale"]
    },
    highland: {
      name: "Highland County",
      settlements: ["ridgeview", "summit"]
    },
    pinecrest: {
      name: "Pinecrest County",
      settlements: ["woodhaven", "cedarfall"]
    },
    suncoast: {
      name: "Suncoast County",
      settlements: ["sandyridge", "palmview"]
    },
    riverbend: {
      name: "Riverbend County",
      settlements: ["willowford", "milltown"]
    },
    baycounty: {
      name: "Bay County",
      settlements: ["harborview", "coastside"]
    }
  },
  settlements: {
    lakeside: {
      name: "Lakeside",
      population: 84200,
      populationGrowth: 1.4,
      orderIndex: 92,
      revenue: 42.8,
      revenueChange: 3.2,
      expenses: 39.1,
      expensesChange: -1.1,
      surplus: 3.7,
      surplusChange: "2.9",
      health: "stable",
      debt: 48.2,
      debtService: 2.4,
      revenueBudget: 43.0,
      expensesBudget: 39.5,
      surplusHistory: [3.0, 3.3, 3.5],
      revenueBreakdown: [
        { name: "Property tax", amount: 18.2, pct: 42.5, change: 2.8 },
        { name: "Sales tax", amount: 9.4, pct: 22.0, change: 4.1 },
        { name: "Fees & permits", amount: 5.1, pct: 11.9, change: -0.5 },
        { name: "State & federal grants", amount: 7.8, pct: 18.2, change: 5.0 },
        { name: "Other", amount: 2.3, pct: 5.4, change: 1.2 }
      ]
    },
    riverside: {
      name: "Riverside",
      population: 41800,
      populationGrowth: 0.9,
      orderIndex: 88,
      revenue: 19.2,
      revenueChange: 2.1,
      expenses: 18.5,
      expensesChange: 1.2,
      surplus: 0.7,
      surplusChange: "0.4",
      health: "stable",
      debt: 22.1,
      debtService: 1.0,
      revenueBudget: 19.5,
      expensesBudget: 18.8,
      surplusHistory: [0.4, 0.5, 0.6],
      revenueBreakdown: [
        { name: "Property tax", amount: 7.2, pct: 37.5, change: 1.8 },
        { name: "Sales tax", amount: 4.8, pct: 25.0, change: 3.0 },
        { name: "Fees & permits", amount: 2.4, pct: 12.5, change: -0.2 },
        { name: "State & federal grants", amount: 3.5, pct: 18.2, change: 4.0 },
        { name: "Other", amount: 1.3, pct: 6.8, change: 0.5 }
      ]
    },
    millbrook: {
      name: "Millbrook",
      population: 28500,
      populationGrowth: -0.2,
      orderIndex: 85,
      revenue: 11.4,
      revenueChange: -0.8,
      expenses: 12.1,
      expensesChange: 2.3,
      surplus: -0.7,
      surplusChange: "0.2",
      health: "at-risk",
      debt: 14.8,
      debtService: 0.9,
      revenueBudget: 11.8,
      expensesBudget: 11.5,
      surplusHistory: [0.2, -0.1, -0.4],
      revenueBreakdown: [
        { name: "Property tax", amount: 4.8, pct: 42.1, change: 0.5 },
        { name: "Sales tax", amount: 2.6, pct: 22.8, change: -1.2 },
        { name: "Fees & permits", amount: 1.4, pct: 12.3, change: -0.8 },
        { name: "State & federal grants", amount: 2.0, pct: 17.5, change: 2.0 },
        { name: "Other", amount: 0.6, pct: 5.3, change: 0.1 }
      ]
    },
    pinevale: {
      name: "Pinevale",
      population: 15200,
      populationGrowth: 2.1,
      orderIndex: 94,
      revenue: 5.8,
      revenueChange: 5.2,
      expenses: 5.2,
      expensesChange: 0.9,
      surplus: 0.6,
      surplusChange: "0.3",
      health: "stable",
      debt: 6.2,
      debtService: 0.35,
      revenueBudget: 5.9,
      expensesBudget: 5.3,
      surplusHistory: [0.3, 0.4, 0.5],
      revenueBreakdown: [
        { name: "Property tax", amount: 2.4, pct: 41.4, change: 4.0 },
        { name: "Sales tax", amount: 1.2, pct: 20.7, change: 6.1 },
        { name: "Fees & permits", amount: 0.8, pct: 13.8, change: 2.0 },
        { name: "State & federal grants", amount: 1.1, pct: 19.0, change: 8.0 },
        { name: "Other", amount: 0.3, pct: 5.1, change: 1.0 }
      ]
    },
    oakhills: {
      name: "Oak Hills",
      population: 9800,
      populationGrowth: 1.1,
      orderIndex: 90,
      revenue: 3.2,
      revenueChange: 1.5,
      expenses: 3.0,
      expensesChange: 0.5,
      surplus: 0.2,
      surplusChange: "0.1",
      health: "stable",
      debt: 3.8,
      debtService: 0.2,
      revenueBudget: 3.3,
      expensesBudget: 3.0,
      surplusHistory: [0.0, 0.1, 0.15],
      revenueBreakdown: [
        { name: "Property tax", amount: 1.3, pct: 40.6, change: 1.2 },
        { name: "Sales tax", amount: 0.7, pct: 21.9, change: 2.0 },
        { name: "Fees & permits", amount: 0.4, pct: 12.5, change: 0.3 },
        { name: "State & federal grants", amount: 0.6, pct: 18.8, change: 3.0 },
        { name: "Other", amount: 0.2, pct: 6.2, change: 0.5 }
      ]
    },
    hillcrest: {
      name: "Hillcrest",
      population: 35600,
      populationGrowth: 1.2,
      orderIndex: 89,
      revenue: 14.2,
      revenueChange: 2.8,
      expenses: 13.5,
      expensesChange: 1.0,
      surplus: 0.7,
      surplusChange: "0.5",
      health: "stable",
      debt: 16.5,
      debtService: 0.85,
      revenueBudget: 14.5,
      expensesBudget: 13.8,
      surplusHistory: [0.4, 0.5, 0.6],
      revenueBreakdown: [
        { name: "Property tax", amount: 6.0, pct: 42.3, change: 2.5 },
        { name: "Sales tax", amount: 3.2, pct: 22.5, change: 3.2 },
        { name: "Fees & permits", amount: 1.7, pct: 12.0, change: 0.8 },
        { name: "State & federal grants", amount: 2.6, pct: 18.3, change: 4.0 },
        { name: "Other", amount: 0.7, pct: 4.9, change: 1.0 }
      ]
    },
    northgate: {
      name: "Northgate",
      population: 22100,
      populationGrowth: 0.5,
      orderIndex: 86,
      revenue: 8.8,
      revenueChange: 1.2,
      expenses: 8.5,
      expensesChange: 1.5,
      surplus: 0.3,
      surplusChange: "0.2",
      health: "stable",
      debt: 9.2,
      debtService: 0.5,
      revenueBudget: 9.0,
      expensesBudget: 8.6,
      surplusHistory: [0.1, 0.2, 0.25],
      revenueBreakdown: [
        { name: "Property tax", amount: 3.6, pct: 40.9, change: 1.0 },
        { name: "Sales tax", amount: 2.2, pct: 25.0, change: 1.8 },
        { name: "Fees & permits", amount: 1.1, pct: 12.5, change: -0.2 },
        { name: "State & federal grants", amount: 1.6, pct: 18.2, change: 2.5 },
        { name: "Other", amount: 0.3, pct: 3.4, change: 0.5 }
      ]
    },
    brookside: {
      name: "Brookside",
      population: 12400,
      populationGrowth: 1.8,
      orderIndex: 91,
      revenue: 4.9,
      revenueChange: 4.0,
      expenses: 4.6,
      expensesChange: 0.5,
      surplus: 0.3,
      surplusChange: "0.2",
      health: "stable",
      debt: 5.1,
      debtService: 0.28,
      revenueBudget: 5.0,
      expensesBudget: 4.7,
      surplusHistory: [0.1, 0.2, 0.25],
      revenueBreakdown: [
        { name: "Property tax", amount: 2.0, pct: 40.8, change: 3.5 },
        { name: "Sales tax", amount: 1.1, pct: 22.4, change: 4.5 },
        { name: "Fees & permits", amount: 0.6, pct: 12.2, change: 2.0 },
        { name: "State & federal grants", amount: 0.9, pct: 18.4, change: 5.0 },
        { name: "Other", amount: 0.3, pct: 6.2, change: 1.2 }
      ]
    },
    westfield: {
      name: "Westfield",
      population: 28900,
      populationGrowth: 0.8,
      orderIndex: 87,
      revenue: 11.8,
      revenueChange: 2.5,
      expenses: 11.2,
      expensesChange: 0.8,
      surplus: 0.6,
      surplusChange: "0.4",
      health: "stable",
      debt: 12.4,
      debtService: 0.65,
      revenueBudget: 12.0,
      expensesBudget: 11.5,
      surplusHistory: [0.3, 0.45, 0.55],
      revenueBreakdown: [
        { name: "Property tax", amount: 5.0, pct: 42.4, change: 2.2 },
        { name: "Sales tax", amount: 2.6, pct: 22.0, change: 2.8 },
        { name: "Fees & permits", amount: 1.4, pct: 11.9, change: 0.5 },
        { name: "State & federal grants", amount: 2.2, pct: 18.6, change: 3.5 },
        { name: "Other", amount: 0.6, pct: 5.1, change: 1.0 }
      ]
    },
    fairview: {
      name: "Fairview",
      population: 18700,
      populationGrowth: 1.5,
      orderIndex: 93,
      revenue: 7.4,
      revenueChange: 3.2,
      expenses: 6.9,
      expensesChange: 0.9,
      surplus: 0.5,
      surplusChange: "0.3",
      health: "stable",
      debt: 7.8,
      debtService: 0.42,
      revenueBudget: 7.5,
      expensesBudget: 7.0,
      surplusHistory: [0.2, 0.35, 0.45],
      revenueBreakdown: [
        { name: "Property tax", amount: 3.1, pct: 41.9, change: 2.8 },
        { name: "Sales tax", amount: 1.6, pct: 21.6, change: 3.5 },
        { name: "Fees & permits", amount: 0.9, pct: 12.2, change: 1.2 },
        { name: "State & federal grants", amount: 1.4, pct: 18.9, change: 4.0 },
        { name: "Other", amount: 0.4, pct: 5.4, change: 0.8 }
      ]
    },
    cedarcreek: {
      name: "Cedar Creek",
      population: 9100,
      populationGrowth: 2.0,
      orderIndex: 90,
      revenue: 3.6,
      revenueChange: 3.8,
      expenses: 3.3,
      expensesChange: 0.6,
      surplus: 0.3,
      surplusChange: "0.2",
      health: "stable",
      debt: 3.2,
      debtService: 0.18,
      revenueBudget: 3.7,
      expensesBudget: 3.4,
      surplusHistory: [0.1, 0.2, 0.25],
      revenueBreakdown: [
        { name: "Property tax", amount: 1.5, pct: 41.7, change: 3.2 },
        { name: "Sales tax", amount: 0.8, pct: 22.2, change: 4.0 },
        { name: "Fees & permits", amount: 0.4, pct: 11.1, change: 2.0 },
        { name: "State & federal grants", amount: 0.7, pct: 19.4, change: 5.0 },
        { name: "Other", amount: 0.2, pct: 5.6, change: 0.5 }
      ]
    },
    frostholm: {
      name: "Frostholm",
      population: 31200,
      populationGrowth: 0.6,
      orderIndex: 88,
      revenue: 13.1,
      revenueChange: 2.0,
      expenses: 12.4,
      expensesChange: 1.2,
      surplus: 0.7,
      surplusChange: "0.4",
      health: "stable",
      debt: 15.2,
      debtService: 0.78,
      revenueBudget: 13.5,
      expensesBudget: 12.8,
      surplusHistory: [0.4, 0.55, 0.65],
      revenueBreakdown: [
        { name: "Property tax", amount: 5.4, pct: 41.2, change: 1.8 },
        { name: "Sales tax", amount: 2.9, pct: 22.1, change: 2.5 },
        { name: "Fees & permits", amount: 1.6, pct: 12.2, change: 0.5 },
        { name: "State & federal grants", amount: 2.4, pct: 18.3, change: 3.0 },
        { name: "Other", amount: 0.8, pct: 6.2, change: 0.8 }
      ]
    },
    icebrook: {
      name: "Icebrook",
      population: 18500,
      populationGrowth: -0.1,
      orderIndex: 84,
      revenue: 7.2,
      revenueChange: 0.8,
      expenses: 8.1,
      expensesChange: 1.8,
      surplus: -0.9,
      surplusChange: "0.1",
      health: "critical",
      debt: 8.1,
      debtService: 0.44,
      revenueBudget: 7.5,
      expensesBudget: 7.2,
      surplusHistory: [0.2, -0.15, -0.5],
      revenueBreakdown: [
        { name: "Property tax", amount: 3.0, pct: 41.7, change: 0.5 },
        { name: "Sales tax", amount: 1.6, pct: 22.2, change: 0.2 },
        { name: "Fees & permits", amount: 0.9, pct: 12.5, change: -0.5 },
        { name: "State & federal grants", amount: 1.3, pct: 18.1, change: 2.0 },
        { name: "Other", amount: 0.4, pct: 5.5, change: 0.3 }
      ]
    },
    snowdale: {
      name: "Snowdale",
      population: 10200,
      populationGrowth: 1.0,
      orderIndex: 89,
      revenue: 4.4,
      revenueChange: 2.5,
      expenses: 4.1,
      expensesChange: 0.6,
      surplus: 0.3,
      surplusChange: "0.2",
      health: "stable",
      debt: 4.2,
      debtService: 0.23,
      revenueBudget: 4.5,
      expensesBudget: 4.2,
      surplusHistory: [0.1, 0.2, 0.25],
      revenueBreakdown: [
        { name: "Property tax", amount: 1.8, pct: 40.9, change: 2.2 },
        { name: "Sales tax", amount: 1.0, pct: 22.7, change: 2.8 },
        { name: "Fees & permits", amount: 0.5, pct: 11.4, change: 1.5 },
        { name: "State & federal grants", amount: 0.8, pct: 18.2, change: 3.5 },
        { name: "Other", amount: 0.3, pct: 6.8, change: 0.5 }
      ]
    },
    ridgeview: {
      name: "Ridgeview",
      population: 24800,
      populationGrowth: 1.3,
      orderIndex: 91,
      revenue: 9.8,
      revenueChange: 3.0,
      expenses: 9.2,
      expensesChange: 0.7,
      surplus: 0.6,
      surplusChange: "0.35",
      health: "stable",
      debt: 10.5,
      debtService: 0.55,
      revenueBudget: 10.0,
      expensesBudget: 9.4,
      surplusHistory: [0.3, 0.45, 0.55],
      revenueBreakdown: [
        { name: "Property tax", amount: 4.1, pct: 41.8, change: 2.6 },
        { name: "Sales tax", amount: 2.2, pct: 22.4, change: 3.2 },
        { name: "Fees & permits", amount: 1.2, pct: 12.2, change: 0.8 },
        { name: "State & federal grants", amount: 1.8, pct: 18.4, change: 3.8 },
        { name: "Other", amount: 0.5, pct: 5.2, change: 1.0 }
      ]
    },
    summit: {
      name: "Summit",
      population: 8900,
      populationGrowth: 1.7,
      orderIndex: 90,
      revenue: 3.8,
      revenueChange: 3.5,
      expenses: 3.5,
      expensesChange: 0.4,
      surplus: 0.3,
      surplusChange: "0.2",
      health: "stable",
      debt: 3.5,
      debtService: 0.19,
      revenueBudget: 3.9,
      expensesBudget: 3.6,
      surplusHistory: [0.1, 0.2, 0.25],
      revenueBreakdown: [
        { name: "Property tax", amount: 1.6, pct: 42.1, change: 3.0 },
        { name: "Sales tax", amount: 0.8, pct: 21.1, change: 3.8 },
        { name: "Fees & permits", amount: 0.5, pct: 13.2, change: 1.2 },
        { name: "State & federal grants", amount: 0.7, pct: 18.4, change: 4.0 },
        { name: "Other", amount: 0.2, pct: 5.2, change: 0.6 }
      ]
    },
    woodhaven: {
      name: "Woodhaven",
      population: 15600,
      populationGrowth: 1.9,
      orderIndex: 92,
      revenue: 6.2,
      revenueChange: 4.2,
      expenses: 5.7,
      expensesChange: 0.8,
      surplus: 0.5,
      surplusChange: "0.3",
      health: "stable",
      debt: 6.5,
      debtService: 0.35,
      revenueBudget: 6.4,
      expensesBudget: 5.9,
      surplusHistory: [0.25, 0.35, 0.45],
      revenueBreakdown: [
        { name: "Property tax", amount: 2.6, pct: 41.9, change: 3.8 },
        { name: "Sales tax", amount: 1.4, pct: 22.6, change: 4.5 },
        { name: "Fees & permits", amount: 0.8, pct: 12.9, change: 1.5 },
        { name: "State & federal grants", amount: 1.2, pct: 19.4, change: 5.0 },
        { name: "Other", amount: 0.2, pct: 3.2, change: 0.8 }
      ]
    },
    cedarfall: {
      name: "Cedar Fall",
      population: 7200,
      populationGrowth: 2.2,
      orderIndex: 93,
      revenue: 2.9,
      revenueChange: 4.8,
      expenses: 2.6,
      expensesChange: 0.5,
      surplus: 0.3,
      surplusChange: "0.2",
      health: "stable",
      debt: 2.8,
      debtService: 0.15,
      revenueBudget: 3.0,
      expensesBudget: 2.7,
      surplusHistory: [0.05, 0.15, 0.22],
      revenueBreakdown: [
        { name: "Property tax", amount: 1.2, pct: 41.4, change: 4.2 },
        { name: "Sales tax", amount: 0.6, pct: 20.7, change: 5.0 },
        { name: "Fees & permits", amount: 0.4, pct: 13.8, change: 2.0 },
        { name: "State & federal grants", amount: 0.5, pct: 17.2, change: 6.0 },
        { name: "Other", amount: 0.2, pct: 6.9, change: 0.5 }
      ]
    },
    sandyridge: {
      name: "Sandy Ridge",
      population: 22100,
      populationGrowth: 2.1,
      orderIndex: 90,
      revenue: 9.4,
      revenueChange: 3.5,
      expenses: 8.8,
      expensesChange: 0.9,
      surplus: 0.6,
      surplusChange: "0.4",
      health: "stable",
      debt: 9.8,
      debtService: 0.52,
      revenueBudget: 9.6,
      expensesBudget: 9.0,
      surplusHistory: [0.35, 0.48, 0.55],
      revenueBreakdown: [
        { name: "Property tax", amount: 3.9, pct: 41.5, change: 3.2 },
        { name: "Sales tax", amount: 2.1, pct: 22.3, change: 3.8 },
        { name: "Fees & permits", amount: 1.2, pct: 12.8, change: 1.2 },
        { name: "State & federal grants", amount: 1.7, pct: 18.1, change: 4.2 },
        { name: "Other", amount: 0.5, pct: 5.3, change: 1.0 }
      ]
    },
    palmview: {
      name: "Palmview",
      population: 16800,
      populationGrowth: 2.5,
      orderIndex: 94,
      revenue: 7.8,
      revenueChange: 4.2,
      expenses: 7.1,
      expensesChange: 0.7,
      surplus: 0.7,
      surplusChange: "0.45",
      health: "stable",
      debt: 7.2,
      debtService: 0.39,
      revenueBudget: 8.0,
      expensesBudget: 7.3,
      surplusHistory: [0.4, 0.55, 0.65],
      revenueBreakdown: [
        { name: "Property tax", amount: 3.2, pct: 41.0, change: 3.8 },
        { name: "Sales tax", amount: 1.7, pct: 21.8, change: 4.5 },
        { name: "Fees & permits", amount: 1.0, pct: 12.8, change: 2.0 },
        { name: "State & federal grants", amount: 1.5, pct: 19.2, change: 5.0 },
        { name: "Other", amount: 0.4, pct: 5.2, change: 1.2 }
      ]
    },
    willowford: {
      name: "Willowford",
      population: 19400,
      populationGrowth: 1.2,
      orderIndex: 87,
      revenue: 8.1,
      revenueChange: 2.2,
      expenses: 7.6,
      expensesChange: 1.0,
      surplus: 0.5,
      surplusChange: "0.3",
      health: "stable",
      debt: 8.4,
      debtService: 0.45,
      revenueBudget: 8.3,
      expensesBudget: 7.8,
      surplusHistory: [0.2, 0.35, 0.45],
      revenueBreakdown: [
        { name: "Property tax", amount: 3.4, pct: 42.0, change: 2.0 },
        { name: "Sales tax", amount: 1.8, pct: 22.2, change: 2.5 },
        { name: "Fees & permits", amount: 1.0, pct: 12.3, change: 0.8 },
        { name: "State & federal grants", amount: 1.5, pct: 18.5, change: 3.0 },
        { name: "Other", amount: 0.4, pct: 5.0, change: 0.6 }
      ]
    },
    milltown: {
      name: "Milltown",
      population: 11200,
      populationGrowth: 0.8,
      orderIndex: 86,
      revenue: 4.6,
      revenueChange: 1.5,
      expenses: 4.4,
      expensesChange: 1.2,
      surplus: 0.2,
      surplusChange: "0.1",
      health: "stable",
      debt: 4.8,
      debtService: 0.26,
      revenueBudget: 4.8,
      expensesBudget: 4.5,
      surplusHistory: [0.0, 0.1, 0.18],
      revenueBreakdown: [
        { name: "Property tax", amount: 1.9, pct: 41.3, change: 1.2 },
        { name: "Sales tax", amount: 1.0, pct: 21.7, change: 1.8 },
        { name: "Fees & permits", amount: 0.6, pct: 13.0, change: 0.5 },
        { name: "State & federal grants", amount: 0.9, pct: 19.6, change: 2.5 },
        { name: "Other", amount: 0.2, pct: 4.4, change: 0.3 }
      ]
    },
    harborview: {
      name: "Harborview",
      population: 35600,
      populationGrowth: 1.6,
      orderIndex: 91,
      revenue: 15.2,
      revenueChange: 3.2,
      expenses: 14.2,
      expensesChange: 0.9,
      surplus: 1.0,
      surplusChange: "0.6",
      health: "stable",
      debt: 18.2,
      debtService: 0.95,
      revenueBudget: 15.5,
      expensesBudget: 14.5,
      surplusHistory: [0.6, 0.8, 0.9],
      revenueBreakdown: [
        { name: "Property tax", amount: 6.2, pct: 40.8, change: 2.8 },
        { name: "Sales tax", amount: 3.4, pct: 22.4, change: 3.5 },
        { name: "Fees & permits", amount: 1.9, pct: 12.5, change: 1.2 },
        { name: "State & federal grants", amount: 2.8, pct: 18.4, change: 4.0 },
        { name: "Other", amount: 0.9, pct: 5.9, change: 1.0 }
      ]
    },
    coastside: {
      name: "Coastside",
      population: 12800,
      populationGrowth: 2.3,
      orderIndex: 93,
      revenue: 5.8,
      revenueChange: 4.5,
      expenses: 5.2,
      expensesChange: 0.6,
      surplus: 0.6,
      surplusChange: "0.4",
      health: "stable",
      debt: 5.4,
      debtService: 0.29,
      revenueBudget: 6.0,
      expensesBudget: 5.4,
      surplusHistory: [0.35, 0.48, 0.55],
      revenueBreakdown: [
        { name: "Property tax", amount: 2.4, pct: 41.4, change: 4.0 },
        { name: "Sales tax", amount: 1.3, pct: 22.4, change: 4.8 },
        { name: "Fees & permits", amount: 0.7, pct: 12.1, change: 2.0 },
        { name: "State & federal grants", amount: 1.1, pct: 19.0, change: 5.5 },
        { name: "Other", amount: 0.3, pct: 5.1, change: 0.8 }
      ]
    }
  }
};
