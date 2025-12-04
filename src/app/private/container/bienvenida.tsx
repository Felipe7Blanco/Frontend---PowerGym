import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";

export const Bienvenida = () => {
  /** Inicio lógica de negocio */
  const [datosUsuario, setDatosUsuario] = useState<any>(null);
  const [hora, setHora] = useState(new Date());

  useEffect(() => {
    // CAMBIO 1: Corregido el nombre del token
    const token: any = localStorage.getItem("TOKEN_AUTORIZACION");
    if (token) {
      const datos: any = jwtDecode(token);
      setDatosUsuario(datos);
    }

    // Actualizar hora cada segundo
    const timer = setInterval(() => setHora(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Función para obtener el saludo según la hora
  const obtenerSaludo = () => {
    const horaActual = hora.getHours();
    if (horaActual < 12) return "Buenos días";
    if (horaActual < 18) return "Buenas tardes";
    return "Buenas noches";
  };

  if (!datosUsuario) return null;

  /** fin lógica de negocio */
  return (
    <div className="container-fluid px-4">
      {/* Hero Section con gradiente rojo */}
      <div className="row mb-4">
        <div className="col-12">
          <div 
            className="card border-0 shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
              minHeight: '200px'
            }}
          >
            <div className="card-body d-flex align-items-center text-white p-4">
              <div className="flex-grow-1">
                <h1 className="display-4 fw-bold mb-2">
                  {obtenerSaludo()}, {datosUsuario.nameUser}! 💪
                </h1>
                <p className="h5 mb-0 opacity-75">
                  Bienvenido a Power Gym Tunja
                </p>
                <p className="mt-2 mb-0">
                  <i className="fa fa-clock me-2"></i>
                  {hora.toLocaleTimeString('es-CO', { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    second: '2-digit'
                  })}
                </p>
              </div>
              <div className="d-none d-md-block">
                <i className="fa fa-dumbbell" style={{ fontSize: '100px', opacity: 0.3 }}></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cards de Estadísticas */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1 small">Membresías Activas</p>
                  <h3 className="fw-bold mb-0 text-danger">156</h3>
                </div>
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ 
                    width: '50px', 
                    height: '50px', 
                    background: 'rgba(220, 53, 69, 0.1)' 
                  }}
                >
                  <i className="fa fa-users text-danger fs-4"></i>
                </div>
              </div>
              <div className="mt-2">
                <span className="badge bg-success-subtle text-success">
                  <i className="fa fa-arrow-up me-1"></i>12% vs mes anterior
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1 small">Clases Hoy</p>
                  <h3 className="fw-bold mb-0 text-danger">8</h3>
                </div>
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ 
                    width: '50px', 
                    height: '50px', 
                    background: 'rgba(220, 53, 69, 0.1)' 
                  }}
                >
                  <i className="fa fa-calendar text-danger fs-4"></i>
                </div>
              </div>
              <div className="mt-2">
                <span className="badge bg-info-subtle text-info">
                  <i className="fa fa-clock me-1"></i>Próxima: 15:00
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1 small">Ingresos del Mes</p>
                  <h3 className="fw-bold mb-0 text-danger">$12.5M</h3>
                </div>
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ 
                    width: '50px', 
                    height: '50px', 
                    background: 'rgba(220, 53, 69, 0.1)' 
                  }}
                >
                  <i className="fa fa-dollar-sign text-danger fs-4"></i>
                </div>
              </div>
              <div className="mt-2">
                <span className="badge bg-success-subtle text-success">
                  <i className="fa fa-arrow-up me-1"></i>8% vs mes anterior
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1 small">Productos Vendidos</p>
                  <h3 className="fw-bold mb-0 text-danger">42</h3>
                </div>
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ 
                    width: '50px', 
                    height: '50px', 
                    background: 'rgba(220, 53, 69, 0.1)' 
                  }}
                >
                  <i className="fa fa-shopping-cart text-danger fs-4"></i>
                </div>
              </div>
              <div className="mt-2">
                <span className="badge bg-warning-subtle text-warning">
                  <i className="fa fa-minus me-1"></i>3% vs mes anterior
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de Accesos Rápidos */}
      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 pt-3 pb-0">
              <h5 className="fw-bold mb-3">
                <i className="fa fa-bolt text-danger me-2"></i>
                Accesos Rápidos
              </h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-6 col-md-4">
                  <button className="btn btn-outline-danger w-100 py-3 h-100">
                    <i className="fa fa-user-plus fs-3 mb-2 d-block"></i>
                    Nuevo Miembro
                  </button>
                </div>
                <div className="col-6 col-md-4">
                  <button className="btn btn-outline-danger w-100 py-3 h-100">
                    <i className="fa fa-id-card fs-3 mb-2 d-block"></i>
                    Ver Membresías
                  </button>
                </div>
                <div className="col-6 col-md-4">
                  <button className="btn btn-outline-danger w-100 py-3 h-100">
                    <i className="fa fa-box fs-3 mb-2 d-block"></i>
                    Productos
                  </button>
                </div>
                <div className="col-6 col-md-4">
                  <button className="btn btn-outline-danger w-100 py-3 h-100">
                    <i className="fa fa-chart-line fs-3 mb-2 d-block"></i>
                    Reportes
                  </button>
                </div>
                <div className="col-6 col-md-4">
                  <button className="btn btn-outline-danger w-100 py-3 h-100">
                    <i className="fa fa-calendar-check fs-3 mb-2 d-block"></i>
                    Horarios
                  </button>
                </div>
                <div className="col-6 col-md-4">
                  <button className="btn btn-outline-danger w-100 py-3 h-100">
                    <i className="fa fa-gear fs-3 mb-2 d-block"></i>
                    Configuración
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 pt-3 pb-0">
              <h5 className="fw-bold mb-3">
                <i className="fa fa-user-circle text-danger me-2"></i>
                Tu Perfil
              </h5>
            </div>
            <div className="card-body">
              <div className="text-center mb-3">
                <div 
                  className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                  style={{
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)'
                  }}
                >
                  <i className="fa fa-user fs-1 text-white"></i>
                </div>
                <h5 className="fw-bold mb-1">{datosUsuario.nameUser}</h5>
                <p className="text-muted small mb-0">{datosUsuario.nameAcces}</p>
              </div>
              
              <hr />
              
              <div className="d-flex flex-column gap-2">
                <div className="d-flex justify-content-between align-items-center py-2">
                  <span className="text-muted small">
                    <i className="fa fa-shield-halved me-2"></i>Rol
                  </span>
                  <span className="badge bg-danger">
                    {datosUsuario.idRol === 1 ? 'Usuario' : 'Administrador'}
                  </span>
                </div>
                <div className="d-flex justify-content-between align-items-center py-2">
                  <span className="text-muted small">
                    <i className="fa fa-phone me-2"></i>Teléfono
                  </span>
                  <span className="fw-semibold">{datosUsuario.phoneUser || 'N/A'}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center py-2">
                  <span className="text-muted small">
                    <i className="fa fa-circle-check me-2 text-success"></i>Estado
                  </span>
                  <span className="badge bg-success">Activo</span>
                </div>
              </div>
              
              <button className="btn btn-danger w-100 mt-3">
                <i className="fa fa-edit me-2"></i>Editar Perfil
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};