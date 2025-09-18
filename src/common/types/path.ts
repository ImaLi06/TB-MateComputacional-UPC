export interface Path{
    lenght: number;
}

export interface PathContextTy{
    path: Path|null;
    setPath: (t: Path|null)=>void;
}