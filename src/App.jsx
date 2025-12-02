import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import LoginPage from './pages/LoginPage'
import DemoAnalysisPage from './pages/DemoAnalysisPage'
import AnalysisPreviewPage from './pages/AnalysisPreviewPage'
import AnalysisProgressPage from './pages/AnalysisProgressPage'
import AnalysisResultPage from './pages/AnalysisResultPage'
import RecapitulationPage from './pages/RecapitulationPage'
import HistoryPage from './pages/HistoryPage'


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path='/Login' element={<LoginPage/>}/>
        <Route path='/Demo' element={<DemoAnalysisPage/>}/>
        <Route path='/Analysis' element={<AnalysisPreviewPage/>}/>
        <Route path='/Progress' element={<AnalysisProgressPage/>}/>
        <Route path='/Result' element={<AnalysisResultPage/>}/>
        <Route path='/Recap' element={<RecapitulationPage/>}/>
        <Route path='/History' element={<HistoryPage/>}/>
      </Routes>
    </div>
  )
}

export default App
