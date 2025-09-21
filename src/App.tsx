import './App.css'
import ToolBar from './pages/Home/toolBar'
import DetailBar from './pages/Home/detailBar'
import { useState } from 'react';
import type { Path } from './common/types/path';
import { PathContext } from './common/contexts/pathContext';
import Canvas from './pages/Home/canvas';
import type { Node } from './common/types/node';
import tools from './common/constants/tools';

function App() {
  const [tool, setTool] = useState(0);
  const [path, setPath] = useState<Path|null>(null);
  const [nodeList, setNodeList] = useState<Node[]>([]);

  return (
    <>
      <Canvas nodeList={nodeList} setNodeList={setNodeList} actionclick={tools[tool].onClick}/>
      <ToolBar sTool={tool} setTool={setTool}/>
      <PathContext value={{path, setPath}}>
        <DetailBar/>
      </PathContext>
    </>
  )
}

export default App
