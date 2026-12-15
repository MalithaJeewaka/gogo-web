"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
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
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { productsData } from "@/lib/products-data";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { features } from "@/lib/features";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { cn } from "@/lib/utils";

const productIcons = { Store, Layers, Truck, Cpu, Workflow, Sparkles };

const posSampleCatalog = [
  { id: "SKU-104", name: "Ceylon Arabica 500g", price: 3450, cost: 2400, stock: 42 },
  { id: "SKU-209", name: "Organic Coconut Oil 1L", price: 1850, cost: 1320, stock: 19 },
  { id: "SKU-318", name: "Spice Gift Box", price: 4200, cost: 2850, stock: 11 },
];

export function ProductsSection() {
  const { openFreeCheck } = useFreeCheck();
  const { t, formatAmount } = useLocaleCurrency();
  const posProduct = productsData[0];
  const secondaryProducts = productsData.slice(1);
  const [selectedSlug, setSelectedSlug] = useState(secondaryProducts[0].slug);

  const [cart, setCart] = useState<Record<string, number>>({
    "SKU-104": 2,
    "SKU-209": 1,
  });
  const [paymentMode, setPaymentMode] = useState<"Card" | "Cash" | "Credit">("Card");
  const [checkedOut, setCheckedOut] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setCheckedOut(false);
    setCart((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }));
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

  const activeSecondary =
    secondaryProducts.find((p) => p.slug === selectedSlug) ?? secondaryProducts[0];
  const ActiveSecIcon = productIcons[activeSecondary.iconName];

  return (
    <section id="products" className="relative bg-[#060609] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.products.eyebrow}
          title={t.products.title}
          description={t.products.subtitle}
        />

        {/* Featured POS Product */}
        <div className="mt-10">
          <TiltCard3D intensity={4} className="group">
            <div className="rounded-[32px] bg-[#0F0F16] p-6 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5 space-y-5">
                  <Badge variant="emerald">Available Now · Flagship</Badge>
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {t.products.posTitle}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#B79CF0]">
                      {t.products.posTagline}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {posProduct.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="inline-flex items-center gap-1 rounded-full bg-[#171722] px-3 py-1 text-[11px] font-medium text-zinc-300 shadow-xs"
                      >
                        <Check className="h-3 w-3 text-[#15AD41]" />
                        {cap}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => openFreeCheck("software")}
                    >
                      {t.freeCheck.button}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    {/* Hidden while features.productPages is false */}
                    {features.productPages && (
                      <Button variant="outline" size="md" asChild>
                        <Link href={`/products/${posProduct.slug}`}>
                          {t.products.exploreCta}
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Live Interactive POS Checkout Mini-App */}
                <div className="lg:col-span-7 rounded-2xl bg-[#171722] p-4 sm:p-5 shadow-xs">
                  <div className="grid gap-4 md:grid-cols-12">
                    <div className="md:col-span-7 space-y-2.5">
                      {posSampleCatalog.map((item) => {
                        const qty = cart[item.id] ?? 0;
                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 rounded-xl bg-[#0F0F16] px-3.5 py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-white">
                                {item.name}
                              </p>
                              <p className="font-mono text-[10px] text-zinc-500">
                                {formatAmount(item.price)} · Stock {item.stock - qty}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                aria-label={`Remove ${item.name}`}
                                onClick={() => updateQty(item.id, -1)}
                                className="flex h-6 w-6 items-center justify-center rounded-md bg-[#171722] text-zinc-300 shadow-xs cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-5 text-center font-mono text-xs font-semibold text-white">
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Add ${item.name}`}
                                onClick={() => updateQty(item.id, 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-md bg-[#171722] text-zinc-300 shadow-xs cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="md:col-span-5 flex flex-col justify-between rounded-xl bg-[#0F0F16] p-4">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-zinc-500">
                          <span>Bill Total</span>
                          <Receipt className="h-3.5 w-3.5 text-[#B79CF0]" />
                        </div>
                        <p className="mt-1 font-mono text-xl font-bold text-white">
                          {formatAmount(subtotal)}
                        </p>
                        <div className="mt-2 flex justify-between rounded-lg bg-[#171722] px-2.5 py-1.5 text-[11px]">
                          <span className="text-zinc-500">Profit</span>
                          <span className="font-mono font-semibold text-[#15AD41]">
                            {formatAmount(netProfit)} ({marginPct}%)
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 space-y-2">
                        <div className="grid grid-cols-3 gap-1">
                          {(["Card", "Cash", "Credit"] as const).map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => {
                                setPaymentMode(m);
                                setCheckedOut(false);
                              }}
                              className={cn(
                                "rounded-lg py-1 text-[10px] font-semibold cursor-pointer",
                                paymentMode === m
                                  ? "bg-[#18181B] text-white"
                                  : "bg-[#171722] text-zinc-400"
                              )}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          disabled={subtotal === 0}
                          onClick={() => setCheckedOut(true)}
                          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#15AD41] py-2 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-40 cursor-pointer"
                        >
                          <CreditCard className="h-3.5 w-3.5" />
                          {checkedOut ? `Posted (${paymentMode})` : "Complete Sale"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard3D>
        </div>

        {/* Modular Suite Tab Switcher (Borderless #F7F7FA) */}
        <div className="mt-8 rounded-[32px] bg-[#0F0F16] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {secondaryProducts.map((product) => {
                const active = product.slug === selectedSlug;
                return (
                  <button
                    key={product.slug}
                    type="button"
                    onClick={() => setSelectedSlug(product.slug)}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                      active
                        ? "bg-[#18181B] text-white shadow-xs"
                        : "bg-[#171722] text-zinc-300 hover:bg-[#1C1C28]"
                    )}
                  >
                    {product.shortName}
                  </button>
                );
              })}
            </div>
            <Badge variant="violet">{activeSecondary.status}</Badge>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSecondary.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid gap-6 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-7 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#171722] text-[#B79CF0] shadow-xs">
                    <ActiveSecIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">
                      {activeSecondary.name}
                    </h4>
                    <p className="text-xs font-medium text-[#B79CF0]">
                      {activeSecondary.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeSecondary.capabilities.slice(0, 6).map((cap) => (
                    <span
                      key={cap}
                      className="rounded-full bg-[#171722] px-3 py-1 text-xs font-medium text-zinc-300"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5 flex flex-wrap md:justify-end gap-3">
                {/* Hidden while features.productPages is false */}
                {features.productPages && (
                  <Button variant="primary" size="md" asChild>
                    <Link href={`/products/${activeSecondary.slug}`}>
                      {t.products.exploreCta}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                )}
                <Button variant="outline" size="md" onClick={() => openFreeCheck()}>
                  {t.freeCheck.button}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
