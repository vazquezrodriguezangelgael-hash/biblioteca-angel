"use client";

import { LibraryProvider } from "@/context/LibraryProvider";
import type { ReactNode } from "react";

export function LibraryShell({ children }: { children: ReactNode }) {
  return <LibraryProvider>{children}</LibraryProvider>;
}
