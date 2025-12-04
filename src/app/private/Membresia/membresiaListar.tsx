import { useEffect, useState } from "react";

import { URLS } from "../../../utilities/dominios/urls";
import { servicioGet } from "../../../services/servicioGet";
import { memberships } from "../../../models/memberships";

export const membresiaListar = () => {
  /**Inicio logica de negocio */
  //definidición de variables
  const [arreglomemberships, setArreglomemberships] = useState<memberships[]>([]);

  /**funcion para obtener memberships */
  const obtenermembresias = async () => {
    const urlServicio = URLS.URL_BASE + URLS.MEMBRESIA_LISTAR;
    const resultado = await servicioGet.peticionGet(urlServicio);
    setArreglomemberships(resultado);
    return resultado;
  };

  /**Hook de react  que se usa para renderizar o refrescar la pagina (vista)*/
  useEffect(() => {
    obtenermembresias();
  }, []);

  /**Fin logica de negocio */

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="col-10">
        <h4 className="fst-italic fw-bold text-center">
          {" "}
          Listar lazyMembresiaAdministrarstrar
        </h4>

        <table className="table table-striped table-hover mt-4">
          <thead className="table-dark text-white">
            <tr>
              <th style={{ width: "20%" }}> Codigo</th>
              <th style={{ width: "40%" }}> Nombre</th>
              <th style={{ width: "40%" }}> Precio</th>
            </tr>
          </thead>
          <tbody>
            {/* Inicio Listado lazyMembresiaAdministrarstrar */}
            {arreglomemberships.map((objmembresia, indice) => (
              <tr key={indice + 1}>
                <td>{indice}</td>
                <td>{objmembresia.idMem}</td>
                <td>{objmembresia.nameM}</td>
                <td>{objmembresia.price}</td>
              </tr>
            ))}
            {/* Fin Listado lazyMembresiaAdministrar*/}
          </tbody>
        </table>
      </div>
    </div>
  );
};
