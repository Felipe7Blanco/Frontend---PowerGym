export class medicareport{
    public idUser: number;
    public bloodtype: string;
    public emergencyPhone: string;
    public nameEmergency : string;
    public allergies: string;
    public medicalCondition: string;
    public lastUpdate: Date;
    constructor(id:number, blood:string, emergencyP:string, nameEmer: string,
        allergies:string, medical: string, lastU:Date
    ){
        this.idUser=id;
        this.bloodtype=blood;
        this.emergencyPhone=emergencyP;
        this.nameEmergency=nameEmer;
        this.allergies=allergies;
        this.medicalCondition=medical;
        this.lastUpdate=lastU;
    }
}