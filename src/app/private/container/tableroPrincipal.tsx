import { Outlet } from "react-router-dom";
import { Cabecera } from "./cabecera";
import { MenuLateral } from "./menuLateral";

export const TableroPrincipal = () => {
  /**Inicio logica de negocio */

  /**Fin logica de negocio */

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <MenuLateral />
      
      {/* CAMBIO 1: Mejorar el layout principal con estilo moderno */}
      <main 
        className="content" 
        style={{
          flex: 1,
          background: '#f8f9fa',
          marginLeft: '260px', // Espacio para el sidebar en desktop
          transition: 'all 0.3s ease',
          minHeight: '100vh'
        }}
      >
        <Cabecera />
        
        {/* CAMBIO 2: Contenedor para las rutas hijas */}
        <div className="py-4">
          <Outlet />
        </div>
        
        {/* CAMBIO 3: Footer opcional */}
        <footer className="bg-white border-top mt-auto py-3">
          <div className="container-fluid px-4">
            <div className="row">
              <div className="col-md-6 text-center text-md-start">
                <p className="mb-0 text-muted small">
                  © 2025 Power Gym Tunja. Todos los derechos reservados.
                </p>
              </div>
              <div className="col-md-6 text-center text-md-end">
                <p className="mb-0 text-muted small">
                  <i className="fa fa-heart text-danger me-1"></i>
                  Hecho con pasión por el fitness
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};