import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { crearMensaje } from "../../../utilities/funciones/mensajes";
import { ServicioPost } from "../../../services/servicioPost";
import { useFormulario } from "../../../utilities/hooks/useFormulario";
import { products } from "../../../models/products";
import { URLS } from "../../../utilities/dominios/urls";

export const productoCrear = () => {
  /* Inicio logica de negocio */
  // Variables
  // tipo para administracion del formulario
  type formaHtml = React.FormEvent<HTMLFormElement>;

  const [enProceso, setEnProceso] = useState<boolean>(false);
  let { namep, description, price, status, dobleEnlace, objeto } =
    useFormulario<products>(new products(0, "", "", 1, 1));

  const navegacion = useNavigate();
  // *******************************************************************

  // Función para limpiar cajas
  const limpiarCajas = (formulario: HTMLFormElement) => {
    formulario.reset();

    objeto.namep = "";
    objeto.description = "";
    objeto.price = 0;
    objeto.status = 0;

    formulario.nombreproducts.value = "";
    formulario.estadoproducts.value = 0;

    formulario.classList.remove("was-validated");
  };

  // Crear el products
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
      const urlServicio = URLS.URL_BASE + URLS.producto_CREAR;
      const resultado = await ServicioPost.peticionPost(urlServicio, objeto);
      console.log(resultado);

      if (resultado.codproducts) {
        setEnProceso(false);
        crearMensaje("success", "products creado con éxito");
        navegacion("/admin");
      } else {
        crearMensaje("error", "Fallo  al crear el products");
      }
      limpiarCajas(formulario);
    }
  };
  /* Fin logica de negocio */

  return (
    <div className="mt-5 d-flex justify-content-center">
      <div className="col-md-8">
        <h4 className="fst-italic fw-bold text-center"> Registrar Producto</h4>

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
              <Form.Group className="mb-4" controlId="nombreproducts">
                <Form.Label>
                  <span className="rojito">*</span> Producto
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nombreproducts"
                  value={namep}
                  onChange={dobleEnlace}
                  autoFocus
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="Descripciónproducts">
                <Form.Label>
                  <span className="rojito">*</span> Descripción
                </Form.Label>
                <Form.Control
                  type="text"
                  name="description"
                  value={description}
                  onChange={dobleEnlace}
                  autoFocus
                  required
                />
              </Form.Group>

                <Form.Group className="mb-4" controlId="priceproducts">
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


              <Form.Group>
                <Form.Group id="estado" className="mb-4">
                  <Form.Label>
                    <span className="rojito">*</span> Estado
                  </Form.Label>
                  <Form.Select
                    required
                    name="estadoproducts"
                    value={status}
                    onChange={dobleEnlace}
                  >
                    <option value="">Seleccione el estado</option>
                    <option value={1}>Activo</option>
                    <option value={2}>Inactivo</option>
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    Seleccione el estado del products
                  </Form.Control.Feedback>
                </Form.Group>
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
