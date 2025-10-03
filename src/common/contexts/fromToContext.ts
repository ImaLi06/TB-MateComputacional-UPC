import { createContext } from "react";

export interface FromTo {
    from: number | null;
    to: number | null;
};

type FromToContextType = {
    fromTo: FromTo;
    setFromTo: (t: FromTo) => void;
};


export const FromToContext = createContext<FromToContextType>({
    fromTo: {from: null, to: null},
    setFromTo: ()=>{}
});