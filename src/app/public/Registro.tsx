import { useState } from "react";
import { users } from "../../models/users";
import { useFormulario } from "../../utilities/hooks/useFormulario";
import { useNavigate } from "react-router-dom";
import { RegistroServicio } from "../../services/registroServicio";
import { jwtDecode } from "jwt-decode";
import { crearMensaje } from "../../utilities/funciones/mensajes";
import { Button, Form, InputGroup } from "react-bootstrap";
import DatePicker from "react-datepicker";

export const Registro = () => {
  /**Inicio logica de negocio */

  type formulario = React.FormEvent<HTMLFormElement>;
  const [fecha, setFecha] = useState<Date>(new Date());
  const [endProceso, setEndProceso] = useState<boolean>(false);
  const [confirmarClaveAcceso, setConfirmarClaveAcceso] = useState("");
  const [error, setError] = useState("");

  // CAMBIO 1: Actualizado el constructor con los nombres correctos
  let {
    idRol,
    nameUser,
    lastnameUser,
    genderUser,
    identificationUser,
    phoneUser,
    dateUser,
    epsUser,
    medicalHistoryUser,
    statusUser,
    nameAcces,
    passwordAccess,
    dobleEnlace,
    objeto,
  } = useFormulario<users>(
    new users(1, "", "", "", "", new Date(), "", "", 1, "", "", 1)
  );

  let navegacion = useNavigate();

  const enviarFormulario = async (frm: formulario) => {
    frm.preventDefault();
    setEndProceso(true);
    const objFrm = frm.currentTarget;
    objFrm.classList.add("was-validated");

    // CAMBIO 2: Comparar con passwordAccess (doble 's')
    if (passwordAccess !== confirmarClaveAcceso) {
      setError("las contraseñas no coinciden");
      setEndProceso(false);
      return;
    } else {
      setError("");
    }

    if (objFrm.checkValidity() == false) {
      frm.preventDefault();
      frm.stopPropagation();
    } else {
      objeto.dateUser = fecha;
      
      // CAMBIO 3: ELIMINADO SHA-512 - enviar contraseña en texto plano
      // El backend se encargará de cifrarla con bcrypt
      objeto.passwordAccess = passwordAccess;

      try {
        const respuesta = await RegistroServicio.registrarUsuario(objeto);

        // CAMBIO 4: Manejar la respuesta correctamente
        if (respuesta.tokenApp) {
          const objRecibido: any = jwtDecode(respuesta.tokenApp);
          const datosUsuario = new users(
            objRecibido.idRol,
            objRecibido.nameUser,
            objRecibido.identificationUser,
            objRecibido.lastnameUser,
            objRecibido.phoneUser,
            objRecibido.dateUser,
            objRecibido.epsUser,
            objRecibido.genderUser,
            objRecibido.medicalHistoryUser,
            objRecibido.statusUser,
            objRecibido.nameAcces,
            objRecibido.passwordAcces
          );

          crearMensaje("success", "Bienvenido " + datosUsuario.nameUser);
          localStorage.setItem("token autorización", respuesta.tokenApp);
          navegacion("/dash");
        } else {
          crearMensaje("Error", "Error al realizar el registro");
        }
      } catch (error: any) {
        // CAMBIO 5: Mejorar el manejo de errores
        if (error.message.includes("406")) {
          crearMensaje("Error", "El usuario ya existe");
        } else if (error.message.includes("409")) {
          crearMensaje("Error", "Conflicto al registrar el usuario");
        } else {
          crearMensaje("Error", "Error al realizar el registro");
        }
      }

      setEndProceso(false);
      limpiarCajas(objFrm);
    }
  };

  const limpiarCajas = (formulario: HTMLFormElement) => {
    formulario.reset();

    objeto.idRol = 1;
    objeto.nameUser = "";
    objeto.dateUser = new Date();
    objeto.lastnameUser = "";
    objeto.phoneUser = "";
    objeto.identificationUser = "";
    objeto.statusUser = 1;
    objeto.medicalHistoryUser = "";
    objeto.epsUser = "";
    objeto.nameAcces = "";
    objeto.passwordAccess = "";
    

    formulario.nombreAcceso.value = "";
    formulario.claveAcceso.value = "";
    setConfirmarClaveAcceso("");
    formulario.classList.remove("was-validated");
  };

  return (
    <section className="vh-lg-100 mt-5 mt-lg-0 bg-soft d-flex align-items-center">
      <div className="container">
        <div
          className="row justify-content-center form-bg-image"
          data-background-lg="../../assets/img/illustrations/signin.svg"
        >
          <div className="col-12 d-flex align-items-center justify-content-center">
            <div className="bg-white shadow border-0 rounded border-light p-4 p-lg-5 w-100 fmxw-500">
              <div className="text-center text-md-center mb-4 mt-md-0">
                <h1 className="mb-0 h3 mt-5">Crea tu cuenta </h1>
              </div>
              <Form
                className="mt-4"
                validated={endProceso}
                onSubmit={enviarFormulario}
              >
                <div className="mb-4">
                  <div className="row">
                    <Form.Group controlId="nombreUsuario" className="mb-4">
                      <Form.Label>
                        <span className="rojitofs-4"></span>&nbsp; Nombres
                      </Form.Label>
                      <InputGroup>
                        <InputGroup.Text>
                          <i className=""></i>
                        </InputGroup.Text>
                        <Form.Control
                          type="text"
                          name="nameUser"
                          value={nameUser}
                          onChange={dobleEnlace}
                          required
                          autoFocus
                        />
                      </InputGroup>
                    </Form.Group>

                    <Form.Group controlId="lastnameUser" className="mb-4">
                      <Form.Label>
                        <span className="rojitofs-4"></span>&nbsp; Apellidos
                      </Form.Label>
                      <InputGroup>
                        <InputGroup.Text>
                          <i className=""></i>
                        </InputGroup.Text>
                        <Form.Control
                          type="text"
                          name="lastnameUser"
                          value={lastnameUser}
                          onChange={dobleEnlace}
                          required
                        />
                      </InputGroup>
                    </Form.Group>

                    <Form.Group controlId="identification" className="mb-4">
                      <Form.Label>
                        <span className="rojitofs-4"></span>&nbsp; Numero de
                        identificación
                      </Form.Label>
                      <InputGroup>
                        <InputGroup.Text>
                          <i className=""></i>
                        </InputGroup.Text>
                        <Form.Control
                          type="text"
                          name="identificationUser"
                          value={identificationUser}
                          onChange={dobleEnlace}
                          required
                        />
                      </InputGroup>
                    </Form.Group>

                    <Form.Group controlId="telefonoUsuario" className="mb-4">
                      <Form.Label>
                        <span className="rojitofs-4"></span>&nbsp; Telefono
                      </Form.Label>
                      <InputGroup>
                        <Form.Control
                          type="text"
                          name="phoneUser"
                          value={phoneUser}
                          onChange={dobleEnlace}
                          required
                        />
                      </InputGroup>
                    </Form.Group>

                    <Form.Group controlId="generoUsuario" className=" mb-4 ">
                      <Form.Label>Genero</Form.Label>
                      <InputGroup>
                        <InputGroup.Text>
                          <i className="fa fa-female"></i>
                        </InputGroup.Text>

                        <Form.Select
                          name="genderUser"
                          value={genderUser}
                          onChange={dobleEnlace}
                          required
                        >
                          <option value="1">Masculino</option>
                          <option value="2">Femenino</option>
                        </Form.Select>
                      </InputGroup>
                    </Form.Group>

                    <Form.Group controlId="epsUser" className=" mb-4 ">
                      <Form.Label>Selecciona tu EPS</Form.Label>
                      <InputGroup>
                        <InputGroup.Text>
                          <i className="fa fa-female"></i>
                        </InputGroup.Text>

                        <Form.Select
                          name="epsUser"
                          value={epsUser}
                          onChange={dobleEnlace}
                          required
                        >
                          <option value="1">Aliansalud</option>
                          <option value="2">Compensar</option>
                          <option value="3">Cruz Blanca</option>
                          <option value="4">Famisanar</option>
                          <option value="5">Nueva EPS</option>
                          <option value="6">Sanitas</option>
                          <option value="7">Salud Total</option>
                          <option value="8">Sura </option>
                        </Form.Select>
                      </InputGroup>
                    </Form.Group>

                    <Form.Group controlId="historialmedico" className=" mb-4 ">
                      <Form.Label>¿Tienes alguna condición medica?</Form.Label>
                      <InputGroup>
                        <InputGroup.Text>
                          <i className="fa fa-female"></i>
                        </InputGroup.Text>

                        <Form.Select
                          name="medicalHistoryUser"
                          value={medicalHistoryUser}
                          onChange={dobleEnlace}
                          required
                        >
                          <option value="1">Ninguna</option>
                          <option value="2">Cardio vascular</option>
                          <option value="3">Respiratoria</option>
                          <option value="4">Obesidad</option>
                          <option value="5">diabetes</option>
                          <option value="6">otra</option>
                        </Form.Select>
                      </InputGroup>
                    </Form.Group>

                    <Form.Group controlId="fechaNacimiento" className=" mb-4 ">
                      <Form.Label>¿En que año naciste?</Form.Label>
                      <DatePicker
                        className="form-control"
                        selected={fecha}
                        onChange={(valor: any) => {
                          setFecha(valor);
                        }}
                        required
                      />
                    </Form.Group>
                  </div>
                </div>

                <Form.Group controlId="nombreAcceso" className="mb-4">
                  <Form.Label>
                    <span className="rojitofs-4">*</span>&nbsp; Ingresa tu
                    correo electronico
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
                    />
                  </InputGroup>
                </Form.Group>

                {/* CAMBIO 6: Cambiar name a passwordAccess */}
                <Form.Group controlId="claveAcceso" className="mb-4">
                  <Form.Label>
                    <span className="rojitofs-4">*</span>&nbsp; contraseña
                  </Form.Label>
                  <InputGroup>
                    <InputGroup.Text>
                      <i className="fa fa-key"></i>
                    </InputGroup.Text>
                    <Form.Control
                      required
                      type="password"
                      name="passwordAccess"
                      value={passwordAccess}
                      onChange={dobleEnlace}
                    />
                  </InputGroup>
                </Form.Group>

                {/* CAMBIO 7: Cambiar controlId para evitar ID duplicado */}
                <Form.Group controlId="confirmarPassword" className="mb-4">
                  <Form.Label>Confirmar contraseña</Form.Label>
                  <InputGroup>
                    <InputGroup.Text>
                      <i className="fa fa-key"></i>
                    </InputGroup.Text>
                    <Form.Control
                      required
                      type="password"
                      placeholder="Confirmar contraseña"
                      value={confirmarClaveAcceso}
                      onChange={(e) => setConfirmarClaveAcceso(e.target.value)}
                    />
                  </InputGroup>
                </Form.Group>
                {error && <div className="text-danger mb-3">{error}</div>}

                <Button variant="primary" type="submit" className="w-100">
                  Registrarse
                </Button>
              </Form>

              <div className="d-flex justify-content-center align-items-center mt-4">
                <span className="fw-normal">
                  Ya tiene una cuenta? &nbsp;
                  <a href="./" className="fw-bold">
                    Click Aquí
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};