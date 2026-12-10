class Robot {
  static _instance = null;

  constructor(interfaceManager, soundManager, eventBus) {
    this.interfaceManager = interfaceManager;
    this.soundManager = soundManager;
    this.eventBus = eventBus;

    this.energy = 100;
    this.state = new HappyState();
    this.strategy = new FastChargeStrategy();
    this.visual = new BaseRobotVisual();
  }

  static instance(interfaceManager, soundManager, eventBus) {
    if (!Robot._instance) {
      Robot._instance = new Robot(interfaceManager, soundManager, eventBus);
    }
    return Robot._instance;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  setVisual(visual) {
    this.visual = visual;
    this.eventBus.notify("visual", this);
  }

  charge() {
    if (this.state instanceof DeadState) {
      return;
    }
    const amount = this.strategy.getChargeAmount();
    this.energy = Math.min(100, this.energy + amount);
    this.updateState();
    this.eventBus.notify("charge", this);
  }

  takeDamage(amount) {
    if (this.state instanceof DeadState) {
      return;
    }
    this.energy = Math.max(0, this.energy - amount);
    this.updateState();

    if (this.energy === 0) {
      this.eventBus.notify("dead", this);
    } else {
      this.eventBus.notify("damage", this);
    }
  }

  repair() {
    if (this.state instanceof DeadState) {
      return;
    }
    this.energy = Math.min(100, this.energy + 20);
    this.updateState();
    this.eventBus.notify("repair", this);
  }

  reset() {
    this.energy = 100;
    this.state = new HappyState();
    this.eventBus.notify("reset", this);
  }

  updateState() {
    if (this.energy === 0) {
      this.state = new DeadState();
    } else if (this.energy <= 60) {
      this.state = new SadState();
    } else {
      this.state = new HappyState();
    }
  }
}
