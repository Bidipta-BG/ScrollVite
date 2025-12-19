import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import DesignDetails from "../pages/DesignDetails";
import Customize from "../pages/Customize";
import Share from "../pages/Share";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/design/:designKey" element={<DesignDetails />} />
      <Route path="/customize/:designKey" element={<Customize />} />
      <Route path="/share/:slug" element={<Share />} />
    </Routes>
  );
}
