import { Route, Routes } from "react-router-dom";
import { lazy } from "react";
import { Error } from "../app/shared/Error";
import { Bienvenida } from "../app/private/container/bienvenida";
import { membresiaListar } from "../app/private/Membresia/membresiaListar";

import { membresiaCrear } from "../app/private/Membresia/membresiaCrear";
import { membresiaActualizar } from "../app/private/Membresia/membresiaActualizar";
import { productoAdministrar } from "../app/private/Producto/productoAdministrar";
import { productoListar } from "../app/private/Producto/productoListar";
import { productoActualizar } from "../app/private/Producto/productoActualizar";
import { productoCrear } from "../app/private/Producto/productoCrear";
import { membresiaAdministrar } from "../app/private/Membresia/membresiaAdministrar";

const LazyBienvenida = lazy(() =>
  import("../app/private/container/bienvenida").then(() => ({
    default: Bienvenida,
  }))
);
const LazyError = lazy(() =>
  import("../app/shared/Error").then(() => ({ default: Error }))
);

/**Membresia  */
const LazyMembresiaListar = lazy(() =>
  import("../app/private/Membresia/membresiaListar").then(() => ({
    default: membresiaListar,
  }))
);
const LazyMembresiaAdministrar = lazy(() =>
  import("../app/private/Membresia/membresiaAdministrar").then(() => ({
    default: membresiaAdministrar,
  }))
);
const LazyMembresiCrear = lazy(() =>
  import("../app/private/Membresia/membresiaCrear").then(() => ({
    default: membresiaCrear,
  }))
);
const LazyMembresiaActualizar = lazy(() =>
  import("../app/private/Membresia/membresiaActualizar").then(() => ({
    default: membresiaActualizar,
  }))
);

/*Producto  */
const LazyProductoAdministrar = lazy(() =>
  import("../app/private/Producto/productoAdministrar").then(() => ({
    default: productoAdministrar,
  }))
);
const LazyProductoListar = lazy(() =>
  import("../app/private/Producto/productoListar").then(() => ({
    default: productoListar,
  }))
);
const LazyProductoActualizar = lazy(() =>
  import("../app/private/Producto/productoActualizar").then(() => ({
    default: productoActualizar,
  }))
);
const LazyProductoCrear = lazy(() =>
  import("../app/private/Producto/productoCrear").then(() => ({
    default: productoCrear,
  }))
);

export const ruteoInterno = () => {
  return (
    <Routes>
      {/*Rutas contenido */}
      <Route path="welcome" element={<LazyBienvenida />} />

      {/*Rutas privadas */}
      <Route path="/membresiaListar" element={<LazyMembresiaListar/>} />
      <Route path="/MembresiaAdministrar" element={<LazyMembresiaAdministrar/>} />
      <Route path="/MembresiaCrear" element={<LazyMembresiCrear/>} />
      <Route path="/MembresiaActualizar" element={<LazyMembresiaActualizar/>} />

      {/*Rutas depaartamento */}
      <Route path="/productoActualizar" element={<LazyProductoAdministrar />} />
      <Route path="/productoListar" element={<LazyProductoListar/>} />
      <Route path="/productoCrear" element={<LazyProductoCrear/>} />
      <Route path="/productoAdministrar" element={<LazyProductoActualizar/>} />
 

      {/*<Route
        path="/update/:idProd"
        element={<productoActualizar />}
      />
    */}
    
      {/* rutas obligatorias */}
      <Route path="/" element={<LazyBienvenida />} />
      <Route path="*" element={<LazyError />} />
    </Routes>
  );
};
