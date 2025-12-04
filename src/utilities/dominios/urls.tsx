export const URLS = {
  URL_BASE: "http://localhost:3550",
  INICIO_SESION: "/acces/signin",
  REGISTRO: "/register/add",

  /**URLS DE SERVICIOS PRIVADOS */

  /**Usuarios */
  user_LISTAR: "/users/all",
  user_LISTAR_UNO: "/users/get",
  user_BORRAR: "/users/delete",
  user_ACTUALIZAR: "/users/update",

  /**URLS DE SERVICIOS PUBLICOS */
  /**Membresias */
  MEMBRESIA_LISTAR: "/membership/all",
  MEMBRESIA_LISTAR_UNO: "/membership/get",
  MEMBRESIA_CREAR: "/membership/add",
  MEMBRESIA_BORRAR: "/membership/delete",
  MEMBRESIA_ACTUALIZAR: "/membership/update",

  /**billsDetails */
  BILLDETAILS_LISTAR: "/billdetails/all",
  BILLDETAILS_LISTAR_UNO: "/billdetails/get/1",
  BILLDETAILS_CREAR: "billdetails/add",
  //BILLDETAILS_BORRAR:"",
  //BILLDETAILS_ACTUALIZAR:"",

  /**productos */
  producto_LISTAR: "/products/all",
  producto_LISTAR_UNO: "/products/get",
  producto_CREAR: "/products/add",
  producto_BORRAR: "/products/delete",
  producto_ACTUALIZAR: "/products/update",

  /** bills */
  bills_LISTAR: "/bills/all",
  bills_LISTAR_UNO: "/bills/get",
  bills_CREAR: "/bills/add",

  /**USERMEMBERSHIPS */
  USERMEMBER_LISTAR: "/usermemberships/all",
  USERMEMBER_LISTAR_UNO: "/usermemberships/get",
  USERMEMBER_CREAR: "/usermemberships/add",
  USERMEMBER_BORRAR: "/usermemberships/delete",
  USERMEMBER_ACTUALIZAR: "/usermemberships/update",

  /**medicalreports */
  medicalreports_LISTAR: "/medicalreportsships/all",
  medicalreports_LISTAR_UNO: "/medicalreportsships/get",
  medicalreports_CREAR: "/medicalreportsships/add",
  medicalreports_BORRAR: "/medicalreportsships/delete",
  medicalreports_ACTUALIZAR: "/medicalreportsships/update",
};
