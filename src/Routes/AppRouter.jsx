import { Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import Detail from "../Pages/Detail";
const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/detail/:id" element={<Detail />} />
    </Routes>
  );
};

export default AppRouter;




