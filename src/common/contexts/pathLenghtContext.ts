import { createContext } from "react";

interface PathLenghtContextType {
    pathLength: number|null;
    setPathLength: (t: number|null) => void;
};

export const PathLenghtContext = createContext<PathLenghtContextType>(null!);