import { createContext } from "react";
import type { PathContextTy } from '../types/path'

const defaultContext: PathContextTy = {
  path: null,
  setPath: () => {
    throw new Error("No hay PathContext");
  },
};

export const PathContext = createContext<PathContextTy>(defaultContext)