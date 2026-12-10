class Event {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  notify(eventName, robot) {
    for (const observer of this.observers) {
      observer.update(eventName, robot);
    }
  }
}
