import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import { UserProvider } from './context/UserContext.tsx'
import './index.css'
import App from './App.tsx'
import { ExerciseProvider } from './context/ExerciseContext.tsx'
import { RoutineProvider } from './context/RoutineContext.tsx'

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to find the root element');
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <ExerciseProvider>
          <RoutineProvider>
            <App />
          </RoutineProvider>
        </ExerciseProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode>
);
