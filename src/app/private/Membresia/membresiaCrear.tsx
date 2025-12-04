import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { crearMensaje } from "../../../utilities/funciones/mensajes";
import { ServicioPost } from "../../../services/servicioPost";
import { useFormulario } from "../../../utilities/hooks/useFormulario";
import { memberships } from "../../../models/memberships";
import { URLS } from "../../../utilities/dominios/urls";

export const membresiaCrear = () => {
  /* Inicio logica de negocio */
  // Variables
  // tipo para administracion del formulario
  type formaHtml = React.FormEvent<HTMLFormElement>;

  const [enProceso, setEnProceso] = useState<boolean>(false);
  let { nameM, price, dobleEnlace, objeto } = useFormulario<memberships>(
    new memberships(" ", 0, 0)
  );

  const navegacion = useNavigate();
  // *******************************************************************

  // Función para limpiar cajas
  const limpiarCajas = (formulario: HTMLFormElement) => {
    formulario.reset();

    objeto.nameM = "";
    objeto.price = 0;

    formulario.nombrememberships.value = "";
    formulario.estadomemberships.value = 0;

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
      const urlServicio = URLS.URL_BASE + URLS.MEMBRESIA_CREAR;
      const resultado = await ServicioPost.peticionPost(urlServicio, objeto);
      console.log(resultado);

      if (resultado.codmemberships) {
        setEnProceso(false);
        crearMensaje("success", "memberships creado con éxito");
        navegacion("/admin");
      } else {
        crearMensaje("error", "Fallo  al crear el memberships");
      }
      limpiarCajas(formulario);
    }
  };
  /* Fin logica de negocio */

  return (
    <div className="mt-5 d-flex justify-content-center">
      <div className="col-md-8">
        <h4 className="fst-italic fw-bold text-center"> Registrar membresia</h4>

        <div className="card mt-4">
          <div className="card-header bg-dark text-center text-white">
            <h5 className="fw-bold">Formulario para registrar</h5>
          </div>
          <div className="card-body">
            <Form
              className="mt-4"
              validated={enProceso}
              onSubmit={enviarFormulario}
            >
              <Form.Group className="mb-4" controlId="nombrememberships">
                <Form.Label>
                  <span className="rojito">*</span> membresia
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

              <Form.Group className="mb-4" controlId="pricememberships">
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
                  Registrar
                </Button>
                <Link to="/admin" className="btn btn-danger mx-2 col-2">
                  {" "}
                  Cancelar
                </Link>
              </span>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};
