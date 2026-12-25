// All site content lives here. Facts last checked: 26 December 2026.
const CHECKED = "26 December 2026";

const GUIDES = [
  {
    id: "csrd", name: "CSRD", full: "Corporate Sustainability Reporting Directive", kind: "EU law",
    short: "Very large companies must publish a yearly report on how they affect people and the planet, and how sustainability issues affect their finances.",
    who: [
      "EU companies and groups with more than 1,000 employees on average and more than €450 million in net turnover. Both must be true.",
      "Some non-EU groups with more than €450 million of turnover in the EU, if they also have an EU subsidiary or branch with more than €200 million.",
      "Listed small and medium-sized companies are no longer covered."
    ],
    does: [
      "Work out which sustainability topics matter, using a double materiality assessment.",
      "Report on those topics using the shared rulebook, the ESRS.",
      "Put the results in the management report.",
      "Have an independent assurer check it, at the “limited assurance” level."
    ],
    dates: [
      ["18 Mar 2026", "The “Omnibus I” changes took effect, cutting the number of companies covered."],
      ["1 Jan 2027", "The new size limits apply to financial years starting from this date."],
      ["19 Mar 2027", "Deadline for EU countries to write the changes into national law."]
    ],
    note: "Companies already reporting that fall below the new limits may be exempted for 2025 and 2026, but each country decides.",
    links: [["Omnibus I, Directive (EU) 2026/470", "https://eur-lex.europa.eu/eli/dir/2026/470/oj/eng"], ["Original CSRD, Directive (EU) 2022/2464", "https://eur-lex.europa.eu/eli/dir/2022/2464/oj/eng"]]
  },
  {
    id: "sbti", name: "SBTi", full: "Science Based Targets initiative", kind: "Voluntary",
    short: "A charity that sets the standard for company climate targets. Its validation arm checks whether your target is in line with climate science.",
    who: [
      "Any company that chooses to join. It is not a law, and nobody is fined for staying out.",
      "Small and medium-sized companies have a simpler route.",
      "Suppliers are often asked to set a target by large customers that have their own."
    ],
    does: [
      "Measure your emissions across Scopes 1, 2 and 3.",
      "Set a near-term target covering 5 to 10 years. You can also set a net-zero target for 2050 or earlier.",
      "Submit it for validation. You can make a public commitment first, which gives you 24 months to submit.",
      "Announce the target within 6 months of approval, then report progress."
    ],
    dates: [
      ["11 Jun 2026", "Version 2 of the Corporate Net-Zero Standard was published."],
      ["1 Feb 2027", "Validation under Version 2 opens. Version 1.3 can still be used."],
      ["1 Feb 2028", "Version 2 becomes mandatory for every new submission."]
    ],
    note: "An SBTi target does not make you CSRD compliant, but the emissions data and target can feed into the climate part of a CSRD report.",
    links: [["How to set a target", "https://sciencebasedtargets.org/how-to-set-science-based-targets"], ["Corporate Net-Zero Standard Version 2", "https://sciencebasedtargets.org/corporate-net-zero-standard-v2"]]
  },
  {
    id: "esrs", name: "ESRS", full: "European Sustainability Reporting Standards", kind: "EU law",
    short: "The rulebook for a CSRD report. CSRD says you must report; ESRS says what to write.",
    who: ["Every company that has to report under CSRD.", "Smaller companies can use a lighter voluntary standard instead."],
    does: [
      "Follow two general standards that apply across all topics.",
      "Then report on the topics that are material to you: climate, pollution, water, biodiversity, circular economy, own workforce, workers in the value chain, communities, consumers, and business conduct."
    ],
    dates: [
      ["3 Jul 2026", "The Commission adopted a simplified version with fewer datapoints."],
      ["10 Nov 2026", "The simplified version entered into force."],
      ["1 Jan 2027", "It is mandatory for financial years starting from this date. Companies already reporting could use it early for 2026."]
    ],
    note: "",
    links: [["Simplified ESRS, Regulation (EU) 2026/1563", "https://eur-lex.europa.eu/eli/reg_del/2026/1563/oj/eng"]]
  },
  {
    id: "taxonomy", name: "EU Taxonomy", full: "EU Taxonomy Regulation", kind: "EU law",
    short: "A shared dictionary of which business activities count as environmentally sustainable, so “green” means the same thing to everyone.",
    who: ["Companies that must report under CSRD.", "Financial firms that offer or invest in products described as sustainable."],
    does: [
      "Find which of your activities are on the list (“eligible”).",
      "Check which meet the detailed criteria (“aligned”): they help one environmental goal, do no significant harm to the others and respect basic human and labour rights.",
      "Report the share of turnover, investment and running costs involved."
    ],
    dates: [["28 Jan 2026", "Simplified reporting templates took effect, applying from financial year 2025."]],
    note: "The Taxonomy does not ban activities that are not aligned. It only asks for transparency.",
    links: [["Taxonomy Regulation (EU) 2020/852", "https://eur-lex.europa.eu/eli/reg/2020/852/oj/eng"]]
  },
  {
    id: "csddd", name: "CSDDD", full: "Corporate Sustainability Due Diligence Directive", kind: "EU law",
    short: "The largest companies must look for human rights and environmental harm in their operations and supply chains, and act on it. CSRD is about reporting; this is about doing.",
    who: ["EU companies with more than 5,000 employees and more than €1.5 billion in worldwide net turnover.", "Non-EU companies with more than €1.5 billion of net turnover in the EU.", "Certain franchise and licensing groups have separate limits."],
    does: ["Identify actual and possible harm.", "Prevent it, reduce it or put it right.", "Give people a way to raise complaints.", "Check that the measures are working."],
    dates: [["26 Jul 2028", "Deadline for EU countries to write it into national law."], ["26 Jul 2029", "Companies must start to comply."]],
    note: "The 2026 changes removed the duty to adopt a climate transition plan under this law. Maximum fines are set at 3% of worldwide net turnover.",
    links: [["Omnibus I, Directive (EU) 2026/470", "https://eur-lex.europa.eu/eli/dir/2026/470/oj/eng"], ["Original CSDDD, Directive (EU) 2024/1760", "https://eur-lex.europa.eu/eli/dir/2024/1760/oj/eng"]]
  }
];

