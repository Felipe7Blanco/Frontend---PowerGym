import { useEffect, useState } from "react";
import { products } from "../../../models/products";
import { URLS } from "../../../utilities/dominios/urls";
import { servicioGet } from "../../../services/servicioGet";

export const productoListar = () => {
  /**Inicio logica de negocio */
  //definidición de variables
  const [arregloproducts, setArregloproducts] = useState<products[]>([]);

  /**funcion para obtener products */
  const obtenerProductos = async () => {
    const urlServicio = URLS.URL_BASE + URLS.producto_LISTAR;
    const resultado = await servicioGet.peticionGet(urlServicio);
    setArregloproducts(resultado);
    return resultado;
  };

  /**Hook de react  que se usa para renderizar o refrescar la pagina (vista)*/
  useEffect(() => {
    obtenerProductos();
  }, []);

  /**Fin logica de negocio */

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="col-10">
        <h4 className="fst-italic fw-bold text-center">
          {" "}
          Listar Departamentos
        </h4>

        <table className="table table-striped table-hover mt-4">
          <thead className="table-dark text-white">
            <tr>
              <th style={{ width: "10%" }}> Codigo</th>
              <th style={{ width: "25%" }}> Nombre</th>
              <th style={{ width: "25%" }}> Descripción</th>
              <th style={{ width: "20%" }}> Precio</th>
              <th style={{ width: "10%" }}> Estado</th>
            </tr>
          </thead>
          <tbody>
            {/* Inicio Listado departamentos */}
            {arregloproducts.map((objProduct, indice) => (
              <tr key={indice + 1}>
                <td>{indice}</td>
                <td>{objProduct.idProduct}</td>
                <td>{objProduct.namep}</td>
                <td
                  className={
                    objProduct.description == ""
                      ? "text-success"
                      : "text-danger"
                  }
                >
                  {objProduct.price == 0 }
                  {objProduct.status == 1 ? "Activo" : "Inactivo"}
                </td>
              </tr>
            ))}
            {/* Fin Listado departamentos */}
          </tbody>
        </table>
      </div>
    </div>
  );
};
