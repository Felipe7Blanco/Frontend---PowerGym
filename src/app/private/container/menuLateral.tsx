import { useState } from "react";
import { opcionesMenu } from "../../../utilities/dominios/opcionesMenu";
import { Link, useLocation } from "react-router-dom";
import { Nav, Navbar, NavItem } from "react-bootstrap";
import { CSSTransition } from "react-transition-group";
import SimpleBar from "simplebar-react";
import avatar1 from "../../assets/img/avatar1.png";

export const MenuLateral = () => {
  /**Inicio logica de negocio */
  const [show, setShow] = useState(false);
  const showClass = show ? "show" : "";
  const onCollapse = () => setShow(!show);
  const [arrOpciones] = useState<any[]>(opcionesMenu);
  const ubicacion = useLocation();
  /**Fin logica de negocio */

  // Estilos inline para el sidebar
  const sidebarStyles = {
    position: 'fixed' as const,
    left: 0,
    top: 0,
    height: '100vh',
    width: '260px',
    background: 'linear-gradient(180deg, #dc3545 0%, #c82333 100%)',
    zIndex: 1000,
    boxShadow: '2px 0 10px rgba(0,0,0,0.1)',
    overflowY: 'auto' as const,
    transition: 'all 0.3s ease'
  };

  const logoStyles = {
    padding: '1.5rem',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(0,0,0,0.1)'
  };

  const menuItemStyles = {
    borderRadius: '8px',
    margin: '0.25rem 0.75rem',
    transition: 'all 0.2s ease'
  };

  return (
    <div>
      {/* Mobile navbar */}
      <Navbar
        expand={false}
        collapseOnSelect
        variant="dark"
        className="d-md-none"
        style={{ background: '#dc3545' }}
      >
        <Navbar.Brand className="ms-3">
          <i className="fa fa-dumbbell me-2"></i>
          <span className="fw-bold">POWER GYM</span>
        </Navbar.Brand>
        <Navbar.Toggle 
          aria-controls="main-navbar" 
          onClick={onCollapse}
          className="me-3"
        >
          <span className="navbar-toggler-icon" />
        </Navbar.Toggle>
      </Navbar>

      {/* Desktop sidebar */}
      <CSSTransition timeout={300} in={show} classNames="sidebar-transition">
        <SimpleBar
          className={`d-none d-md-block ${showClass}`}
          style={sidebarStyles}
        >
          <div className="text-white">
            {/* Logo Section */}
            <div style={logoStyles} className="text-center">
              <Link to="/dash" className="text-decoration-none">
                <div className="mb-2">
                  <i className="fa fa-dumbbell fs-1 text-white"></i>
                </div>
                <h5 className="text-white fw-bold mb-0">POWER GYM</h5>
                <p className="text-white-50 small mb-0">Tunja</p>
              </Link>
            </div>

            {/* Menu Items */}
            <Nav className="flex-column pt-3 pb-4">
              {arrOpciones.map((opcion, indice) =>
                opcion.hijos?.length ? (
                  /* Menu con submenu */
                  <NavItem key={indice}>
                    <Link
                      to={opcion.ruta}
                      className="nav-link text-white d-flex align-items-center py-3"
                      data-bs-toggle="collapse"
                      data-bs-target={`#menu${indice}`}
                      style={menuItemStyles}
                    >
                      <span className="me-3">
                        <i className={`${opcion.icono} fs-5`}></i>
                      </span>
                      <span className="flex-grow-1">{opcion.titulo}</span>
                      <i className="fa fa-chevron-down small"></i>
                    </Link>
                    <ul
                      id={`menu${indice}`}
                      className="flex-column collapse list-unstyled ps-4"
                      data-bs-parent="#sidebar-nav"
                    >
                      {opcion.hijos.map((opcionHijo: any, subIndice: any) => (
                        <li key={`submenu${subIndice}`}>
                          <Link
                            to={opcionHijo.ruta}
                            className={`nav-link text-white py-2 ${
                              ubicacion.pathname === opcionHijo.ruta
                                ? "bg-white bg-opacity-25 fw-semibold"
                                : "text-white-50"
                            }`}
                            style={{
                              ...menuItemStyles,
                              marginLeft: '1.5rem',
                              fontSize: '0.9rem'
                            }}
                          >
                            <i className="fa fa-circle small me-2" style={{ fontSize: '0.5rem' }}></i>
                            {opcionHijo.titulo}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </NavItem>
                ) : (
                  /* Menu simple */
                  <NavItem key={indice}>
                    <Link
                      to={opcion.ruta}
                      className={`nav-link d-flex align-items-center py-3 ${
                        ubicacion.pathname === opcion.ruta
                          ? "bg-white bg-opacity-25 text-white fw-semibold"
                          : "text-white text-white-50"
                      }`}
                      style={menuItemStyles}
                    >
                      <span className="me-3">
                        <i className={`${opcion.icono} fs-5`}></i>
                      </span>
                      <span>{opcion.titulo}</span>
                    </Link>
                  </NavItem>
                )
              )}
            </Nav>

            {/* Footer del sidebar */}
            <div 
              className="mt-auto p-3 text-center"
              style={{
                borderTop: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(0,0,0,0.1)'
              }}
            >
              <p className="text-white-50 small mb-0">
                <i className="fa fa-shield-halved me-2"></i>
                Sistema de Gestión v1.0
              </p>
            </div>
          </div>
        </SimpleBar>
      </CSSTransition>

      {/* Mobile sidebar overlay */}
      {show && (
        <div
          className="d-md-none position-fixed w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 999, top: 0, left: 0 }}
          onClick={onCollapse}
        />
      )}
      
      {/* Mobile sidebar */}
      <div
        className={`d-md-none position-fixed bg-danger text-white ${show ? 'translate-x-0' : 'translate-x-n100'}`}
        style={{
          width: '260px',
          height: '100vh',
          top: 0,
          left: show ? 0 : '-260px',
          zIndex: 1000,
          transition: 'left 0.3s ease',
          overflowY: 'auto'
        }}
      >
        <SimpleBar style={{ height: '100%' }}>
          <div className="p-3">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="text-white mb-0">
                <i className="fa fa-dumbbell me-2"></i>
                POWER GYM
              </h5>
              <button
                className="btn btn-sm btn-link text-white"
                onClick={onCollapse}
              >
                <i className="fa fa-times fs-4"></i>
              </button>
            </div>
            
            <Nav className="flex-column">
              {arrOpciones.map((opcion, indice) => (
                <NavItem key={indice}>
                  <Link
                    to={opcion.ruta}
                    className="nav-link text-white py-3"
                    onClick={onCollapse}
                  >
                    <i className={`${opcion.icono} me-3`}></i>
                    {opcion.titulo}
                  </Link>
                </NavItem>
              ))}
            </Nav>
          </div>
        </SimpleBar>
      </div>
    </div>
  );
};