export interface IndustrySpec {
  slug: string;
  name: string;
  shortName: string;
  headline: string;
  tagline: string;
  iconName:
    | "ShoppingBag"
    | "Truck"
    | "Building2"
    | "Factory"
    | "HardHat"
    | "UtensilsCrossed"
    | "Navigation"
    | "Globe"
    | "GraduationCap"
    | "Wrench"
    | "Leaf"
    | "Briefcase";
  problems: string[];
  capabilities: string[];
  outcomes: string[];
  previewMetricLabel: string;
  previewMetricValue: string;
  previewModules: string[];
}

export const industriesData: IndustrySpec[] = [
  {
    slug: "retail-and-supermarkets",
    name: "Retail and Supermarkets",
    shortName: "Retail & Supermarkets",
    headline: "Zero checkout bottlenecks. Total margin and shelf control.",
    tagline: "High-volume counter speed unified with multi-branch inventory and shrinkage prevention.",
    iconName: "ShoppingBag",
    previewMetricLabel: "Checkout & Margin Sync",
    previewMetricValue: "Multi-Branch Live",
    previewModules: ["Barcode & Scale POS", "Expiry & Batch Control", "Shift Cash Audit"],
    problems: [
      "Cashier queues during peak hours due to sluggish billing or disconnected card terminals.",
      "Unnoticed stock shrinkage, unauthorised manual discounts, and cashier shift cash variances.",
      "Blind replenishment causing stockouts on fast-moving goods while slow items lock up cash.",
    ],
    capabilities: [
      "Sub-second keyboard & barcode counter billing with offline resilience",
      "Automated reorder point alerts and centralised multi-branch PO generation",
      "Real-time gross margin monitoring and rule-based discount approval locks",
      "Loyalty points, gift vouchers, and corporate credit account tracking",
    ],
    outcomes: [
      "Faster customer throughput at every checkout lane.",
      "Immediate visibility into branch-level profitability and dead stock.",
      "Elimination of end-of-day spreadsheet reconciliation.",
    ],
  },
  {
    slug: "wholesale-and-distribution",
    name: "Wholesale and Distribution",
    shortName: "Wholesale & Distribution",
    headline: "Account for every carton, route, cheque, and credit limit.",
    tagline: "Orchestrate depot inventory, dealer pricing tiers, van sales, and field collections.",
    iconName: "Truck",
    previewMetricLabel: "Fleet & Credit Control",
    previewMetricValue: "Route-Level Precision",
    previewModules: ["Van Sales Mobile App", "Dealer Credit Guard", "Loading Sheet Recon"],
    problems: [
      "Field reps taking orders without live warehouse stock or overdue dealer balance visibility.",
      "Manual van loading sheets causing stock mismatches between dispatch and returns.",
      "Delayed cheque tracking and disputed dealer pricing tiers or promotional schemes.",
    ],
    capabilities: [
      "Automated credit-limit and aging-day enforcement before dispatch approval",
      "Mobile van-sales invoicing, GPS route logs, and instant receipt capture",
      "Flexible dealer tier pricing, bonus schemes, and free-issue tracking",
      "Automated van-stock reconciliation against invoiced and returned stock",
    ],
    outcomes: [
      "Reduced bad-debt exposure through proactive credit holds.",
      "Full traceability from depot dispatch to dealer settlement.",
      "Accelerated cash collection cycles across island-wide routes.",
    ],
  },
  {
    slug: "hotels-and-hospitality",
    name: "Hotels and Hospitality",
    shortName: "Hotels & Hospitality",
    headline: "Seamless guest folios paired with disciplined F&B cost control.",
    tagline: "Unite front-desk reservations, room charges, dining POS, and kitchen inventory.",
    iconName: "Building2",
    previewMetricLabel: "Property & F&B Control",
    previewMetricValue: "Unified Guest Folio",
    previewModules: ["Front Desk & Folios", "KOT Kitchen Routing", "Recipe Depletion"],
    problems: [
      "Disconnected front-office software and restaurant POS leading to missed room charges.",
      "Untracked kitchen spoilage, bar pour variances, and manual supplier market purchasing.",
      "Delayed reconciliation of travel agent corporate invoices and multi-currency settlements.",
    ],
    capabilities: [
      "Unified reservation, check-in, housekeeping status, and consolidated guest folio billing",
      "Instant KOT routing to kitchen and bar printers with real-time recipe stock depletion",
      "Tour operator allotment, contract rate management, and aged agency receivables",
      "Daily RevPAR, ADR, and F&B food-cost percentage executive dashboards",
    ],
    outcomes: [
      "Effortless guest checkout with zero unposted dining or spa charges.",
      "Tighter kitchen and beverage cost ratios across outlets.",
      "Clear daily visibility for owners and general managers from anywhere.",
    ],
  },
  {
    slug: "manufacturing-and-factories",
    name: "Manufacturing and Factories",
    shortName: "Manufacturing",
    headline: "Track raw materials, BOM yields, and batch costs down to the unit.",
    tagline: "Connect procurement, production floor work orders, quality checks, and finished goods.",
    iconName: "Factory",
    previewMetricLabel: "Production & Yield",
    previewMetricValue: "BOM Cost Traceability",
    previewModules: ["Multi-Level BOM", "Work Order Tracking", "Batch & Wastage Log"],
    problems: [
      "Inaccurate unit cost calculations due to fluctuating raw material prices and unrecorded wastage.",
      "Production delays caused by missing sub-components not flagged prior to scheduling.",
      "Disconnected factory floor production logs and head-office financial ledgers.",
    ],
    capabilities: [
      "Multi-level Bill of Materials (BOM) and automated raw material reservation",
      "Stage-wise production work orders capturing labour, machine hours, and scrap",
      "Batch lot traceability from raw supplier GRN through finished dispatch",
      "Real-time landed cost and batch variance reporting",
    ],
    outcomes: [
      "True unit profitability visibility across every product line.",
      "Reduced production downtime from proactive material planning.",
      "Audit-ready batch traceability for export and local compliance.",
    ],
  },
  {
    slug: "construction-and-real-estate",
    name: "Construction and Real Estate",
    shortName: "Construction & Real Estate",
    headline: "Keep every site within BOQ budget and every progress claim verified.",
    tagline: "Control site material requisitions, subcontractor certificates, and project cash flow.",
    iconName: "HardHat",
    previewMetricLabel: "Project & BOQ Control",
    previewMetricValue: "Site-by-Site Margin",
    previewModules: ["BOQ Budget Guard", "Site GRN & Issues", "IPC & Retention"],
    problems: [
      "Site material over-ordering and pilferage discovered months after budget overruns.",
      "Manual subcontractor measurement sheets delaying Interim Payment Certificates (IPCs).",
      "Poor visibility into site-wise cash flow, retention payables, and equipment allocation.",
    ],
    capabilities: [
      "BOQ-linked procurement preventing unapproved material issues above estimate",
      "Mobile site requisition and GRN confirmation with photo verification",
      "Subcontractor progress billing, retention tracking, and stage payment schedules",
      "Project-level P&L comparing estimated vs committed vs actual expenditure",
    ],
    outcomes: [
      "Early detection of BOQ cost variances while corrective action is still possible.",
      "Faster, cleaner certification and billing cycles.",
      "Centralised governance across multiple active construction sites.",
    ],
  },
  {
    slug: "restaurants-and-cafes",
    name: "Restaurants and Cafés",
    shortName: "Restaurants & Cafés",
    headline: "Faster table turns, accurate kitchen routing, and zero ingredient blind spots.",
    tagline: "Touch-first dining POS, modifier management, delivery aggregation, and recipe costing.",
    iconName: "UtensilsCrossed",
    previewMetricLabel: "Service & Food Cost",
    previewMetricValue: "Zero-Friction KOT",
    previewModules: ["Table & Floor Map", "Kitchen Display / KOT", "Ingredient Stock"],
    problems: [
      "Order errors between floor staff and kitchen during dinner rush.",
      "Manual reconciliation across dine-in, takeaway, and third-party delivery platforms.",
      "High food wastage without visibility into ingredient-level theoretical vs actual usage.",
    ],
    capabilities: [
      "Visual floor-plan table management, split bills, and rapid modifier selection",
      "Digital Kitchen Display System (KDS) and thermal KOT routing by prep station",
      "Automated ingredient deduction per dish sold and low-stock prep alerts",
      "Shift-end cashier blind drop and multi-channel sales breakdown",
    ],
    outcomes: [
      "Reduced ticket times and fewer kitchen remakes.",
      "Accurate net margin tracking after aggregator commissions and food costs.",
      "Consistent control across single outlets or multi-branch chains.",
    ],
  },
  {
    slug: "logistics-and-transportation",
    name: "Logistics and Transportation",
    shortName: "Logistics & Transport",
    headline: "Complete trip profitability, fleet maintenance, and consignment visibility.",
    tagline: "Manage dispatch manifests, fuel logs, driver settlements, and client billing.",
    iconName: "Navigation",
    previewMetricLabel: "Fleet & Consignment",
    previewMetricValue: "Trip-Level P&L",
    previewModules: ["Dispatch Manifests", "Fuel & Service Log", "POD Settlement"],
    problems: [
      "Manual trip sheets hiding unprofitable routes, excessive fuel burn, or idle fleet time.",
      "Lost paper Proof of Delivery (POD) documents delaying customer freight invoicing.",
      "Reactive vehicle repairs due to unscheduled mileage-based maintenance tracking.",
    ],
    capabilities: [
      "Consignment booking, manifest planning, and digital POD capture on delivery",
      "Per-vehicle fuel efficiency, tyre, insurance, and service interval tracking",
      "Automated customer freight billing tied directly to confirmed PODs",
      "Driver advance, trip allowance, and route expense settlement",
    ],
    outcomes: [
      "Clear profitability per trip, vehicle, and contract client.",
      "Faster freight invoicing with digital delivery proof attached.",
      "Lower unexpected fleet downtime through preventive reminders.",
    ],
  },
  {
    slug: "e-commerce",
    name: "E-Commerce",
    shortName: "E-Commerce",
    headline: "Synchronise storefronts, warehouse stock, couriers, and COD reconciliation.",
    tagline: "Eliminate overselling and automate Cash-on-Delivery remittance tracking.",
    iconName: "Globe",
    previewMetricLabel: "Omnichannel & COD",
    previewMetricValue: "Live Stock & Courier",
    previewModules: ["Storefront Inventory Sync", "Courier Waybills", "COD Settlement"],
    problems: [
      "Overselling out-of-stock SKUs across website, social commerce, and physical outlets.",
      "Manual airway bill creation and painful reconciliation of courier COD bank transfers.",
      "High return-to-origin (RTO) losses with no structured stock re-entry workflow.",
    ],
    capabilities: [
      "Unified inventory pool synced across online stores, social orders, and retail counters",
      "Automated courier waybill generation and dispatch status tracking",
      "COD remittance matching against delivered parcels and courier fee deductions",
      "WhatsApp automated order confirmation and tracking updates",
    ],
    outcomes: [
      "Zero overselling penalties and faster pack-and-ship turnaround.",
      "Exact reconciliation of every COD rupee collected by third-party couriers.",
      "Actionable visibility into return rates and true net order profitability.",
    ],
  },
  {
    slug: "education-and-tuition-institutes",
    name: "Education and Tuition Institutes",
    shortName: "Education & Institutes",
    headline: "Modernise admissions, attendance, fee collection, and lecturer payouts.",
    tagline: "QR/card student check-in, automated fee reminders, and branch governance.",
    iconName: "GraduationCap",
    previewMetricLabel: "Campus & Fee Ops",
    previewMetricValue: "Automated Attendance",
    previewModules: ["QR Student Pass", "Fee & Card Marking", "Lecturer Share Calc"],
    problems: [
      "Long queues for monthly class fee collection and manual card-marking errors.",
      "Complex manual calculation of lecturer revenue shares across halls and batches.",
      "Parents unaware when students miss classes or fall behind on fee schedules.",
    ],
    capabilities: [
      "QR / RFID student ID scanning for instant attendance and fee-status verification",
      "Automated parent SMS / WhatsApp notifications for entry, absence, and receipts",
      "Configurable percentage or fixed lecturer commission calculation per session",
      "Multi-branch timetable, hall capacity, and exam result portal",
    ],
    outcomes: [
      "Dramatically faster hall entry and elimination of unpaid seat leakage.",
      "Transparent, instant lecturer payout statements after every cycle.",
      "Higher parent trust through real-time attendance communication.",
    ],
  },
  {
    slug: "automotive-and-service-centres",
    name: "Automotive and Service Centres",
    shortName: "Automotive & Service",
    headline: "Every job card, bay, spare part, and service reminder connected.",
    tagline: "Digitise vehicle inspection, bay scheduling, parts issuance, and service history.",
    iconName: "Wrench",
    previewMetricLabel: "Workshop & Parts",
    previewMetricValue: "Job-Card Traceability",
    previewModules: ["Digital Job Cards", "Parts Requisition", "Service Alerts"],
    problems: [
      "Spare parts issued to workshop bays without being accurately billed to customer job cards.",
      "Paper job cards losing vehicle service history and delaying customer estimate approvals.",
      "Missed repeat business due to lack of automated mileage or time-based service reminders.",
    ],
    capabilities: [
      "Digital job cards with vehicle inspection checklists and photo documentation",
      "Direct parts store requisition linked to job card estimates and technician allocation",
      "Complete chassis/plate-number service history and warranty claim tracking",
      "Automated WhatsApp service due reminders and instant invoice approval links",
    ],
    outcomes: [
      "Zero unbilled spare parts and higher workshop bay utilisation.",
      "Faster customer estimate sign-off and transparent billing.",
      "Higher customer retention through timely automated service outreach.",
    ],
  },
  {
    slug: "agriculture-and-tea-manufacturing",
    name: "Agriculture and Tea Manufacturing",
    shortName: "Agriculture & Tea",
    headline: "Digitise green-leaf collection, factory processing, and grower settlements.",
    tagline: "Field weight capture, grade-wise outturn analytics, and transparent supplier ledgers.",
    iconName: "Leaf",
    previewMetricLabel: "Estate & Factory Ops",
    previewMetricValue: "Leaf-to-Lot Control",
    previewModules: ["Field Leaf Weighment", "Outturn & Grade Log", "Supplier Ledger"],
    problems: [
      "Paper weight chits causing disputes in smallholder green-leaf deductions and advances.",
      "Lack of daily visibility into made-tea outturn percentages, fuel/firewood consumption, and grade yields.",
      "Time-consuming monthly supplier settlement calculations across advances, fertiliser, and transport.",
    ],
    capabilities: [
      "Mobile/Bluetooth scale green-leaf collection with instant supplier SMS receipts",
      "Daily factory intake, withering/rolling logs, and grade-wise packing & auction lot tracking",
      "Automated monthly bought-leaf billing factoring advances, deductions, and rate tiers",
      "Estate labour muster, plucking incentive, and field input inventory control",
    ],
    outcomes: [
      "High trust with smallholders through accurate, transparent weight records.",
      "Real-time monitoring of factory recovery ratios and processing costs.",
      "Monthly grower settlements completed in hours instead of days.",
    ],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    shortName: "Professional Services",
    headline: "Connect billable time, retainers, milestones, and client profitability.",
    tagline: "Built for consultancies, legal practices, agencies, and engineering firms.",
    iconName: "Briefcase",
    previewMetricLabel: "Utilisation & Retainers",
    previewMetricValue: "Engagement Margin",
    previewModules: ["Time & Milestone Log", "Retainer Billing", "Client Portal"],
    problems: [
      "Unbilled scope creep and untracked team hours eroding engagement profitability.",
      "Disconnected proposal approvals, milestone invoicing, and expense reimbursements.",
      "Manual follow-ups for recurring retainers and overdue corporate invoices.",
    ],
    capabilities: [
      "Engagement budgeting, milestone tracking, and streamlined team time capture",
      "Automated recurring retainer invoicing and project expense pass-through",
      "Team capacity planning and client-level realisation rate analytics",
      "Structured client approval workflows and document portals",
    ],
    outcomes: [
      "Immediate visibility into which retainers and clients drive net margin.",
      "Faster billing turnaround with zero forgotten billable milestones.",
      "Predictable cash flow forecasting across active client engagements.",
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustrySpec | undefined {
  return industriesData.find((i) => i.slug === slug);
}
