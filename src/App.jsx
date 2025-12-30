import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/Home'
import ReleasePage from './pages/Release'
import RefreshPage from './pages/Refresh'

function App () {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/releases/:releaseId' element={<ReleasePage />} />
      <Route path='/refresh' element={<RefreshPage />} />
    </Routes>
  )
}

export default App
