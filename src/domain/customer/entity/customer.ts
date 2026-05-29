import { AgreggateRoot } from "../../@shared/domain/aggregate-root";
import EventDispatcherInterface from "../../@shared/event/event-dispatcher.interface";
import CustomerAddressChangedEvent from "../event/customer-address-changed.event";
import Address from "../value-object/address";
import { CustomerCreated } from "./customer-created.event";
import { CustomerNameChanged } from "./customer-name-changed.event";

export default class Customer extends AgreggateRoot {
  private _id: string;
  private _name: string = "";
  private _address!: Address;
  private _active: boolean = false;
  private _rewardPoints: number = 0;

  constructor(id: string, name: string) {
    super()
    this._id = id;
    this._name = name;
    this.validate();
  }

  static create(id: string, name: string) {
    const customer = new Customer(id, name);
    customer.addEvent(new CustomerCreated(id, name));

    return customer
  }

  get id(): string {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get rewardPoints(): number {
    return this._rewardPoints;
  }

  validate() {
    if (this._id.length === 0) {
      throw new Error("Id is required");
    }
    if (this._name.length === 0) {
      throw new Error("Name is required");
    }
  }

  changeName(name: string) {
    this._name = name;
    this.validate();
    this.addEvent(new CustomerNameChanged(this.id, name));
  }

  get Address(): Address {
    return this._address;
  }

  changeAddress(address: Address, eventDispatcher?: EventDispatcherInterface) {
    this._address = address;
    if (eventDispatcher) {
      eventDispatcher.notify(
        new CustomerAddressChangedEvent({
          id: this._id,
          nome: this._name,
          endereco: address.toString(),
        })
      );
    }
  }

  isActive(): boolean {
    return this._active;
  }

  activate() {
    if (this._address === undefined) {
      throw new Error("Address is mandatory to activate a customer");
    }
    this._active = true;
  }

  deactivate() {
    this._active = false;
  }

  addRewardPoints(points: number) {
    this._rewardPoints += points;
  }

  set Address(address: Address) {
    this._address = address;
  }
}
