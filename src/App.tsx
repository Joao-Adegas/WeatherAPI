import Dashboard from "./pages/Dashboard/Dashboard.tsx"
import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import "../src/App.sass"

function App() {
  return (

      <Router>
        <Routes>
          <Route path="/" element={<Dashboard/>}/>
        </Routes>
      </Router>

  )
}

export default App
