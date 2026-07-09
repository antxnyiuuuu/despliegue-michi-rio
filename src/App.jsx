import { Routes, Route } from 'react-router-dom'
import { StartPage } from './pages/StartPage'
import { LevelSelectPage } from './pages/LevelSelectPage'
import { LevelOnePage } from './pages/LevelOnePage'
import { LevelTwoPage } from './pages/LevelTwoPage'
import { LevelThreePage } from './pages/LevelThreePage'
import { LevelFourPage } from './pages/LevelFourPage'
import { LevelFivePage } from './pages/LevelFivePage'
import { LevelSixPage } from './pages/LevelSixPage'
import { LevelSevenPage } from './pages/LevelSevenPage'
import { LevelEightPage } from './pages/LevelEightPage'
import { LevelNinePage } from './pages/LevelNinePage'
import { LevelTenPage } from './pages/LevelTenPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<StartPage />} />
      <Route path="/niveles" element={<LevelSelectPage />} />
      <Route path="/jugar/1" element={<LevelOnePage />} />
      <Route path="/jugar/2" element={<LevelTwoPage />} />
      <Route path="/jugar/3" element={<LevelThreePage />} />
      <Route path="/jugar/4" element={<LevelFourPage />} />
      <Route path="/jugar/5" element={<LevelFivePage />} />
      <Route path="/jugar/6" element={<LevelSixPage />} />
      <Route path="/jugar/7" element={<LevelSevenPage />} />
      <Route path="/jugar/8" element={<LevelEightPage />} />
      <Route path="/jugar/9" element={<LevelNinePage />} />
      <Route path="/jugar/10" element={<LevelTenPage />} />
      {/* Redirect legacy route */}
      <Route path="/jugar" element={<LevelOnePage />} />
    </Routes>
  )
}

export default App
