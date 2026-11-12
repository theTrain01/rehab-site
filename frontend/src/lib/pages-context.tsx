"use client";

import { createContext, useContext } from "react";
import type { Page } from "./api-pages";

const PagesContext = createContext<Page[]>([]);

export function PagesProvider({
  pages,
  children,
}: {
  pages: Page[];
  children: React.ReactNode;
}) {
  return <PagesContext.Provider value={pages}>{children}</PagesContext.Provider>;
}

export function usePages(): Page[] {
  return useContext(PagesContext);
}