export type DemoModeKey = "retail" | "distribution" | "hospitality" | "construction";

export interface BiActionItem {
  id: string;
  severity: "critical" | "warning" | "attention";
  count: number;
  label: string;
  detail: string;
  recommendedAction: string;
  impactValue: string;
}

export interface BiBranchRow {
  name: string;
  revenue: string;
  margin: string;
  status: "Optimal" | "Watch" | "Action";
  fulfillment: number;
}

export interface BiTransaction {
  id: string;
  time: string;
  entity: string;
  type: string;
  amount: string;
  status: "Settled" | "Pending" | "Flagged";
}

export interface BiModeDataset {
  key: DemoModeKey;
  label: string;
  subtitle: string;
  kpis: {
    revenue: string;
    revenueDelta: string;
    grossProfit: string;
    marginPct: string;
    cashCollected: string;
    cashRatio: string;
    outstanding: string;
    overdueCount: string;
  };
  inventoryHealth: {
    healthyPct: number;
    lowStockCount: number;
    overstockPct: number;
    deadStockValue: string;
  };
  chartData: Array<{
    hour: string;
    revenue: number;
    profit: number;
  }>;
  branches: BiBranchRow[];
  transactions: BiTransaction[];
  actionCentre: BiActionItem[];
}

export const biDemoDatasets: Record<DemoModeKey, BiModeDataset> = {
  retail: {
    key: "retail",
    label: "Retail",
    subtitle: "Multi-branch supermarket & modern retail chain command view",
    kpis: {
      revenue: "Rs. 842,500",
      revenueDelta: "+14.2% vs 7-day avg",
      grossProfit: "Rs. 186,400",
      marginPct: "22.1% net margin",
      cashCollected: "Rs. 624,800",
      cashRatio: "74.2% instant settlement",
      outstanding: "Rs. 486,000",
      overdueCount: "18 accounts overdue",
    },
    inventoryHealth: {
      healthyPct: 86,
      lowStockCount: 12,
      overstockPct: 9,
      deadStockValue: "Rs. 142,000",
    },
    chartData: [
      { hour: "08:00", revenue: 64000, profit: 14200 },
      { hour: "10:00", revenue: 118000, profit: 26100 },
      { hour: "12:00", revenue: 162000, profit: 35800 },
      { hour: "14:00", revenue: 149000, profit: 32900 },
      { hour: "16:00", revenue: 194500, profit: 43100 },
      { hour: "18:00", revenue: 155000, profit: 34300 },
    ],
    branches: [
      { name: "Colombo 03 — Flagship", revenue: "Rs. 364,200", margin: "23.4%", status: "Optimal", fulfillment: 96 },
      { name: "Kandy City Hub", revenue: "Rs. 248,900", margin: "21.8%", status: "Optimal", fulfillment: 92 },
      { name: "Galle Fort Outlet", revenue: "Rs. 142,100", margin: "20.2%", status: "Watch", fulfillment: 84 },
      { name: "Negombo Express", revenue: "Rs. 87,300", margin: "19.5%", status: "Action", fulfillment: 78 },
    ],
    transactions: [
      { id: "INV-9482", time: "15:42", entity: "Counter 02 · Colombo 03", type: "Card Settlement", amount: "Rs. 18,450", status: "Settled" },
      { id: "CR-4109", time: "15:31", entity: "Lanka Corporate Pantry", type: "Credit Invoice (15d)", amount: "Rs. 64,200", status: "Pending" },
      { id: "ADJ-104", time: "15:18", entity: "Negombo Express · Shift B", type: "Override Discount 12%", amount: "Rs. 11,800", status: "Flagged" },
      { id: "INV-9479", time: "14:55", entity: "Counter 01 · Kandy Hub", type: "Cash Sale", amount: "Rs. 9,320", status: "Settled" },
    ],
    actionCentre: [
      {
        id: "low-stock",
        severity: "critical",
        count: 12,
        label: "12 products below minimum stock",
        detail: "Fast-moving beverages, dairy & personal care SKUs at Colombo 03 & Kandy Hub have under 36 hours of cover.",
        recommendedAction: "Auto-generate consolidated PO #PO-2026-881 to primary distributors",
        impactValue: "Protects ~Rs. 195,000 daily turnover",
      },
      {
        id: "overdue",
        severity: "warning",
        count: 18,
        label: "18 overdue customer payments",
        detail: "Corporate credit accounts past 30-day terms totalling Rs. 486,000 across 4 branches.",
        recommendedAction: "Trigger automated WhatsApp statement reminders & freeze new credit orders",
        impactValue: "Rs. 486,000 recoverable cash",
      },
      {
        id: "approvals",
        severity: "attention",
        count: 4,
        label: "4 purchase requests awaiting approval",
        detail: "Seasonal replenishment requests submitted by Branch Managers awaiting Director sign-off.",
        recommendedAction: "Review line-item margin checks and approve in Digital Approval Center",
        impactValue: "Rs. 312,000 committed spend",
      },
      {
        id: "discrepancies",
        severity: "critical",
        count: 3,
        label: "3 inventory discrepancies",
        detail: "Cycle count variance detected between POS deductions and shelf counts in Negombo Express.",
        recommendedAction: "Lock SKU adjustment & trigger Loss Prevention audit replay",
        impactValue: "Rs. 28,400 variance under review",
      },
      {
        id: "deliveries",
        severity: "warning",
        count: 2,
        label: "2 deliveries requiring confirmation",
        detail: "Central warehouse transfer manifests #TRF-409 & #TRF-411 arrived at Galle & Kandy awaiting GRN scan.",
        recommendedAction: "Confirm goods received to release stock to active POS counters",
        impactValue: "Rs. 164,000 stock in transit",
      },
    ],
  },
  distribution: {
    key: "distribution",
    label: "Distribution",
    subtitle: "Island-wide wholesale, dealer credit & van fleet operations",
    kpis: {
      revenue: "Rs. 2,140,000",
      revenueDelta: "+9.8% route volume",
      grossProfit: "Rs. 385,200",
      marginPct: "18.0% wholesale margin",
      cashCollected: "Rs. 1,420,000",
      cashRatio: "66.3% cash & cheque",
      outstanding: "Rs. 1,980,000",
      overdueCount: "11 dealers > 45 days",
    },
    inventoryHealth: {
      healthyPct: 91,
      lowStockCount: 8,
      overstockPct: 6,
      deadStockValue: "Rs. 210,000",
    },
    chartData: [
      { hour: "07:00", revenue: 280000, profit: 50400 },
      { hour: "09:00", revenue: 420000, profit: 75600 },
      { hour: "11:00", revenue: 510000, profit: 91800 },
      { hour: "13:00", revenue: 390000, profit: 70200 },
      { hour: "15:00", revenue: 340000, profit: 61200 },
      { hour: "17:00", revenue: 200000, profit: 36000 },
    ],
    branches: [
      { name: "Western Route Fleet (4 Vans)", revenue: "Rs. 920,000", margin: "18.4%", status: "Optimal", fulfillment: 98 },
      { name: "Central & Sabaragamuwa", revenue: "Rs. 580,000", margin: "17.9%", status: "Optimal", fulfillment: 94 },
      { name: "Southern Coastal Dealers", revenue: "Rs. 410,000", margin: "17.2%", status: "Watch", fulfillment: 87 },
      { name: "North-Western Depot", revenue: "Rs. 230,000", margin: "16.8%", status: "Action", fulfillment: 81 },
    ],
    transactions: [
      { id: "VAN-2041", time: "15:20", entity: "Samanala Traders · Kurunegala", type: "Cheque Collection", amount: "Rs. 185,000", status: "Settled" },
      { id: "ORD-8820", time: "14:48", entity: "Metro Supermart Group", type: "Dealer Tier A Invoice", amount: "Rs. 312,000", status: "Pending" },
      { id: "CLM-118", time: "14:15", entity: "Van 03 · Southern Route", type: "Damaged Return Claim", amount: "Rs. 14,600", status: "Flagged" },
      { id: "VAN-2038", time: "13:30", entity: "Ruhunu Hardware & Stores", type: "Cash on Delivery", amount: "Rs. 94,500", status: "Settled" },
    ],
    actionCentre: [
      {
        id: "credit-lock",
        severity: "critical",
        count: 6,
        label: "6 dealer orders blocked by credit limit",
        detail: "Dealers exceeded 45-day aging ceiling while attempting new dispatch bookings.",
        recommendedAction: "Require 50% overdue cheque clearance before releasing dispatch",
        impactValue: "Rs. 640,000 credit risk contained",
      },
      {
        id: "van-recon",
        severity: "warning",
        count: 3,
        label: "3 van routes pending end-of-day reconciliation",
        detail: "Loading sheet stock vs invoiced quantities & collected cash awaiting depot sign-off.",
        recommendedAction: "Verify return stock check-in and post cash deposit slips",
        impactValue: "Rs. 412,000 field settlement",
      },
      {
        id: "low-stock",
        severity: "attention",
        count: 8,
        label: "8 warehouse SKUs approaching reorder point",
        detail: "High-velocity import cartons below 7-day buffer across Peliyagoda hub.",
        recommendedAction: "Issue supplier release orders from bonded warehouse",
        impactValue: "Prevents dealer backorders",
      },
    ],
  },
  hospitality: {
    key: "hospitality",
    label: "Hospitality",
    subtitle: "Boutique hotel, dining, room billing & F&B cost control",
    kpis: {
      revenue: "Rs. 1,285,000",
      revenueDelta: "84% occupancy · ADR Rs. 42,500",
      grossProfit: "Rs. 591,100",
      marginPct: "46.0% blended GOP",
      cashCollected: "Rs. 980,400",
      cashRatio: "76.3% card & corporate",
      outstanding: "Rs. 304,600",
      overdueCount: "5 travel agency folios",
    },
    inventoryHealth: {
      healthyPct: 88,
      lowStockCount: 9,
      overstockPct: 5,
      deadStockValue: "Rs. 38,000",
    },
    chartData: [
      { hour: "08:00", revenue: 165000, profit: 78000 },
      { hour: "11:00", revenue: 190000, profit: 89000 },
      { hour: "14:00", revenue: 245000, profit: 112000 },
      { hour: "17:00", revenue: 210000, profit: 96000 },
      { hour: "20:00", revenue: 325000, profit: 148000 },
      { hour: "22:00", revenue: 150000, profit: 68100 },
    ],
    branches: [
      { name: "Main Wing & Suites (34 Keys)", revenue: "Rs. 710,000", margin: "54.2%", status: "Optimal", fulfillment: 95 },
      { name: "Signature Coastal Dining", revenue: "Rs. 365,000", margin: "38.5%", status: "Optimal", fulfillment: 91 },
      { name: "Banquet & Events Pavilion", revenue: "Rs. 142,000", margin: "41.0%", status: "Watch", fulfillment: 88 },
      { name: "Poolside Bar & Lounge", revenue: "Rs. 68,000", margin: "49.1%", status: "Action", fulfillment: 82 },
    ],
    transactions: [
      { id: "FOL-3190", time: "15:50", entity: "Suite 204 · Check-out", type: "Visa Multi-currency", amount: "Rs. 148,000", status: "Settled" },
      { id: "KOT-7741", time: "15:24", entity: "Table 08 · Coastal Dining", type: "Room Charge Transfer", amount: "Rs. 24,800", status: "Settled" },
      { id: "BAR-219", time: "14:50", entity: "Poolside Bar · Pour Audit", type: "Recipe Variance Alert", amount: "Rs. 6,400", status: "Flagged" },
      { id: "EVT-104", time: "13:10", entity: "Ceylon Tech Summit", type: "Corporate Folio (14d)", amount: "Rs. 210,000", status: "Pending" },
    ],
    actionCentre: [
      {
        id: "perishables",
        severity: "critical",
        count: 9,
        label: "9 kitchen & bar items below par level",
        detail: "Seafood cold-chain & beverage stock below evening service minimum.",
        recommendedAction: "Approve express market requisition for 06:00 AM kitchen delivery",
        impactValue: "Protects evening dining covers",
      },
      {
        id: "agency-folios",
        severity: "warning",
        count: 5,
        label: "5 tour operator folios awaiting settlement",
        detail: "Invoiced group bookings past agreed 14-day settlement schedule.",
        recommendedAction: "Dispatch automated folio summary with signed voucher attachments",
        impactValue: "Rs. 304,600 receivables",
      },
      {
        id: "pour-variance",
        severity: "attention",
        count: 2,
        label: "2 bar recipe variance flags",
        detail: "Beverage depletion exceeded POS KOT volume by 6.4% on night shift.",
        recommendedAction: "Review bottle-weight log & voided KOT audit trail",
        impactValue: "Controls F&B cost ratio",
      },
    ],
  },
  construction: {
    key: "construction",
    label: "Construction",
    subtitle: "Multi-site project costing, BOQ tracking & material procurement",
    kpis: {
      revenue: "Rs. 3,450,000",
      revenueDelta: "94.2% BOQ budget adherence",
      grossProfit: "Rs. 621,000",
      marginPct: "18.0% certified margin",
      cashCollected: "Rs. 2,180,000",
      cashRatio: "63.2% stage billing",
      outstanding: "Rs. 1,270,000",
      overdueCount: "3 interim certificates",
    },
    inventoryHealth: {
      healthyPct: 84,
      lowStockCount: 7,
      overstockPct: 11,
      deadStockValue: "Rs. 95,000",
    },
    chartData: [
      { hour: "Site A", revenue: 1180000, profit: 212400 },
      { hour: "Site B", revenue: 890000, profit: 160200 },
      { hour: "Site C", revenue: 740000, profit: 133200 },
      { hour: "Site D", revenue: 640000, profit: 115200 },
    ],
    branches: [
      { name: "Rajagiriya Commercial Tower", revenue: "Rs. 1,420,000", margin: "19.1%", status: "Optimal", fulfillment: 94 },
      { name: "Galle Logistics Warehouse", revenue: "Rs. 980,000", margin: "17.8%", status: "Optimal", fulfillment: 90 },
      { name: "Kandy Mixed Development", revenue: "Rs. 640,000", margin: "16.4%", status: "Watch", fulfillment: 82 },
      { name: "Central Plant & Equipment Yard", revenue: "Rs. 410,000", margin: "18.0%", status: "Action", fulfillment: 79 },
    ],
    transactions: [
      { id: "IPC-019", time: "15:12", entity: "Rajagiriya Commercial Tower", type: "Certified Stage Claim", amount: "Rs. 1,150,000", status: "Settled" },
      { id: "GRN-558", time: "14:25", entity: "Steel & Cement · Site B", type: "Site Material Receipt", amount: "Rs. 428,000", status: "Settled" },
      { id: "REQ-904", time: "13:40", entity: "Kandy Site · Sub-contractor", type: "BOQ Over-Usage Flag", amount: "Rs. 92,000", status: "Flagged" },
      { id: "SUB-312", time: "11:50", entity: "MEP Engineering Partners", type: "Retention Release", amount: "Rs. 245,000", status: "Pending" },
    ],
    actionCentre: [
      {
        id: "boq-variance",
        severity: "critical",
        count: 3,
        label: "3 BOQ material over-usage alerts",
        detail: "Rebar and ready-mix consumption at Kandy site trending 8% above BOQ estimate.",
        recommendedAction: "Freeze extra issue slips pending QS engineer inspection",
        impactValue: "Protects Rs. 340,000 project margin",
      },
      {
        id: "site-po",
        severity: "warning",
        count: 4,
        label: "4 site material requisitions awaiting approval",
        detail: "Urgent electrical conduit and aggregate orders requiring Head Office rate check.",
        recommendedAction: "Compare 3 supplier quotes and release approved PO",
        impactValue: "Prevents crew idle time",
      },
      {
        id: "ipc-due",
        severity: "attention",
        count: 3,
        label: "3 interim payment certificates pending",
        detail: "Certified site milestones ready for client invoicing and retention tracking.",
        recommendedAction: "Generate certified tax invoice bundle with site sign-off",
        impactValue: "Rs. 1,270,000 cash inflow",
      },
    ],
  },
};
