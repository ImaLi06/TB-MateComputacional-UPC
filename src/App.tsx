import './App.css'
import ToolBar from './pages/Home/toolBar'
import DetailBar from './pages/Home/detailBar'
import { useState, useEffect } from 'react';
import type { Path } from './common/types/path';
import type { Plane } from './common/types/plane';
import { PathContext } from './common/contexts/pathContext';
import Canvas from './pages/Home/canvas';
import type { Node } from './common/types/node';

function App() {
  const [tool, setTool] = useState(0);
  const [path, setPath] = useState<Path|null>(null);
  const [nodeList, setNodeList] = useState<Node[]>([]);
  const [plane, setPlane] = useState<Plane>({zoom: 1, x: 0, y: 0});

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
      <Canvas 
      nodeList={nodeList} setNodeList={setNodeList} 
      plane={plane} setPlane={setPlane}
      toolInd={tool}
      />
      <ToolBar sTool={tool} setTool={setTool}/>
      <PathContext value={{path, setPath}}>
        <DetailBar/>
      </PathContext>
    </>
  )
}

export default App
