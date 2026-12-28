// The five parts of Don's Revenue Architecture, in the order they are built.
// Shared by the homepage diagram and the How We Work page. Wording is Don's, from the
// original site, with dashes removed and ranges written out.

export interface ArchitecturePart {
  id: string;
  short: string;
  title: string;
  tagline: string;
  what: string;
  why: string;
  deliverables: string[];
  cadence: string;
  outcome: string;
}

export const architecture: ArchitecturePart[] = [
  {
    id: "positioning",
    short: "Positioning",
    title: "Strategic positioning and right to win",
    tagline: "Know exactly where you win and why, with a story your whole team can tell in 30 seconds.",
    what: "We start with your win and loss patterns, the competitive field and your customer data to find the two or three segments where you have a genuine right to win. Then we build the positioning brief, the value story and the proof that makes your difference easy to see.",
    why: "Most B2B companies sound like their competitors. When buyers can't tell you apart, they default to price. Sharp positioning is the single biggest input to win rate, and everything else in the system is built on it.",
    deliverables: [
      "Positioning brief and right-to-win narrative",
      "3 to 5 value pillar one-pagers with quantified proof points",
      "Competitive positioning map",
      "Messaging guide for sales, marketing and leadership",
    ],
    cadence: "A 2 to 3 week sprint: 4 to 6 stakeholder interviews, competitor analysis, a win and loss review, and two rounds of revisions with your team.",
    outcome: "Your whole team tells the same clear story in every conversation, and win rates improve because buyers understand the difference in the first meeting.",
  },
  {
    id: "icp",
    short: "ICP and pricing",
    title: "ICP, personas and pricing",
    tagline: "Put 80% of your effort into the accounts with 3 to 5 times the lifetime value per acquisition dollar.",
    what: "We study your top 20 customers by lifetime value, find the firmographic and behavioral patterns that predict a high-fit account, and build a scoring model reps can use while they qualify. We also write a playbook for each key buyer and a value model that changes how pricing conversations go.",
    why: "Most companies define their ICP by demographics alone and spend heavily chasing accounts that were never going to buy. A behavioral ICP plus a value model changes both what your team goes after and how often it closes.",
    deliverables: [
      "ICP scorecard and tiering model (tier 1, 2 and 3 accounts)",
      "3 to 5 persona playbooks with trigger language and objection handling",
      "Behavioral and technographic signal library",
      "ROI and value calculator (spreadsheet and web versions)",
      "Economic value estimation model",
    ],
    cadence: "About 2 weeks. Needs access to CRM data and 5 to 7 customer interviews, then refined with sales and marketing leadership.",
    outcome: "Reps spend their time on accounts that close. Pricing conversations move from discounting to proving value. Win rates in tier 1 accounts rise 25 to 40%.",
  },
  {
    id: "playbook",
    short: "Sales playbook",
    title: "Commercial system and sales playbook",
    tagline: "Write down what your top performers do so the rest of the team can do it too.",
    what: "We interview your top performers and recent buyers about wins and losses, then turn what we learn into a full commercial playbook: qualification, discovery, the demo, objection handling, competitive plays, multi-threading and negotiation.",
    why: "Your best reps have a system they can't describe. While it lives only in their heads, new hires take 9 to 12 months to ramp and mid-tier reps never reach their potential. A good playbook is usually the best return on any enablement spend.",
    deliverables: [
      "Full commercial sales playbook, qualifying through closing",
      "Discovery question framework by persona",
      "Demo flow and presentation framework",
      "Objection handling guide (10 to 15 common objections)",
      "Competitive battle cards (3 to 5 competitors)",
      "Multi-threading and executive engagement guide",
      "Negotiation and pricing conversation framework",
    ],
    cadence: "3 to 4 weeks. Interviews with 3 top reps, 5 to 8 recent buyers and 2 to 3 lost deals, built with your sales leadership.",
    outcome: "New rep ramp time drops 30 to 50%. Mid-tier reps improve win rates 15 to 25%. Quota attainment rises across the team within two quarters.",
  },
  {
    id: "campaigns",
    short: "Campaigns",
    title: "Buyer's journey content and campaigns",
    tagline: "Give buyers what they need at each stage, instead of more traffic.",
    what: "We audit your content against the five stages of the buyer's journey, find the gaps (usually in the middle, where buyers actually decide), and build 2 to 3 campaign blueprints with a full content map. Each campaign targets one ICP segment and one pipeline stage.",
    why: "Most B2B marketing piles up at awareness and at demos and pricing. The middle stages, where buyers educate themselves and build consensus inside their company, are badly underserved. Companies that serve the middle see 40 to 60% better pipeline conversion.",
    deliverables: [
      "Buyer's journey content audit and gap analysis",
      "Content map by stage, ICP segment and persona",
      "2 to 3 campaign blueprints (structured 4 to 6 week programs)",
      "Campaign brief with messaging, assets, distribution and KPIs",
      "Priority content list (10 to 15 assets)",
    ],
    cadence: "2 to 3 weeks for the audit and blueprints. Production time depends on your resources and how complex the assets are.",
    outcome: "Marketing activity connects directly to pipeline. Opportunities that touched the content close more often and faster than ones that didn't.",
  },
  {
    id: "pipeline",
    short: "Pipeline rhythm",
    title: "Pipeline, operating rhythm and experiments",
    tagline: "Move from hope-based to data-backed forecasting, with a system that improves every quarter.",
    what: "We design how your pipeline is run: stage exit criteria, a coverage model, a forecast method and deal health scoring. Then we put in the weekly rhythm (the specific meetings, metrics and decisions) that holds it together, plus an experiment backlog so the team keeps improving results.",
    why: "This part keeps the first four from drifting. Without a steady rhythm, positioning and playbooks slip. Without a forecast grounded in data, the board can't trust the story. Without experiments, results stop compounding.",
    deliverables: [
      "Stage exit criteria built around the buyer",
      "Pipeline coverage model and ratio targets by segment",
      "Forecast method and confidence scoring",
      "Weekly operating rhythm template (meetings, agendas, metrics)",
      "KPI dashboard with five key commercial metrics",
      "Experiment backlog starter (20 to 40 prioritized ideas)",
      "Experiment review process",
    ],
    cadence: "2 weeks to design and 4 to 6 weeks to put in place. Needs CRM access and weekly check-ins with your CRO and head of revenue operations.",
    outcome: "Forecast accuracy improves from within 30 to 40% to within 10 to 15% in two quarters. The board gains confidence in the plan. The team runs 5 to 8 times more experiments in the first year.",
  },
];
