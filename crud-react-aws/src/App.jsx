import { useState } from 'react'
import EmployeeCrudPage from "./component/EmployeeCrudPage";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return <EmployeeCrudPage />;
}

export default App
