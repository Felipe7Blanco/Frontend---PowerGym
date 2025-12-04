export class servicioGet {
  public static async peticionGet(urlServicio: string): Promise<any> {
    const token = localStorage.getItem("TOKEN_AUTORIZACION") as string;

    //datos enviar = a un objeto
    const datosEnviar = {
      method: "GET",
      headers: {
        "Content-Type": "application/json; chartset=UTF-8",
        authorization: token,
      },
    };
    const respuesta = fetch(urlServicio, datosEnviar)
      .then((res) => {
        return res.json();
      })
      .then((losDatos) => {
        return losDatos;
      })
      .catch((elError) => {
        return elError;
      });

    return respuesta;
  }
}
