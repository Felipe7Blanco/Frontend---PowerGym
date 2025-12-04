import { useEffect, useState } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";
import { Button, Form } from "react-bootstrap";
import { crearMensaje } from "../../../utilities/funciones/mensajes";

import { ServicioPut } from "../../../services/servicioPut";
import { servicioGet } from "../../../services/servicioGet";
import { useFormulario } from "../../../utilities/hooks/useFormulario";
import { products } from "../../../models/products";
import { URLS } from "../../../utilities/dominios/urls";

export const productoActualizar = () => {
  /* Inicio logica de negocio */
  // Variables
  // tipo para administracion del formulario
  type formaHtml = React.FormEvent<HTMLFormElement>;

  const [enProceso, setEnProceso] = useState<boolean>(false);
  let { namep, description, status, price, dobleEnlace, objeto } =
    useFormulario<products>(new products(0, "", "", 0, 0));

  const navegacion = useNavigate();

  // buscar codigo enviado por la url como parametro
  let { codproducts } = useParams();

  // variable para la carga de la informacion en el formulario
  let [cargaFinalizada, setCargaFinalizada] = useState<boolean>(false);
  // *******************************************************************

  // Función para limpiar cajas
  const limpiarCajas = (formulario: HTMLFormElement) => {
    formulario.reset();

    objeto.idProduct = 0;
    objeto.namep = "";
    objeto.description = "";
    objeto.status = 0;
    objeto.price = 0;

    formulario.idproduct.value = 0;
    formulario.nombreproducts.value = "";
    formulario.descripcion.value = "";
    formulario.estadoproducts.value = 0;
    formulario.precioproducts.value = 0;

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
      const urlServicio = URLS.URL_BASE + URLS.producto_ACTUALIZAR;
      const resultado = await ServicioPut.peticionPut(urlServicio, objeto);

      if (resultado.affected) {
        setEnProceso(false);
        crearMensaje("success", "products Actualizado con éxito");
        navegacion("/admin");
      } else {
        crearMensaje("error", "Fallo  al Actualizar el products");
      }
      limpiarCajas(formulario);
    }
  };

  // Función para buscar un products por el codigo
  const buscarproducts = async () => {
    const urlServicio = URLS.URL_BASE + URLS.producto_LISTAR_UNO + "/" + codproducts;

    const resultado = await servicioGet.peticionGet(urlServicio);
    console.log(resultado);

    /* Cargar los datos al objeto */
    objeto.idProduct = resultado.id;
    objeto.namep = resultado.namep;
    objeto.description = resultado.description;
    objeto.status = resultado.status;
    objeto.price = resultado.price;
    if (resultado.codproducts != 0) {
      setCargaFinalizada(true);
    }
    return resultado;
  };
  // ************************************************************************

  // Hook de react que se usa cuando se renderiza o refresca la página (vista)
  useEffect(
    () => {
      buscarproducts();
    },
    [] /* refresca las variables dentro del arreglo */
  );
  // ************************************************************************

  /* Fin logica de negocio */

  return (
    <div className="mt-5 d-flex justify-content-center">
      <div className="col-md-8">
        <h4 className="fst-italic fw-bold text-center"> Actualizar products</h4>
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
                <Form.Group className="mb-4" controlId="nombreproducts">
                  <Form.Label>
                    <span className="rojito">*</span> Nombre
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


                <Form.Group className="mb-4" controlId="descrition">
                  <Form.Label>
                    <span className="rojito">*</span> Descripción
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="descrition"
                    value={description}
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
