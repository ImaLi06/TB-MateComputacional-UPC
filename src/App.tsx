import './App.css'
import ToolBar from './pages/Home/toolBar'
import DetailBar from './pages/Home/detailBar'
import { useState } from 'react';
import type { Path } from './common/types/path';
import { PathContext } from './common/contexts/pathContext';
import Canvas from './pages/Home/canvas';

function App() {
  const [tool, setTool] = useState("cursor");
  const [path, setPath] = useState<Path|null>(null);

  return (
    <>
      <Canvas/>
      <ToolBar sTool={tool} setTool={setTool}/>
      <PathContext value={{path, setPath}}>
        <DetailBar/>
      </PathContext>
    </>
  )
}

export default App
