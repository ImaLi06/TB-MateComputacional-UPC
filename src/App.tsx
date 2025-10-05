import './App.css'
import ToolBar from './pages/Home/toolBar'
import DetailBar from './pages/Home/detailBar'
import { useState, useEffect, useRef } from 'react';
import type { Plane } from './common/types/plane';
import Canvas from './pages/Home/canvas';
import type { Node } from './common/types/node';
import { SelectedNodeContext } from './common/contexts/selectedNodeHook';
import { FromToContext, type FromTo } from './common/contexts/fromToContext';
import { PathLenghtContext } from './common/contexts/pathLenghtContext';
import type { Edge } from './common/types/edge';

function App() {
  const [tool, setTool] = useState(0);
  const [nodeList, setNodeList] = useState<Node[]>([]);
  const [selectedNode, setSelectedNode] = useState(-1);
  const [plane, setPlane] = useState<Plane>({zoom: 1, x: 0, y: 0});
  const graph = useRef<number[][]>([]);
  const hashGraph = useRef<Map<string, Edge|null>>(new Map);
  const [fromTo, setFromTo] = useState<FromTo>({from:null, to:null});
  const [pathLength, setPathLength] = useState<number|null>(null)

  useEffect(() => {
    const handler = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", handler, { passive: false });
    return () => window.removeEventListener("wheel", handler);
  }, []);


  return (
    <>
      <ToolBar sTool={tool} setTool={setTool}/>
      <SelectedNodeContext value={{selectedNode, setSelectedNode}}>
      <FromToContext value={{fromTo, setFromTo}}>
      <PathLenghtContext value={{pathLength, setPathLength}}>
        <Canvas 
        nodeList={nodeList} setNodeList={setNodeList} 
        plane={plane} setPlane={setPlane}
        toolInd={tool} graph={graph}
        hashGraph={hashGraph}
        />
        <DetailBar nodeList={nodeList}/>
      </PathLenghtContext>
      </FromToContext>
      </SelectedNodeContext>
    </>
  )
}

export default App
