export class ServicioPut {
    
    public static async peticionPut(urlSerivicio: string, objActualizar: any) {
        const datosEnviar = {
            method: "PUT",
            body: JSON.stringify(objActualizar),
            headers: { "Content-Type": "application/json; charset=UTF-8" },
        };

        const respuesta = fetch(urlSerivicio, datosEnviar)
            .then((respuesta) => respuesta.json())
            .then((datos) => { return datos; })
            .catch((miError) => { return miError; });
        return respuesta;
    }

}