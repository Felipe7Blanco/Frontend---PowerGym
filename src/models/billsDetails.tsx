export class billsDestails{

    public idBD: number;
    public idBill: number;
    public idProducts: number; 
    public idMember: number;
    public quantity: number;
    public unitPrice: number;
    public description: string;

    constructor(idBD:number, idBill:number, idP:number, idMem: number,
        quantity:number, unitP:number, descrip: string
    ){
        this.idBD=idBD;
        this.idBill=idBill;
        this.idProducts=idP;
        this.idMember=idMem;
        this.quantity=quantity;
        this.description=descrip;
        this.unitPrice=unitP;
    }
}