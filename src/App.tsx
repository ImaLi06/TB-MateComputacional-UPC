import './App.css'
import ToolBar from './pages/Home/toolBar'
import DetailBar from './pages/Home/detailBar'
import { useState, useEffect, useRef } from 'react';
import type { Plane } from './common/types/plane';
import Canvas from './pages/Home/canvas';
import type { NodeList } from './common/types/node';
import { SelectedNodeContext } from './common/contexts/selectedNodeHook';
import { FromToContext, type FromTo } from './common/contexts/fromToContext';
import { PathLenghtContext } from './common/contexts/pathLenghtContext';
import type { Edge } from './common/types/edge';
import type { TempEdge } from './common/types/tempEdge';
import RandomGraphDialog from './pages/Home/randomGraphDialog';

function App() {
  const [tool, setTool] = useState(0);
  const [rdmGraphOpen, setRdmGraphOpen] = useState(false);
  const [nodeList, setNodeList] = useState<NodeList>([]);
  const [selectedNode, setSelectedNode] = useState(-1);
  const [cntNodes, setCntNodes] = useState(0);
  const [plane, setPlane] = useState<Plane>({zoom: 1, x: 0, y: 0});
  const graph = useRef<Array<number[]|null>>([]);
  const hashGraph = useRef<Map<string, Edge|null>>(new Map);
  const [fromTo, setFromTo] = useState<FromTo>({from:null, to:null});
  const pathLength = useRef<number|null>(null)
  const [tempEdge, setTempEdge] = useState<TempEdge|null>(null);
  const maxStep = useRef(-1);
  const [step, setStep] = useState(0);
  const [nPaths, setNPaths] = useState(0);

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
      {rdmGraphOpen && (
        <RandomGraphDialog 
          setRdmGraphOpen={setRdmGraphOpen}
          setNodeList={setNodeList}
          graph={graph} hashGraph={hashGraph}
          setCntNodes={setCntNodes}
        />
      )}
      <ToolBar sTool={tool} setTool={setTool}/>
      <SelectedNodeContext value={{selectedNode, setSelectedNode}}>
      <FromToContext value={{fromTo, setFromTo}}>
      <PathLenghtContext value={pathLength}>
        <Canvas 
        nodeList={nodeList} setNodeList={setNodeList} 
        plane={plane} setPlane={setPlane}
        toolInd={tool} graph={graph}
        hashGraph={hashGraph} tempEdge={tempEdge}
        setTempEdge={setTempEdge} setFromTo={setFromTo}
        setCntNodes={setCntNodes} cntNodes={cntNodes}
        step={step} maxStep={maxStep} setStep={setStep}
        setNPath={setNPaths}
        />
        <DetailBar 
        nodeList={nodeList} hashGraph={hashGraph}
        graph={graph} setRdmGraphOpen={setRdmGraphOpen}
        cntNodes={cntNodes} setStep={setStep}
        maxStep={maxStep} step={step} setNPath={setNPaths}
        nPath={nPaths}
        />
      </PathLenghtContext>
      </FromToContext>
      </SelectedNodeContext>
    </>
  )
}

export default App
