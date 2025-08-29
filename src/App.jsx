import { useState } from 'react'
import './App.css'
import Quiz from './components/Quiz'
import QuizWithFunction from './QuizWithFunction'
import { BrowserRouter, Route, Routes } from 'react-router'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/qcm" element={<Quiz />} />
          <Route path="/code" element={<QuizWithFunction />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
