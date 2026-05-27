"use client";

import { useMemo } from "react";
import { useLibraryBooks } from "@/hooks/useLibraryBooks";
import { formatMoney, getLibraryValueStats } from "@/lib/library";

export function ValueStats() {
  const { allBooks, wishlist } = useLibraryBooks();
  const stats = useMemo(
    () => getLibraryValueStats(allBooks, wishlist),
    [allBooks, wishlist],
  );

  return (
    <section className="mx-auto max-w-6xl px-5 pt-6 sm:px-8">
      <div className="grid gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30 p-4 sm:grid-cols-3 sm:p-5">
        <StatCard
          label="Valor colección"
          value={formatMoney(stats.collectionTotal)}
          detail={`${stats.pricedCollectionBooks} libros con precio`}
        />
        <StatCard
          label="Valor wishlist"
          value={formatMoney(stats.wishlistTotal)}
          detail={`${stats.pricedWishlistBooks} deseos con precio`}
        />
        <StatCard
          label="Valor total"
          value={formatMoney(stats.combinedTotal)}
          detail="Colección + wishlist"
        />
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-md border border-[var(--border-subtle)] bg-black/10 p-4">
      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
        {label}
      </p>
      <p className="mt-2 font-serif text-2xl text-[var(--text-primary)]">
        {value}
      </p>
      <p className="mt-1 text-xs text-[var(--text-muted)]/70">{detail}</p>
    </div>
  );
}
