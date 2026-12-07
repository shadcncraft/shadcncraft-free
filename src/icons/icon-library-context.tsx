"use client";

import { createContext, useContext } from "react";
import type { IconLibraryName } from "shadcn/icons";

const IconLibraryContext = createContext<IconLibraryName>("lucide");

export function IconLibraryProvider({
  library,
  children,
}: {
  library: IconLibraryName;
  children: React.ReactNode;
}) {
  return (
    <IconLibraryContext.Provider value={library}>{children}</IconLibraryContext.Provider>
  );
}

export function useIconLibrary(): IconLibraryName {
  return useContext(IconLibraryContext);
}
