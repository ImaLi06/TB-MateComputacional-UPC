import { createContext } from "react";
import type { SelectedNodeContextTy } from "../types/selectedNode";

export const SelectedNodeContext = createContext<SelectedNodeContextTy>({
    selectedNode: 0,
    setSelectedNode: ()=>{}
});