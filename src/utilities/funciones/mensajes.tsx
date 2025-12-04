import { ToastOptions, toast } from "react-toastify"


const configuracion: ToastOptions ={
    position: 'top-center',
    autoClose: 9000,
    hideProgressBar: false, 
    draggable: true,
    closeButton: true,
    theme: "colored"
}

export const crearMensaje = (tipo: string, mensaje: string) =>{


    switch(tipo.toLocaleLowerCase()){
        case "succes":
            toast.success(mensaje, configuracion);
            break;
        case "error":
            toast.error(mensaje, configuracion);
            break;
        case "info":
            toast.info(mensaje, configuracion);
            break;
        case "warning":
            toast.warning(mensaje,configuracion);
            break;
        default:
            toast.warn(mensaje,configuracion);
            break;
    }

}