// term, group, plain meaning, everyday example, other spellings to detect
const TERMS = [
  ["CSRD", "Rules", "The EU law that makes very large companies publish a sustainability report.", "Like annual accounts, but covering people and planet.", ["Corporate Sustainability Reporting Directive"]],
  ["ESRS", "Rules", "The detailed rulebook for what goes into a CSRD report.", "CSRD is the exam. ESRS is the list of questions.", ["European Sustainability Reporting Standards"]],
  ["CSDDD", "Rules", "The EU law that makes the largest companies find and fix harm in their supply chains.", "A clothing group checking for forced labour at its fabric suppliers.", ["CS3D", "Corporate Sustainability Due Diligence Directive"]],
  ["EU Taxonomy", "Rules", "The EU's official list of which activities count as environmentally sustainable.", "A shared dictionary, so two companies can't use “green” to mean different things.", ["Taxonomy Regulation"]],
  ["SBTi", "Rules", "A voluntary scheme that checks whether a company's climate target matches the science.", "An outside examiner marking your climate goal.", ["Science Based Targets initiative"]],
  ["VSME", "Rules", "A lighter, voluntary reporting standard for smaller companies.", "One short form to give every customer who asks for your data.", ["voluntary standard"]],
  ["Omnibus", "Rules", "An EU law that changes several others at once. Here, the 2026 package that cut back CSRD and CSDDD.", "One bill that edits several rulebooks.", ["Omnibus I"]],
  ["GHG Protocol", "Rules", "The most widely used method for counting greenhouse gas emissions.", "The accounting rules for carbon.", ["Greenhouse Gas Protocol"]],
  ["Double materiality", "Reporting", "Looking at a topic both ways: how you affect the world, and how the world affects your finances.", "A drinks maker drains a local river (its impact), and drought raises its costs (its risk).", ["double materiality assessment"]],
  ["Impact materiality", "Reporting", "Whether the company has a significant effect on people or the environment.", "A factory polluting a nearby stream.", []],
  ["Financial materiality", "Reporting", "Whether a sustainability issue could significantly affect the company's money.", "Floods that could close your main warehouse.", []],
  ["Material", "Reporting", "Important enough that it has to be reported.", "Water use matters for a brewery, less so for a small law firm.", ["materiality"]],
  ["Impacts, risks and opportunities", "Reporting", "The effects you have, what could go wrong and what could go right.", "Emissions, a carbon tax, and demand for cleaner products.", ["IRO"]],
  ["Limited assurance", "Reporting", "A lighter independent check: “we found nothing that looks wrong”.", "A quick car inspection, not a full engine strip-down.", ["limited assurance engagement"]],
  ["Reasonable assurance", "Reporting", "A deeper independent check, similar to a financial audit.", "The full engine strip-down.", []],
  ["Disclosure requirement", "Reporting", "A specific piece of information you must publish.", "One question on the form.", []],
  ["Datapoint", "Reporting", "A single fact or number in a report.", "“Total energy used: 1,200 MWh.”", ["data point"]],
  ["Management report", "Reporting", "The part of the annual report where directors explain how the business is doing.", "The story that goes with the numbers.", []],
  ["Stakeholders", "Reporting", "Anyone affected by the company or who uses its reports.", "Workers, neighbours, customers and investors.", ["affected stakeholder"]],
  ["Transition plan", "Climate", "A company's plan for moving to a low-carbon economy.", "Steps, dates and budget for replacing gas boilers.", ["climate transition plan"]],
  ["Greenhouse gas emissions", "Climate", "Gases released into the air that heat the planet, such as carbon dioxide and methane.", "Exhaust from a delivery van.", ["GHG emissions", "greenhouse gas", "GHG"]],
  ["Scope 1", "Climate", "Emissions from things you own or control directly.", "Fuel burned in your own vans.", ["direct emissions"]],
  ["Scope 2", "Climate", "Emissions from making the energy you buy.", "The power station behind your office lights.", []],
  ["Scope 3", "Climate", "All other emissions linked to your business, from suppliers to customers.", "Making the laptops you buy, and staff flights.", []],
  ["Net zero", "Climate", "Cutting emissions as far as possible, then removing the small amount left.", "Turn off the tap first, then mop up the drips.", ["net-zero emissions"]],
  ["Science-based target", "Climate", "An emissions goal set at the pace climate science says is needed.", "Cutting Scope 1 and 2 emissions 42% by 2030.", []],
  ["Near-term target", "Climate", "A climate goal for the next 5 to 10 years.", "The next milestone, not the finish line.", []],
  ["Long-term target", "Climate", "A climate goal for reaching net-zero levels by 2050 at the latest.", "The finish line.", []],
  ["Base year", "Climate", "The starting year that later progress is measured against.", "Your weight on day one of a diet.", ["baseline year"]],
  ["Residual emissions", "Climate", "The emissions left after every feasible cut.", "The last drips you can't stop.", []],
  ["Neutralisation", "Climate", "Permanently removing carbon to balance the emissions you can't cut.", "Capturing carbon and storing it underground.", ["neutralization", "neutralise", "neutralize"]],
  ["Carbon offset", "Climate", "Paying for emission cuts elsewhere to make up for your own.", "Funding clean cookstoves in another country.", ["carbon credit"]],
  ["Decarbonisation", "Climate", "Reducing the carbon emissions of a business or activity.", "Switching from gas heating to heat pumps.", ["decarbonization"]],
  ["CO2 equivalent", "Climate", "One unit for all greenhouse gases, based on how much each one warms the planet.", "Like converting every currency into euros.", ["CO2e", "tCO2e", "CO2eq", "CO₂e", "tCO₂e"]],
  ["Climate change mitigation", "Climate", "Slowing climate change by cutting emissions.", "Installing solar panels.", []],
  ["Climate change adaptation", "Climate", "Preparing for the effects of climate change.", "Building flood barriers.", []],
  ["Taxonomy-aligned", "Climate", "Meets every EU test for being environmentally sustainable.", "On the list, and passed the exam.", ["taxonomy alignment"]],
  ["Taxonomy-eligible", "Climate", "On the EU's list of activities, but not yet proven to meet the tests.", "Entered for the exam, no result yet.", ["taxonomy eligibility"]],
  ["Do no significant harm", "Climate", "Helping one environmental goal must not seriously damage another.", "A hydro plant that saves carbon but destroys a river fails.", ["DNSH"]],
  ["Value chain", "Business", "Everything involved in a product's life, from raw materials to disposal.", "Cotton farm, factory, shop, wearer, recycling bin.", ["chain of activities", "supply chain"]],
  ["Upstream", "Business", "What happens before the product reaches you.", "Your suppliers, and their suppliers.", []],
  ["Downstream", "Business", "What happens after the product leaves you.", "Delivery, use and disposal.", []],
  ["Due diligence", "Business", "Actively checking for problems and dealing with them.", "Surveying a house before you buy it.", []],
  ["Adverse impact", "Business", "Harm to people or the environment.", "Unsafe working conditions at a supplier.", []],
  ["Greenwashing", "Business", "Making something sound greener than it is.", "“Eco-friendly” on a label with nothing to back it up.", []],
  ["Circular economy", "Business", "Keeping materials in use instead of throwing them away.", "Refilling, repairing and recycling.", []],
  ["Biodiversity", "Business", "The variety of living things in a place.", "Bees, birds, plants and soil life on a farm.", ["ecosystems"]],
  ["Governance", "Business", "How a company is run and who is accountable.", "Who on the board owns the climate target.", []],
  ["Remediation", "Business", "Putting right harm that has been done.", "Paying back wages to underpaid workers.", []],
  ["CapEx", "Business", "Money spent on long-lasting things.", "Buying a new machine.", ["capital expenditure"]],
  ["OpEx", "Business", "Day-to-day running costs.", "Repairing that machine.", ["operating expenditure"]],
  ["Net turnover", "Business", "Income from sales, after discounts and sales taxes.", "What customers actually paid you, minus VAT.", []],
  ["Undertaking", "Legal words", "A company or business.", "Where the law says “undertaking”, read “company”.", ["parent undertaking"]],
  ["Third country", "Legal words", "Any country outside the EU.", "India, the US or the UK.", ["third countries"]],
  ["Transposition", "Legal words", "Turning an EU directive into a country's own law.", "Translating an EU instruction into French or German law.", ["transpose", "transposed"]],
  ["Directive", "Legal words", "An EU law that sets a goal and lets each country write its own rules to reach it.", "“Everyone must be home by ten. You choose the route.”", []],
  ["Delegated act", "Legal words", "Detailed rules the European Commission adds to an existing law.", "The instruction manual that comes after the law.", ["delegated regulation"]],
  ["Shall", "Legal words", "Must. It is not optional.", "“Shall disclose” means “has to publish”.", []],
  ["Pursuant to", "Legal words", "Under, or because of.", "“Pursuant to Article 5” means “under Article 5”.", ["in accordance with"]],
  ["Without prejudice to", "Legal words", "This doesn't change or override the thing mentioned.", "“That other rule still applies.”", []],
  ["Notwithstanding", "Legal words", "Despite.", "“This applies even if another rule says otherwise.”", []],
  ["By way of derogation", "Legal words", "As an exception to the usual rule.", "“Normally yes, but not in this case.”", ["derogation"]]
].map(([term, group, plain, example, aliases]) => ({ term, group, plain, example, aliases }));

const SAMPLES = {
  "Reporting": "The undertaking shall disclose its material impacts, risks and opportunities, as identified through its double materiality assessment, including those connected with its upstream and downstream value chain.",
  "Climate targets": "The company shall set a near-term target covering Scope 1 and Scope 2, measured against its base year in tCO2e. To claim net zero, residual emissions must be addressed through neutralisation.",
  "Legal wording": "By way of derogation, and without prejudice to national law, a parent undertaking established in a third country may publish its report pursuant to this Directive, accompanied by a limited assurance opinion."
};
