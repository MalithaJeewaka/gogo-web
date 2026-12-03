"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  Cpu,
  CreditCard,
  Layers,
  Minus,
  Plus,
  Receipt,
  Sparkles,
  Store,
  Truck,
  Workflow,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { productsData, type ProductSpec } from "@/lib/products-data";
import { useDemoModal } from "@/components/layout/demo-modal-context";
import { cn, formatLKR } from "@/lib/utils";

const productIcons = {
  Store,
  Layers,
  Truck,
  Cpu,
  Workflow,
  Sparkles,
};

const posSampleCatalog = [
  { id: "SKU-104", name: "Ceylon Arabica Roast 500g", price: 3450, cost: 2400, stock: 42 },
  { id: "SKU-209", name: "Organic Coconut Oil 1L", price: 1850, cost: 1320, stock: 19 },
  { id: "SKU-318", name: "Artisan Spice Gift Box", price: 4200, cost: 2850, stock: 11 },
];

function StatusBadge({ status }: { status: ProductSpec["status"] }) {
  if (status === "Available Now") {
    return <Badge variant="emerald">Available Now · Flagship Product</Badge>;
  }
  if (status === "Modular Deployment") {
    return <Badge variant="violet">Modular Deployment</Badge>;
  }
  if (status === "Custom Implementation") {
    return <Badge variant="indigo">Custom Implementation</Badge>;
  }
  return <Badge variant="amber">R&amp;D / Custom AI Engineering</Badge>;
}

