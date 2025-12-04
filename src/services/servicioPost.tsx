export class ServicioPost{

    public static async peticionPost(urlSercion:string, obj_registro:any):Promise<any>{
        const token = localStorage.getItem("TOKEN_AUTORIZACION") as string;



        const datoEnviar={
            method:"POST",
            headers:{
                "Content-Type":"application/json; chartset=UTF-8",
                "authorization":token
            },
            body: JSON.stringify(obj_registro)
        }
        const respuesta = fetch(urlSercion, datoEnviar)
        .then((res)=>{
            return res.json();
        }).then((losDatos)=>{
            return losDatos;
        }).catch((elError)=>{
            return elError;
        });

        return respuesta;

    }

}