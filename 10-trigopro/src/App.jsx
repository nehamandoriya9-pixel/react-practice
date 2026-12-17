import { Route, Routes } from "react-router-dom";
import Dashboard from "./components/dashboard/Dashboard";
import Layout from "./components/layout/Layout";
import Calculator from "./pages/Calculator";
import Graph from "./pages/Graph";
import UnitCircle from "./pages/UnitCircle";
import History from "./pages/History";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout/>}>
      <Route path="/" element={<Dashboard />}/>
      <Route path="/calculator" element={<Calculator/>}/>
      <Route path="/graph" element={<Graph/>}/>
      <Route path="/unit-circle" element={<UnitCircle/>}/>
      <Route path="/history" element={<History/>}/>
      </Route>
    </Routes>
  )
}
