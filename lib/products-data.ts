export type ProductStatus =
  | "Available Now"
  | "Modular Deployment"
  | "Custom Implementation"
  | "R&D / Custom Engineering";

export interface ProductSpec {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  status: ProductStatus;
  featured?: boolean;
  summary: string;
  description: string;
  capabilities: string[];
  outcomes: string[];
  architectureNotes: string[];
  iconName:
    | "Store"
    | "Layers"
    | "Truck"
    | "Cpu"
    | "Workflow"
    | "Sparkles";
}

export const productsData: ProductSpec[] = [
  {
    slug: "pos-retail-management",
    name: "Point of Sale & Retail Management",
    shortName: "POS & Retail",
    tagline: "More than billing. Complete business control.",
    status: "Available Now",
    featured: true,
    iconName: "Store",
    summary:
      "A high-speed retail command system uniting counter checkout, real-time inventory, credit ledgers, margin analytics, and multi-branch visibility.",
    description:
      "Built for Sri Lankan retail environments where speed at the counter must pair with ironclad stock and financial accuracy behind the scenes. Track every rupee, prevent margin leakage, and start every morning with an executive briefing.",
    capabilities: [
      "Fast checkout and invoicing",
      "Real-time inventory management",
      "Revenue and expense tracking",
      "Product profitability analysis",
      "Customer credit management",
      "Multi-branch management",
      "Business performance dashboards",
      "Owner's daily business briefing",
    ],
    outcomes: [
      "Eliminate end-of-day cash reconciliation blind spots across shifts and cashiers.",
      "Identify high-margin SKUs versus slow-moving capital traps in real time.",
      "Enforce configurable discount limits and supervisor PIN overrides at checkout.",
      "Synchronise branch stock levels and central procurement without manual spreadsheets.",
    ],
    architectureNotes: [
      "Offline-resilient counter billing with automatic cloud ledger reconciliation",
      "Role-based cashier permissions and full transaction audit logs",
      "Barcode, batch, expiry, and multi-unit-of-measure SKU engine",
      "WhatsApp & SMS digital receipt and credit reminder triggers",
    ],
  },
  {
    slug: "erp-business-management",
    name: "ERP & Business Management",
    shortName: "Enterprise ERP",
    tagline: "One connected platform for your entire business.",
    status: "Modular Deployment",
    iconName: "Layers",
    summary:
      "Unify procurement, multi-warehouse stock, general ledger accounting, vendor payables, and structured approval hierarchies into one source of truth.",
    description:
      "Replace fragmented accounting packages, warehouse sheets, and manual approval slips with a cohesive enterprise backbone tailored to your exact operational rules.",
    capabilities: [
      "Sales and procurement",
      "Inventory and warehousing",
      "Financial management",
      "Customer and supplier management",
      "Approval workflows",
      "Operational reporting",
    ],
    outcomes: [
      "Connect every purchase request directly to GRN verification and supplier invoice matching.",
      "Gain real-time visibility into branch P&L, tax liabilities, and working capital.",
      "Standardise multi-level approvals across departments from web or mobile.",
    ],
    architectureNotes: [
      "Double-entry automated posting engine tied to operational events",
      "Multi-warehouse bin tracking, stock transfers, and valuation (FIFO / Weighted Avg)",
      "Configurable approval matrices based on amount, branch, or category",
    ],
  },
  {
    slug: "distribution-wholesale-management",
    name: "Distribution & Wholesale Management",
    shortName: "Distribution & Wholesale",
    tagline: "Control every movement. Account for every rupee.",
    status: "Modular Deployment",
    iconName: "Truck",
    summary:
      "End-to-end control over dealer pricing tiers, sales rep routes, van stock loading, proof of delivery, and field credit collection.",
    description:
      "Designed for importers, wholesalers, and island-wide distributors managing complex dealer terms, mobile sales fleets, and tight collection cycles.",
    capabilities: [
      "Order management",
      "Dealer pricing",
      "Customer credit control",
      "Van sales",
      "Delivery tracking",
      "Payment collection",
      "Stock reconciliation",
    ],
    outcomes: [
      "Automatically block or escalate orders when a dealer exceeds credit limit or aging days.",
      "Reconcile van loading sheets against field invoices, returns, and cash/cheque collections.",
      "Eliminate pricing disputes with contract-specific dealer tiers and scheme rules.",
    ],
    architectureNotes: [
      "Mobile field-force app for order capture, van invoicing, and cheque logging",
      "Automated aged-receivables alerts and credit-hold enforcement",
      "Route-wise dispatch manifests and variance reconciliation",
    ],
  },
  {
    slug: "custom-enterprise-software",
    name: "Custom Enterprise Software",
    shortName: "Custom Enterprise",
    tagline: "Purpose-built technology for complex business requirements.",
    status: "Custom Implementation",
    iconName: "Cpu",
    summary:
      "Bespoke web, mobile, and core operational platforms architected around proprietary workflows that off-the-shelf software cannot accommodate.",
    description:
      "When your competitive advantage depends on specialised operational logic, legacy system integration, or high-throughput portals, our engineering team designs and builds dedicated platforms from the ground up.",
    capabilities: [
      "Domain-driven enterprise architecture",
      "Legacy ERP & hardware integrations",
      "B2B dealer & client portals",
      "High-availability cloud backends",
      "Role-based governance & audit trails",
      "Dedicated mobile companion apps",
    ],
    outcomes: [
      "Own software aligned 100% with how your organisation creates value.",
      "Eliminate brittle manual bridges between incompatible third-party tools.",
      "Scale capacity, security, and features on a clean long-term roadmap.",
    ],
    architectureNotes: [
      "Clean API-first microservices or modular monolith architectures",
      "Strict encryption at rest and in transit with fine-grained RBAC",
      "Automated CI/CD pipelines and observability telemetry",
    ],
  },
  {
    slug: "business-automation",
    name: "Business Automation",
    shortName: "Business Automation",
    tagline: "Eliminate repetitive work through connected systems.",
    status: "Custom Implementation",
    iconName: "Workflow",
    summary:
      "Connected workflows, scheduled operational jobs, smart notifications, approval routing, and deterministic rule engines that run silently in the background.",
    description:
      "Free your managers and administrative teams from copy-pasting data, chasing signatures, and manually checking spreadsheets for exceptions.",
    capabilities: [
      "Connected cross-system workflows",
      "Scheduled tasks & report dispatching",
      "Automated WhatsApp, email & SMS alerts",
      "Multi-stage approval routing",
      "Rule-based exception detection",
      "Document generation & reconciliation",
    ],
    outcomes: [
      "Recover dozens of administrative hours per team every week.",
      "Ensure time-sensitive alerts reach decision-makers the moment thresholds trigger.",
      "Enforce zero-skip operational compliance across branches and departments.",
    ],
    architectureNotes: [
      "Event-driven workflow orchestration with retry & dead-letter guarantees",
      "Webhook & REST API connectors for banks, accounting, and CRM tools",
      "Deterministic rule evaluation with full execution history",
    ],
  },
  {
    slug: "artificial-intelligence-solutions",
    name: "Artificial Intelligence Solutions",
    shortName: "AI Solutions",
    tagline: "Advanced AI capabilities designed around measurable business outcomes.",
    status: "R&D / Custom Engineering",
    iconName: "Sparkles",
    summary:
      "Custom-engineered predictive analytics, intelligent assistants, document processing, computer vision, and human-supervised AI agents built for real operational datasets.",
    description:
      "We engineer applied AI capabilities tailored to specific enterprise datasets and workflows—prioritising verifiable accuracy, human oversight, and measurable ROI over hype.",
    capabilities: [
      "Predictive demand & cash analytics",
      "Intelligent business assistants",
      "Automated document & invoice extraction",
      "Computer vision inspection & counting",
      "Sinhala, Tamil & English voice interfaces",
      "Human-in-the-loop AI agents",
    ],
    outcomes: [
      "Surface anomalies and demand shifts before they impact cash flow or stockouts.",
      "Extract structured line items from supplier bills and PDFs in seconds.",
      "Empower field staff and owners to query operational status naturally.",
    ],
    architectureNotes: [
      "Implemented as custom engineering engagements or staged R&D rollouts",
      "Strict data isolation—client operational data is never exposed publicly",
      "Deterministic guardrails and human approval checkpoints for sensitive actions",
    ],
  },
];

export function getProductBySlug(slug: string): ProductSpec | undefined {
  return productsData.find((p) => p.slug === slug);
}
