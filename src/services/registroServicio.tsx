import { users } from "../models/users";
import { URLS } from "../utilities/dominios/urls";

export class RegistroServicio{
    public static async registrarUsuario(objUsuario: users): Promise<any>{
        const datosEnviar={
            method: "POST",
            body: JSON.stringify(objUsuario),
            headers: {"Content-Type": "application/json; charset=UTF-8"}
        };


        const urlEnviar = URLS.URL_BASE + URLS.REGISTRO;

        try {
            const respuesta = await fetch(urlEnviar, datosEnviar);

            /** Verificar si hubo un error en la respuesta del servidor */
            if(!respuesta.ok){
                const mensajeError =`Error ${respuesta.status}: 
                ${respuesta.statusText}`;
                console.error(mensajeError);
                throw new Error(mensajeError); 
            }

            /**Procesa los datos como JSON */
            const datos = await respuesta.json();
            return datos;
        } catch (error) {
            console.error("Error al registrar el usuario", error);
            throw new Error("Error de red al registrar el usuario. Intenta de nuevo");
            
        }

    }
}