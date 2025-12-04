import React, { useState } from "react";
import { Button, Form, InputGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { crearMensaje } from "../../utilities/funciones/mensajes";
import { useFormulario } from "../../utilities/hooks/useFormulario";
import { acces } from "../../models/acces";
import { AccesoService } from "../../services/AccesoService";
import { DatoSesion } from "../../models/datoSesion";

export const Sesion = () => {
  /* Inicio: Logica de negocio */
  type formulario = React.FormEvent<HTMLFormElement>;
  const [enProceso, setEnproceso] = useState<boolean>(false);
  
  let { nameAcces, passwordAccess,  dobleEnlace, objeto } = useFormulario<acces>(
    new acces(0, "", "")
  );
  
  let navegacion = useNavigate();

  const enviarFormulario = async (frm: formulario) => {
    frm.preventDefault();
    setEnproceso(true);
    const objFrm = frm.currentTarget;

    objFrm.classList.add("was-validated");
    
    if (objFrm.checkValidity() === false) {
      frm.preventDefault();
      frm.stopPropagation();
      setEnproceso(false);
      return;
    }

    try {
      // CAMBIO 1: ELIMINADO el cifrado SHA-512 - enviar contraseña en texto plano
      // El backend se encargará de comparar con bcrypt
      const respuesta = await AccesoService.inicioSesion(objeto);
      
      // CAMBIO 2: Verificar si hay error en la respuesta
      if (respuesta.error) {
        crearMensaje("Error", respuesta.error);
        setEnproceso(false);
        return;
      }

      const token = respuesta?.tokenApp;

      if (token) {
        const objRecibido: any = jwtDecode(token);
        const datoUsuario = new DatoSesion(
          objRecibido.nameUser,
          objRecibido.lastnameUser, // CAMBIO 3: Corregido de LastNameUser a lastnameUser
          objRecibido.idRol,
          objRecibido.phoneUser,
          objRecibido.nameAcces,
          objRecibido.passwordAccess,
          objRecibido.statusAcces
        );

        crearMensaje("success", "Bienvenido " + datoUsuario.name);
        localStorage.setItem("TOKEN_AUTORIZACION", token);
        navegacion("/dash");
      } else {
        crearMensaje("Error", "Error al iniciar sesión");
      }
    } catch (error) {
      console.error("Error en inicio de sesión:", error);
      crearMensaje("Error", "Error al iniciar sesión");
    }

    setEnproceso(false);
    limpiarCajas(objFrm);
  };

  // CAMBIO 4: Corregir la función limpiarCajas
  const limpiarCajas = (formulario: HTMLFormElement) => {
    formulario.reset();
    objeto.nameAcces = "";
    objeto.passwordAccess = "";
    formulario.classList.remove("was-validated");
  };

  /* Fin: Logica de negocio */

  return (
    <section className="vh-lg-100 mt-5 mt-lg-0 bg-soft d-flex align-items-center fondo-sesion">
      <div className="container-fluid">
        <div
          className="row justify-content-left form-bg-image"
          data-background-lg="../../assets/img/illustrations/signin.svg"
        >
          <div className="col-12 d-flex align-items-center justify-content-center">
            <div className="bg-white shadow border-0 rounded border-light p-4 p-lg-5 w-100 fmxw-500">
              <div className="text-center text-md-center mb-4 mt-md-0">
                <h1 className="mb-0 h3 fs-4 fst-italic">Power Gym Tunja</h1>
              </div>
              <Form
                className="mt-4"
                validated={enProceso}
                onSubmit={enviarFormulario}
              >
                {/* CAMBIO 5: controlId correcto */}
                <Form.Group controlId="nombreAcceso" className="mb-4">
                  <Form.Label>
                    <span className="rojitofs-4">*</span>&nbsp; Correo
                  </Form.Label>
                  <InputGroup>
                    <InputGroup.Text>
                      <i className="fa fa-envelope"></i>
                    </InputGroup.Text>
                    <Form.Control
                      type="email"
                      name="nameAcces"
                      value={nameAcces}
                      onChange={dobleEnlace}
                      required
                      autoFocus
                    />
                  </InputGroup>
                </Form.Group>

                {/* CAMBIO 6: controlId correcto y eliminado Form.Group anidado */}
                <Form.Group controlId="claveAcceso" className="mb-4">
                  <Form.Label>
                    <span className="rojitofs-4">*</span>&nbsp; Contraseña
                  </Form.Label>
                  <InputGroup>
                    <InputGroup.Text>
                      <i className="fa fa-key"></i>
                    </InputGroup.Text>
                    <Form.Control
                      type="password"
                      name="passwordAccess"
                      value={passwordAccess}
                      onChange={dobleEnlace}
                      required
                    />
                  </InputGroup>
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100">
                  Acceder
                </Button>
              </Form>

              <div className="d-flex justify-content-center align-items-center mt-4">
                <span className="fw-normal">
                  ¿No tienes una cuenta? &nbsp;
                  <Link to="/registro" className="fw-bold text-primary">
                    Click aqui
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};