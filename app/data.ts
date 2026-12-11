export type Agent = { code: string; name: string; job: string; metric: string; unit: string };
export type Dept = { id: string; name: string; color: string; blurb: string; agents: Agent[] };

export const DEPTS: Dept[] = [
  {
    id: "acquisitions",
    name: "Acquisitions",
    color: "#111111",
    blurb: "Finds the deals, works them up and keeps a seller lead from going cold.",
    agents: [
      { code: "Leak", name: "Lead Leak Fix", job: "Answers every seller lead in under a minute, follows up for weeks and books the call.", metric: "text · email · calls", unit: "" },
      { code: "Broker", name: "Deal Flow", job: "Works broker and listing-agent inboxes, logs every deal sent and asks for the T-12.", metric: "broker inboxes", unit: "" },
      { code: "Radar", name: "Distress Radar", job: "Watches county records for liens, probate, code violations and pre-foreclosures.", metric: "county records", unit: "" },
      { code: "Comp", name: "Underwriter", job: "Pulls comps and rents, then builds a first-pass model you can check in minutes.", metric: "comps · rents · model", unit: "" },
      { code: "DD", name: "Due Diligence", job: "Runs the checklist, chases missing documents and flags what looks off.", metric: "document checklist", unit: "" },
    ],
  },
  {
    id: "operations",
    name: "Operations",
    color: "#2E2E2E",
    blurb: "Keeps residents answered, units turned and rent coming in on time.",
    agents: [
      { code: "Desk", name: "Resident Desk", job: "Answers residents by text, email and phone at any hour, in plain language.", metric: "text · email · phone", unit: "" },
      { code: "Wrench", name: "Maintenance", job: "Triages requests, dispatches vendors, confirms the fix and closes the ticket.", metric: "vendors · tickets", unit: "" },
      { code: "Rent", name: "Rent Follow-up", job: "Sends reminders, logs promises to pay and escalates late rent on your rules.", metric: "reminders · promises", unit: "" },
      { code: "Turn", name: "Turnover", job: "Schedules move-out inspections, cleaners and paint so units relist fast.", metric: "inspections · cleaners", unit: "" },
      { code: "Tax", name: "Tax Watch", job: "Tracks assessments, spots over-valuations and prepares the appeal packet.", metric: "assessments · appeals", unit: "" },
    ],
  },
  {
    id: "back-office",
    name: "Back office",
    color: "#454545",
    blurb: "Closes the books, checks your managers and never misses a deadline.",
    agents: [
      { code: "Ledger", name: "Bookkeeper", job: "Codes bills, matches receipts and keeps the books ready for your CPA.", metric: "bills · receipts", unit: "" },
      { code: "Report", name: "Asset Reports", job: "Writes the monthly asset-management report for every property.", metric: "monthly report", unit: "" },
      { code: "Audit", name: "PM Oversight", job: "Checks third-party managers against their own reports and your agreement.", metric: "PM statements", unit: "" },
      { code: "Lease", name: "Lease & Compliance", job: "Tracks renewals, notices, inspections and licence deadlines.", metric: "renewals · notices", unit: "" },
      { code: "Cover", name: "Insurance & Expense", job: "Watches premiums, renewals and spend creep across the portfolio.", metric: "premiums · spend", unit: "" },
    ],
  },
  {
    id: "capital",
    name: "Capital & investors",
    color: "#575757",
    blurb: "Keeps your LPs informed and your lenders a step behind you, not ahead.",
    agents: [
      { code: "LP", name: "Investor Updates", job: "Drafts quarterly updates and distribution notices from your real numbers.", metric: "quarterly updates", unit: "" },
      { code: "Packet", name: "Lender Packets", job: "Assembles rent rolls, T-12s and PFS into a clean lender package.", metric: "rent roll · T-12", unit: "" },
      { code: "Refi", name: "Maturity Tracker", job: "Tracks every loan maturity and rate reset and starts the refi early.", metric: "maturities · resets", unit: "" },
    ],
  },
  {
    id: "lending",
    name: "Lending",
    color: "#686868",
    blurb: "For private lenders: intake, servicing and draws without the spreadsheet.",
    agents: [
      { code: "Loan", name: "Loan Desk", job: "Takes in applications, collects documents and services the loan after close.", metric: "intake · servicing", unit: "" },
      { code: "Draw", name: "Draw Tracker", job: "Logs rehab draw requests, checks them against budget and photos.", metric: "draws · budget", unit: "" },
    ],
  },
  {
    id: "brain",
    name: "The Brain",
    color: "#0A0A0A",
    blurb: "One agent over the whole portfolio that tells you what needs you this week.",
    agents: [
      { code: "Brain", name: "The Brain", job: "Reads what every other agent did and sends you a short list: what needs you, and why.", metric: "weekly brief", unit: "" },
    ],
  },
];

export const ALL_AGENTS = DEPTS.flatMap((d) => d.agents.map((a) => ({ ...a, color: d.color, dept: d.name })));

export const CREW_NAMES = ["Leak", "Desk", "Ledger", "Rent", "Radar", "LP", "Comp", "Draw", "Wrench", "Tax", "Brain", "Report"];

export const FAQ = [
  {
    q: "Do you take a cut of my commission?",
    a: "No. You pay a flat price per meeting, always. We never share in a commission.",
  },
  {
    q: "Who is contacting the owners?",
    a: "Trained schedulers using scripts you approve, plus personalized email and LinkedIn. They only book the meeting. They never discuss price, value or terms. That conversation is yours.",
  },
  {
    q: "How does the guarantee work?",
    a: "You buy a block of meetings and we agree on your criteria up front. Every meeting in the block we don't deliver by the deadline is refunded. No-shows don't count and get replaced. You approve the list and scripts, take the meetings we book and tell us how each one went. Full terms are in your agreement.",
  },
  {
    q: "Will this hurt my reputation?",
    a: "You approve every script before anything goes out. Outreach runs at a measured pace, opt-outs are honored immediately and do-not-call lists are respected.",
  },
  {
    q: "How fast does it start?",
    a: "Your owner list and outreach go live within 14 days of kickoff.",
  },
  {
    q: "What if an owner isn't ready yet?",
    a: "On Market Owner and above, we keep following up with them for 12 months, so you're the first call when they are.",
  },
];

export const CONTACT = {
  email: "kishanramnath@rkv-consulting.com",
  phone: "(484) 432-2066",
  tel: "+14844322066",
  // Booking page (Cal.com).
  calendly: "https://cal.com/rkvconsulting/audit",
  legalName: "RKV Consulting LLC",
  address: "Phoenix, Arizona",
};

export const bookHref = () =>
  CONTACT.calendly || `mailto:${CONTACT.email}?subject=${encodeURIComponent("Free owner list request")}`;
