import EventDispatcher from "../../@shared/event/event-dispatcher";
import Customer from "../entity/customer";
import Address from "../value-object/address";
import CustomerAddressChangedEvent from "./customer-address-changed.event";
import CustomerCreatedEvent from "./customer-created.event";
import EnviaConsoleLogHandler from "./handler/envia-console-log.handler";
import EnviaConsoleLog1Handler from "./handler/envia-console-log-1.handler";
import EnviaConsoleLog2Handler from "./handler/envia-console-log-2.handler";

describe("Customer domain events tests", () => {
  it("should register handlers for CustomerCreatedEvent", () => {
    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();

    eventDispatcher.register("CustomerCreatedEvent", handler1);
    eventDispatcher.register("CustomerCreatedEvent", handler2);

    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"],
    ).toBeDefined();
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"].length,
    ).toBe(2);
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"][0],
    ).toMatchObject(handler1);
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"][1],
    ).toMatchObject(handler2);
  });

  it("should register handler for CustomerAddressChangedEvent", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();

    eventDispatcher.register("CustomerAddressChangedEvent", handler);

    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"],
    ).toBeDefined();
    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"].length,
    ).toBe(1);
    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"][0],
    ).toMatchObject(handler);
  });

  it("should unregister a handler for CustomerCreatedEvent", () => {
    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();

    eventDispatcher.register("CustomerCreatedEvent", handler1);

    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"][0],
    ).toMatchObject(handler1);

    eventDispatcher.unregister("CustomerCreatedEvent", handler1);

    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"],
    ).toBeDefined();
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"].length,
    ).toBe(0);
  });

  it("should unregister a handler for CustomerAddressChangedEvent", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();

    eventDispatcher.register("CustomerAddressChangedEvent", handler);

    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"][0],
    ).toMatchObject(handler);

    eventDispatcher.unregister("CustomerAddressChangedEvent", handler);

    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"],
    ).toBeDefined();
    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"].length,
    ).toBe(0);
  });

  it("should unregister all event handlers", () => {
    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();
    const handler3 = new EnviaConsoleLogHandler();

    eventDispatcher.register("CustomerCreatedEvent", handler1);
    eventDispatcher.register("CustomerCreatedEvent", handler2);
    eventDispatcher.register("CustomerAddressChangedEvent", handler3);

    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"][0],
    ).toMatchObject(handler1);
    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"][0],
    ).toMatchObject(handler3);

    eventDispatcher.unregisterAll();

    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"],
    ).toBeUndefined();
    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"],
    ).toBeUndefined();
  });

  it("should notify both handlers when CustomerCreatedEvent is dispatched", () => {
    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();
    const spy1 = jest.spyOn(handler1, "handle");
    const spy2 = jest.spyOn(handler2, "handle");

    eventDispatcher.register("CustomerCreatedEvent", handler1);
    eventDispatcher.register("CustomerCreatedEvent", handler2);

    const customerCreatedEvent = new CustomerCreatedEvent({
      id: "1",
      name: "Customer 1",
    });

    eventDispatcher.notify(customerCreatedEvent);

    expect(spy1).toHaveBeenCalled();
    expect(spy2).toHaveBeenCalled();
  });

  it("should notify handler when CustomerAddressChangedEvent is dispatched", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();
    const spy = jest.spyOn(handler, "handle");

    eventDispatcher.register("CustomerAddressChangedEvent", handler);

    const customerAddressChangedEvent = new CustomerAddressChangedEvent({
      id: "1",
      nome: "Customer 1",
      endereco: "Rua 1234 São Paulo",
    });

    eventDispatcher.notify(customerAddressChangedEvent);

    expect(spy).toHaveBeenCalled();
  });

  it("should log correct message for EnviaConsoleLog1Handler", () => {
    const consoleSpy = jest.spyOn(console, "log");
    const handler = new EnviaConsoleLog1Handler();
    const event = new CustomerCreatedEvent({ id: "1", name: "Customer 1" });

    handler.handle(event);

    expect(consoleSpy).toHaveBeenCalledWith(
      "Esse é o primeiro console.log do evento: CustomerCreated",
    );
  });

  it("should log correct message for EnviaConsoleLog2Handler", () => {
    const consoleSpy = jest.spyOn(console, "log");
    const handler = new EnviaConsoleLog2Handler();
    const event = new CustomerCreatedEvent({ id: "1", name: "Customer 1" });

    handler.handle(event);

    expect(consoleSpy).toHaveBeenCalledWith(
      "Esse é o segundo console.log do evento: CustomerCreated",
    );
  });

  it("should log correct message for EnviaConsoleLogHandler", () => {
    const consoleSpy = jest.spyOn(console, "log");
    const handler = new EnviaConsoleLogHandler();
    const event = new CustomerAddressChangedEvent({
      id: "1",
      nome: "Customer 1",
      endereco: "Rua 1234 São Paulo",
    });

    handler.handle(event);

    expect(consoleSpy).toHaveBeenCalledWith(
      "Endereço do cliente: 1, Customer 1 alterado para: Rua 1234 São Paulo",
    );
  });

  it("should dispatch CustomerAddressChangedEvent when customer address is changed", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();
    const spy = jest.spyOn(handler, "handle");

    eventDispatcher.register("CustomerAddressChangedEvent", handler);

    const customer = new Customer("1", "Customer 1");
    const address = new Address("Rua 1", 123, "12345-000", "São Paulo");

    customer.changeAddress(address, eventDispatcher);

    expect(spy).toHaveBeenCalled();
  });
});
