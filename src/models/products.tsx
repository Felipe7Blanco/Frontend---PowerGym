export class products {
  public idProduct: number;
  public namep: string;
  public description: string;
  public price: number;
  public status: number;

  constructor(
    id: number,
    name: string,
    description: string,
    price: number,
    status: number
  ) {
    this.idProduct=id;
    this.namep=name;
    this.description=description;
    this.price=price
    this.status = status;
  }
}
