import './App.css'
import ToolBar from './pages/Home/toolBar'
import DetailBar from './pages/Home/detailBar'
import { useState } from 'react';

function App() {
  let [tool, setTool] = useState("cursor");

  return (
    <>
      <ToolBar sTool={tool} setTool={setTool}/>
      <DetailBar/>
    </>
  )
}

export default App
