export class userMemberships{
    public idUserMem: number;
    public startDate : Date;
    public endDate: Date;
    public status: number;
    public idMemberships: number;
    public idUser: number;
    constructor(idUserM: number, startDate: Date, endDate: Date,
        status: number, idMember:number, idUser:number
    ){
        this.idUserMem=idUserM;
        this.startDate=startDate;
        this.endDate=endDate;
        this.status=status;
        this.idMemberships=idMember;
        this.idUser=idUser;
    }
}