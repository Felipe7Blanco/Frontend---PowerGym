import { useEffect, useState } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";
import { Button, Form } from "react-bootstrap";
import { crearMensaje } from "../../../utilities/funciones/mensajes";

import { ServicioPut } from "../../../services/servicioPut";
import { servicioGet } from "../../../services/servicioGet";
import { useFormulario } from "../../../utilities/hooks/useFormulario";
import { memberships } from "../../../models/memberships";
import { URLS } from "../../../utilities/dominios/urls";

export const membresiaActualizar = () => {
  /* Inicio logica de negocio */
  // Variables
  // tipo para administracion del formulario
  type formaHtml = React.FormEvent<HTMLFormElement>;

  const [enProceso, setEnProceso] = useState<boolean>(false);
  let { nameM, price, dobleEnlace, objeto } = useFormulario<memberships>(
    new memberships("", 0, 0)
  );

  const navegacion = useNavigate();

  // buscar codigo enviado por la url como parametro
  let { codmemberships } = useParams();

  // variable para la carga de la informacion en el formulario
  let [cargaFinalizada, setCargaFinalizada] = useState<boolean>(false);
  // *******************************************************************

  // Función para limpiar cajas
  const limpiarCajas = (formulario: HTMLFormElement) => {
    formulario.reset();

    objeto.idMem = 0;
    objeto.nameM = "";
    objeto.price = 0;

    formulario.idMem.value = 0;
    formulario.nameM.value = "";
    formulario.price.value = 0;

    formulario.classList.remove("was-validated");
  };

  // Crear el memberships
  // *******************************************************************
  const enviarFormulario = async (fh: formaHtml) => {
    fh.preventDefault();
    setEnProceso(true);
    const formulario = fh.currentTarget;
    formulario.classList.add("was-validated");

    if (formulario.checkValidity() === false) {
      fh.preventDefault();
      fh.stopPropagation();
    } else {
      const urlServicio = URLS.URL_BASE + URLS.MEMBRESIA_ACTUALIZAR;
      const resultado = await ServicioPut.peticionPut(urlServicio, objeto);

      if (resultado.affected) {
        setEnProceso(false);
        crearMensaje("success", "memberships Actualizado con éxito");
        navegacion("/admin");
      } else {
        crearMensaje("error", "Fallo  al Actualizar el memberships");
      }
      limpiarCajas(formulario);
    }
  };

  // Función para buscar un memberships por el codigo
  const buscarmemberships = async () => {
    const urlServicio =
      URLS.URL_BASE + URLS.MEMBRESIA_LISTAR_UNO + "/" + codmemberships;

    const resultado = await servicioGet.peticionGet(urlServicio);
    console.log(resultado);

    /* Cargar los datos al objeto */
    objeto.idMem = resultado.id;
    objeto.nameM = resultado.namep;
    objeto.price = resultado.price;
    if (resultado.codmemberships != 0) {
      setCargaFinalizada(true);
    }
    return resultado;
  };
  // ************************************************************************

  // Hook de react que se usa cuando se renderiza o refresca la página (vista)
  useEffect(
    () => {
      buscarmemberships();
    },
    [] /* refresca las variables dentro del arreglo */
  );
  // ************************************************************************

  /* Fin logica de negocio */

  return (
    <div className="mt-5 d-flex justify-content-center">
      <div className="col-md-8">
        <h4 className="fst-italic fw-bold text-center">
          {" "}
          Actualizar memberships
        </h4>
        {cargaFinalizada ? (
          <div className="card mt-4">
            <div className="card-header bg-dark text-center text-white">
              <h5 className="fw-bold">Formulario Actualizar</h5>
            </div>
            <div className="card-body">
              <Form
                className="mt-4"
                validated={enProceso}
                onSubmit={enviarFormulario}
              >
                <Form.Group className="mb-4" controlId="nombrememberships">
                  <Form.Label>
                    <span className="rojito">*</span> Nombre
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="nombrememberships"
                    value={nameM}
                    onChange={dobleEnlace}
                    autoFocus
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="price">
                  <Form.Label>
                    <span className="rojito">*</span> Precio
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="price"
                    value={price}
                    onChange={dobleEnlace}
                    autoFocus
                    required
                  />
                </Form.Group>

                <span className="d-flex justify-content-center">
                  <Button variant="primary" type="submit" className="col-2">
                    Actualizar
                  </Button>
                  <Link to="/admin" className="btn btn-danger mx-2 col-2">
                    {" "}
                    Cancelar
                  </Link>
                </span>
              </Form>
            </div>
          </div>
        ) : (
          <div className="d-flex justify-content-center">
            <div className="mt-3">
              <button className="btn btn-primary" type="button" disabled>
                <span
                  className="spinner-grow spinner-grow-sm"
                  role="status"
                  aria-hidden="true"
                ></span>
                Cargando ...
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
