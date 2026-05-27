import type { Book, WishlistBook } from "./types";

export type LibraryValueStats = {
  collectionTotal: number;
  wishlistTotal: number;
  combinedTotal: number;
  pricedCollectionBooks: number;
  pricedWishlistBooks: number;
};

function sumPrices(items: { price?: number }[]): number {
  return Math.round(
    items.reduce((total, item) => total + (item.price ?? 0), 0) * 100,
  ) / 100;
}

export function getLibraryValueStats(
  books: Book[],
  wishlist: WishlistBook[],
): LibraryValueStats {
  const collectionTotal = sumPrices(books);
  const wishlistTotal = sumPrices(wishlist);

  return {
    collectionTotal,
    wishlistTotal,
    combinedTotal: Math.round((collectionTotal + wishlistTotal) * 100) / 100,
    pricedCollectionBooks: books.filter((book) => book.price != null).length,
    pricedWishlistBooks: wishlist.filter((book) => book.price != null).length,
  };
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 2,
  }).format(value);
}
