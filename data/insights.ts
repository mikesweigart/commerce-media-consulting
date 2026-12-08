export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: number;
  publishedAt: string;
  tags: string[];
  content: string;
  faqs?: { q: string; a: string }[];
}

export const articles: Article[] = [
  {
    slug: "fix-rising-cac-flat-win-rates",
    title: "Rising CAC, Flat Win Rates: Why More Leads Won't Fix Your Growth",
    excerpt:
      "When acquisition cost climbs and win rate stays stuck, the board asks for more pipeline — and that's usually the wrong lever. Here's how to find which of the four places your growth is actually leaking, and the sequence that moves CAC and win rate together.",
    category: "GTM Strategy",
    readTime: 10,
    publishedAt: "2026-08-07",
    tags: ["CAC", "Win Rate", "Unit Economics", "Pipeline", "GTM Strategy"],
    content: `
<p>Every board meeting lands on the same instruction: "We need more pipeline." So you turn up spend — more ads, more SDRs, more events — and a quarter later two numbers tell the story. Customer acquisition cost is up. Win rate is exactly where it was. You're paying more to win the same share of the same deals.</p>

<p>This is the most common growth trap I see in companies between $2M and $40M in revenue, and it almost never gets fixed by the thing everyone reaches for first: more leads. Pouring more volume into a funnel that leaks doesn't raise your win rate. It just raises your CAC.</p>

<h2>Why "more leads" is usually the wrong lever</h2>

<p>Lead volume feels like the safe answer because it's measurable and you can buy it. But CAC and win rate are outputs of a system, not of how much water you pour in the top. If 100 leads convert at 14%, adding 100 more leads of the same quality gives you the same 14% — at double the cost. You didn't fix the engine. You fed it more fuel and called the smoke growth.</p>

<p>Rising CAC with a flat win rate is a diagnostic signal, not a budget problem. It's telling you the leak is somewhere specific. Your job is to find which of four places it's hiding.</p>

<h2>The four places growth leaks</h2>

<p><strong>1. Targeting — you're aiming at the wrong accounts.</strong> If your ideal customer profile is really just a market segment ("mid-market SaaS, 200–2,000 employees"), your team treats great-fit and terrible-fit accounts the same. You buy leads across the whole band and win only the sliver that was ever going to buy. This is the most common leak, and it's why I start almost every engagement with the ICP. If yours is fuzzy, read <a href="/insights/why-your-icp-is-probably-wrong">Why Your ICP Is Probably Wrong</a> and get your leadership team aligned using <a href="/insights/executive-guide-to-icp">The Executive's Guide to ICP</a>.</p>

<p><strong>2. Positioning — you sound like everyone else.</strong> When buyers can't tell why you're different, they default to the safest decision: the incumbent, or no decision at all. Undifferentiated positioning shows up as long cycles, heavy discounting, and "we went another direction" losses. Fixing the story is often the fastest win-rate lever you have. See <a href="/insights/positioning-that-wins">Positioning That Actually Wins</a>.</p>

<p><strong>3. Conversion — your process depends on heroes.</strong> If two reps carry the number and everyone else hovers, the problem isn't talent — it's that the winning motion lives in their heads. Codifying it lifts the whole team's win rate without adding a single lead. That's the work in <a href="/insights/sales-playbook-that-scales">Building a Sales Playbook That Makes Every Rep Your Best Rep</a>.</p>

<p><strong>4. Economics — you're measuring CAC without LTV.</strong> CAC in isolation is a vanity metric. A high CAC on a customer who stays five years and expands 40% is a bargain. A low CAC on a customer who churns in ten months is a loss. If you don't quantify value, you can't price to it or defend it — which is why acquisition math and pricing are joined at the hip. See <a href="/insights/roi-first-pricing">ROI-First Pricing</a>.</p>

<h2>The math that reframes the conversation</h2>

<p>Two ratios turn "spend more" into a real decision:</p>

<ul>
<li><strong>LTV:CAC.</strong> Lifetime gross-margin value of a customer divided by the fully loaded cost to acquire them. Healthy B2B lands around 3:1. Below that and you're buying revenue at a loss you haven't admitted yet. Far above 5:1 and you may actually be under-investing in growth.</li>
<li><strong>CAC payback.</strong> How many months of gross margin it takes to earn back the acquisition cost. Under 12 months is the target for most companies in this range; past 18 and cash gets tight fast.</li>
</ul>

<p>When you put these in front of the board, the question stops being "how do we get more leads" and becomes "which leak do we fix to move the ratio." That's a conversation that actually improves the business.</p>

<h2>Fix the leaks in sequence, not all at once</h2>

<p>The instinct is to attack everything. Don't. The leaks are sequential — a sharper ICP makes positioning easier, better positioning makes the playbook land, a working playbook makes forecasting honest. This is exactly why the <a href="/insights/the-5-part-gtm-system">five-part GTM system</a> is built in order:</p>

<ul>
<li><strong>Start with targeting.</strong> Score your last 50 closed deals, won and lost, against the traits your best customers actually share. Point spend only at the "A" accounts.</li>
<li><strong>Then sharpen positioning</strong> so the reason to choose you is obvious in the first meeting.</li>
<li><strong>Then codify the motion</strong> so your median rep runs your best rep's playbook.</li>
<li><strong>Then quantify and price to value</strong> so CAC is measured against a defensible LTV.</li>
</ul>

<p>Do this and CAC falls — because you stop paying to chase accounts you were never going to win — and win rate climbs, because the deals you do work are better-fit and better-run. The numbers move together, which is the whole point.</p>

<h2>Where to start this week</h2>

<p>You don't need a six-month project to find the leak. Two free tools will point you at it in minutes: the <a href="/tools/gtm-predictability">GTM Predictability Scorecard</a> shows which of the five parts is weakest, and the <a href="/tools/icp-fit-analyzer">ICP &amp; Deal Fit Analyzer</a> surfaces the win/loss patterns hiding in your own pipeline.</p>

<p>If the picture points at a systemic problem rather than a single tactic, that's worth an hour. <a href="/book-a-call">Book a strategy session</a> and we'll look at your CAC, win rate, and win/loss data together and find the leak that's costing you the most.</p>
`,
    faqs: [
      {
        q: "What is a good LTV:CAC ratio for a B2B company?",
        a: "Around 3:1 is healthy — the lifetime gross-margin value of a customer should be roughly three times the fully loaded cost to acquire them. Below 3:1 you're likely buying revenue at a loss, and far above 5:1 can mean you're under-investing in growth. Pair it with CAC payback under 12 months.",
      },
      {
        q: "Why is my customer acquisition cost rising while win rate stays flat?",
        a: "That combination is a diagnostic signal that your growth is leaking in a specific place, not a sign you need more budget. The leak is usually in one of four areas: targeting (a fuzzy ICP), positioning (you sound like everyone else), conversion (a hero-dependent sales process), or economics (measuring CAC without LTV).",
      },
      {
        q: "Should I cut marketing spend to lower CAC?",
        a: "Not as a first move. Cutting spend on a leaky funnel just shrinks pipeline without fixing the ratio. Lower CAC by tightening targeting and positioning so you stop paying to chase accounts you were never going to win, then let spend follow the segments that actually convert.",
      },
      {
        q: "How quickly can win rate improve?",
        a: "Targeting and positioning changes can show up within a quarter because they change which deals you work and how you frame them — not your headcount. In one engagement, tightening the ICP with three behavioral filters moved win rate from 14% to 31% the following quarter with the same product, price, and reps.",
      },
    ],
  },
  {
    slug: "sales-marketing-alignment-revenue-team",
    title: "Sales and Marketing Alignment: How to Build One Revenue Team",
    excerpt:
      "Sales says the leads are weak; marketing says the reps don't work them. Both are describing the same broken handoff from opposite sides of a wall. Here's the systems fix — shared definitions, one number, one operating rhythm — plus a 30-day reset.",
    category: "Operations",
    readTime: 9,
    publishedAt: "2026-07-24",
    tags: ["Alignment", "RevOps", "Marketing", "Pipeline", "Commercial System"],
    content: `
<p>Ask your VP of Sales why the quarter missed and you'll hear "the leads were weak." Ask your VP of Marketing and you'll hear "sales didn't work the leads." Both are sure they're right. Both are describing the same broken handoff from opposite sides of a wall. That wall is the most expensive thing in your go-to-market, and most companies have quietly learned to live with it.</p>

<p>Sales and marketing misalignment isn't a personality problem or a communication problem. It's a systems problem — two teams optimizing for two different scoreboards, connected by a handoff nobody owns. You fix it the way you fix any systems problem: shared definitions, a shared number, and a shared operating rhythm.</p>

<h2>What misalignment actually costs</h2>

<p>The symptoms are familiar. Marketing celebrates a record lead month; sales says none of them were real. Reps ignore inbound and prospect their own way, so the demand-gen budget quietly evaporates. Content gets made that no rep ever uses. Every forecast review turns into a blame meeting. And underneath all of it, deals that should have closed leak out of the gap between "marketing qualified" and "sales accepted" — a gap nobody is accountable for.</p>

<p>I've watched companies pour more money into lead gen to hit a number when the real problem was that half their existing leads were dying in the handoff. That's the same trap as chasing volume to fix acquisition cost — see <a href="/insights/fix-rising-cac-flat-win-rates">Rising CAC, Flat Win Rates</a>. More input can't fix a broken conversion between teams.</p>

<h2>The three things aligned revenue teams share</h2>

<p><strong>1. One definition of a good lead — written down.</strong> The fight over "lead quality" is almost always a fight over an undefined term. Aligned teams agree, in writing, on what qualifies a lead: which accounts (your ICP), what behavior, and what has to be true before marketing hands it over and sales accepts it. If your ICP itself is fuzzy, that's the first fix — <a href="/insights/executive-guide-to-icp">get your leadership team on one ICP</a> before you argue about lead quality.</p>

<p><strong>2. One number both teams own.</strong> As long as marketing is measured on leads and sales on bookings, they will optimize against each other. Aligned teams share a pipeline and revenue target and hold a service-level agreement in both directions: marketing commits to a volume and quality of qualified pipeline; sales commits to working every accepted lead within a set time and logging the outcome. Now the handoff has an owner on each side.</p>

<p><strong>3. One operating rhythm.</strong> Alignment isn't an offsite — it's a standing weekly meeting where both teams look at the same funnel data (leads, acceptance, conversion, pipeline created, win rate) and decide together what to change. This is the same discipline that makes forecasts trustworthy; see <a href="/insights/data-backed-forecasting">From Hope-Based to Data-Backed</a>.</p>

<h2>Content is where alignment gets real</h2>

<p>The clearest test of whether your teams are aligned is simple: do reps actually use the content marketing makes? Usually the answer is no, because it was built for brand, not for the buyer's journey. When marketing builds collateral mapped to the questions buyers actually ask at each stage — and sales tells marketing which questions keep stalling deals — you get content that moves pipeline instead of decorating the website. This is the fourth part of the <a href="/insights/the-5-part-gtm-system">Revenue Architecture</a>, and it only works when both teams build it together. It's also the antidote to the problem in <a href="/insights/b2b-marketing-wastes-money">Why Most B2B Marketing Wastes Money</a>.</p>

<h2>A 30-day alignment reset</h2>

<ul>
<li><strong>Week 1:</strong> Get both leaders in a room and write one definition of a qualified lead against your ICP. No lead moves without meeting it.</li>
<li><strong>Week 2:</strong> Set a two-way SLA — marketing's pipeline commitment, sales' speed-to-lead and logging commitment — and instrument the handoff so you can see acceptance and conversion.</li>
<li><strong>Week 3:</strong> Stand up one weekly revenue meeting with a shared funnel dashboard. Kill the separate sales-only and marketing-only pipeline reviews.</li>
<li><strong>Week 4:</strong> Audit your content against the buyer's journey. Retire what no rep uses; build the two or three pieces sales says would unstick deals.</li>
</ul>

<p>When it's working, the "weak leads / lazy reps" argument disappears, because both teams are reading the same numbers and accountable for the same outcome. That's not a culture win — it's a revenue win. <a href="/tools/gtm-predictability">Score your GTM predictability</a> to see how aligned your engine really is, or <a href="/book-a-call">book a strategy session</a> and we'll rebuild the handoff together.</p>
`,
    faqs: [
      {
        q: "What is a sales and marketing SLA?",
        a: "A service-level agreement is a written, two-way commitment between the teams: marketing commits to a specific volume and quality of qualified pipeline against a shared ICP, and sales commits to working every accepted lead within a set time and logging the outcome. It gives the lead handoff a named owner on each side.",
      },
      {
        q: "Who should own the lead handoff between sales and marketing?",
        a: "Both teams own it jointly, enforced by three things: one written definition of a qualified lead, one shared pipeline and revenue number, and one weekly operating rhythm where both look at the same funnel data. Handoffs fail when one team is measured on leads and the other on bookings, because they end up optimizing against each other.",
      },
      {
        q: "How do you measure sales and marketing alignment?",
        a: "Track shared funnel metrics rather than separate team metrics: lead acceptance rate, speed-to-lead, MQL-to-pipeline conversion, pipeline created, win rate, and content usage by reps. If those numbers live in one dashboard both teams review weekly, you're aligned; if each team has its own scoreboard, you're not.",
      },
      {
        q: "Why don't sales reps use the content marketing creates?",
        a: "Usually because it was built for brand awareness instead of the buyer's journey. Content moves deals when it answers the specific questions buyers ask at each stage and when sales tells marketing which questions keep stalling deals. Build it together and rep usage — the truest test of alignment — goes up.",
      },
    ],
  },
  {
    slug: "when-to-hire-fractional-cro",
    title: "When to Hire a Fractional CRO (and How to Know You're Ready)",
    excerpt:
      "Founder-led sales worked until it didn't. A full-time CRO costs $300K-plus and is a bet-the-company hire. Here's the gap a fractional revenue leader is built for, the signs you've outgrown selling it yourself, and how to know you're actually ready.",
    category: "Leadership",
    readTime: 9,
    publishedAt: "2026-07-10",
    tags: ["Fractional CRO", "Leadership", "Scaling", "GTM Strategy"],
    content: `
<p>There's a painful stage most founder-led companies hit somewhere between $2M and $10M in revenue. Sales was working because you — the founder — were the best salesperson in the building. Now you're stretched across product, fundraising, and operations, the reps you hired aren't closing like you did, and growth has gone flat. The obvious answer is to hire a Chief Revenue Officer. The problem is that a great one costs $300K-plus all-in, takes months to find, and is a bet-the-company hire you may not be ready to make.</p>

<p>This is the gap a fractional CRO is built for: senior go-to-market leadership, at a fraction of the time and cost, brought in to build the revenue system before you commit to a full-time executive to run it.</p>

<h2>The signs you've outgrown founder-led sales</h2>

<p>You don't need a fractional CRO because growth is hard. You need one when this pattern shows up:</p>

<ul>
<li>Sales still runs through you, and deals stall the moment you step out of them.</li>
<li>You've hired reps, but they're not ramping — because there's no playbook, just your instincts. That's the <a href="/insights/turn-tribal-knowledge-into-a-sales-playbook">tribal-knowledge problem</a>.</li>
<li>Your forecast is a hope-based guess, and the board has started to notice.</li>
<li>Acquisition cost is rising while win rate stays flat, and adding spend isn't fixing it — the classic sign of a system problem, not an effort problem (<a href="/insights/fix-rising-cac-flat-win-rates">more on that here</a>).</li>
<li>You know the go-to-market needs an operating model, but you don't have one and don't have time to build it.</li>
</ul>

<p>If three or more of those are true, you have a leadership and systems gap — and hiring another rep won't close it.</p>

<h2>Fractional, full-time, or a consultant — what's the difference?</h2>

<p>These get blurred, so let's be precise:</p>

<ul>
<li>A <strong>full-time CRO</strong> owns the number and the team permanently. Right when you have the scale and cash to justify a $300K-plus executive and enough revenue complexity to keep them busy.</li>
<li>A <strong>consultant</strong> hands you a strategy and a slide deck, then leaves you to execute. Useful for a point problem; rarely enough when the whole system is the problem.</li>
<li>A <strong>fractional CRO</strong> sits in the seat part-time and actually builds the system — positioning, ICP, playbook, pipeline rhythm — and installs it in your team so it runs without them. It's execution leadership, not advice.</li>
</ul>

<p>The operator distinction matters. You want someone who has carried a number and sat in the VP Sales, CMO, or CRO seat — not someone whose only experience is advising. That difference is the whole reason I built this practice around execution-ready systems instead of decks; you can read <a href="/about">more about that here</a>.</p>

<h2>What a fractional CRO should actually deliver</h2>

<p>Beware the fractional leader who just runs your weekly sales meeting and calls it leadership. The engagement should leave you with a system that outlives it — the five parts of the <a href="/insights/the-5-part-gtm-system">Revenue Architecture</a>:</p>

<ul>
<li>A sharp, agreed ICP and positioning your whole team can deliver.</li>
<li>A documented sales playbook that cuts ramp time and lifts the median rep.</li>
<li>A data-backed forecast and a weekly operating rhythm the team runs on its own.</li>
<li>A clear handoff plan for when you do hire the full-time leader — so nothing resets.</li>
</ul>

<p>That last point is the tell of a good fractional engagement: it's designed to make itself unnecessary.</p>

<h2>How to know you're ready</h2>

<p>You're ready when you have real product-market fit and paying customers, but growth is capped by leadership and system gaps rather than demand. If you don't have customers yet, a fractional CRO is premature — that's a founder-selling stage. If you're past $30M to $40M with real revenue complexity, you likely need the full-time seat. In between is the sweet spot.</p>

<p>Not sure where you land? The <a href="/tools/gtm-predictability">GTM Predictability Scorecard</a> and the <a href="/growth-audit">3-minute Growth Audit</a> will tell you quickly whether your gap is a tactic, a system, or a leadership one. If it's one of the last two, <a href="/book-a-call">let's talk</a> — I take on a maximum of four clients at a time so the work is genuinely hands-on. See <a href="/results">what that's produced</a> for other founders in your position.</p>
`,
    faqs: [
      {
        q: "What does a fractional CRO do?",
        a: "A fractional Chief Revenue Officer is a senior go-to-market leader who works part-time to build and install your revenue system — positioning, ICP, sales playbook, forecasting, and a weekly operating rhythm — and embeds it in your team so it keeps running without them. Unlike a consultant, they execute in the seat rather than hand off a strategy deck.",
      },
      {
        q: "How much does a fractional CRO cost?",
        a: "Far less than a full-time CRO, who runs $300K-plus all-in. Fractional engagements are typically contracted in half-day increments, so monthly investment scales with the days per week you need — commonly in the $4,500 to $25,000 range depending on scope and cadence.",
      },
      {
        q: "When should a company hire a fractional CRO instead of a full-time one?",
        a: "Hire fractional when you have product-market fit and paying customers but growth is capped by leadership and system gaps rather than demand — roughly the $2M to $30M range. Move to a full-time CRO once you have the scale, cash, and revenue complexity to keep one fully occupied, usually past $30M to $40M.",
      },
      {
        q: "What's the difference between a fractional CRO and a consultant?",
        a: "A consultant diagnoses the problem and hands you a strategy to execute yourself. A fractional CRO sits in the revenue seat part-time and actually builds and installs the system in your team. Choose a consultant for a point problem; choose a fractional CRO when the whole go-to-market system needs building.",
      },
    ],
  },
  {
    slug: "retail-deductions-chargebacks",
    title: "Deductions and Chargebacks: Plugging the Biggest Margin Leak in CPG",
    excerpt:
      "Deductions quietly eat 5% to 20% of gross sales for many emerging CPG brands — and a shocking share is money the brand never owed. Here's how to categorize what's really being taken, dispute the invalid, fix the root cause, and recover the margin.",
    category: "Trade Marketing",
    readTime: 9,
    publishedAt: "2026-06-26",
    tags: ["Deductions", "Trade Spend", "Retail", "Margin", "CPG"],
    content: `
<p>Ask a growing CPG founder what their gross margin is and they'll quote you the number off the price list. Ask what it actually is after the retailer takes its cut — the deductions, the chargebacks, the fines, the unauthorized markdowns clawed back off your invoices — and most can't tell you. That gap is where profit quietly dies. For many emerging brands, deductions eat 5% to 20% of gross sales, and a shocking share of it is money the brand never actually owed.</p>

<p>This is the least glamorous problem in CPG and one of the most expensive. It won't show up in a category review or a brand deck. It shows up as a P&amp;L that never looks as good as your velocity suggests it should.</p>

<h2>What "deductions" really means</h2>

<p>A deduction is any amount a retailer or distributor subtracts from what they owe you. Some are legitimate and agreed — the trade spend you committed to. The problem is the rest, which pile up in categories most brands never separate:</p>

<ul>
<li><strong>Trade promotions</strong> you agreed to — but often taken at the wrong amount, wrong timing, or on the wrong quantity.</li>
<li><strong>Chargebacks and compliance fines</strong> — late shipments, wrong pallet configuration, missing labels, ASN errors. Retailers run these as profit centers.</li>
<li><strong>Shortages and damages</strong> — claims that product didn't arrive or arrived damaged, frequently unproven.</li>
<li><strong>Unauthorized deductions</strong> — the ones with no valid backup at all, taken because the retailer knows most small brands never dispute.</li>
</ul>

<p>Here's the uncomfortable truth: retailers deduct first and ask questions never. The burden of proof is on you, and they're betting you won't do the work.</p>

<h2>Why this is really a trade-spend problem</h2>

<p>Most brands treat deductions as an accounting headache to reconcile at quarter-end. It isn't. It's the settlement layer of your trade spend, and if you can't tell an agreed promotion from an invalid chargeback, you have no idea what your trade investment is actually returning. This is the missing half of <a href="/insights/trade-spend-that-works">Trade Spend That Works</a>: you can plan promotions perfectly and still bleed margin if the deductions against them go unmanaged.</p>

<p>It also distorts every other decision. If deductions are silently crushing the margin on a hero SKU, you might rationalize the wrong products (see <a href="/insights/sku-rationalization-framework">SKU Rationalization</a>) or defend a price point that was never really profitable (<a href="/insights/pricing-power-cpg">Pricing Power in CPG</a>).</p>

<h2>The system that plugs the leak</h2>

<p><strong>1. Categorize every deduction.</strong> You cannot manage what you can't name. Split every dollar deducted into valid trade, compliance and chargeback, shortage and damage, and unauthorized. The first time most brands do this, the unauthorized and invalid-compliance buckets are far bigger than anyone guessed.</p>

<p><strong>2. Dispute with evidence, relentlessly.</strong> Valid deductions you accept and learn from. Invalid ones you dispute with documentation — the PO, the BOL, the signed agreement, the timing. Retailers have deadlines to file disputes; miss them and the money is gone for good. Recovery rates of 60% to 80% on disputed invalid deductions are realistic for brands that actually chase them.</p>

<p><strong>3. Fix the root cause, don't just recover.</strong> Recovering a chargeback is a refund. Preventing it is margin. If you're getting fined for late shipments or bad pallet configs, that's an operations fix that pays back every month. Your broker network can be your early-warning system here — a good field team catches compliance issues before they become deductions (<a href="/insights/broker-network-playbook">The Broker Network Playbook</a>).</p>

<p><strong>4. Put it in the operating rhythm.</strong> Deductions management is not a quarter-end cleanup. Review them monthly against your trade plan, with a named owner. Brands that make it a standing discipline recover more and get fined less, because retailers learn you check.</p>

<h2>Why this matters more as you scale</h2>

<p>A brand doing $2M in retail sales might shrug off deductions. At $20M, the same deduction rate is a full-time margin problem — and it's exactly the kind of operational infrastructure that separates brands that survive the jump from regional to national from those that stall (<a href="/insights/regional-to-national-cpg">From Regional to National</a>). Retail buyers respect a brand that manages its trade terms tightly; it signals you'll be a disciplined partner as you grow.</p>

<p>If you don't know your true net margin after deductions, that's the first number to recover. <a href="/tools/retail-readiness">Take the Retail Readiness Scorecard</a> to gauge whether your operation can handle the demands of scale, or <a href="/book-a-call">book a strategy session</a> and we'll pressure-test where your retail margin is actually going.</p>
`,
    faqs: [
      {
        q: "What are deductions in CPG?",
        a: "A deduction is any amount a retailer or distributor subtracts from what they owe a brand. Some are legitimate agreed trade spend; the rest fall into compliance chargebacks and fines, shortage and damage claims, and unauthorized deductions with no valid backup. The invalid ones are where brands lose margin they never owed.",
      },
      {
        q: "How much do deductions cost CPG brands?",
        a: "For many emerging brands, deductions consume 5% to 20% of gross sales — and a significant share of that is invalid or unauthorized. Because it's taken straight off invoices, it rarely shows up clearly on the P&L, which is why true net margin after deductions is often much lower than founders expect.",
      },
      {
        q: "Can you dispute retailer chargebacks and deductions?",
        a: "Yes. Invalid deductions can be disputed with documentation — the purchase order, bill of lading, signed agreement, and timing — but retailers set filing deadlines, and money not disputed in time is lost permanently. Brands that chase disputes rigorously commonly recover 60% to 80% of invalid deductions.",
      },
      {
        q: "How do I reduce deductions?",
        a: "Run a four-step system: categorize every deduction so you can see what's valid versus invalid, dispute invalid ones with evidence before the deadline, fix the operational root causes (late shipments, pallet configuration, labeling) that trigger compliance fines, and review deductions monthly against your trade plan with a named owner.",
      },
    ],
  },
  {
    slug: "winning-new-item-launches-retail",
    title: "Winning New-Item Launches at Retail: The First 90 Days on Shelf",
    excerpt:
      "The buyer said yes and the truck is booked — but that's the starting gun, not the finish line. The first 90 days on shelf decide whether your item earns its space or gets cut. Here are the four levers that drive velocity and the scorecard buyers actually watch.",
    category: "Growth Strategy",
    readTime: 10,
    publishedAt: "2026-06-12",
    tags: ["New Item Launch", "Velocity", "Retail", "CPG", "Growth Strategy"],
    content: `
<p>The distributor said yes. The retailer gave you the slot. The truck is booked. Most CPG founders treat that moment as the finish line — the deal is done, the product is "in." It isn't the finish line. It's the starting gun on the only window that matters: the first 90 days on shelf, when the retailer decides whether your item earns its space or gets cut at the next review.</p>

<p>Getting on the shelf and staying on the shelf are two different games. Distribution gets you the at-bat. Velocity — how fast the product sells through per store, per week — decides whether you get to keep swinging. Most new items fail not because the buyer said no, but because the brand celebrated the yes and stopped executing.</p>

<h2>Distribution is a loan, not a win</h2>

<p>When a retailer gives you a slot, they're lending you space on a bet: that your item will turn faster than whatever it replaced. If it doesn't, they take the space back — and a delist is far harder to recover from than never being listed at all, because now the category buyer has data proving you didn't sell. This is why chasing doors before you've proven turns is so dangerous; I made that case in <a href="/insights/velocity-before-distribution">Velocity First</a>. A new-item launch is where that principle gets tested for real.</p>

<h2>The four levers of the first 90 days</h2>

<p>You don't control everything after launch, but you control four levers that decide velocity. Pull all four; pulling three isn't enough.</p>

<p><strong>1. Availability — win the shelf before you win the shopper.</strong> The most common launch killer is boring: the product isn't actually on the shelf. Distribution voids, slow store resets, and out-of-stocks mean the item is "authorized" but not buyable. In the first 90 days, confirming that every committed store is stocked and set matters more than any marketing you'll do. This is where a field team earns its keep (<a href="/insights/broker-network-playbook">The Broker Network Playbook</a>).</p>

<p><strong>2. Visibility — make it findable.</strong> A new item at eye level with a shelf tag sells multiples of the same item buried on the bottom shelf. Fight for placement, secondary displays, and correct tags. Merchandising isn't vanity; it's the difference between trial and invisibility.</p>

<p><strong>3. Trial — give shoppers a reason to try it now.</strong> Nobody buys an unknown brand at full price on a whim. A focused launch promotion, demos, and sampling drive the first purchases that generate the velocity data the retailer is watching. Spend here deliberately — this is trade spend with a job, not a discount reflex (<a href="/insights/trade-spend-that-works">Trade Spend That Works</a>).</p>

<p><strong>4. Repeat — make sure they come back.</strong> Trial without repeat is a leaky bucket. If your product is good, repeat rate is your strongest argument at the category review. Track it, and if it's weak, fix the product or the positioning before you scale doors — not after.</p>

<h2>The launch scorecard buyers actually watch</h2>

<p>From day one, track the numbers your buyer tracks, because these are what the next category review is decided on:</p>

<ul>
<li><strong>Units per store per week</strong> — the velocity number that matters most.</li>
<li><strong>Distribution void rate</strong> — the percentage of committed stores not actually stocked.</li>
<li><strong>Repeat rate</strong> — the signal that trial is becoming a habit.</li>
<li><strong>Promotional lift and baseline</strong> — what sells with support versus without.</li>
</ul>

<p>Walk into the review with these in hand and you control the story. Walk in without them and the buyer's scan data tells the story for you. That preparation is the whole game — it's the core of <a href="/insights/category-review-playbook">The Category Review Playbook</a>.</p>

<h2>Don't launch more than you can support</h2>

<p>Ambitious founders launch too many items into too many doors at once, then can't support any of them. A tight launch — the right items, in the right doors, fully supported — beats a sprawling one every time. If you're launching a range, make sure the assortment earns its complexity (<a href="/insights/sku-rationalization-framework">SKU Rationalization</a>), and if you're an emerging brand going up against an incumbent, focus is your advantage, not scale (<a href="/insights/challenger-brand-playbook">The Challenger Brand Playbook</a>).</p>

<p>The brands that win new-item launches treat the first 90 days as an execution sprint, not a victory lap. <a href="/tools/retail-readiness">Take the Retail Readiness Scorecard</a> to see whether your operation can support a launch, use the <a href="/tools/channel-prioritization">Channel Prioritization Matrix</a> to pick where to launch first, or <a href="/book-a-call">book a strategy session</a> and we'll build your launch plan before the truck leaves.</p>
`,
    faqs: [
      {
        q: "How long does a new CPG product have to prove itself at retail?",
        a: "Roughly the first 90 days on shelf. That's the window before the retailer's next category review, when the buyer looks at your sell-through and decides whether the item keeps its space or gets cut. Distribution earns you the at-bat; velocity in those first months decides whether you keep swinging.",
      },
      {
        q: "What is the most important metric for a new item launch?",
        a: "Units per store per week — the velocity number that tells the retailer whether your item is turning faster than what it replaced. Track it alongside distribution void rate, repeat rate, and promotional lift versus baseline, because those four numbers are what the next category review is decided on.",
      },
      {
        q: "Why do new CPG products fail on shelf?",
        a: "Usually execution, not the buyer. The most common killers are distribution voids and out-of-stocks (the item is authorized but not actually buyable), poor shelf visibility, no promotion to drive trial, and weak repeat purchase. Brands that celebrate the yes and stop executing lose the space at the next review.",
      },
      {
        q: "How much should I spend on a new product launch?",
        a: "Enough to drive real trial in the doors you've committed to — focused launch promotions, demos, and sampling that generate the velocity data the retailer is watching. Spend it as trade spend with a job, not a reflexive discount, and support fewer doors fully rather than spreading thin across many.",
      },
    ],
  },
  {
    slug: "executive-guide-to-icp",
    title: "The Executive's Guide to ICP: How CEOs, CROs, and CMOs Each Define \"Ideal Customer\"",
    excerpt:
      "The CEO, CRO, and CMO almost always hold three different definitions of the ideal customer — and that quiet disagreement is the root of most GTM chaos. Here's a five-dimension model and a 30-day process to get your leadership team writing down the same ICP on one page.",
    category: "Go-to-Market Strategy",
    readTime: 9,
    publishedAt: "2026-05-28",
    tags: ["ICP", "Leadership", "Strategy", "Win Rate"],
    content: `
<p>Get your CEO, CRO, and CMO in a room and ask each of them to describe your ideal customer. Don't let them confer. Just write down what they say.</p>

<p>I've run this exercise dozens of times, and it almost never produces one answer. The CEO describes the enterprise logo that makes the investor deck look good. The CRO describes the mid-market deal that actually closes in under 90 days. The CMO describes the audience they can reach efficiently on the channels they own. Three smart people, three different customers — and a go-to-market engine quietly pulling in three directions.</p>

<p>That disagreement is expensive. It shows up as reps chasing logos that never close, campaigns that generate leads but not pipeline, and a forecast nobody trusts. After 20 years in the VP Sales, CMO, and CRO seats myself, I've come to believe that misaligned ICP is the single most common root cause of GTM chaos. Not bad reps. Not a weak product. A leadership team that never agreed on who they're actually for.</p>

<h2>Why "mid-market SaaS, 200–2,000 employees" isn't an ICP</h2>

<p>Most ICP documents are really just market segments wearing a costume. "North American SaaS companies, Series B to C, 200 to 2,000 employees." That's a TAM slide. It tells you who you could sell to. It tells you nothing about who you win.</p>

<p>Two companies can sit inside that exact band and be nothing alike. One has a burning problem, a budget already approved, and an executive whose bonus depends on solving it. The other has never heard of your category and is one bad quarter away from a hiring freeze. Firmographics can't tell them apart. So your team treats them the same — and your win rate stays flat no matter how many leads you pour in.</p>

<h2>The five dimensions of an ICP that actually predicts wins</h2>

<p>A working ICP narrows the field at five levels. Each one filters out accounts that look good on paper but don't convert.</p>

<p><strong>1. Firmographics.</strong> The baseline — industry, size, geography, funding stage. Necessary, but this is where most companies stop. Treat it as the front door, not the whole house.</p>

<p><strong>2. Trigger events.</strong> What changed in their world to make this a priority now? A new compliance requirement, a fresh funding round, a competitor win, an executive hire. The companies that buy are usually the ones where something just moved.</p>

<p><strong>3. Organizational readiness.</strong> Do they have the tech, the process maturity, and the appetite for change to actually succeed with you? A great-fit company that can't absorb the change will stall in implementation and churn — and tell their network you didn't deliver.</p>

<p><strong>4. The buying committee and champion.</strong> Who tends to lead the initiative when you win? What's their role, their seniority, their political capital? Your best deals usually share a champion profile. Most teams have never written it down.</p>

<p><strong>5. Unit economics and strategic fit.</strong> What does an ideal account look like through the P&L — contract value, gross margin, expansion potential, willingness to refer? Your best customers are rarely your biggest. They're the ones who renew, grow, and bring you the next three.</p>

<p>A data analytics company I worked with had defined their ICP as "technology companies, Series B+, 100–500 employees." Their win rate was 14%. We added three behavioral filters — a recent VP of Revenue Operations hire, a CRM implemented in the last 18 months, and active expansion into a second region. Same product, same price, same reps. The win rate in that tightened segment jumped to 31% the following quarter. Nothing changed except who they pointed at.</p>

<h2>Three executives, three lenses — and where they collide</h2>

<p>Part of the reason ICP drifts is that each leader is optimizing for something real, just different.</p>

<p>The <strong>CEO</strong> sees ICP as strategy and story — the TAM that justifies the raise and the long-term bet. The risk is keeping the definition broad to keep the market slide impressive.</p>

<p>The <strong>CRO</strong> sees ICP as pipeline quality — win rate, cycle time, forecast accuracy. The risk is over-indexing on what's closing this quarter and ignoring the strategic segment you'll need in two years.</p>

<p>The <strong>CMO</strong> sees ICP as reach and resonance — who they can target and move with a message. The risk is drifting toward the audience that's easy to reach instead of the one you have a real right to win.</p>

<p>None of them is wrong. But if nobody reconciles the three, the company markets to SMB, sells to mid-market, and tells investors it's going enterprise. That's not a strategy. That's three strategies fighting over one budget.</p>

<h2>A 30-day process to get one ICP on one page</h2>

<p><strong>Week 1 — Look at the evidence.</strong> Pull your last 50-plus closed deals, won and lost. Score them against all five dimensions, not just firmographics. Patterns surface fast. If you want a head start, our <a href="/tools/icp-fit-analyzer">ICP &amp; Deal Fit Analyzer</a> walks you through this with your own deal data in a few minutes.</p>

<p><strong>Week 2 — Put the three lenses on the table.</strong> Get the CEO, CRO, and CMO in a 90-minute working session. Each presents their working definition. Then you lay the win/loss data over the top and let the evidence break the ties. Draft one ICP statement across all five dimensions.</p>

<p><strong>Week 3 — Make it operational.</strong> Turn the statement into an A/B/C scorecard. Wire it into lead routing, campaign targeting, and pipeline reviews. An ICP that lives in a slide changes nothing. An ICP that decides which leads get worked changes everything.</p>

<p><strong>Week 4 — Test it.</strong> Run two or three campaigns and a sales play aimed only at your "A" accounts. Watch the win rate, cycle time, and deal size against your B and C accounts. The gap is your proof — and your mandate.</p>

<h2>What it looks like when it's working</h2>

<p>You'll know the ICP is real when win rates climb in your top tier, "no decision" losses fall, and reps start disqualifying low-fit accounts without being told to. The clearest signal of all: your board understands why you're saying no to certain logos — and nods.</p>

<p>Clarity on who you're for is the foundation the rest of the go-to-market system is built on. It feeds your positioning, your playbook, your campaigns, and your forecast. If your leadership team can't write down the same ICP on one page today, that's not a small gap — and it's the first thing I'd fix. <a href="/book-a-call">Book a strategy session</a> and we'll work through your win/loss data together.</p>
`,
  },
  {
    slug: "turn-tribal-knowledge-into-a-sales-playbook",
    title: "Turning Tribal Knowledge Into a Sales Playbook: A 4-Week Plan",
    excerpt:
      "Your best reps have a system. They just can't describe it — so it never transfers, ramp drags on for a year, and every deal depends on a hero. Here's a four-week plan to extract what your top performers do and turn it into a playbook the whole team actually uses.",
    category: "Commercial System",
    readTime: 8,
    publishedAt: "2026-05-14",
    tags: ["Sales Playbook", "Enablement", "Commercial System", "Ramp"],
    content: `
<p>Every sales team has its heroes — the two or three reps who consistently beat quota while everyone else hovers around it. Ask them how they do it and you'll get a shrug and a sentence: "I just build good relationships." That answer is worth nothing to the rest of your team, and it's quietly capping your growth.</p>

<p>The problem isn't that your average reps are bad. It's that your best reps' system lives entirely in their heads. When the playbook is tribal knowledge, new hires take nine to twelve months to ramp, mid-tier reps never break through, and your forecast rides on whether the heroes are having a good quarter. "Just hire more good reps" feels like the answer. It isn't — it's the most expensive way to avoid the real work.</p>

<p>The real work is extraction: getting what your top performers know out of their heads and into a system the whole team can run. Here's the four-week plan I use to do exactly that.</p>

<h2>Week 1 — Interview the people who already win</h2>

<p>Pick your two or three best reps. Sit each of them down for a structured 60-minute interview and record it. You're not looking for their philosophy — you're hunting for the specific, repeatable moves.</p>

<p>Ask how they prospect, how they open a first call, what they ask in discovery that others don't, how they handle the moment a deal stalls, and what they do differently in the last two weeks of a deal. Push past the generic answers. "I qualify hard" is useless. "I ask who else has to sign off before this is real, on the first call" is a play you can teach.</p>

<h2>Week 2 — Map the process and find the moments that matter</h2>

<p>Lay out your actual sales process, stage by stage: first meeting, discovery, evaluation, business case, commit, close. Then mark the handful of moments where deals are actually won or lost. For most B2B teams, that's discovery, the proposal review, and the negotiation.</p>

<p>At each of those moments, pull the specifics out of your Week 1 interviews — the exact questions, the talk tracks, the objection responses, the way your best reps frame value. These moments are where your playbook earns its keep. Everything else is scaffolding.</p>

<h2>Week 3 — Draft version 0.8 (and keep it short)</h2>

<p>Now write it down. A playbook your team will actually use has five sections:</p>

<ul>
<li><strong>Who we sell to</strong> — your ICP and personas, in plain language.</li>
<li><strong>Our sales process</strong> — each stage, its exit criteria, and what "good" looks like.</li>
<li><strong>Meeting guides</strong> — discovery, demo, and proposal, with real questions and talk tracks.</li>
<li><strong>The objection library</strong> — your 10 to 15 most common objections and how your best reps actually answer them.</li>
<li><strong>Templates</strong> — the emails and follow-ups that move deals.</li>
</ul>

<p>Call it version 0.8 on purpose. It's a draft meant to be tested, not a monument. And resist the urge to make it comprehensive — a 60-page playbook is a 60-page paperweight. Design it to be searched, not read cover to cover.</p>

<h2>Week 4 — Test it, then roll it out</h2>

<p>Pilot the draft with a small group: one or two of your top reps and a few in the middle of the pack. Listen to their calls. Watch where the guidance is unclear, which sections they actually reach for, and which they ignore. Then update it based on what real usage tells you.</p>

<p>When it's solid, roll it out properly — a 60-to-90-minute working session with live role-plays, not a PDF dropped in a Slack channel. People adopt what they practice, not what they're emailed.</p>

<h2>The three ways playbooks die</h2>

<p>I've seen a lot of playbooks fail, almost always for one of three reasons.</p>

<p>They're <strong>too theoretical</strong> — full of frameworks and empty of the actual words to say. Fix it with real call snippets, specific questions, and exact templates.</p>

<p>They're <strong>too long</strong> — so nobody reads them. Fix it by designing for searchability: a clear table of contents, checklists, short sections.</p>

<p>They have <strong>no owner</strong> — so they go stale within a quarter. Fix it by assigning one person — RevOps, enablement, or a lead AE — to own updates.</p>

<h2>Keep it alive</h2>

<p>A playbook isn't a project you finish; it's a system you maintain. Track win rate by stage, cycle length, and ramp time so you can see whether it's working. Once a quarter, sit down and ask what's changed, what's working, and what to add or cut. The teams that do this turn a one-time document into a compounding advantage.</p>

<p>Done right, this is the highest-ROI enablement investment most companies can make. Ramp time drops 30 to 50%. Your mid-tier reps start closing like your good ones. And your forecast stops depending on whether two people are having a good month.</p>

<p>Curious how mature your current sales motion really is? The <a href="/tools/gtm-predictability">GTM Predictability Scorecard</a> grades it in a few minutes. And if you'd rather build the playbook with help, <a href="/book-a-call">book a strategy session</a> — it's one of the first things we tackle together.</p>
`,
  },
  {
    slug: "build-your-first-roi-calculator",
    title: "Building Your First ROI Calculator: A Step-by-Step Guide for B2B Teams",
    excerpt:
      "Deals don't stall because buyers stop believing in your product. They stall because nobody can explain the value in dollars the CFO will accept. Here's how to build a simple, credible ROI model your reps can actually use in a deal.",
    category: "Pricing Strategy",
    readTime: 8,
    publishedAt: "2026-04-30",
    tags: ["ROI", "Pricing", "Value Selling", "Sales"],
    content: `
<p>Here's a pattern I've watched play out hundreds of times. The champion loves you. The demo went great. Then the deal hits procurement or the CFO, and it just… stops. Not a no. A slow fade.</p>

<p>Most of the time, the problem isn't price. It's that nobody could translate your product into dollars in a way a finance person would sign off on. "Improves productivity by 30%" doesn't survive contact with a CFO. A number tied to a real line on their P&L does. That translation is what an ROI calculator is for — and most B2B teams either don't have one or have one no buyer believes.</p>

<p>You can build a credible one in an afternoon. Here's how.</p>

<h2>Step 1 — Name the economic problem you actually solve</h2>

<p>Value comes in three flavors: you help them make money, save money, or avoid risk. Pick one or two — not all three. Trying to claim everything is what makes ROI models read as marketing.</p>

<p>Get specific. "We save money" is vague. "We cut the hours your ops team spends on manual reconciliation, and we reduce the error rate that triggers rework" is a model you can build.</p>

<h2>Step 2 — Decide what you need from the customer</h2>

<p>Limit yourself to five to seven inputs, and make every one something a champion can answer without a research project. Number of users or locations. Hours spent on the task today. Current error rate. Loaded cost of the people doing it.</p>

<p>If an input requires the buyer to go dig through three systems, they won't — and your calculator dies on the first call. Easy to answer, and directly tied to the value you create. That's the bar.</p>

<h2>Step 3 — State your assumptions out loud</h2>

<p>Every ROI model rests on assumptions: "we reduce task time by 30 to 50%." The instinct is to hide them. Do the opposite. Show them, and use ranges instead of single numbers.</p>

<p>Visible, conservative assumptions build trust. A model that quietly assumes a 90% improvement and spits out a magical payback number gets dismissed the moment a skeptical CFO looks under the hood. Give your reps a controlled band they can adjust with the buyer in the room — that act of co-building is half the value.</p>

<h2>Step 4 — Build the model (a spreadsheet is fine)</h2>

<p>You don't need software. A clean spreadsheet with three sections does the job:</p>

<ul>
<li><strong>Inputs</strong> — the five to seven numbers you collect from the buyer.</li>
<li><strong>Assumptions</strong> — your improvement ranges, clearly labeled.</li>
<li><strong>Impact</strong> — the annual result: revenue gained, cost saved, risk avoided.</li>
</ul>

<p>Then surface the three numbers a buyer's finance team actually cares about: payback period in months, ROI as a percentage, and — for larger deals — net present value. Those are the figures that travel up the chain when your champion forwards the case internally.</p>

<h2>Step 5 — Turn the model into a selling asset</h2>

<p>A calculator nobody uses is just a spreadsheet. Two groups have to be able to use it.</p>

<p>Your <strong>reps</strong> need to know how to introduce it, which inputs to gather, and how to build it with the buyer rather than presenting it at them. The co-creation is what makes the buyer believe the number — it's theirs, not yours.</p>

<p>Your <strong>champion</strong> needs a clean one-page export — problem, inputs, impact — they can forward to the CFO without you in the room. Most deals are won or lost in conversations you're not part of. Arm the champion for those.</p>

<h2>The mistakes that wreck ROI calculators</h2>

<p>Three traps catch most teams. <strong>Over-optimistic assumptions</strong> that torch your credibility the moment finance pushes back. <strong>Over-complex models</strong> only an analyst can operate, so reps avoid them. And the classic: a great calculator that lives in one rep's laptop and never makes it into the rest of the team's hands.</p>

<h2>Where this pays off twice</h2>

<p>A good ROI model does more than unstick deals. It anchors your pricing. When the conversation is grounded in the value you create, price becomes a fraction of a number the buyer already accepts — and you discount less, defend premium pricing more easily, and shorten the procurement slog.</p>

<p>This is one of the deliverables I build with clients, because it touches win rate, sales cycle, and margin all at once. If your deals keep stalling at the CFO, that's usually the gap. <a href="/book-a-call">Book a strategy session</a> and we'll pressure-test your value model together — or start with the <a href="/tools/gtm-predictability">GTM Predictability Scorecard</a> to see where value selling ranks among your gaps.</p>
`,
  },
  {
    slug: "design-your-first-90-day-gtm-sprint",
    title: "Designing Your First 90-Day GTM Sprint: A Template You Can Steal",
    excerpt:
      "Eighteen-month go-to-market transformations don't happen — people lose the plot by month four. Ninety days is the unit of change that actually sticks. Here's a 13-week sprint template you can run, plus a realistic example.",
    category: "Implementation",
    readTime: 8,
    publishedAt: "2026-04-16",
    tags: ["Implementation", "90-Day Sprint", "GTM", "Execution"],
    content: `
<p>I'll be blunt about something the consulting industry won't say: eighteen-month go-to-market transformations almost never finish. Priorities shift, a board meeting reshuffles the roadmap, two key people leave, and by month four the grand plan is a document nobody opens. Big, slow change is fragile.</p>

<p>Ninety days is different. It's long enough to produce real impact and short enough to hold focus and urgency. It fits inside a quarter, survives a planning cycle, and lands within a board's patience window. If you want go-to-market change that actually sticks, stop planning the eighteen-month transformation and run a 90-day sprint instead.</p>

<p>Here's the template I use.</p>

<h2>Pick one focus worth 90 days</h2>

<p>The fastest way to waste a sprint is to aim it at five things. Pick one outcome that will move win rate or predictability within a quarter or two, and that you can actually influence with the people you have. A few that make good sprints:</p>

<ul>
<li>Clarify the ICP and rebuild top-of-funnel around it.</li>
<li>Codify the sales process and lift stage-to-stage conversion.</li>
<li>Move forecast accuracy from plus-or-minus 40% to plus-or-minus 15%.</li>
</ul>

<p>One focus. One owner. One number you're trying to move. Write it down before you do anything else.</p>

<h2>The 13-week template</h2>

<p><strong>Weeks 1–2: Diagnose and define.</strong> Pull the data — win/loss, pipeline, the metrics tied to your goal. Interview the people closest to the problem. Come out of these two weeks with a tight diagnosis and a clearly defined objective. Don't skip this to "save time." A sprint pointed at the wrong problem just gets you to the wrong place faster.</p>

<p><strong>Weeks 3–6: Design and prototype.</strong> Build the actual things — the ICP scorecard, the playbook sections, the new messaging, the campaign concepts. Then test them small, on a handful of reps or accounts, before you bet the quarter on them. Prototyping in week 5 beats discovering the flaw in week 11.</p>

<p><strong>Weeks 7–10: Implement and enable.</strong> Roll it out to the broader team. This is where most plans quietly die — they get designed and never adopted. Run real training, role-plays, and live campaign launches. Adoption is the work here, not an afterthought.</p>

<p><strong>Weeks 11–13: Measure, learn, decide.</strong> Look at the leading indicators — conversion, stage progression, early win-rate movement. Hold an honest retrospective: what worked, what to lock in permanently, what to keep iterating. End the sprint with a decision, not a vibe.</p>

<h2>The rhythm that holds it together</h2>

<p>A sprint without a cadence drifts. Keep it tight: a 30-minute weekly standup to keep momentum, a biweekly review of whatever you're testing, and a monthly steering check-in with leadership so the sprint stays protected from the usual quarterly chaos. The rhythm is what turns a plan into progress.</p>

<h2>What it looks like in practice</h2>

<p>Picture a Series B SaaS company stuck at a 16% win rate with a forecast that swings 40% a quarter. Their sprint goal: tighten the ICP and rebuild discovery around it.</p>

<p>Weeks 1–2, they pull 60 closed deals and interview their best reps and three lost buyers. The pattern is obvious in hindsight — they win when a specific operational trigger is present and lose when they chase prestige logos without it. Weeks 3–6, they build an ICP scorecard and a new discovery guide and test both on five live deals. Weeks 7–10, the whole team adopts it through role-plays, and marketing retargets top-of-funnel at the high-fit segment. Weeks 11–13, early-stage conversion is up, the pipeline is cleaner, and — critically — leadership agrees to make the scorecard permanent. One number, one quarter, real movement.</p>

<h2>Why this works when big plans don't</h2>

<p>The 90-day sprint works because it respects how change actually happens inside a company: in focused bursts with clear ownership and fast feedback, not in sweeping multi-year programs. You get a win, you lock it in, and you run the next sprint from a stronger base. Stack four of those in a year and you've transformed the go-to-market — without ever betting the company on a plan that needed everything to go right.</p>

<p>If you want help scoping your first sprint — picking the right focus and building the 13-week plan around it — <a href="/book-a-call">book a strategy session</a>. And if you're not yet sure where the biggest opportunity is, run the <a href="/tools/gtm-predictability">GTM Predictability Scorecard</a> first; it'll point you at the gap most worth a sprint.</p>
`,
  },
  {
    slug: "experiment-backlog-101",
    title: "Experiment Backlog 101: How to Run 20 GTM Experiments a Quarter",
    excerpt:
      "High-growth go-to-market teams run 15 to 20 experiments a quarter. Most companies run two or three and call it strategy. Here's how to build an experiment backlog, prioritize it, and run a cadence that compounds.",
    category: "Operations",
    readTime: 7,
    publishedAt: "2026-04-02",
    tags: ["Experimentation", "RevOps", "Operating Rhythm", "Growth"],
    content: `
<p>Ask a stalling go-to-market team how many experiments they ran last quarter and you'll usually hear "a couple." Ask a high-growth team the same question and the number is 15 or 20. That gap isn't about talent or budget. It's about whether the company treats experimentation as a system or as something it gets around to.</p>

<p>The teams that compound results don't guess better. They test more, learn faster, and fold what works back into how they operate. You can build that muscle, and it starts with a backlog.</p>

<h2>What actually counts as an experiment</h2>

<p>An experiment has three parts: a hypothesis, a measurable outcome, and a defined scope and timeframe. "Let's try LinkedIn" isn't an experiment. "We think a three-touch sequence referencing a recent funding trigger will lift reply rates from 4% to 8% over the next three weeks in our Tier 1 segment" is.</p>

<p>They can be small. A new outbound sequence. A different demo format. A pricing test for one segment. A new follow-up cadence after a stalled deal. Small and frequent beats big and rare — you learn more from twenty small tests than from one quarter-long bet.</p>

<h2>Step 1 — Build the backlog</h2>

<p>Ideas are everywhere; you just have to collect them in one place. Pull from your sales team, marketing, customer success, and product. Mine your win/loss analysis. Turn the questions your board keeps asking into hypotheses to test.</p>

<p>Capture each one in a simple table with the same fields every time: the hypothesis, an owner, the segment or product it applies to, the metric you'll watch, the effort (small, medium, large), an impact score, a confidence score, and a status. That's it. The discipline is in using the same structure every time, not in fancy tooling.</p>

<h2>Step 2 — Prioritize honestly</h2>

<p>You'll have more ideas than capacity, which is good — it forces choices. Score each experiment on impact, confidence, and effort. A simple ICE score (impact times confidence, divided by effort) ranks the list fast and kills the bias toward whatever idea was loudest in the meeting.</p>

<p>The point isn't precision. It's making the trade-offs visible so you run the high-leverage tests first instead of the convenient ones.</p>

<h2>Step 3 — Run a weekly rhythm</h2>

<p>A backlog without a cadence is a wish list. Hold a 30-minute weekly meeting with one job: move items from backlog to in-flight to complete. Two rules keep it healthy. Limit work in progress — five to seven live experiments at once, no more, or nothing finishes. And document every learning, including the failures. A test that "didn't work" still taught you something, and that knowledge is the whole point.</p>

<h2>Step 4 — Turn wins into permanent changes</h2>

<p>This is the step almost everyone skips, and it's where the compounding actually comes from. When an experiment works, it can't just live in someone's memory. Update the playbook. Rewrite the messaging. Change the pricing doc. Train the reps. Make the win part of how the team operates by default.</p>

<p>When one doesn't work, capture why in a sentence or two and move on. The graveyard of failed experiments is one of your most valuable assets — it stops you from re-testing the same dead ends and helps you spot patterns over time.</p>

<h2>Why the system beats the spark</h2>

<p>Most go-to-market improvement gets credited to a clever idea or a great hire. Underneath the best teams, though, is something less glamorous: a backlog, an ICE score, a weekly 30-minute meeting, and the discipline to fold wins back into the system. That's it. That's the machine.</p>

<p>Run it for a year and the math gets serious. Twenty experiments a quarter is eighty a year. Even if only a third produce a keeper, that's two dozen improvements compounding on top of each other — while your competitors run three tests and wonder why they're falling behind.</p>

<p>Experimentation is the fifth part of the Revenue Architecture for a reason: it's what makes the first four keep getting better. If you want help standing up a backlog and a cadence — and leaving with a prioritized list of tests for next quarter — <a href="/book-a-call">book a strategy session</a>. You can also measure how systematic your team is today with the <a href="/tools/gtm-predictability">GTM Predictability Scorecard</a>.</p>
`,
  },
  {
    slug: "why-your-icp-is-probably-wrong",
    title: "Why Your ICP Is Probably Wrong (And How to Fix It)",
    excerpt:
      "Most B2B companies define their ideal customer profile by firmographic criteria alone — and wonder why their win rates stay flat. Here's the five-dimension ICP model that actually predicts high-fit, high-win deals.",
    category: "Go-to-Market Strategy",
    readTime: 7,
    publishedAt: "2024-09-15",
    tags: ["ICP", "Sales", "Strategy", "Win Rate"],
    content: `
<p>Most B2B companies have an ICP document. Very few have one that actually works.</p>

<p>I've reviewed hundreds of ideal customer profiles over the course of my career, and the pattern is almost always the same: companies define their ICP by firmographic criteria — industry, company size, geography — and call it done. "We sell to mid-market SaaS companies between 50 and 500 employees," they'll say.</p>

<p>That's not an ICP. That's a market segment.</p>

<h2>The Problem with Demographic-Only ICPs</h2>

<p>A company with 200 employees in your target industry is not automatically a good fit. They could be a 200-person company with a burning problem you solve and a $200K budget ready to deploy — or they could be a 200-person company that has never heard of the category you're in and is six months away from a cost-cutting freeze.</p>

<p>When your ICP is too broad, everything downstream breaks:</p>

<ul>
<li>Sales reps pursue deals with low probability of closing, distorting the pipeline</li>
<li>Marketing targets too wide an audience and dilutes budget across accounts with wildly different fit</li>
<li>Win rates stay stubbornly flat despite increased activity and headcount</li>
<li>CAC climbs because you're spending more to find the same number of truly qualified buyers</li>
</ul>

<p>I worked with a B2B software company that defined their ICP as "technology companies, Series B and above, 100–500 employees." Their win rate was 14%. When we tightened the definition to add three behavioral criteria — companies that had recently hired a VP of Revenue Operations, had implemented a CRM in the past 18 months, and were actively expanding into a second geography — their win rate jumped to 31% in the following quarter. Same product. Different buyers.</p>

<h2>The Five Dimensions of an Effective ICP</h2>

<p>A working ICP has five layers, and each one narrows the population of accounts where you should focus your resources:</p>

<p><strong>1. Firmographic Fit</strong> — The baseline: industry, size, geography, funding stage. Necessary but not sufficient. This is where most companies stop.</p>

<p><strong>2. Technographic Signals</strong> — What tools do your best customers already use? The presence of a specific CRM, data platform, or workflow tool often predicts purchase readiness far better than company size. This is one of the most underutilized signals in B2B.</p>

<p><strong>3. Behavioral Triggers</strong> — What events or actions signal that a company is actively ready to buy? Recent funding rounds, executive hires, product launches, geographic expansion, regulatory changes — these are buying signals. A company hiring a Chief Revenue Officer is often a strong signal that they're investing in commercial infrastructure.</p>

<p><strong>4. Economic Profile</strong> — What does an ideal customer look like from a unit economics perspective? Average contract value, gross margin contribution, expansion potential, and NPS. Your best customers are often not your biggest customers — they're the ones who renew, expand, and refer.</p>

<p><strong>5. Problem Urgency and Fit</strong> — Does this company have the specific problem you solve, and do they feel urgency around it? A company can meet all your firmographic criteria but lack budget or organizational readiness. ICP scoring should include urgency signals, not just fit criteria.</p>

<h2>How to Run an ICP Validation Exercise</h2>

<p>Here's the exercise I run with every client in the first 30 days of an engagement:</p>

<p><strong>Step 1: Pull your top 20 customers by lifetime value.</strong> Not by logo prestige or revenue size — by LTV and NPS combined. These are the accounts your business depends on and where you've generated the most real value.</p>

<p><strong>Step 2: Interview them.</strong> Spend 20 minutes with a champion from each account. The single most important question: "What was happening in your business when you decided to evaluate solutions like ours?" Listen carefully. You're hunting for the behavioral triggers and urgency signals that preceded the purchase decision.</p>

<p><strong>Step 3: Identify the patterns.</strong> Across your top 20 customers, you'll start to see clustering. Three to five firmographic plus behavioral combinations will emerge. Those are your real ICP segments — the narrow population where you have an unfair advantage.</p>

<p><strong>Step 4: Score your current pipeline.</strong> Apply your new ICP scoring model to every open opportunity. What you'll typically find is sobering: 30–40% of your current pipeline would score as low-fit under the new criteria. That's not a problem — it's information that lets you focus where you actually win.</p>

<h2>What Happens When You Get It Right</h2>

<p>Companies that do this work seriously see three consistent outcomes: win rates increase 20–35%, ramp time for new reps drops because qualification criteria are sharper and clearer, and marketing ROI improves because campaigns target audiences with genuine buying intent.</p>

<p>More importantly, the organization stops running out of breath trying to be everything to everyone. When your ICP is tight, you can build genuine expertise in your buyer's world — their language, their problems, their competitive landscape. That expertise shows up in every sales conversation and every piece of content your team produces.</p>

<blockquote>The goal isn't to shrink your market. The goal is to win your market — and winning requires knowing exactly who you're trying to win with.</blockquote>

<p><em>Related reading:</em> a fuzzy ICP is the most common reason <a href="/insights/fix-rising-cac-flat-win-rates">acquisition cost rises while win rate stays flat</a> — the leak this work fixes first.</p>
    `,
  },
  {
    slug: "the-5-part-gtm-system",
    title: "The 5-Part GTM System That Creates Predictable Revenue",
    excerpt:
      "Predictable revenue isn't built on a single tactic or a great sales hire. It's built on a system — five interconnected parts that compound when implemented in the right order.",
    category: "GTM Strategy",
    readTime: 8,
    publishedAt: "2024-10-01",
    tags: ["GTM", "Revenue Growth", "System", "Framework"],
    content: `
<p>Every company I've ever worked with wanted the same thing: predictable revenue. Most of them tried to get it the same way — by doing more. More campaigns. More hires. More channels. More tools.</p>

<p>More is not a system. And without a system, you get what most B2B companies have: a growth curve that looks like a heartbeat monitor — up for a quarter, flat for two, then up again when something random works. The board gets anxious. The CRO gets replaced. The cycle repeats.</p>

<p>Predictable revenue is the output of a predictable system. And that system has five parts.</p>

<h2>Why Systems Beat Tactics</h2>

<p>A tactic works once, in a specific context, for a specific period of time. A system works repeatedly, across the organization, and compounds over time. The highest-growth B2B companies I've studied aren't running more tactics than their peers — they're running a more coherent system. Every part reinforces every other part.</p>

<p>This is the core insight behind the five-part framework: the parts are designed to work together in sequence, each one building on the foundation of the previous one.</p>

<h2>Part 1: Strategic Positioning and Right-to-Win</h2>

<p>Everything starts with positioning. Not the two-paragraph company description on your website — the deep, market-informed understanding of exactly which customers you can beat competitors to win, and why.</p>

<p>Right-to-win positioning answers three questions: Where do we play? How do we win? And why are we uniquely qualified to win there? The output is a positioning brief that your entire team can execute, not just your marketing department.</p>

<p>Companies that skip this step build the rest of the system on a shaky foundation. Their messaging is inconsistent across channels. Their salespeople pitch different stories. Their marketing attracts the wrong traffic. Fix positioning first — everything downstream gets easier.</p>

<h2>Part 2: ICP, Personas, and Pricing/ROI</h2>

<p>Once you know where you're playing, you need to know exactly who you're playing for and what winning is worth to them. A tight ICP (ideal customer profile) prevents your team from wasting resources on low-probability accounts. Rich personas give your sellers the language and objection handling to run more effective conversations. And a quantified ROI model transforms price conversations — when a buyer can see that your solution generates $800K in value at a $120K annual price, the negotiation changes entirely.</p>

<h2>Part 3: Commercial System (Sales Playbook)</h2>

<p>Most B2B companies have a sales process on paper and a different sales process in practice. Every rep does it slightly differently. The top performers have their own tricks that nobody has documented. New hires take 9–12 months to ramp because they're learning by trial and error.</p>

<p>A commercial system codifies what your best reps do — the discovery questions, the demo structure, the objection handling, the multi-threading approach, the negotiation plays — and makes that knowledge transferable. The result is a more consistent sales motion, faster ramp time, and win rates that don't depend on which rep picks up the phone.</p>

<h2>Part 4: Buyer's-Journey Collateral and Campaigns</h2>

<p>Most B2B marketing is activity-based: publish content, run campaigns, generate leads. The problem is that activity without a map produces random results. When you know your ICP, your positioning, and your sales playbook, you can build content that is precisely mapped to what your specific buyer needs at each stage of their journey — from first awareness to final evaluation.</p>

<p>Campaigns built on this foundation have measurably higher conversion rates because they're not broadcasting; they're responding to real buyer signals with relevant, stage-appropriate content.</p>

<h2>Part 5: Pipeline, Rhythm, and Experimentation</h2>

<p>The final part of the system is the operating infrastructure that holds everything together: how you run your pipeline reviews, how you track leading indicators, how you run experiments, and how you continuously improve. This is where the system becomes self-correcting and self-improving.</p>

<p>The output of Part 5 is a weekly operating rhythm — specific meetings, metrics, and decisions that keep the commercial machine running and getting better every quarter.</p>

<h2>The Sequence Matters</h2>

<p>I've seen companies try to implement Part 3 before Part 1, and it never works. You can't build a sales playbook without a clear positioning foundation. You can't build campaigns without knowing your ICP. The five parts are designed to be implemented in order — not because the sequence is arbitrary, but because each part provides the inputs for the next.</p>

<blockquote>Companies that implement all five parts systematically grow at 2–3x the rate of companies that do the same activities ad hoc. The system is the advantage.</blockquote>

<p><em>Related reading:</em> if you know you need this system but don't have time to build it, that's the case for <a href="/insights/when-to-hire-fractional-cro">hiring a fractional CRO</a>.</p>
    `,
  },
  {
    slug: "positioning-that-wins",
    title: "Positioning That Actually Wins: Beyond the Feature War",
    excerpt:
      "Differentiation isn't about having more features — it's about owning a specific competitive position in a buyer's mind. Here's how to build positioning that wins deals before the demo even starts.",
    category: "Positioning",
    readTime: 6,
    publishedAt: "2024-10-14",
    tags: ["Positioning", "Differentiation", "Messaging", "Sales"],
    content: `
<p>I ask every new client the same opening question: "Why do you win deals?" The answers I get almost always fall into one of two categories: features and relationships. "We have a better API." "Our support is more responsive." "Our sales team is stronger." </p>

<p>Occasionally I hear a third kind of answer, and it sounds completely different: "We win with companies that are making their first enterprise software purchase and need a partner who will hold their hand through implementation." Or: "We win when a company's data team is three people and needs a tool that doesn't require an engineer to run." That's positioning. And it's devastatingly effective.</p>

<h2>What Positioning Actually Is</h2>

<p>Positioning is the decision about which specific competitive context you choose to operate in — and why you're uniquely qualified to win there. It's not a message. It's not a tagline. It's a strategic choice about where you play and how you win.</p>

<p>The classic positioning work by April Dunford is the best framework I've found for operationalizing this concept. The core questions are:</p>

<ul>
<li>Who is this for, specifically? (Not "companies" — which companies, with which characteristics)</li>
<li>What market category are you competing in? (Not always obvious — the right category changes how buyers evaluate you)</li>
<li>What differentiates you from the alternatives they're actually considering?</li>
<li>What proof points validate that differentiation?</li>
</ul>

<p>The output of answering these questions honestly is a positioning brief that transforms how your team sells — because every conversation starts from a foundation of clarity instead of a product feature list.</p>

<h2>The Most Common Positioning Mistake</h2>

<p>The most common mistake I see is what I call "feature positioning" — describing your product's capabilities as if the capabilities themselves are the differentiation. "We have AI-powered analytics." "We integrate with 200+ tools." "Our platform is fully customizable."</p>

<p>The problem is that your competitors can say roughly the same thing. And when every vendor says roughly the same thing, buyers default to two selection criteria: price and relationships. Both of those are terrible places to compete on.</p>

<p>Strong positioning makes the feature comparison irrelevant by reframing the context. Instead of "we have better analytics," it's "we're the only platform built specifically for RevOps teams managing multi-product revenue lines — which means our analytics are designed for the decisions RevOps actually makes, not the decisions a generic BI tool assumes you're making."</p>

<p>That statement doesn't invite feature comparisons. It invites a conversation about whether this buyer has multi-product revenue lines — and if they do, the positioning is already doing the selling.</p>

<h2>How to Run a Positioning Sprint</h2>

<p>A positioning sprint takes 2–3 weeks and involves four activities:</p>

<p><strong>Win/loss analysis:</strong> Interview 10 recent wins and 10 recent losses. Ask the same questions to both: What alternatives did you consider? What made you choose us (or not)? What was the one thing that tipped the decision? The patterns that emerge from these conversations are your actual competitive differentiation — not what you think it is, but what buyers are actually deciding on.</p>

<p><strong>Segment prioritization:</strong> Plot your top 30 customers on a 2x2 of win rate vs. contract value. The segments in the top-right quadrant — high win rate, high ACV — are where you have genuine competitive advantage. That's where your positioning should be anchored.</p>

<p><strong>Competitive mapping:</strong> Map the 3–5 alternatives your buyers actually consider (not just direct competitors, but the full competitive set including "do nothing" and "build internally"). Identify where your position is clearly differentiated from each.</p>

<p><strong>Draft and test:</strong> Write a positioning statement following the structure: "For [specific ICP], who are [struggling with specific problem], [product name] is a [category] that [specific differentiated outcome]. Unlike [alternatives], we [specific proof point]." Test it in 5 real sales conversations. Refine based on what resonates.</p>

<h2>The Business Impact</h2>

<p>Companies that complete a rigorous positioning exercise typically see 20–30% improvement in win rates within two quarters. The mechanism is straightforward: when your reps enter a conversation with a sharp, specific positioning statement, they're qualifying faster, building credibility earlier, and reducing the "we need to evaluate four other vendors" response that kills sales cycles.</p>

<blockquote>The goal of positioning isn't to sound impressive. It's to make the right buyers immediately recognize that you're built for their specific situation — and to make the wrong buyers self-select out quickly.</blockquote>
    `,
  },
  {
    slug: "data-backed-forecasting",
    title: "From Hope-Based to Data-Backed: Building a Forecast Your Board Trusts",
    excerpt:
      "If your forecast accuracy is within ±30%, you're not forecasting — you're guessing. Here's the pipeline management framework that moves you from storytelling to science in under 90 days.",
    category: "Pipeline Management",
    readTime: 7,
    publishedAt: "2024-10-28",
    tags: ["Pipeline", "Forecasting", "CRO", "Operations"],
    content: `
<p>I've sat through a lot of pipeline reviews. In most of them, the exercise goes like this: each rep walks through their top deals, explains why each one is going to close this quarter, and the manager adjusts the number up or down based on their gut. By the end of the call, the "forecast" is a number everyone kind of agrees on, nobody fully trusts, and that will change by 40% before the quarter ends.</p>

<p>That's not a forecast. It's a negotiation about optimism.</p>

<p>Real forecasting is a system — with defined inputs, consistent processes, and leading indicators that tell you where the quarter is heading before it gets there. Building that system takes 90 days. Here's how.</p>

<h2>Why Most Forecasts Fail</h2>

<p>The fundamental problem with most B2B pipeline reviews is that they're output-focused. You're asking "what will close this quarter?" instead of asking "what inputs predict what will close?" That's backwards.</p>

<p>Forecasting is a measurement problem, not an estimation problem. If you're measuring the right things — coverage ratios, deal velocity, stage conversion rates, multi-threading depth — the forecast emerges from the data rather than from manager judgment and rep optimism.</p>

<p>The three most common root causes of poor forecast accuracy are:</p>

<ul>
<li><strong>Undefined stage exit criteria:</strong> Deals move through stages based on what happened (a meeting, a demo) rather than what it means (the buyer confirmed budget, named a decision-maker, acknowledged the problem). When stages are defined by activities, deals can sit in "Stage 3" for six months without anyone questioning whether they're actually progressing.</li>
<li><strong>Insufficient coverage:</strong> A 1x pipeline-to-quota ratio means you need every deal to close. Most high-performing teams run 3–4x coverage. If you don't know your coverage ratio by segment and rep, you're flying blind.</li>
<li><strong>Single-threaded relationships:</strong> Deals with only one internal champion are 3x more likely to slip than deals with multi-threaded relationships across economic buyer, technical buyer, and champion. Most CRMs don't track this systematically.</li>
</ul>

<h2>The Three-Part Pipeline Framework</h2>

<p><strong>Part 1: Exit criteria by stage.</strong> Define what a buyer must do (not what a rep must do) to advance from each stage to the next. Stage 1 to Stage 2 might require: "Economic buyer verbally confirmed budget exists and timeline to decision." Stage 2 to Stage 3: "Technical evaluation completed, procurement engaged, competitor shortlist named." When exit criteria are buyer-centric, deals don't advance until real progress has happened.</p>

<p><strong>Part 2: Coverage model.</strong> Calculate your required pipeline coverage ratio by looking at your historical close rates by stage. If deals at Stage 2 close at 25%, you need 4x your quota in Stage 2 deals to be fully covered. Run this math weekly, by rep, by segment, by quarter. Your coverage model becomes your early warning system — when coverage drops below 2.5x with four weeks left in the quarter, you know you have a problem before it becomes a miss.</p>

<p><strong>Part 3: Multi-threading tracker.</strong> Add a field in your CRM for every active opportunity: number of unique stakeholders contacted, their role, and when they were last engaged. Deals with 3+ active contacts close at significantly higher rates. Make multi-threading a qualification criterion, not an afterthought.</p>

<h2>The Weekly Operating Rhythm</h2>

<p>Better data only improves forecasting if it's reviewed consistently. The weekly pipeline review should follow a standard agenda: coverage by rep and segment, deals at risk (flagged by velocity drop or stakeholder silence), experiments from last week and results, priorities for this week. 45 minutes maximum. Data drives the discussion, not story-telling.</p>

<p>After 90 days of running this rhythm consistently, most teams I work with see forecast accuracy improve from ±35% to ±12%. The board stops dreading the monthly update. The CRO stops explaining surprises. And reps start trusting that the system is fair — because it's based on data, not perception.</p>

<blockquote>A forecast your board trusts isn't built on better guessing. It's built on better measurement — the same inputs, measured consistently, over time, with the discipline to act on what they're telling you.</blockquote>
    `,
  },
  {
    slug: "sales-playbook-that-scales",
    title: "Building a Sales Playbook That Makes Every Rep Your Best Rep",
    excerpt:
      "Your best reps have a method. They just don't know it yet. Here's how to extract that knowledge, codify it into a playbook, and use it to cut ramp time by 30–50% and raise win rates across the board.",
    category: "Commercial System",
    readTime: 8,
    publishedAt: "2024-11-11",
    tags: ["Sales Playbook", "Enablement", "Win Rate", "Ramp Time"],
    content: `
<p>Every sales organization has a few exceptional reps. They consistently hit quota. They win deals that others lose. They build relationships faster, handle objections more confidently, and seem to instinctively know when to push and when to pull back. When you ask them how they do it, most of them can't fully explain it. "It's just feel," they'll say. "Experience."</p>

<p>That explanation is frustrating, because it means the knowledge lives in one person's head and can't be transferred to the rest of the team. The new hire who sits next to your top performer for three weeks learns something, but not the system — just the surface behaviors. Nine months later they're still ramping.</p>

<p>A sales playbook solves this problem by extracting the implicit knowledge of your best performers and turning it into an explicit, trainable system.</p>

<h2>What Goes in a Playbook (and What Doesn't)</h2>

<p>Most "playbooks" I've seen are either too thin (a product overview, an objection list, and some call tips) or too thick (a 120-page document that nobody reads). The sweet spot is a modular playbook organized around the actual stages of your sales motion, with specific guidance for what to do at each stage and why.</p>

<p>The five components that matter:</p>

<p><strong>1. Qualification framework:</strong> What questions determine whether an opportunity is worth pursuing? What are the must-have criteria (budget, authority, need, timeline) and the nice-to-have criteria (urgency signals, competitive dynamics, buying process clarity)? A good qualification framework prevents reps from wasting time on deals that were never going to close.</p>

<p><strong>2. Discovery playbook:</strong> The single most important stage in most B2B sales cycles is discovery — the conversations where you understand the buyer's situation, pain, and what winning looks like to them. A discovery playbook isn't a list of questions; it's a structured approach to uncovering the economic, operational, and emotional dimensions of the problem your product solves.</p>

<p><strong>3. Demo and presentation framework:</strong> How do your best reps run a demo? What sequence do they follow? What questions do they ask before, during, and after? Which features do they lead with for which personas? A demo framework ensures that the presentation is built around buyer need, not product capability.</p>

<p><strong>4. Objection and competitive playbook:</strong> Every deal surfaces the same 8–10 objections and 3–4 competitors. The objection playbook documents the most effective responses — not scripted lines, but the principle behind the response, the reframe that works, and the proof point that closes the loop. The competitive playbook gives reps the language to position against each competitor in a way that's honest, compelling, and confident.</p>

<p><strong>5. Multi-threading and negotiation guide:</strong> How do you expand the relationship beyond the initial champion? How do you engage the economic buyer? When and how do you introduce pricing? How do you negotiate in a way that protects margin while preserving the relationship? These are the late-stage skills that separate reps who close at 25% from reps who close at 40%.</p>

<h2>How to Build It: The Win/Loss Interview Method</h2>

<p>The fastest and most accurate way to build a playbook is to systematically extract knowledge from your top performers through a structured interview process. I call it the Win/Loss Interview Method, and it takes 4–6 weeks.</p>

<p>Interview your top three reps using the same questions for each: Walk me through your last five wins in detail. What did you do differently? What did you learn about the buyer that others might have missed? What almost caused this deal to slip — and how did you recover? What would you do differently? Now walk me through your last two losses. What signals did you miss? What would you change?</p>

<p>Separately, interview the buyers from those same deals. What did the rep do well? What could they have done differently? At what moment did you decide to buy? What almost caused you to choose differently?</p>

<p>The intersection of what top reps say they do and what buyers say caused them to decide is the foundation of your playbook.</p>

<h2>Results You Can Expect</h2>

<p>Organizations that build and actually train on a well-constructed playbook typically see ramp time drop 30–50% for new hires, win rates improve 15–25% for mid-tier reps, and deal size increase 10–20% as reps become more confident in multi-threading and value articulation.</p>

<blockquote>The best playbook isn't built by your sales ops team from scratch. It's built by your top performers, extracted through structured conversation, codified into a transferable system, and continuously refined as the market changes.</blockquote>
    `,
  },
  {
    slug: "roi-first-pricing",
    title: "ROI-First Pricing: Stop Competing on Price and Start Winning on Value",
    excerpt:
      "When buyers ask for a discount, it's almost never about price. It's about perceived risk and uncertain value. Here's how to quantify your ROI so completely that price becomes a much smaller conversation.",
    category: "Pricing Strategy",
    readTime: 6,
    publishedAt: "2024-11-25",
    tags: ["Pricing", "ROI", "Value Selling", "Negotiation"],
    content: `
<p>I once worked with a B2B software company that was discounting 30–40% on nearly every deal. When I asked why, the answer from the sales team was consistent: "Prospects always push back on price. We have to discount to close."</p>

<p>When I asked what happened to deals where they didn't discount, the answer was equally consistent: "We lose them."</p>

<p>So we ran an experiment. For 60 days, every rep in the organization was required to build and present a quantified ROI model before discussing pricing. Win rate: up 18%. Discount rate: down 22%. Average deal size: up 14%. The price hadn't changed. The conversation had.</p>

<h2>Why Buyers Ask for Discounts</h2>

<p>When a buyer asks for a lower price, they're expressing uncertainty about two things: whether your solution will deliver the value you're claiming, and whether the value justifies the risk of a decision that they personally will be held accountable for if it fails.</p>

<p>A price negotiation, in other words, is almost always a value conversation in disguise. The buyer isn't necessarily saying "your product costs too much." They're saying "I'm not sure this purchase will look smart in 12 months."</p>

<p>The answer to that concern isn't a discount — it's evidence. Specifically, it's a quantified model that shows what your solution is actually worth to this specific buyer's business, in their language, connected to metrics they track and goals they're accountable for.</p>

<h2>The Economic Value Estimation Model</h2>

<p>Economic Value Estimation (EVE) is the structured approach to quantifying what your solution is worth to a specific buyer. It works by connecting your product's capabilities to real business outcomes — in dollars, hours, or percentage points that the buyer recognizes and cares about.</p>

<p>The process has four steps:</p>

<p><strong>Step 1: Identify the value levers.</strong> What specific outcomes does your product create? Be specific: reduces customer churn by X%, accelerates deal cycles by Y days, eliminates Z hours of manual work per week. Most products have 3–5 core value levers.</p>

<p><strong>Step 2: Collect baseline data from the buyer.</strong> For each value lever, you need the buyer's current state: their current churn rate, their average deal cycle length, how many hours per week their team spends on the manual process. This data comes from discovery — another reason great discovery is the most important skill in the sales cycle.</p>

<p><strong>Step 3: Model the impact conservatively.</strong> Apply your value levers to their baseline data and calculate the annual impact. Be conservative — buyers will trust a model that undersells slightly more than one that seems inflated. If you typically see 20–30% churn reduction, model 15%.</p>

<p><strong>Step 4: Present the value-to-cost ratio.</strong> Show the buyer that the total value of the solution — across all value levers, annualized — is 3–10x the annual price. When that math is credible and grounded in their own data, discounting becomes a much smaller conversation.</p>

<h2>Making It a Tool, Not a Deck</h2>

<p>The most effective version of this model is a live spreadsheet — one your rep fills out with the buyer during a discovery conversation, using the buyer's own numbers. When buyers contribute their data to the model, they own the output. It's no longer your claim about value — it's their calculation about their situation.</p>

<p>This collaborative approach also surfaces important information: which buyers are willing to share the data needed to build a credible model (typically high-fit, high-intent buyers) and which aren't (often lower-fit buyers who aren't yet convinced of the problem). The model becomes a qualification tool as much as a closing tool.</p>

<blockquote>The best pricing conversation is one where the buyer does most of the math. When your ROI model uses their data and their numbers, the case for your price isn't your argument — it's their conclusion.</blockquote>
    `,
  },
  {
    slug: "b2b-marketing-wastes-money",
    title: "Why Most B2B Marketing Wastes Money (And What Actually Works)",
    excerpt:
      "Activity-based marketing — content for content's sake, campaigns that drive traffic but not pipeline — is the default mode for most B2B marketing teams. Here's how to shift to a revenue-first model.",
    category: "Marketing",
    readTime: 7,
    publishedAt: "2024-12-09",
    tags: ["Marketing", "Pipeline", "Revenue", "B2B"],
    content: `
<p>Marketing teams at most B2B companies are busy. They're producing content, running campaigns, hosting webinars, managing social, optimizing SEO, building nurture sequences. They have dashboards full of metrics: traffic, opens, downloads, MQLs.</p>

<p>And yet when you ask the CRO or CEO whether marketing is contributing to pipeline, the answer is usually some version of: "We get a lot of leads. I'm just not sure they're the right ones."</p>

<p>This is the activity trap. It's pervasive in B2B marketing, it's expensive, and it's fixable — but only if you're willing to reframe what marketing is actually for.</p>

<h2>The Activity Trap and How You Get Stuck</h2>

<p>The activity trap happens when marketing teams are measured on outputs (content produced, leads generated, campaigns launched) rather than outcomes (pipeline influenced, deals accelerated, win rate improved by segment). When you optimize for activities, you get very good at producing activities. You just don't necessarily get better at revenue.</p>

<p>The deeper problem is structural: most B2B marketing organizations don't have a clear picture of the customer journey. They know what happens at the top (traffic, ad spend, form fills) and at the bottom (closed-won, revenue). The middle — how specific content and interactions move a buyer from awareness to preference to decision — is a black box.</p>

<p>When the middle is a black box, you can't optimize it. So you just do more of everything and hope something works.</p>

<h2>What Revenue-First Marketing Looks Like</h2>

<p>Revenue-first marketing starts with the buyer's journey and works backwards to the content and campaigns. Instead of asking "what should we produce?" it asks "what does a buyer in our ICP need to see, hear, or believe at each stage of their journey to advance to the next stage?"</p>

<p>The buyer's journey typically has five stages for complex B2B purchases: Problem Awareness, Category Education, Solution Evaluation, Vendor Selection, and Decision. Most marketing content is concentrated at the top (awareness) and the very bottom (product demos, pricing). The middle stages — where buyers are educating themselves on approaches, evaluating category options, and building internal consensus — are dramatically underserved.</p>

<p>The companies that build content and campaigns for the middle stages of the journey see dramatically higher pipeline conversion rates, because they're the only vendor showing up with useful, credible information at the moments when buyers are actually making decisions.</p>

<h2>The Content Audit Framework</h2>

<p>Here's the exercise I run with every marketing team in the first month of an engagement: pull every piece of existing content and map it to the five stages of the buyer's journey. What you'll typically find:</p>

<ul>
<li>60–70% of content is at Stage 1 (awareness, thought leadership, top-of-funnel)</li>
<li>20–30% is at Stage 5 (product demos, case studies, pricing)</li>
<li>Less than 10% serves the middle three stages where buyers are actually making decisions</li>
</ul>

<p>The gap in the middle is your opportunity. Building content specifically for buyers at Stages 2–4 — comparison guides, category explainers, ROI frameworks, peer benchmarks, implementation guides — creates a systematic advantage over competitors who are still competing for attention at Stage 1.</p>

<h2>Measuring the Right Things</h2>

<p>Revenue-first marketing requires revenue-first metrics. The metrics that matter most aren't vanity metrics (traffic, social engagement, email opens) — they're influence metrics: pipeline influenced, deal velocity by content consumed, win rate for accounts that engaged specific content, NPS score correlated to onboarding content engagement.</p>

<p>Most marketing analytics tools can produce these metrics. The challenge is usually organizational: marketing teams need to be willing to be measured on pipeline contribution, and revenue leaders need to acknowledge the lag time between marketing activity and pipeline impact.</p>

<blockquote>The best marketing isn't the loudest. It's the most useful — showing up at the exact moment your buyer needs a specific piece of information and delivering it with authority, clarity, and credibility.</blockquote>

<p><em>Related reading:</em> useful content only moves pipeline when sales and marketing build it together — see <a href="/insights/sales-marketing-alignment-revenue-team">Sales and Marketing Alignment: How to Build One Revenue Team</a>.</p>
    `,
  },
  {
    slug: "90-day-gtm-sprint",
    title: "The 90-Day GTM Sprint: How to Build Momentum Without Burning Your Team Out",
    excerpt:
      "GTM transformations that take 18 months don't happen. Ninety-day sprints that produce visible results do. Here's the sprint structure that's delivered measurable outcomes for every client who's used it.",
    category: "Implementation",
    readTime: 8,
    publishedAt: "2025-01-06",
    tags: ["GTM Sprint", "Implementation", "90 Days", "Change Management"],
    content: `
<p>GTM transformations fail for two reasons. The first is poor design — a plan that's too vague, too ambitious, or too disconnected from how the business actually operates. The second is loss of momentum — initial energy dissipates, the next quarter's numbers take priority, and the "transformation" quietly becomes a presentation on a shelf.</p>

<p>The antidote to both problems is the 90-day sprint model. A sprint is time-bounded, output-focused, and designed to produce visible results before the organization's attention moves on to the next thing. Ninety days is long enough to do real work. Short enough to maintain urgency.</p>

<h2>Why 90 Days Is the Right Unit</h2>

<p>Ninety days maps naturally to a quarter — the fundamental unit of B2B commercial accountability. It's long enough to run experiments and get meaningful results. Short enough that people stay focused and engaged. And it creates a natural cadence for measurement: at the end of 90 days, you can evaluate what worked, what didn't, and what to prioritize in the next sprint.</p>

<p>Companies that try to transform their GTM over 18 months almost always fail. The scope is too large. The accountability is too diffuse. The results take too long to see, so leaders lose confidence and the program loses political support. Companies that commit to a 90-day sprint with a specific scope, clear outputs, and defined success metrics have a much higher completion and adoption rate.</p>

<h2>The Sprint Structure</h2>

<p><strong>Weeks 1–2: Assess and Align</strong></p>

<p>The first two weeks are about understanding the current state and building alignment on priorities. This means: interviewing key stakeholders (CEO, CRO, VP Marketing, top 3 reps, 5 current customers), pulling and analyzing pipeline data, reviewing existing positioning and content, and identifying the 2–3 highest-leverage opportunities within the five-part framework.</p>

<p>The output of the assessment phase is a Sprint Charter: a one-page document that defines the scope of the next 90 days, the specific outputs that will be produced, the success metrics, and the team responsibilities. Every stakeholder signs off on the Charter before the sprint begins.</p>

<p><strong>Weeks 3–6: Design and Build</strong></p>

<p>The middle of the sprint is the highest-intensity period. This is where the deliverables are actually produced: the positioning brief, the ICP scorecard, the playbook draft, the campaign blueprint, the dashboard framework. The design phase requires active collaboration between the consulting team and the client team — specifically the people who will actually use the outputs day-to-day.</p>

<p>A common mistake in this phase is designing in a vacuum and delivering finished work for review. Instead, design iteratively and get feedback continuously. A positioning brief that goes through four rounds of refinement with the sales team will be adopted. One that's presented as complete on week 6 will be challenged and often shelved.</p>

<p><strong>Weeks 7–12: Execute and Measure</strong></p>

<p>The final six weeks are about getting the work into practice: running the playbook in live sales calls, executing the first campaign, running the first structured pipeline review, training the team on the new discovery framework. This is also when measurement begins.</p>

<p>Every sprint should have 3–5 leading indicators that are tracked weekly: pipeline coverage ratio, qualified meetings booked with ICP accounts, content engagement by buyer stage, deal velocity for opportunities using the new playbook versus those that aren't. These metrics tell you whether the system is working before the quarter is over.</p>

<h2>Sprint Governance: The Three-Meeting Cadence</h2>

<p>Three meetings drive sprint execution. The weekly working session (60 minutes) reviews progress, resolves blockers, and adjusts priorities. The bi-weekly stakeholder update (30 minutes) keeps senior leaders informed without drowning them in detail. The sprint review at day 90 (90 minutes) presents results against the success metrics defined in the Sprint Charter and makes the case for the next sprint's priorities.</p>

<blockquote>The companies that change fastest don't have better strategies than their peers. They have a sprint discipline that turns strategy into execution before the organization's attention moves on. Ninety days at a time, quarter after quarter, is how transformations actually happen.</blockquote>
    `,
  },
  {
    slug: "experimentation-operating-rhythm",
    title: "The Experimentation Operating Rhythm That Compounds GTM Results",
    excerpt:
      "High-growth B2B companies run 15–20 experiments per quarter. Average companies run 2–3. The difference isn't budget or headcount — it's a systematic approach to rapid learning that compounds over time.",
    category: "Operations",
    readTime: 6,
    publishedAt: "2025-01-20",
    tags: ["Experimentation", "Growth", "Operating Rhythm", "Analytics"],
    content: `
<p>There's a pattern I've noticed across the B2B companies that sustain high growth rates — not just for a quarter, but for years. They're not smarter than their peers. They don't have better products or bigger marketing budgets. They have a more systematic approach to learning what works and doing more of it.</p>

<p>They run a lot of experiments. And they run them fast.</p>

<p>The highest-performing B2B teams I've worked with run 15–20 commercial experiments per quarter: testing outreach messages, sales talk tracks, content formats, campaign targeting, pricing structures, demo approaches. They're not running these experiments randomly — they're running them systematically, against clear hypotheses and measurable outcomes, with a defined decision framework for what to do with the results.</p>

<p>Average B2B commercial teams run 2–3 experiments per quarter, often accidentally. The difference compounds dramatically over time.</p>

<h2>What Counts as an Experiment</h2>

<p>An experiment is any deliberate test of a specific change against a specific outcome. It requires four elements: a hypothesis (if we do X, we expect Y because Z), a measurement method (we'll measure Y using this metric over this time period), a decision rule (we'll continue if Y improves by at least X%, discontinue if it doesn't), and a retrospective (what did we learn, regardless of outcome?).</p>

<p>Experiments can be large or small. Running a new messaging framework in 20 outbound emails and measuring reply rate is an experiment. Changing the agenda of your demo and tracking conversion to next step is an experiment. Testing a new case study format in three client presentations is an experiment. You don't need a data science team to run experiments — you need discipline and documentation.</p>

<h2>Building the Experiment Backlog</h2>

<p>The experiment backlog is a prioritized list of commercial hypotheses waiting to be tested. It's typically owned by the CRO or VP Revenue, reviewed in the weekly leadership meeting, and updated by anyone on the commercial team — sales, marketing, customer success, product marketing.</p>

<p>A good experiment backlog has 20–40 items at any given time, prioritized by expected impact and ease of execution. The items at the top of the backlog are the ones you're running right now. The ones in the middle are next quarter's priorities. The ones at the bottom are ideas that haven't been refined into testable hypotheses yet.</p>

<p>Filling the backlog is easier than most teams think. Every win/loss call produces 2–3 hypotheses. Every sales call debrief produces at least one. Every competitor announcement surfaces a testing opportunity. The challenge isn't generating experiments — it's maintaining the discipline to actually run them and learn from the results.</p>

<h2>The Weekly Experiment Review</h2>

<p>The most important meeting in a high-experimentation culture is the weekly experiment review — a 30-minute standing meeting where the commercial leadership team reviews active experiments, closes experiments that have reached their decision point, and adds new experiments from the backlog. The agenda is simple: What did we run? What did we learn? What are we changing? What are we testing next?</p>

<p>The meeting creates organizational accountability for continuous learning. It signals to the entire commercial team that learning is a core part of the job — not a nice-to-have when there's time, but a weekly priority. Within two quarters of running this rhythm consistently, teams typically see 30–50% more experiments completed and a measurable improvement in the quality of hypotheses being tested.</p>

<h2>The Compounding Effect</h2>

<p>Here's why experimentation compounds: every experiment that produces a positive result becomes the new baseline for the next experiment. A messaging test that improves reply rates by 15% is now the control. The next test tries to beat it. Over 8 quarters of this rhythm, commercial teams that run 15–20 experiments per quarter are operating with a learning compound that's 5–8x ahead of teams running 2–3.</p>

<blockquote>The competitive advantage in B2B isn't the insight that you have today. It's the rate at which you accumulate and act on new insights — faster than your competitors can, quarter after quarter after quarter.</blockquote>
    `,
  },
  {
    slug: "board-ready-gtm-updates",
    title: "Board-Ready GTM Updates: From Storytelling to Science",
    excerpt:
      "Most GTM board updates are full of activity metrics and short on insight. Here's how to build a five-metric GTM dashboard that gives your board the leading indicators they actually need to assess commercial health.",
    category: "Leadership",
    readTime: 7,
    publishedAt: "2025-02-03",
    tags: ["Board", "Metrics", "Leadership", "CRO", "Dashboard"],
    content: `
<p>I've prepared a lot of board materials over the course of my career, and I've been in the room when they're presented. The board members who are most helpful — the ones who can see problems forming six months before they surface in the revenue line — are the ones who are looking at the right leading indicators, not just the lagging ones.</p>

<p>Most GTM board updates, unfortunately, are dominated by lagging indicators: revenue recognized, bookings, churn. These tell you what already happened. By the time they show a problem, it's too late to prevent the miss — you're already in it.</p>

<p>Board members who understand this ask for something different. They want leading indicators: pipeline coverage, qualified meeting rates by ICP segment, win rates by deal source, content-to-pipeline conversion, net revenue retention by cohort. These metrics tell you where the commercial engine is heading before it gets there.</p>

<h2>The Five Metrics That Matter</h2>

<p><strong>1. Pipeline Coverage Ratio by Quarter.</strong> The ratio of qualified pipeline to quota for each closing quarter. A healthy ratio is 3–4x for Q+1, 5–6x for Q+2, and 8–10x for Q+3. This metric tells you six months in advance whether you have enough in the funnel to hit future targets — and whether your pipeline generation is keeping pace with your growth ambitions.</p>

<p><strong>2. Qualified Meeting Rate by ICP Segment.</strong> The number of first meetings with ICP-fit accounts, broken down by segment, per week or month. This is the leading indicator of pipeline health — before an opportunity exists in the CRM, someone has to agree to a first conversation. When this number drops in a specific segment, you have 30–60 days before it shows up in pipeline coverage, and 90–120 days before it shows up in revenue.</p>

<p><strong>3. Win Rate by Deal Source.</strong> The percentage of opportunities that close, broken down by how they originated (inbound, outbound, partner referral, customer referral, event). This tells you which acquisition channels are actually producing revenue — not just leads. High-volume, low-win-rate channels are often more expensive than they appear when you factor in the time reps spend on low-probability deals.</p>

<p><strong>4. Average Sales Cycle by ICP Tier.</strong> How long it takes to move a qualified opportunity from Stage 1 to Closed-Won, broken down by your ICP tiers. Sales cycle length is a proxy for deal friction — when it's rising, something is creating delays: more stakeholders involved, longer evaluation processes, competitive dynamics, or product uncertainty. Catching the trend early lets you diagnose and address the root cause.</p>

<p><strong>5. Net Revenue Retention by Cohort.</strong> The percentage of revenue retained from existing customers, including expansion. NRR is the single most important metric for understanding the long-term health of a SaaS or recurring revenue business. A company with 120% NRR can grow fast even with modest new business generation; a company with 85% NRR is leaking value faster than it's creating new value, no matter how good the bookings look.</p>

<h2>How to Present the Dashboard</h2>

<p>The GTM dashboard should be a single page — one visualization per metric, with a current reading, a trailing 4-quarter trend, and a brief interpretation (green/yellow/red) with one sentence of context. The goal is a board member who hasn't been in the building all quarter being able to look at the dashboard for 90 seconds and have an accurate picture of commercial health.</p>

<p>Present the dashboard at the start of the GTM section, before the narrative update. Let the board ask questions based on what they see — this produces much more useful board discussions than leading with narrative and hoping the questions align with what you prepared for.</p>

<h2>What Good Board Conversations Look Like</h2>

<p>When boards have access to the right leading indicators, the conversation shifts from "what happened last quarter?" to "what are you doing about the metric that's trending wrong?" That's a more useful conversation for everyone — it produces specific, actionable board input rather than retrospective analysis of results that can't be changed.</p>

<blockquote>The boards that add the most value to commercial teams aren't the ones with the best advice — they're the ones with the best data. Give your board the leading indicators they need, and you'll get the strategic input that actually helps you run the business better.</blockquote>
    `,
  },

  // ── CPG-focused articles ──────────────────────────────────────────────────

  {
    slug: "category-review-playbook",
    title: "The Category Review Playbook: How to Win the Shelf Space Your Brand Deserves",
    excerpt: "Category reviews happen once or twice a year and are the highest-leverage moment for any CPG brand. Most brands show up to the meeting. The winners own the narrative before they walk in the door.",
    category: "Retail Strategy",
    readTime: 8,
    publishedAt: "2024-10-01",
    tags: ["Category Reviews", "Retail", "Buyer Relationships", "Distribution"],
    content: `
<p>A category review is not a sales call. It is an invitation to help a retailer run a better business. The brands that understand this fundamental distinction win disproportionately — because they show up as strategic partners, not vendors with a pitch deck.</p>

<p>Most emerging CPG brands prepare for a category review by leading with their own story: our velocity, our brand, our growth trajectory. Buyers hear dozens of these presentations a quarter. What they're actually asking is: "Will adding your product — or keeping your product — make my category grow?"</p>

<p>If you can answer that question with credible data, you win the shelf. If you can't, you're competing on price and personality.</p>

<h2>What Buyers Actually Evaluate</h2>

<p>Category managers score prospective and current brands on five dimensions, whether or not they tell you so explicitly:</p>

<p><strong>1. Velocity and turns.</strong> How many units are you selling per store per week? In a typical grocery environment, 8+ units/week is survival-level. 12+ gets attention. 20+ is a priority SKU. If your velocity is below 5 units/week, leading with distribution metrics will work against you — it reveals the problem rather than hiding it.</p>

<p><strong>2. Gross margin contribution.</strong> Retailers measure gross profit per linear foot of shelf space. A brand that generates $3.50 in gross margin per unit at a higher MSRP can outcompete a brand with twice the velocity at a lower price point. Know your retailer's margin requirements — typically 30–50% depending on category and banner — and build your pitch around how your product performs against that threshold.</p>

<p><strong>3. Category incrementality.</strong> This is the most underutilized insight in CPG retail strategy. Buyers want to know: are your buyers already shopping this category, or are they net new to the shelf set? A brand that demonstrably brings in new consumers to the category — especially younger demographics or adjacent shoppers — is worth far more to a buyer than a brand competing for the same basket as the existing set.</p>

<p><strong>4. Trend alignment.</strong> Buyers are evaluated on how well their category tracks consumer macro-trends. If your brand rides a validated trend — functional ingredients, reduced sugar, sustainability credentials, free-from claims — connect your story to the trend data. IRI, Nielsen, SPINS, and Circana trend data are the currencies of a category review conversation. Show up with category data, not just your own sales data.</p>

<p><strong>5. Execution reliability.</strong> A buyer who took a chance on a brand that then had stock-outs, deductions disputes, or missed delivery windows remembers it for years. First-time buyer meetings are as much about demonstrating operational credibility as anything else. References from distributors, existing retail partners, or third-party auditors carry real weight here.</p>

<h2>The Five-Slide Structure That Wins Category Reviews</h2>

<p>Walk into a category review with a five-section narrative, and you'll be more organized than 80% of the brands in the room:</p>

<p><strong>Slide 1: Category Landscape.</strong> Show the buyer their own category trend data. Where is the category growing? Where is it declining? What are the white space opportunities? You're not pitching yet — you're establishing that you understand the buyer's world better than they might expect you to.</p>

<p><strong>Slide 2: Consumer Insight.</strong> Who is the consumer your brand is bringing to this category? What is their basket behavior, their demographic profile, their shopping frequency? Use your own consumer data plus syndicated research to paint a credible picture. Category incrementality lives here.</p>

<p><strong>Slide 3: Competitive Position.</strong> Where does your brand sit in the current or proposed shelf set, and why is that position defensible? If you're requesting a new placement, show the buyer the competitive gap you'd fill. If you're defending an existing placement, show your velocity trend versus the brands adjacent to you.</p>

<p><strong>Slide 4: Your Commercial Story.</strong> Velocity per store, sell-through rate, gross margin contribution, and — most importantly — trajectory. A brand at 8 units/week trending toward 14 is a better story than a brand at 12 units/week that's been flat for two quarters. Don't hide the trend. If it's positive, lead with it. If it's not, bring a credible plan.</p>

<p><strong>Slide 5: The Ask and the Partnership Plan.</strong> What specific placement, SKU count, and support investment are you requesting? What are you committing to in return — a velocity guarantee, a trade spend commitment, an exclusive first-to-market product? Buyers respect partners who come with a defined ask, not an open-ended "we'd love to grow together" pitch.</p>

<h2>Building the Relationship Before the Review</h2>

<p>The best category review outcomes are negotiated before the buyer opens the meeting. Brands that win consistently are investing in the buyer relationship 52 weeks a year — sending quarterly updates with velocity trend data, sharing consumer insights they think the buyer would find valuable, attending trade shows where buyers walk the floor.</p>

<p>When the category review happens, the buyer already knows your story. The formal meeting is a ratification, not a discovery session.</p>

<blockquote>Category reviews are won in the 11 months before the meeting, not the 30 minutes during it. The brands that treat every buyer touchpoint as relationship capital always have an easier time asking for the shelf space they deserve.</blockquote>
    `,
  },

  {
    slug: "velocity-before-distribution",
    title: "Velocity First: Why Chasing Distribution Before You've Proven Turns Is Killing Your Brand",
    excerpt: "Distribution doors are a vanity metric. Velocity — units sold per store per week — is the health metric that buyers, distributors, and investors actually use to evaluate your brand. Build it before you scale it.",
    category: "Distribution Strategy",
    readTime: 7,
    publishedAt: "2024-10-15",
    tags: ["Velocity", "Distribution", "Retail", "Brand Strategy"],
    content: `
<p>There is a trap that catches nearly every emerging CPG brand in its first two years of retail growth. It goes like this: the brand gets into its first 20 stores, the team celebrates, the investors celebrate, and within six months the brand is in 200 stores. The top-line revenue number grows. Everyone feels momentum.</p>

<p>Then the reorder rate drops. Velocity data comes in flat or declining. A retailer cuts the brand from their reset. The founders discover they've spread their product across too many doors, with too little support, before the consumer pull was ready to sustain the velocity each of those doors needs to justify the space.</p>

<p>Distribution is a vanity metric. Velocity is the health metric. The brands that crack the code on CPG growth understand this distinction before it costs them.</p>

<h2>What Velocity Actually Measures</h2>

<p>Velocity — weekly units sold per store — measures whether consumers are choosing your product off the shelf without you in the store to explain it. It is the closest thing CPG has to a product-market fit signal.</p>

<p>Here's the velocity benchmarking framework I use with every brand I work with:</p>

<ul>
<li><strong>Below 3 units/week:</strong> The brand is not resonating at shelf. Expanded distribution will amplify the problem, not fix it. The priority is understanding why — pricing, placement, packaging, consumer education gap — before adding doors.</li>
<li><strong>3–6 units/week:</strong> Marginal. The brand has a consumer, but the signal isn't strong enough to justify aggressive expansion. Focused support in current doors (demos, digital geo-targeted ads, influencer in-market activity) can often move velocity meaningfully before distribution grows.</li>
<li><strong>7–12 units/week:</strong> This is the range where buyers take notice. Velocity is respectable, the brand has a consumer base, and expansion into adjacent markets is defensible. This is the zone where most successful expansion stories begin.</li>
<li><strong>12–20 units/week:</strong> Strong performance. A brand in this range has pricing, packaging, and placement working together. The question shifts from "can we get into more stores?" to "which stores deserve our priority and investment?"</li>
<li><strong>20+ units/week:</strong> Priority SKU territory. At this velocity, you have a brand asset that major retailers will fight for. Expansion is no longer speculative — it's a capital allocation decision.</li>
</ul>

<h2>Why Low Velocity Compounds Into Bigger Problems</h2>

<p>When a brand with low velocity in 50 stores expands to 250 stores, four things happen simultaneously, and none of them are good:</p>

<p><strong>Merchandising attention gets diluted.</strong> Your team can realistically support a limited number of doors with in-store execution — demos, shelf resets, inventory checks. When you triple your door count without tripling your support capacity, execution quality drops across the whole network.</p>

<p><strong>Distributor enthusiasm fades.</strong> Distributors prioritize the brands whose products turn fastest. If your velocity is low across a growing number of doors, you become a deduction-management problem rather than a revenue opportunity for the distributor's sales team.</p>

<p><strong>The buyer's confidence in you declines.</strong> Category managers track velocity by SKU. If your turns are flat or falling across a growing door count, you are consuming shelf space that a competitor with better velocity could be using. The buyer who gave you the chance starts looking at your brand as a liability.</p>

<p><strong>Your capital efficiency collapses.</strong> Every incremental door requires slotting investment, promotional support, potential spoilage risk, and sales team time. If velocity isn't there to justify the investment, you're burning cash building distribution that won't generate the reorders needed to sustain it.</p>

<h2>The Right Way to Think About Distribution Expansion</h2>

<p>Velocity is not just an operational metric — it's your most powerful sales asset. A brand with documented 15 units/week across 75 doors walks into a category review with proof that a real consumer is buying the product without a salesperson in the store. That proof is worth more than any pitch deck.</p>

<p>The model that works: establish a launch market (a city, a region, a specific retail banner), concentrate all your support behind that market — field demos, hyper-local digital, in-store placement investment — and build velocity to a defensible threshold before you expand. Then use that velocity data as the foundation for your next retailer pitch.</p>

<blockquote>The most common mistake in emerging CPG isn't a bad product. It's a great product in too many doors before the consumer pull exists to sustain the turns. Build the velocity first. The distribution will follow.</blockquote>

<p><em>Related reading:</em> that velocity is won or lost in <a href="/insights/winning-new-item-launches-retail">the first 90 days of a new-item launch</a> — here's how to execute it.</p>
    `,
  },

  {
    slug: "trade-spend-that-works",
    title: "Trade Spend That Works: Moving from Checkbook Marketing to Strategic Investment",
    excerpt: "The average CPG brand spends 15–25% of net revenue on trade promotion — and most can't tell you what return they're getting. Here is the ROI framework that turns trade spend from a cost of doing business into a growth lever.",
    category: "Trade Marketing",
    readTime: 8,
    publishedAt: "2024-11-01",
    tags: ["Trade Spend", "Promotions", "ROI", "Retail"],
    content: `
<p>If you ask a CPG brand's finance team what their trade spend ROI is, you'll often get a long pause followed by a revenue number that doesn't account for the incremental volume question: would those units have sold anyway?</p>

<p>Trade promotion is the largest single line item in most CPG brand P&Ls after COGS, typically running 15–25% of net revenue for mid-market brands in grocery. Yet most brands manage it reactively — responding to retailer requests, matching competitive promotions, and writing checks because they don't feel like they can say no. The result is a trade spend budget that grows year over year with diminishing returns and no strategic framework to evaluate it against.</p>

<p>The brands that grow profitably treat trade spend the way they treat any other capital allocation decision: with a clear investment thesis, a measurable return threshold, and a disciplined process for saying no to spend that doesn't meet the bar.</p>

<h2>The Four Types of Trade Spend (and How to Evaluate Each)</h2>

<p><strong>1. Slotting Fees.</strong> A fixed payment to a retailer for placement in a new store or a new section of an existing store. Slotting is a one-time sunk cost — it buys the right to compete for the consumer, nothing more. The ROI question is: given expected velocity in these doors, how many periods does it take to recover the slotting investment through gross profit contribution? If the answer is more than 12 months, the retailer or the door count deserves scrutiny.</p>

<p><strong>2. Temporary Price Reductions (TPRs).</strong> The most common and most frequently misunderstood form of trade spend. A TPR drives volume during the promotional period — but the critical question is what percentage of that volume is incremental (consumers who wouldn't have bought otherwise) versus borrowed (consumers who load up at the promotional price and then don't buy again for weeks). Research across CPG categories consistently shows that only 30–60% of TPR lift is truly incremental. The rest is forward buying and pantry loading that suppresses future sales.</p>

<p><strong>3. Feature and Display Advertising.</strong> End-cap placement, front-page circular features, digital circular ads, loyalty app features. These tend to drive stronger incrementality than standalone price reductions because they combine awareness with accessibility. A brand featured at eye-level on an end-cap with a modest price reduction will typically outperform the same price reduction buried in-aisle by a factor of 2–4x on incremental lift. The key metric is the incremental gross profit generated by the feature versus the total cost of the feature event.</p>

<p><strong>4. Performance Allowances (Scan-backs).</strong> A per-case payment to the retailer tied to actual scan data — you pay when the product sells, not when it ships. Scan-backs are the most financially disciplined form of trade spend because the cost is variable and directly linked to performance. For brands with limited trade budgets, structuring as much spend as possible as scan-back performance allowances reduces the risk of paying for volume that doesn't materialize.</p>

<h2>The ROI Framework for Every Trade Event</h2>

<p>Before committing to any trade event, answer these four questions:</p>

<p><strong>What is my baseline volume in this account without the promotion?</strong> Using trailing 8-week non-promoted velocity gives you the baseline. Everything above baseline during the promotional window is your lift — and lift quality matters as much as lift quantity.</p>

<p><strong>What percentage of the lift is genuinely incremental?</strong> Category data from IRI, Nielsen, or Circana can help you model incrementality by event type. As a rule of thumb: TPR-only events run 40–60% incremental; feature + display events run 60–80% incremental.</p>

<p><strong>At what gross margin does the incremental volume sell?</strong> If your promoted price reduces your margin from 52% to 38%, the incremental volume needs to be proportionally higher to generate the same gross profit as your base volume. Do the math before the commitment, not after.</p>

<p><strong>What is the post-promotion velocity recovery timeline?</strong> If a promotion drives a 3x lift in week one but suppresses sales by 40% for the following three weeks due to pantry loading, the net effect may be negative. Model the total 6-week gross profit contribution, not just the promotional week.</p>

<h2>How to Say No to Bad Trade Spend</h2>

<p>The most valuable skill in CPG trade marketing is knowing when to decline a retailer's promotional request. This is easier than most brand teams think, because buyers actually respect it when brands can articulate a clear ROI rationale.</p>

<p>"We analyzed the last three promotional events at this price point in this account, and the post-promotion velocity dip consistently outweighed the incremental lift by week four. We'd like to propose a different investment — feature placement with a shallower price reduction — that we believe will generate stronger incremental lift and better economics for both of us."</p>

<p>That is a conversation a buyer can have with their category director. It positions you as a data-driven partner, not a reactive vendor trying to hold price.</p>

<blockquote>The best trade spend dollars don't buy volume — they buy new consumers. A first-time buyer trial event, supported by the right placement and the right price point, creates future base volume. A TPR on top of existing base volume just rents you a quarter and costs you a margin point.</blockquote>

<p><em>Related reading:</em> even perfectly planned trade spend leaks margin if the deductions against it go unmanaged — see <a href="/insights/retail-deductions-chargebacks">Deductions and Chargebacks</a>.</p>
    `,
  },

  {
    slug: "broker-network-playbook",
    title: "The Broker Network Playbook: Build, Activate, and Manage the Field Sales Force You Don't Own",
    excerpt: "Food brokers can multiply your reach overnight — or take your brand dark in every market simultaneously. The difference is almost entirely in how you activate, manage, and hold them accountable from day one.",
    category: "Sales Infrastructure",
    readTime: 7,
    publishedAt: "2024-11-15",
    tags: ["Brokers", "Field Sales", "Distribution", "Sales Management"],
    content: `
<p>The decision to work with a food broker is one of the most consequential go-to-market choices an emerging CPG brand makes — and most brands make it by default rather than by design. They get introduced to a broker through a trade show connection or a distributor referral, sign an agreement with limited vetting, and then wonder six months later why nothing has changed in the market.</p>

<p>Brokers are a leverage mechanism. They can get your brand in front of buyers at scale, execute in-store programs across dozens of accounts simultaneously, and provide market intelligence that would cost you a full-time employee to collect. But leverage cuts both ways — a poorly activated broker relationship is a story that plays out slowly and expensively, with your product sitting on shelves at sub-velocity while you write commission checks for nothing.</p>

<h2>The Activation Problem</h2>

<p>The most common broker relationship failure has nothing to do with the broker's capability or your product's quality. It happens because brands treat the signing of a broker agreement as the completion of a task rather than the beginning of a partnership.</p>

<p>What most brands provide at broker onboarding: a sell sheet, a sample pack, and a territory agreement. What a broker team needs to actually go sell: a trained story they can deliver in 90 seconds, a specific target account list with buyer names and past relationship context, a clear understanding of what velocity looks like in a successful door, a promotional calendar with dates and offers locked in, and an incentive structure that makes your brand worth prioritizing over the 40 other brands in their portfolio.</p>

<p>The broker's portfolio reality is the part that most brands underestimate: your assigned broker team represents dozens of brands simultaneously. Without active activation investment from you, your brand will sit in the bottom half of their attention at best. The brands that get broker mindshare are the ones that make it easy and financially rewarding for the broker team to sell them.</p>

<h2>The 30-Day Activation Protocol</h2>

<p>The first 30 days of a broker relationship define the next 12. Here is the protocol that consistently produces better outcomes:</p>

<p><strong>Week 1 — Launch meeting.</strong> In-person or video call with the full broker team covering your territory. Walk through the brand story, the velocity proof points from existing markets, the target account priority list, the promotional calendar, and the incentive structure. Don't mail a packet. Spend the time.</p>

<p><strong>Week 2 — Joint account calls.</strong> Ride-along with the broker's key account manager on their first 3–5 buyer calls. Not to take over the call, but to listen, provide real-time support, and build a direct relationship with the buyer that supplements the broker relationship.</p>

<p><strong>Week 3 — CRM access and reporting setup.</strong> Every broker presentation, buyer response, and new door opening should be logged in a shared CRM or at minimum a shared tracking sheet. Establish the cadence for weekly reporting — new doors, velocity by account, promotional commitments secured — and be specific about what you expect to see.</p>

<p><strong>Week 4 — First performance review.</strong> Four weeks in, you should know which brokers on the team are engaged, which accounts are progressing, and which parts of the territory need attention. Address gaps early. The longer you wait to reset expectations, the harder it becomes.</p>

<h2>Performance Standards and When to Act</h2>

<p>Define performance expectations in your broker agreement — not just commission rates. Typical standards for a territory with 12 months of effort:</p>

<ul>
<li>Minimum 15 new doors opened in the territory</li>
<li>Average velocity of X units/week across target accounts</li>
<li>Quarterly buyer meetings at named priority accounts</li>
<li>Monthly reporting with door count, velocity trend, and promotional pipeline</li>
</ul>

<p>The 90-day checkpoint is critical. If a broker relationship is three months in with no new doors opened and no buyer meetings scheduled at priority accounts, the relationship needs a structured conversation — not an indefinite extension of the status quo. Most broker agreements have a 30-day termination clause for exactly this reason.</p>

<p>Firing a broker is uncomfortable. Not firing an underperforming broker is expensive — in market coverage, in brand momentum, and in the opportunity cost of the territory that a more engaged partner could be working.</p>

<h2>The Hybrid Model That Scales</h2>

<p>The brands that grow from regional to national distribution most consistently use a hybrid model: regional broker coverage for the field execution and buyer relationships in each market, paired with one internal key account manager per major national retailer relationship. The broker handles the independents, the regional chains, and the in-store execution. The internal KAM owns the Kroger, Walmart, Target, and Costco relationships directly.</p>

<p>This structure gives you broker economics (commission-based, scalable) with direct relationship ownership for the accounts that drive the majority of revenue.</p>

<blockquote>A broker is a multiplier, not a solution. They multiply what you've already built — your brand story, your velocity proof, your promotional program — across their account relationships. If you haven't built those foundations, a broker will multiply nothing.</blockquote>
    `,
  },

  {
    slug: "amazon-cpg-brand-building",
    title: "Amazon for CPG: How to Build a Brand, Not Just a Listing",
    excerpt: "Most CPG brands treat Amazon as a necessary channel they manage reluctantly. The brands that win treat it as a consumer intelligence engine, a repeat purchase flywheel, and a retail credibility signal — all at once.",
    category: "Ecommerce Strategy",
    readTime: 7,
    publishedAt: "2024-12-01",
    tags: ["Amazon", "Ecommerce", "DTC", "Brand Strategy"],
    content: `
<p>Amazon is the most mismanaged channel in emerging CPG, and the mismanagement almost always runs in the same direction: brands launch, list their products, run some sponsored ads, watch the sales numbers, and wonder why the channel isn't contributing more to the business.</p>

<p>The brands that extract real value from Amazon understand that the channel has three distinct value propositions — and optimizing for revenue alone captures only one of them.</p>

<h2>Three Ways Amazon Creates Value for CPG Brands</h2>

<p><strong>1. Revenue and repeat purchase.</strong> The obvious one. Amazon's subscribe & save program — which offers consumers a 5–15% discount in exchange for automatic reorder subscription — is one of the most powerful repeat purchase mechanisms available to a CPG brand. A consumer who subscribes to your product on Amazon is worth 4–6x the lifetime value of a single-transaction buyer because the repurchase is automatic. Brands that prioritize Subscribe & Save enrollment as a KPI rather than an afterthought consistently report higher LTV and lower marketing cost per acquired customer.</p>

<p><strong>2. Consumer intelligence.</strong> Amazon provides search data, conversion data, and customer review data that most CPG brands don't systematically analyze. The search terms consumers use to find your product (available in the Brand Analytics dashboard for registered brands) reveal how your audience thinks about your category — which often differs meaningfully from how your marketing team talks about it. Customer reviews are a gold mine of product feedback, purchase driver data, and competitive insight. A brand that reads every review and synthesizes themes quarterly is gathering consumer intelligence that most market research budgets couldn't replicate.</p>

<p><strong>3. Retail credibility signal.</strong> When a grocery buyer asks about your Amazon presence, a strong Amazon listing — high reviews, verified best-seller badge in a subcategory, strong conversion rate — signals consumer validation. It demonstrates that your product can generate demand without a retailer's promotional infrastructure behind it. This is particularly valuable for brands pitching national grocery accounts where the buyer has limited visibility into your DTC or regional retail performance.</p>

<h2>The A+ Content Imperative</h2>

<p>Amazon A+ content — the enhanced brand story modules that appear below the fold on your product page — is no longer a differentiator. It is table stakes. Brands without A+ content convert at materially lower rates than brands with it, and the gap has widened as more brands have invested in the format.</p>

<p>Effective A+ content does three things that standard bullet points cannot: it tells a brand story through imagery and layout, it answers the consumer's objections before they form, and it cross-sells complementary products in your line. A brand with a thoughtfully designed A+ module will consistently outconvert an identical product without one by 15–30%.</p>

<h2>3P vs. 1P — Choosing Your Relationship with Amazon</h2>

<p>Third-party selling (3P, via Seller Central) gives you control over pricing, content, and fulfillment decisions but requires more operational investment. First-party selling (1P, via Vendor Central — selling wholesale to Amazon) gives you access to Amazon's logistics infrastructure and certain promotional programs, but cedes control of pricing and often creates co-mingling and account management challenges that are difficult to resolve.</p>

<p>For most emerging CPG brands, 3P with FBA (Fulfilled by Amazon) is the right starting model: you maintain price control, content control, and the ability to withdraw from the channel without a complicated vendor relationship negotiation. Move to 1P selectively, and only when the scale of the Amazon business justifies the operational complexity.</p>

<h2>When Amazon Is the Wrong Priority</h2>

<p>Not every CPG category belongs on Amazon as a primary growth channel. Fresh and refrigerated products face meaningful logistics constraints that limit Amazon's utility. Hyper-premium brands risk price compression from third-party sellers that can undermine the overall brand's pricing architecture. And brands in early traction stages sometimes overinvest in Amazon optimization at the expense of in-store velocity building — the channel that actually drives the category review conversations that unlock large-scale distribution.</p>

<p>Amazon should serve your overall brand strategy, not define it.</p>

<blockquote>Your best Amazon investment is not ads spend. It is understanding who is finding your product, why they're buying it, and what they say about it afterward. That consumer intelligence — if you're paying attention to it — will make every other marketing decision you make more effective.</blockquote>
    `,
  },

  {
    slug: "sku-rationalization-framework",
    title: "SKU Rationalization: How Doing Less Creates More Revenue",
    excerpt: "Expanding your product line feels like growth. In most CPG businesses, it is actually a slow leak in your margin, your retail relationships, and your brand equity. Here is the framework for building a portfolio that wins.",
    category: "Portfolio Strategy",
    readTime: 6,
    publishedAt: "2024-12-15",
    tags: ["SKU", "Portfolio", "Margin", "Retail Strategy"],
    content: `
<p>The instinct to expand product lines is almost universal in CPG. Retailers ask for new variants. Consumers suggest flavors on social media. Investors want evidence of a portfolio that can scale. The result, for many brands in the $2M–$15M range, is a product line of 12–30 SKUs where 4–6 items drive 75% of revenue and the rest consume disproportionate amounts of attention, capital, and shelf space.</p>

<p>SKU proliferation is a quiet margin killer. It compounds through manufacturing complexity (smaller runs, more changeovers), retailer relationship strain (buyers who see long SKU lists often see a brand that hasn't made editorial decisions), and promotional budget fragmentation (spreading limited trade spend across too many items to move any of them meaningfully).</p>

<p>The counterintuitive truth is that a disciplined portfolio of fewer, stronger SKUs consistently outperforms an expanded portfolio on every metric that matters: velocity per SKU, gross margin, retailer relationship quality, and long-term brand equity.</p>

<h2>The 80/20 Analysis Every CPG Brand Needs</h2>

<p>Start by pulling two years of velocity and gross margin data by SKU, by account. What you are almost certain to find:</p>

<ul>
<li>20–25% of your SKUs generate 75–80% of your gross margin dollars</li>
<li>The bottom 30–40% of your line generates less than 5% of margin</li>
<li>Several SKUs have negative contribution margin when fully loaded costs (manufacturing, spoilage, deductions, handling) are accounted for</li>
</ul>

<p>This analysis should be run quarterly and reviewed with the executive team. Most brands run it once, feel uncomfortable about the implications, and file it away. The brands that act on it consistently have better unit economics and stronger retailer partnerships within 12 months.</p>

<h2>The Three-Question Framework</h2>

<p>For every SKU in your portfolio, ask three questions:</p>

<p><strong>Is this SKU defensively necessary?</strong> Some SKUs exist not because they generate strong economics but because removing them would create a competitive opening. A leading flavor or format that a competitor could pick up and use to establish a foothold deserves retention even if its own economics are marginal. But be honest about whether you're using competitive defense as a rationalization for inaction — it's a common one.</p>

<p><strong>Does this SKU drive meaningful consumer trial?</strong> Some variants are effective trial entry points: a lower price point, a more approachable flavor, a smaller format. If a SKU consistently introduces consumers who then migrate to higher-margin variants, its strategic value exceeds its stand-alone economics. Track this migration specifically before cutting a trial-driver SKU.</p>

<p><strong>Is this SKU profitable at sustainable volume?</strong> The honest version of this question includes fully loaded costs — not just COGS and trade spend, but manufacturing overhead per run, broker commission, spoilage and return rates, and customer service time. If the answer is no at current volume and no at 2x volume, the SKU is consuming resources that should be concentrated behind items that scale profitably.</p>

<h2>How to Execute a Rationalization Without Damaging Retailer Relationships</h2>

<p>The fear that holds most brands back from acting on portfolio analysis is the retailer relationship. "If I discontinue that SKU, will I lose the shelf space?"</p>

<p>The answer depends on how you execute the transition. Retailers generally respect brands that make thoughtful editorial decisions — as long as the conversation happens proactively and comes with a plan. Walking into a category review with a rationalized portfolio and a clear explanation of why you've concentrated your line around your strongest performers signals brand maturity, not retreat.</p>

<p>Where rationalization fails is when it's reactive — when a brand is forced to cut SKUs by poor performance rather than choosing to concentrate around its strongest. The narrative is entirely different. Manage it proactively and it reads as strategic clarity. Wait until you're forced and it reads as distress.</p>

<blockquote>A portfolio of eight great SKUs will always outperform a portfolio of twenty mediocre ones. The great brands know what they are. They make products that reinforce that identity. Everything else is a distraction — from your consumer, from your buyer, and from the operational excellence that actually wins at shelf.</blockquote>
    `,
  },

  {
    slug: "dtc-as-data-engine",
    title: "DTC as a Data Engine: How Your Direct Channel Funds Retail Expansion",
    excerpt: "Most CPG brands treat DTC as a revenue channel that underperforms relative to retail. The brands that win treat DTC as a consumer intelligence operation that makes every retail decision more defensible and every buyer pitch more credible.",
    category: "Channel Strategy",
    readTime: 7,
    publishedAt: "2025-01-05",
    tags: ["DTC", "Data", "Retail", "Consumer Intelligence"],
    content: `
<p>Direct-to-consumer is rarely the volume channel for a CPG brand. The economics of DTC — customer acquisition costs, shipping, fulfillment complexity — typically make it a lower-margin, lower-scale business than retail for most consumer packaged goods categories. That's not a reason to underinvest in DTC. It's a reason to reframe what you expect the channel to do.</p>

<p>The CPG brands that extract the most value from DTC treat it primarily as a consumer intelligence operation, secondarily as a repeat purchase engine, and only third as a revenue line. When you are clear about that hierarchy, the investment thesis for DTC changes — and so do the decisions you make about how to build and manage the channel.</p>

<h2>What DTC Data Tells You That Retail Data Cannot</h2>

<p>Retail scan data tells you that your product sold. It doesn't tell you who bought it, why they bought it, whether they bought it again, or what they thought of it. DTC gives you all of that, at the individual customer level, in a dataset you own and control.</p>

<p>The consumer intelligence DTC generates that is most valuable for retail expansion decisions:</p>

<p><strong>Repurchase rate and cadence.</strong> What percentage of first-time buyers purchase again, and how quickly? A first-time buyer who repurchases within 30 days is a very different consumer signal than a buyer who repurchases within 90 days. This cadence data shapes your in-store trial-to-repeat model, which is the foundation of your velocity forecast for any new retail account.</p>

<p><strong>Flavor and variant preference by cohort.</strong> DTC buyers often demonstrate preference patterns that differ from retail buyers — sometimes because the product discovery mechanism is different, sometimes because the DTC assortment skews differently. Understanding which variants your most loyal consumers prefer helps you make the right SKU decisions when a retailer gives you two or four feet of shelf space rather than your full line.</p>

<p><strong>Geographic concentration of your consumer.</strong> Zip code data from DTC orders reveals where your consumers live. If 40% of your DTC buyers are concentrated in the Pacific Northwest and you've never had a retail meeting with a Pacific Northwest regional chain, your DTC data is pointing directly at a retail opportunity you haven't pursued yet.</p>

<p><strong>Consumer vocabulary and self-identification.</strong> The language consumers use in product reviews, in direct messages, and in survey responses reflects how they think about your brand and your category. This vocabulary belongs in your shelf positioning, your retailer pitch, and your in-store signage. The best brand copy is typically lifted almost verbatim from what real consumers say about the product unprompted.</p>

<h2>Using DTC Data in Retail Buyer Meetings</h2>

<p>The most under-leveraged use of DTC data is in the retailer pitch. Most brands walk into a buyer meeting with internal sales data and syndicated category data. Very few brands walk in with consumer-level insight about who is buying their product and why.</p>

<p>"Our DTC data shows that 63% of our customers describe themselves as 'flexitarian' — actively reducing meat consumption but not fully vegetarian. That consumer is currently underserved in your protein alternative set, and our repurchase rate of 41% within 60 days suggests strong category loyalty once they find the right product."</p>

<p>That is a buyer conversation that a category captain would have. It positions you as a consumer authority, not just a vendor. And it comes from data that costs you nothing to collect if you're already running a DTC operation.</p>

<h2>The DTC-to-Retail Expansion Flywheel</h2>

<p>The most efficient form of retail expansion marketing uses your existing DTC buyer list as the activation vehicle. For brands launching into a new regional account, the playbook is: identify DTC buyers in the new retailer's trade area, send them a targeted email announcing the in-store launch with a specific store locator link, and drive in-store trial by converting existing loyal consumers from online to shelf. The velocity bump in the first 4–8 weeks of a new retail launch is measurably stronger for brands with an engaged DTC list than for brands launching cold.</p>

<blockquote>DTC is not a retail competitor. It is the research and development arm of your retail strategy. Every consumer who buys from your website teaches you something that makes your next retail decision better, your next buyer pitch more credible, and your next category review easier to win.</blockquote>
    `,
  },

  {
    slug: "pricing-power-cpg",
    title: "Pricing Power in CPG: How to Defend Premium Price Points When Retailers Push Back",
    excerpt: "Premium pricing is the most valuable commercial asset a CPG brand can build — and the easiest to lose. Here is how the brands that hold price build the case, manage the relationship, and protect their architecture over time.",
    category: "Pricing Strategy",
    readTime: 8,
    publishedAt: "2025-01-20",
    tags: ["Pricing", "Premium", "Retail", "Margin"],
    content: `
<p>Pricing is the one commercial lever that affects every other metric simultaneously: your gross margin, your retailer relationship, your brand equity, and your consumer's perception of what your product is worth. Which is why the decision to discount — whether driven by retailer pressure, competitive anxiety, or short-term volume targets — is one of the most expensive decisions a CPG brand can make, even when the logic in the moment seems compelling.</p>

<p>Premium price points are won through consistent consumer experience and lost through inconsistent promotional behavior. The brands that hold price over time are not the ones with the most pricing power in the abstract — they're the ones with the most disciplined promotional calendars, the clearest retailer communication, and the strongest consumer pull to use as leverage.</p>

<h2>Why Retailers Push on Price (And What They're Actually Asking For)</h2>

<p>When a buyer tells you your product is "priced too high for the category" or "consumers won't pay that at this banner," they are usually communicating one of three things:</p>

<p><strong>They need a promotional mechanism.</strong> The buyer isn't necessarily asking you to change your everyday price — they want a promotional event they can use in their circular or loyalty app. In this case, the right response is a structured promotional calendar with defined depth-of-discount events, rather than a price reduction that permanently changes your architecture.</p>

<p><strong>They're testing your conviction.</strong> Buyers are professional negotiators. If you concede on price immediately when challenged, you've told the buyer that your pricing is negotiable, which means it will be negotiated every quarter for the life of the relationship. Brands that respond to pricing pressure with consumer data and category intelligence — rather than a concession — consistently hold better price architecture than brands that capitulate.</p>

<p><strong>The price genuinely isn't working.</strong> If velocity is consistently below category average in accounts where your price is significantly above competitive products, the buyer may be right. The diagnostic distinction between "consumers need time to discover and adopt" and "consumers have discovered the product and aren't buying at this price" is critical — and it requires honest velocity analysis, not just hope.</p>

<h2>Building the Premium Price Case</h2>

<p>A credible premium price case is built on three pillars:</p>

<p><strong>Ingredient or input cost differentiation.</strong> If your product uses a genuinely differentiated ingredient — organic, sustainably sourced, higher-potency, clinical-grade — and if that differentiation is visible and communicable on the package, you have a foundation for premium pricing that buyers can understand. The case breaks down when the product claims premium but the consumer can't see or feel the differentiation at shelf.</p>

<p><strong>Consumer willingness data.</strong> Consumer research that shows your target buyer's willingness to pay, their perception of fair price, and their comparison set is more convincing to a buyer than your own conviction about what your product is worth. If your DTC customers consistently pay full price and reorder at 35%+, that data point belongs in your retailer conversation.</p>

<p><strong>Competitive price gap analysis.</strong> Show the buyer the price ladder in the category and where your product sits relative to competitors. If you are priced above the category average, demonstrate the product attributes that justify the premium and show velocity data from accounts where the price gap exists and is working. Proof from existing accounts is more persuasive than theoretical price tolerance.</p>

<h2>Managing the Promotional Calendar to Protect Everyday Price</h2>

<p>The most common premium pricing mistake is running too many TPR events at too steep a discount. Consumers who regularly see your product at 20% off train themselves to wait for the sale. The everyday price becomes the aspirational price, and the promotional price becomes the reference price.</p>

<p>The promotional calendar disciplines that protect premium positioning:</p>

<ul>
<li>Limit TPR events to no more than 6–8 weeks per year, per account</li>
<li>Cap discount depth at 15–20% — deep enough to drive trial, shallow enough not to destroy the everyday price reference</li>
<li>Use feature and display events (end-cap, front-page) over pure price reduction events whenever possible</li>
<li>Never run everyday low pricing — even under pressure from Walmart or similar accounts — unless you are prepared to permanently reset your brand's price positioning across all channels</li>
</ul>

<blockquote>Premium pricing is not about what you believe your product is worth. It is about what your consumer has demonstrated they will pay, consistently, without a promotional incentive. Build that proof one market at a time, and your pricing architecture will be one of your most durable competitive advantages.</blockquote>
    `,
  },

  {
    slug: "challenger-brand-playbook",
    title: "The Challenger Brand Playbook: How Emerging CPG Brands Beat Entrenched Incumbents",
    excerpt: "The retailer wants proof of velocity. You need the retailer to build velocity. This paradox kills more emerging CPG brands than bad products. Here is how the challengers that make it break the cycle.",
    category: "Competitive Strategy",
    readTime: 8,
    publishedAt: "2025-02-01",
    tags: ["Challenger Brand", "Positioning", "Category Strategy", "Growth"],
    content: `
<p>The central challenge for any emerging CPG brand isn't product quality — it's the distribution paradox. To get into a major retailer, you need to show velocity data. To build velocity data, you need distribution. Every emerging brand that has made it to national distribution has found a way to break this cycle, usually through some combination of strategic channel sequencing, consumer community building, and buyer relationship investment that predates the formal pitch.</p>

<p>The incumbents — the brands that already own 60–80% of category shelf space in any given retailer — have structural advantages that cannot be overcome through product quality alone. They have long-standing buyer relationships, established promotional programs, strong turn data, and often exclusive placement agreements on the most valuable shelf positions. Challenging them on their terms is almost always a losing strategy.</p>

<p>The challenger brands that win change the terms.</p>

<h2>The Natural and Specialty Channel as Proof-of-Concept</h2>

<p>The strategic sequencing that has produced the most successful challenger brand stories in the last decade almost always runs through the natural and specialty channel first. Whole Foods, Sprouts, Natural Grocers, and independent natural retailers share two characteristics that make them ideal challenger incubators: they are willing to take early bets on emerging brands that fit their category narrative, and the consumer who shops these banners is an early adopter who will advocate for brands they love.</p>

<p>The velocity you build in natural and specialty — even at relatively low door counts — serves three purposes simultaneously:</p>

<p><strong>It generates the turn data you need for conventional grocery pitches.</strong> A buyer at Kroger or Albertsons who sees 12 units/week velocity in a comparable banner has the evidence base to rationalize the risk of a trial placement.</p>

<p><strong>It builds a brand community.</strong> The natural and specialty shopper is disproportionately likely to talk about brands they discover. Word-of-mouth and organic social from this channel consistently punches above its revenue weight for awareness building.</p>

<p><strong>It tells you what your product is.</strong> How a consumer discovers and reacts to a product in natural specialty — what they say in reviews, which variants they prefer, what language they use to describe it — is some of the most valuable product intelligence a brand can gather before investing in broader distribution.</p>

<h2>Reframing the Category Narrative</h2>

<p>Challengers that win category reviews rarely do so by proving they're better than the incumbent on the incumbent's terms. They win by reframing the category conversation around a consumer trend, a white space, or a shopper demographic that the incumbent is systematically underserving.</p>

<p>The questions that produce reframe opportunities:</p>

<ul>
<li>What demographic cohort is growing fastest in this category, and which brands are underserving them?</li>
<li>What functional or ingredient trend is reshaping consumer preference in this category, and which existing SKUs don't speak to it?</li>
<li>What occasion or use case is the existing shelf set ignoring entirely?</li>
</ul>

<p>Syndicated data from SPINS, Circana, or IRI can quantify these gaps in terms that buyers trust. A challenger brand that walks into a category review with evidence that a specific consumer segment is growing 24% year-over-year and that the existing shelf set has zero products positioned for that segment has changed the conversation from "why should I replace an existing SKU?" to "how much of this growth am I leaving on the table if I don't make room?"</p>

<h2>Building the Buyer Relationship Before the Pitch</h2>

<p>The category reviews that produce the best outcomes for challenger brands are the ones where the buyer already knows the brand's story before the formal meeting. The brands that win category reviews consistently are investing in buyer relationships 365 days a year — not just when a reset is approaching.</p>

<p>Practical relationship investment that doesn't require a formal pitch:</p>

<ul>
<li>Quarterly velocity update emails to buyers in target accounts: brief, data-driven, not a sales call</li>
<li>Trade show presence where buyers walk the floor (Expo West, NOSH, Fancy Food Show)</li>
<li>Category insight sharing: sending a buyer data about a consumer trend in their category, with no ask attached, builds the category-partner positioning faster than any pitch deck</li>
</ul>

<blockquote>The challenger brands that win don't beat the incumbent — they make the incumbent irrelevant by owning a consumer, a trend, or an occasion that the incumbent's brand architecture can't credibly reach. Find the place where the market is moving and the incumbent is anchored. That's where you build your case.</blockquote>
    `,
  },

  {
    slug: "regional-to-national-cpg",
    title: "From Regional to National: The GTM Operating Model for CPG Brands Crossing the $20M Threshold",
    excerpt: "The $20M plateau is real. The commercial model that built your regional success — founder-led sales, lean operations, opportunistic distribution — is structurally incapable of taking you national. Here is what has to change.",
    category: "Growth Strategy",
    readTime: 9,
    publishedAt: "2025-02-15",
    tags: ["National Expansion", "Scaling", "GTM", "Sales Infrastructure"],
    content: `
<p>The $20M plateau is one of the most predictable failure points in CPG brand scaling, and it's almost never about the product. Brands that reach $10–25M in revenue have already demonstrated that consumers want what they're selling. The ceiling they hit is organizational and operational — the commercial model that got them here is structurally incapable of taking them where they want to go.</p>

<p>The founder-led sales approach, the lean broker network, the opportunistic distribution strategy, the promotional calendar managed by a single marketing person — these are the appropriate structures for a $5M brand finding its feet. They are the wrong structures for a $30M brand trying to win a national grocery reset. The transition is not incremental. It requires deliberate system replacement, often while the existing system is still running.</p>

<h2>The Five Infrastructure Investments That Must Precede National Expansion</h2>

<p><strong>1. A dedicated VP of Sales with national retail experience.</strong> The most common mistake at this stage is promoting a strong regional sales rep into the VP role or hiring a VP Sales whose experience is primarily in smaller brands or non-food categories. National retail relationships — particularly with Kroger, Walmart, Target, and Costco — require a specific blend of buyer relationship history, category expertise, and negotiating experience that is difficult to develop without having held the chair. This is a hire worth paying for at market-rate compensation.</p>

<p><strong>2. A national distributor relationship at the right level.</strong> UNFI and KeHE both have national and regional tier programs. A brand at $15M with primarily regional UNFI distribution is not the same as a brand with national KeHE distribution at a priority service tier. Understanding the tier you're in, what it takes to move to the next tier, and how that tier affects buyer willingness to stock your product is foundational to any national expansion plan.</p>

<p><strong>3. A promotional management system.</strong> Managing trade spend through spreadsheets and individual account conversations works at $5M. At $30M, with promotional commitments across dozens of accounts and dozens of SKUs, it breaks down in ways that are financially painful — missed deductions claims, untracked promotional liabilities, promotional ROI that no one can calculate. An investment in a trade promotion management system (TPM) is not a luxury at this stage. It is a control system for a budget line that represents 15–25% of your gross revenue.</p>

<p><strong>4. A demand planning and supply chain capability.</strong> The velocity variance that comes with national distribution — a Costco road show that moves 50,000 units in six weeks, a Kroger feature that triples turns in a month — requires supply chain planning sophistication that most regional brands haven't needed. Stockouts at this scale don't just lose sales. They damage retailer relationships and velocity metrics in ways that persist for quarters. Demand planning capability, even in a lightweight form, is a prerequisite for national retailer conversations.</p>

<p><strong>5. A consumer marketing infrastructure.</strong> National retail presence without consumer pull behind it is a one-way ticket to poor velocity and a lost reset. The national expansion needs a consumer marketing program behind it — digital, in-market, and in-store — that drives trial in new markets as distribution opens. This is the most underfunded part of most national expansion plans and the most consequential when it's absent.</p>

<h2>Managing National Retailer Relationships at Scale</h2>

<p>National retail relationships — particularly at the top 10 grocery and mass accounts — have specific dynamics that regional relationships don't. Buyers operate on category planning calendars that are set 6–12 months in advance. Promotional commitments are made by account team, not by the brand's marketing calendar. Deductions disputes are managed by dedicated retail operations teams, not by the founder's assistant.</p>

<p>The brands that manage national retail relationships well share a common discipline: they treat each major account as a business-within-the-business, with a dedicated key account manager, a specific velocity target, a promotional plan locked by Q4 for the following year, and a quarterly business review that brings account data to the buyer proactively.</p>

<p>The brands that struggle treat national accounts as distribution wins rather than ongoing business partnerships. They celebrate getting onto the shelf and then manage reactively — responding to buyer requests, addressing deductions when they arrive, wondering why the velocity is flat.</p>

<h2>The 24-Month Expansion Roadmap</h2>

<p>Successful regional-to-national expansion rarely happens in a single reset cycle. The brands that execute it well use a phased approach:</p>

<p><strong>Months 1–6:</strong> Infrastructure build. Hire VP Sales, complete distributor network review, implement TPM system, design national consumer marketing program, finalize demand planning process.</p>

<p><strong>Months 7–12:</strong> Regional expansion in adjacent markets using current success as proof. Add 1–2 new regional grocery banners in markets adjacent to existing strong performance. Build velocity proof in new markets before pitching nationals.</p>

<p><strong>Months 13–18:</strong> First national retailer pitch cycle. Lead with the regional with the strongest buyer relationship. Support the placement with a dedicated consumer marketing investment in the retailer's trade area. Track velocity weekly. Report proactively.</p>

<p><strong>Months 19–24:</strong> Second national retailer using velocity data from first as proof. The category review conversation is dramatically easier with 12 months of national retail turn data than with regional data alone.</p>

<blockquote>The brands that make it from regional to national don't outspend the incumbents — they out-prepare them. They understand the buyer's business before they walk in the room. They have the infrastructure to execute what they promise. And they build the relationship long before the category review is on the calendar.</blockquote>
    `,
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getRelatedArticles(slug: string, count = 3): Article[] {
  const current = getArticleBySlug(slug);
  if (!current) return articles.slice(0, count);
  return articles
    .filter((a) => a.slug !== slug)
    .filter(
      (a) =>
        a.category === current.category ||
        a.tags.some((t) => current.tags.includes(t))
    )
    .slice(0, count);
}
