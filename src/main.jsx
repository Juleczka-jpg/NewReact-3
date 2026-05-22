import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import DateTimeApp from './App.jsx'
import CodeSnippet from './App2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <CodeSnippet />
  </StrictMode>,
)
