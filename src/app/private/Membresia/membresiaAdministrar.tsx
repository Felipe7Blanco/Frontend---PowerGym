import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Modal } from "react-bootstrap";
import { crearMensaje } from "../../../utilities/funciones/mensajes";
import { servicioGet } from "../../../services/servicioGet";
import { servicioDelete } from "../../../services/servicioDelete";
import { memberships } from "../../../models/memberships";
import { URLS } from "../../../utilities/dominios/urls";

export const membresiaAdministrar = () => {
  /* Inicio logica de negocio */

  // Definicion Variables
  const [arreglomemberships, setArreglomemberships] = useState<memberships[]>(
    []
  );
  const [objmemberships, setObjmemberships] = useState<memberships>(
    new memberships("", 0, 0)
  );
  // variables ventana floatante
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  // ************************************************************************

  // Función para obtener membershipss
  const obtenermembershipss = async () => {
    const urlServicio = URLS.URL_BASE + URLS.producto_LISTAR;
    const resultado = await servicioGet.peticionGet(urlServicio);
    setArreglomemberships(resultado);
    return resultado;
  };
  // ************************************************************************

  // Eliminar memberships
  // **************************************************************************
  const borrarmemberships = async (codigo: number) => {
    const urlServicio = URLS.URL_BASE + URLS.producto_BORRAR + "/" + codigo;
    const resultado = await servicioDelete.peticionDelete(urlServicio);

    if (resultado.affected) {
      crearMensaje("success", "memberships eliminado");
    } else {
      crearMensaje("error", "Fallo al eliminar el memberships");
    }
    obtenermembershipss();
  };
  // **************************************************************************

  // Hook de react que se usa cuando se renderiza o refresca la página (vista)
  useEffect(() => {
    obtenermembershipss();
  }, []);
  // ************************************************************************

  /* Fin logica de negocio */

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="col-10">
        <h4 className="fst-italic fw-bold text-center"> Listar membershipss</h4>

        <div className="d-flex justify-content-end">
          <Link to="/add" className="btn btn-primary">
            <i className="fa fa-plus mx-2"></i> Registrar
          </Link>
        </div>

        <table className="table table-striped table-hover mt-4">
          <thead className="table-dark text-white">
            <tr>
              <th style={{ width: "20%" }}> Codigo</th>
              <th style={{ width: "40%" }}> Nombre</th>
              <th style={{ width: "40%" }}> Precio</th>
            </tr>
          </thead>
          <tbody>
            {/* Inicio Listado membershipss */}
            {arreglomemberships.map((objmemberships, indice) => (
              <tr key={indice}>
                <td>{indice + 1}</td>
                <td>{objmemberships.idMem}</td>
                <td>{objmemberships.nameM}</td>
                <td>{objmemberships.price}</td>
                <td>
                  <Link
                    to={"/update/" + objmemberships.idMem}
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
                      // asignar el objeto seleccionado a la variable objmemberships
                      setObjmemberships(objmemberships);
                    }}
                  >
                    <i className="fa fa-trash"></i>
                  </a>
                </td>
              </tr>
            ))}
            {/* Fin Listado membershipss */}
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
            ¿Está seguro de eliminar la membresia?
            <br />
            <strong>{objmemberships.nameM}</strong>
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
                borrarmemberships(objmemberships.idMem);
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
