// Re-export useAuth from context so it can be imported from either location:
//   import { useAuth } from '../context/AuthContext'   ← original
//   import useAuth from '../hooks/useAuth'              ← guideline-compliant
export { useAuth as default } from '../context/AuthContext';
