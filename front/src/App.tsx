import { useState } from "react";
import AppToolBar from "./components/AppToolBar/AppToolBar";
import { Route, Routes } from "react-router-dom";
import LoginUser from "./features/LoginUser";
import SigninUser from "./features/SigninUser";

function App() {
  return (
    <>
        <AppToolBar />
      <div className="m-4">
        <Routes>
          <Route path="/login" element={<LoginUser />} />
          <Route path="/signin" element={<SigninUser />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
