import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import avatar1 from "../../assets/img/avatar1.png";

export const Cabecera = () => {
  /*inicio logica de negocio */
  const navegacion = useNavigate();
  const [datosUsuario, setDatosUsuario] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const token: any = localStorage.getItem("TOKEN_AUTORIZACION");
    if (token) {
      const datos: any = jwtDecode(token);
      setDatosUsuario(datos);
    }
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("TOKEN_AUTORIZACION");
    navegacion("/login");
  };
  /*fin logica de negocio */

  return (
    <nav 
      className="navbar navbar-expand navbar-light bg-white border-bottom shadow-sm sticky-top"
      style={{ marginLeft: '-260px', paddingLeft: '260px' }}
    >
      <div className="container-fluid px-4">
        <div className="d-flex justify-content-between w-100 align-items-center">
          {/* Barra de búsqueda */}
          <div className="d-flex align-items-center flex-grow-1" style={{ maxWidth: '500px' }}>
            <form className="w-100" onSubmit={(e) => e.preventDefault()}>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="fa fa-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 bg-light"
                  placeholder="Buscar miembros, productos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ boxShadow: 'none' }}
                />
              </div>
            </form>
          </div>

          {/* Iconos de acción */}
          <ul className="navbar-nav align-items-center ms-auto">
            {/* Notificaciones */}
            <li className="nav-item dropdown me-3">
              <a
                className="nav-link position-relative p-2"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#f8f9fa',
                  transition: 'all 0.2s'
                }}
              >
                <i className="fa fa-bell text-dark"></i>
                <span 
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: '0.65rem' }}
                >
                  3
                </span>
              </a>
              <div 
                className="dropdown-menu dropdown-menu-end mt-2 border-0 shadow-lg"
                style={{ minWidth: '320px' }}
              >
                <div className="dropdown-header bg-light">
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="mb-0 fw-bold">Notificaciones</h6>
                    <span className="badge bg-danger rounded-pill">3 nuevas</span>
                  </div>
                </div>
                
                <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                  <a href="#" className="dropdown-item py-3 border-bottom">
                    <div className="d-flex">
                      <div className="flex-shrink-0">
                        <div 
                          className="rounded-circle bg-danger bg-opacity-10 d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                        >
                          <i className="fa fa-user-plus text-danger"></i>
                        </div>
                      </div>
                      <div className="flex-grow-1 ms-3">
                        <p className="mb-1 fw-semibold small">Nuevo miembro registrado</p>
                        <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>
                          Juan Pérez se unió al gimnasio
                        </p>
                        <span className="text-muted" style={{ fontSize: '0.7rem' }}>
                          Hace 5 minutos
                        </span>
                      </div>
                    </div>
                  </a>

                  <a href="#" className="dropdown-item py-3 border-bottom">
                    <div className="d-flex">
                      <div className="flex-shrink-0">
                        <div 
                          className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                        >
                          <i className="fa fa-dollar-sign text-success"></i>
                        </div>
                      </div>
                      <div className="flex-grow-1 ms-3">
                        <p className="mb-1 fw-semibold small">Pago recibido</p>
                        <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>
                          María García pagó su membresía
                        </p>
                        <span className="text-muted" style={{ fontSize: '0.7rem' }}>
                          Hace 1 hora
                        </span>
                      </div>
                    </div>
                  </a>

                  <a href="#" className="dropdown-item py-3">
                    <div className="d-flex">
                      <div className="flex-shrink-0">
                        <div 
                          className="rounded-circle bg-warning bg-opacity-10 d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                        >
                          <i className="fa fa-exclamation-triangle text-warning"></i>
                        </div>
                      </div>
                      <div className="flex-grow-1 ms-3">
                        <p className="mb-1 fw-semibold small">Membresía por vencer</p>
                        <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>
                          5 membresías vencen esta semana
                        </p>
                        <span className="text-muted" style={{ fontSize: '0.7rem' }}>
                          Hace 2 horas
                        </span>
                      </div>
                    </div>
                  </a>
                </div>

                <div className="dropdown-footer text-center border-top">
                  <a href="#" className="btn btn-link text-danger text-decoration-none py-2">
                    <small className="fw-semibold">Ver todas las notificaciones</small>
                  </a>
                </div>
              </div>
            </li>

            {/* Mensajes */}
            <li className="nav-item me-3">
              <a
                className="nav-link p-2"
                href="#"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#f8f9fa',
                  transition: 'all 0.2s'
                }}
              >
                <i className="fa fa-envelope text-dark"></i>
              </a>
            </li>

            {/* Perfil de usuario */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle d-flex align-items-center"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <div 
                  className="rounded-circle me-2 d-flex align-items-center justify-content-center text-white fw-bold"
                  style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
                    boxShadow: '0 2px 8px rgba(220, 53, 69, 0.3)'
                  }}
                >
                  {datosUsuario?.nameUser?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="d-none d-lg-block text-start">
                  <span className="fw-semibold d-block" style={{ fontSize: '0.9rem' }}>
                    {datosUsuario?.nameUser || 'Usuario'}
                  </span>
                  <span className="text-muted small">
                    {datosUsuario?.idRol === 1 ? 'Usuario' : 'Administrador'}
                  </span>
                </div>
              </a>
              
              <div 
                className="dropdown-menu dropdown-menu-end mt-2 border-0 shadow-lg"
                style={{ minWidth: '250px' }}
              >
                <div className="dropdown-header pb-3 border-bottom">
                  <div className="text-center">
                    <div 
                      className="rounded-circle mx-auto mb-2 d-flex align-items-center justify-content-center text-white fw-bold"
                      style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)'
                      }}
                    >
                      {datosUsuario?.nameUser?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <h6 className="mb-0 fw-bold">{datosUsuario?.nameUser || 'Usuario'}</h6>
                    <small className="text-muted">{datosUsuario?.nameAcces || ''}</small>
                  </div>
                </div>

                <a className="dropdown-item d-flex align-items-center py-2" href="#">
                  <i className="fa fa-user-circle text-danger me-3"></i>
                  Mi Perfil
                </a>
                <a className="dropdown-item d-flex align-items-center py-2" href="#">
                  <i className="fa fa-gear text-danger me-3"></i>
                  Configuración
                </a>
                <a className="dropdown-item d-flex align-items-center py-2" href="#">
                  <i className="fa fa-question-circle text-danger me-3"></i>
                  Ayuda
                </a>
                
                <div className="dropdown-divider"></div>
                
                <a
                  className="dropdown-item d-flex align-items-center py-2 text-danger"
                  href="#"
                  onClick={cerrarSesion}
                >
                  <i className="fa fa-right-from-bracket me-3"></i>
                  Cerrar Sesión
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};