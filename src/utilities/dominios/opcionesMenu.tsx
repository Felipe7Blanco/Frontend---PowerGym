export const opcionesMenu = [
  {
    titulo: "Inicio",
    ruta: "/dash/home",
    icono: "fa-fa-home text-warning",
  },
  {
    titulo: "Productos",
    ruta: "/dash/productos",
    icono: "fa-fa-home text-warning",
    hijos: [
      {
        titulo: "Administrar",
        ruta: "dash/productos/administrar",
      },
      {
        titulo: "Listar",
        ruta: "dash/productos/listar",
      },
      {
        titulo: "Registrar",
        ruta: "dash/productos/registrar",
      },
    ],
  },
  {
    titulo: "Membresias",
    ruta: "/dash/Membresias",
    icono: "fa-fa-home text-warning",
    hijos: [
      {
        titulo: "Administrar",
        ruta: "dash/Membresias/administrar",
      },
      {
        titulo: "Listar",
        ruta: "dash/Membresias/listar",
      },
      {
        titulo: "Registrar",
        ruta: "dash/Membresias/registrar",
      },
    ],
  },
];
