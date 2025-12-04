import { acces } from "../models/acces";
import { URLS } from "../utilities/dominios/urls";

export class AccesoService {
  public static async inicioSesion(objAcceso: acces): Promise<any> {
    const datosEnviar = {
      method: "POST",
      body: JSON.stringify(objAcceso),
      headers: { "Content-Type": "application/json; charset=UTF-8" },
    };

    const urlEnviar = URLS.URL_BASE + URLS.INICIO_SESION;

    try {
      const respuesta = await fetch(urlEnviar, datosEnviar);

      // CAMBIO 1: Manejar respuestas de error del servidor
      if (!respuesta.ok) {
        // El backend puede retornar un HttpException con mensaje
        try {
          const errorData = await respuesta.json();
          return { 
            error: errorData.message || "Error en la autenticación",
            status: respuesta.status 
          };
        } catch {
          return { 
            error: `Error ${respuesta.status}: ${respuesta.statusText}`,
            status: respuesta.status 
          };
        }
      }

      // CAMBIO 2: Si la respuesta es exitosa, retornar los datos
      const datos = await respuesta.json();
      return datos;

    } catch (error) {
      // CAMBIO 3: Mejorar el manejo de errores de red
      let errorMessage = "Error de red al iniciar sesión";
      
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      
      console.error("Error en inicio de sesión:", error);
      return { error: errorMessage };
    }
  }
}