import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Modal } from "react-bootstrap";
import { crearMensaje } from "../../../utilities/funciones/mensajes";
import { servicioGet } from "../../../services/servicioGet";
import { servicioDelete } from "../../../services/servicioDelete";
import { products } from "../../../models/products";
import { URLS } from "../../../utilities/dominios/urls";

export const productoAdministrar = () => {
  /* Inicio logica de negocio */

  // Definicion Variables
  const [arregloproducts, setArregloproducts] = useState<products[]>([]);
  const [objproducts, setObjproducts] = useState<products>(
    new products(0, "", "", 0, 0)
  );
  // variables ventana floatante
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  // ************************************************************************

  // Función para obtener productss
  const obtenerproductss = async () => {
    const urlServicio = URLS.URL_BASE + URLS.producto_LISTAR;
    const resultado = await servicioGet.peticionGet(urlServicio);
    setArregloproducts(resultado);
    return resultado;
  };
  // ************************************************************************

  // Eliminar products
  // **************************************************************************
  const borrarproducts = async (codigo: number) => {
    const urlServicio = URLS.URL_BASE + URLS.producto_BORRAR + "/" + codigo;
    const resultado = await servicioDelete.peticionDelete(urlServicio);

    if (resultado.affected) {
      crearMensaje("success", "products eliminado");
    } else {
      crearMensaje("error", "Fallo al eliminar el products");
    }
    obtenerproductss();
  };
  // **************************************************************************

  // Hook de react que se usa cuando se renderiza o refresca la página (vista)
  useEffect(() => {
    obtenerproductss();
  }, []);
  // ************************************************************************

  /* Fin logica de negocio */

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="col-10">
        <h4 className="fst-italic fw-bold text-center"> Listar productss</h4>

        <div className="d-flex justify-content-end">
          <Link to="/add" className="btn btn-primary">
            <i className="fa fa-plus mx-2"></i> Registrar
          </Link>
        </div>

        <table className="table table-striped table-hover mt-4">
          <thead className="table-dark text-white">
            <tr>
              <th style={{ width: "10%" }}> Codigo</th>
              <th style={{ width: "25%" }}> Nombre</th>
              <th style={{ width: "25%" }}> Descripción</th>
              <th style={{ width: "10%" }}> Precio</th>
              <th style={{ width: "10%" }}> Estado</th>
            </tr>
          </thead>
          <tbody>
            {/* Inicio Listado productss */}
            {arregloproducts.map((objproducts, indice) => (
              <tr key={indice}>
                <td>{indice + 1}</td>
                <td>{objproducts.namep}</td>
                <td>{objproducts.description}</td>
                <td>{objproducts.price}</td>
                <td className={objproducts.status==1
                  ? "test-succes"
                  : "text-danger"
                }>{objproducts.status ==1 ? "Disponible" : "Agotado"}</td>
                <td>
                  <Link
                    to={"/update/" + objproducts.idProduct}
                    className="btn btn-primary"
                  >
                    <i className="fa fa-edit"></i>
                  </Link>
                  <a
                    href="#"
                    className="btn btn-danger mx-2"
                    onClick={(evento) => {
                      // cancelar que se refresque la pantalla
                      evento.preventDefault();
                      // Mostrar la ventana modal
                      setShow(true);
                      // asignar el objeto seleccionado a la variable objproducts
                      setObjproducts(objproducts);
                    }}
                  >
                    <i className="fa fa-trash"></i>
                  </a>
                </td>
              </tr>
            ))}
            {/* Fin Listado productss */}
          </tbody>
        </table>
        {/* Inicio: Ventana Modal */}
        <Modal
          show={show}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton className="bg-dark text-white">
            <Modal.Title className="fst-italic fw-semibold">
              Eliminar producto
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            ¿Está seguro de eliminar el producto?
            <br />
            <strong>{objproducts.namep}</strong>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={(e) => {
                setShow(false);
              }}
            >
              Cancelar
            </Button>
            <Button
              variant="danger"
              onClick={(e) => {
                borrarproducts(objproducts.idProduct);
                setShow(false);
              }}
            >
              Eliminar
            </Button>
          </Modal.Footer>
        </Modal>
        {/* Fin: Ventana Modal */}
      </div>
    </div>
  );
};
