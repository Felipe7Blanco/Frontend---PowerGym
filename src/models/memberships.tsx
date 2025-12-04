export class memberships{
    public idMem:number;
    public nameM:string;
    public price:number;
    
    constructor(name:string,price:number, id:number){
        this.nameM=name;
        this.price=price;
        this.idMem=id;
    }
}