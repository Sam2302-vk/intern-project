import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import ExpenseList from "./components/ExpenseList"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/expense" element={<ExpenseList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
