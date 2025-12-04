export class users {
  public idRol: number;
  public nameUser: string;
  // CAMBIO 1: Cambiado de LastNameUser a lastnameUser para consistencia
  public lastnameUser: string;
  public identificationUser: string;
  public phoneUser: string;
  public dateUser: Date;
  public epsUser: string;
  public medicalHistoryUser: string;
  public statusUser: number;
  public genderUser: number;
  public nameAcces: string;
  // CAMBIO 2: Cambiado de passwordAcces a passwordAccess (doble 's')
  public passwordAccess: string;

  constructor(
    idRol: number,
    nameUser: string,
    lastnameUser: string,
    identificationUser: string,
    phoneUser: string,
    dateUser: Date,
    nameAcces: string,
    passwordAccess: string,
    genderUser: number,
    epsUser: string,
    medicalHistoryUser: string,
    statusUser: number
  ) {
    this.idRol = idRol;
    this.nameUser = nameUser;
    this.lastnameUser = lastnameUser;
    this.identificationUser = identificationUser;
    this.phoneUser = phoneUser;
    this.dateUser = dateUser;
    this.nameAcces = nameAcces;
    this.passwordAccess = passwordAccess;
    this.epsUser = epsUser;
    this.medicalHistoryUser = medicalHistoryUser;
    this.statusUser = statusUser;
    this.genderUser = genderUser;
  }
}