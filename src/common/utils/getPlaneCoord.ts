export default function(x: number, y: number){
    const dx = x - (window.innerWidth/2);
    const dy = (window.innerHeight/2) - y;
    return {dx, dy};
}