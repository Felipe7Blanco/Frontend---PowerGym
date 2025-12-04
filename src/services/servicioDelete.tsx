export class servicioDelete {
  public static async peticionDelete(urlServicio: string): Promise<any> {
    const token = localStorage.getItem("TOKEN_AUTORIZACION") as string;

    /**datos enviar = un objeto */
    const datosEnviar = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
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
      .catch((elErro) => {
        return elErro;
      });

    return respuesta;
  }
}
