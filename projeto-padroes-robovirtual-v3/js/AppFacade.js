class AppFacade {
  constructor(robot) {
    this.robot = robot;
  }

  chargeRobot() {
    const command = new ChargeCommand(this.robot);
    command.execute();
  }

  damageRobot() {
    const command = new DamageCommand(this.robot);
    command.execute();
  }

  repairRobot() {
    const command = new RepairCommand(this.robot);
    command.execute();
  }

  resetRobot() {
    const command = new ResetCommand(this.robot);
    command.execute();
  }

  changeStrategy(type) {
    if (type === "slow") {
      this.robot.setStrategy(new SlowChargeStrategy());
    } else if (type === "fast") {
      this.robot.setStrategy(new FastChargeStrategy());
    } else if (type === "turbo") {
      this.robot.setStrategy(new TurboChargeStrategy());
    }
  }

  updateVisual(hasCrown, hasGlasses, hasShield) {
    let visual = new BaseRobotVisual();

    if (hasCrown) {
      visual = new CrownDecorator(visual);
    }
    if (hasGlasses) {
      visual = new SunglassesDecorator(visual);
    }
    if (hasShield) {
      visual = new ShieldDecorator(visual);
    }

    this.robot.setVisual(visual);
  }
}