function FeaturedPosInteractivePreview() {
  const [branch, setBranch] = useState("Colombo 03");
  const [cart, setCart] = useState<Record<string, number>>({
    "SKU-104": 2,
    "SKU-209": 1,
  });
  const [paymentMode, setPaymentMode] = useState<"Card" | "Cash" | "Credit">("Card");
  const [checkedOut, setCheckedOut] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setCheckedOut(false);
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const subtotal = posSampleCatalog.reduce(
    (sum, item) => sum + item.price * (cart[item.id] ?? 0),
    0
  );
  const totalCost = posSampleCatalog.reduce(
    (sum, item) => sum + item.cost * (cart[item.id] ?? 0),
    0
  );
  const netProfit = subtotal - totalCost;
  const marginPct = subtotal > 0 ? ((netProfit / subtotal) * 100).toFixed(1) : "0.0";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-[#07070b]">
      {/* POS Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-white/8 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
          <span className="font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
            GOGO POS TERMINAL · {branch.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {["Colombo 03", "Kandy Hub", "Galle"].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBranch(b)}
              className={cn(
                "rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer",
                branch === b
                  ? "bg-[#8A64D6] text-white"
                  : "bg-zinc-100 text-zinc-600 hover:text-zinc-950 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:text-white"
              )}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Counter + Live Margin Panel */}
      <div className="mt-4 grid gap-4 md:grid-cols-12">
        <div className="md:col-span-7 space-y-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            Interactive Checkout Simulator (Demo Data)
          </p>
          {posSampleCatalog.map((item) => {
            const qty = cart[item.id] ?? 0;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-[#FAFAFC] px-3 py-2.5 dark:border-white/8 dark:bg-white/[0.02]"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-zinc-950 dark:text-white">
                    {item.name}
                  </p>
                  <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    {item.id} · {formatLKR(item.price)} · Stock: {item.stock - qty}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => updateQty(item.id, -1)}
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center font-mono text-xs tabular-nums text-zinc-950 dark:text-white">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`Add ${item.name}`}
                    onClick={() => updateQty(item.id, 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Real-time Profit & Settlement Box */}
        <div className="md:col-span-5 flex flex-col justify-between rounded-xl border border-violet-200 bg-violet-50/70 p-3.5 dark:border-violet-500/20 dark:bg-violet-500/[0.04]">
          <div>
            <div className="flex items-center justify-between text-[11px] text-zinc-600 dark:text-zinc-400">
              <span>Live Bill Total</span>
              <Receipt className="h-3.5 w-3.5 text-[#8A64D6] dark:text-violet-300" />
            </div>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-zinc-950 dark:text-white">
              {formatLKR(subtotal)}
            </p>
            <div className="mt-2 flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[11px] border border-zinc-200/80 dark:border-0 dark:bg-black/40">
              <span className="text-zinc-600 dark:text-zinc-400">Instant Gross Margin</span>
              <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-300 tabular-nums">
                {formatLKR(netProfit)} ({marginPct}%)
              </span>
            </div>
          </div>

          <div className="mt-3 space-y-2.5">
            <div className="grid grid-cols-3 gap-1">
              {(["Card", "Cash", "Credit"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setPaymentMode(mode);
                    setCheckedOut(false);
                  }}
                  className={cn(
                    "rounded-lg py-1 text-[10px] font-medium transition-colors cursor-pointer",
                    paymentMode === mode
                      ? "bg-[#0B0B10] text-white dark:bg-white dark:text-[#050507]"
                      : "bg-white text-zinc-600 hover:text-zinc-950 dark:bg-white/[0.05] dark:text-zinc-400 dark:hover:text-white"
                  )}
                >
                  {mode}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={subtotal === 0}
              onClick={() => setCheckedOut(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#8A64D6] py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7A52C8] disabled:opacity-40 cursor-pointer"
            >
              {checkedOut ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Posted to {branch} ({paymentMode})
                </>
              ) : (
                <>
                  <CreditCard className="h-3.5 w-3.5" />
                  Complete Sale · {paymentMode}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SecondaryProductMiniPreview({ slug }: { slug: string }) {
  if (slug === "erp-business-management") {
    return (
      <div className="mt-4 rounded-xl border border-zinc-200 bg-[#FAFAFC] p-3 font-mono text-[11px] dark:border-white/8 dark:bg-black/40">
        <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
          <span>PO #884 → GRN #412 → Ledger</span>
          <span className="font-semibold text-emerald-600 dark:text-emerald-300">3-Way Matched</span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-white border border-zinc-200/70 p-1.5 dark:border-0 dark:bg-white/[0.03]">
            <span className="block text-[9px] text-zinc-500">PROCUREMENT</span>
            <span className="text-zinc-800 dark:text-zinc-200">Approved</span>
          </div>
          <div className="rounded-lg bg-white border border-zinc-200/70 p-1.5 dark:border-0 dark:bg-white/[0.03]">
            <span className="block text-[9px] text-zinc-500">WAREHOUSE</span>
            <span className="text-zinc-800 dark:text-zinc-200">Bin Synced</span>
          </div>
          <div className="rounded-lg bg-white border border-zinc-200/70 p-1.5 dark:border-0 dark:bg-white/[0.03]">
            <span className="block text-[9px] text-zinc-500">PAYABLES</span>
            <span className="text-[#8A64D6] dark:text-violet-300">Scheduled</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "distribution-wholesale-management") {
    return (
      <div className="mt-4 rounded-xl border border-zinc-200 bg-[#FAFAFC] p-3 font-mono text-[11px] dark:border-white/8 dark:bg-black/40">
        <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
          <span>Van 04 · Southern Route</span>
          <span className="font-semibold text-amber-600 dark:text-amber-300">Credit Guard Active</span>
        </div>
        <div className="mt-2 space-y-1.5 text-[10px]">
          <div className="flex justify-between text-zinc-700 dark:text-zinc-300">
            <span>Loaded: 240 Cases</span>
            <span>Invoiced: 218 · Returned: 22</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
            <div className="h-full w-[91%] bg-[#8A64D6]" />
          </div>
        </div>
      </div>
    );
  }

  if (slug === "custom-enterprise-software") {
    return (
      <div className="mt-4 rounded-xl border border-zinc-200 bg-[#FAFAFC] p-3 font-mono text-[11px] dark:border-white/8 dark:bg-black/40">
        <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
          <span>Bespoke Domain Architecture</span>
          <span className="font-semibold text-indigo-600 dark:text-indigo-300">API-First</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5 text-[10px]">
          {["Core Ledger", "Partner Portal", "RBAC Governance", "ERP Bridge"].map(
            (chip) => (
              <span
                key={chip}
                className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
              >
                {chip}
              </span>
            )
          )}
        </div>
      </div>
    );
  }

  if (slug === "business-automation") {
    return (
      <div className="mt-4 rounded-xl border border-zinc-200 bg-[#FAFAFC] p-3 font-mono text-[11px] dark:border-white/8 dark:bg-black/40">
        <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
          <span>Rule Trigger → Escalate → Notify</span>
          <span className="font-semibold text-emerald-600 dark:text-emerald-300">Zero Manual Input</span>
        </div>
        <p className="mt-2 text-[10px] text-zinc-700 dark:text-zinc-300">
          IF Invoice &gt; 30d overdue → Send WhatsApp statement &amp; notify branch lead.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-xl border border-amber-300/70 bg-amber-50/70 p-3 font-mono text-[11px] dark:border-amber-500/20 dark:bg-amber-500/[0.04]">
      <div className="flex items-center justify-between text-amber-800 dark:text-amber-200">
        <span>Applied Intelligence Layer</span>
        <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-300/90">Custom / R&amp;D</span>
      </div>
      <p className="mt-2 text-[10px] text-zinc-700 dark:text-zinc-300">
        Predictive forecasting, document extraction &amp; human-approved agents.
      </p>
    </div>
  );
}

export function ProductsSection() {
  const { openDemoModal } = useDemoModal();
  const posProduct = productsData[0];
  const secondaryProducts = productsData.slice(1);

  return (
    <section
      id="products"
      className="relative border-t border-zinc-200/80 bg-white dark:border-white/8 dark:bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Product Ecosystem"
            title="Powerful products. Real business impact."
            description="Start with our flagship Point of Sale & Retail platform or deploy an integrated ERP, wholesale, automation, and custom engineering stack."
          />
          <div className="flex flex-wrap gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              Ready Products
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300 bg-indigo-50 px-3 py-1 text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
              Custom / R&amp;D Engineering
            </span>
          </div>
        </div>

        {/* PRIMARY FEATURED PRODUCT: POS & Retail Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-3xl border border-violet-300 bg-gradient-to-br from-violet-50/80 via-white to-amber-50/40 p-6 sm:p-8 lg:p-10 shadow-[0_24px_70px_rgba(138,100,214,0.12)] dark:border-violet-500/35 dark:from-violet-950/25 dark:via-[#0b0b12] dark:to-[#08080c] dark:shadow-[0_30px_90px_rgba(139,92,246,0.12)]"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <StatusBadge status={posProduct.status} />
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
                  {posProduct.name}
                </h3>
                <p className="mt-2 text-base font-medium text-[#8A64D6] dark:text-violet-300">
                  {posProduct.tagline}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {posProduct.description}
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {posProduct.capabilities.map((cap) => (
                  <div
                    key={cap}
                    className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-200"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => openDemoModal(posProduct.name)}
                >
                  Book POS Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="md" asChild>
                  <Link href={`/products/${posProduct.slug}`}>
                    Explore POS Specs
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FeaturedPosInteractivePreview />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <BarChart3 className="h-3.5 w-3.5 text-[#8A64D6] dark:text-violet-400" />
                  Try adjusting item quantities above to see real-time stock &amp; gross profit calculations.
                </span>
                <span className="font-mono text-zinc-400 dark:text-zinc-500">INTERACTIVE PREVIEW</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SECONDARY PRODUCTS BENTO GRID */}
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {secondaryProducts.map((product, idx) => {
            const Icon = productIcons[product.iconName];
            return (
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:border-violet-400 hover:shadow-[0_18px_45px_rgba(138,100,214,0.1)] dark:border-white/10 dark:bg-[#0a0a10] dark:hover:border-violet-500/35 dark:hover:bg-[#0e0e16]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-[#8A64D6] dark:border-white/10 dark:bg-white/[0.04] dark:text-violet-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <StatusBadge status={product.status} />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#8A64D6] dark:text-violet-300/90">
                    {product.tagline}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {product.summary}
                  </p>

                  <SecondaryProductMiniPreview slug={product.slug} />

                  <ul className="mt-4 space-y-1.5">
                    {product.capabilities.slice(0, 6).map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#8A64D6] dark:bg-violet-400" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-zinc-200/80 dark:border-white/8 pt-4">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 transition-colors group-hover:text-[#8A64D6] dark:text-white dark:group-hover:text-violet-300"
                  >
                    View Architecture
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openDemoModal(product.name)}
                    className="text-xs font-medium text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                  >
                    Request Demo
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
