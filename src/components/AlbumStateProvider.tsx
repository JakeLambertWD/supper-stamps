"use client";

import { createContext, useContext, useState } from "react";
import type { Dispatch, ReactNode, SetStateAction } from "react";

type AlbumState = {
  activeFilterId: string;
  openCountryId: string | null;
};

type AlbumStateContextValue = [AlbumState, Dispatch<SetStateAction<AlbumState>>];

const AlbumStateContext = createContext<AlbumStateContextValue | null>(null);

type AlbumStateProviderProps = {
  children: ReactNode;
};

/** Lives in the layout, so going back from a recipe returns to the same filter and country. */
export function AlbumStateProvider({ children }: AlbumStateProviderProps) {
  const albumState = useState<AlbumState>({ activeFilterId: "all", openCountryId: null });

  return <AlbumStateContext value={albumState}>{children}</AlbumStateContext>;
}

export function useAlbumState(): AlbumStateContextValue {
  const albumState = useContext(AlbumStateContext);
  if (!albumState) throw new Error("useAlbumState must be used inside AlbumStateProvider");

  return albumState;
}
