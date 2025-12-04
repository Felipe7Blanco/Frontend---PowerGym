export class billd{

    public idBill : number;
    public issueDate: Date;
    public totalAmount: number;
    public description: string;
    public idMember: number;
    public idUser: number;
    public idProduct: number


    constructor(idB: number, issueD:Date, totalA: number, description: string,
        idM: number, idUser: number, idProduct: number
    ){
        this.idBill=idB;
        this.issueDate=issueD;
        this.totalAmount=totalA;
        this.description=description;
        this.idMember=idM;
        this.idUser=idUser;
        this.idProduct=idProduct;
    }
}