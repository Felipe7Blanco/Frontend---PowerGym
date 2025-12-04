export class DatoSesion {
  public id: number;
  public rol: number;
  public name: string;
  public lastName: string;
  public identification: string;
  public phoneUser: string;
  public acces: string;

  constructor(
    id: number,
    rol: number,
    name: string,
    lastname: string,
    identi: string,
    phone: string,
    acces: string
  ) {
    this.id = id;
    this.name = name;
    this.lastName = lastname;
    this.identification = identi;
    this.phoneUser = phone;
    this.acces = acces;
    this.rol=rol;
  }
}
