import { lazy } from "react";
import { Sesion } from "../app/public/Sesion";
import { Registro } from "../app/public/Registro";
import { Route, Routes } from "react-router-dom";
import { Vigilante } from "../security/vigilante";
import { Error } from "../app/shared/Error";
import { TableroPrincipal } from "../app/private/container/tableroPrincipal";

const LazySesion = lazy(() =>
  import("../app/public/Sesion").then(() => ({ default: Sesion }))
);
const LazyRegistro = lazy(() =>
  import("../app/public/Registro").then(() => ({ default: Registro }))
);
const LazyError = lazy(() =>
  import("../app/shared/Error").then(() => ({ default: Error }))
);
const LazyTablero = lazy(() =>
  import("../app/private/container/tableroPrincipal").then(() => ({
    default: TableroPrincipal,
  }))
);

export const RuteoMain = () => {
  return (
    <Routes>
      <Route path="/login" element={<LazySesion />} />
      <Route path="/registro" element={<LazyRegistro />} />
      <Route element={<Vigilante />}>
        <Route path="/dash*" element={<LazyTablero />} />
      </Route>
      {/**Las rutas obligatorias */}
      <Route path="/" element={<LazySesion />} />{" "}
      {/**Cambiarlo por un inicio de sesion */}
      <Route path="*" element={<LazyError />} />
    </Routes>
  );
};
