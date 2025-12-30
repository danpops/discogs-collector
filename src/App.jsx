import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/Home'
import ReleasePage from './pages/Release'

function App () {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/releases/:releaseId' element={<ReleasePage />} />
    </Routes>
  )
}

export default App
