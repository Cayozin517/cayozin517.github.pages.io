class ChargeCommand {
  constructor(robot) {
    this.robot = robot;
  }

  execute() {
    this.robot.charge();
  }
}

class DamageCommand {
  constructor(robot) {
    this.robot = robot;
  }

  execute() {
    this.robot.takeDamage(30);
  }
}

class RepairCommand {
  constructor(robot) {
    this.robot = robot;
  }

  execute() {
    this.robot.repair();
  }
}

class ResetCommand {
  constructor(robot) {
    this.robot = robot;
  }

  execute() {
    this.robot.reset();
  }
}
