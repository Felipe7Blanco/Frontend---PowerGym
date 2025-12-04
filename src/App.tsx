import React, { Suspense } from "react";
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-bootstrap";
import {RuteoMain} from "./routes/routerMain";

const cargarComponente = () => {
  return (
    <div className="d-flex justify-content-center">
      <div className="mt-3">
        <span className="spinner-grow spinner-grow-sm fs-4- fw-bold text-danger"></span>
        <br />
        <span className="text-center fst-italic fs-3 text-danger">
          cargando....
        </span>
      </div>
    </div>
  );
};

function App() {
    return (
      <BrowserRouter>
        <ToastContainer/>
        <Suspense fallback ={cargarComponente()}>
          <RuteoMain/>
        </Suspense>
      </BrowserRouter>
    );
}

export default App;
