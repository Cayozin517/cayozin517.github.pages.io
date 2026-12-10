class BaseRobotVisual {
  getVisual(icon) {
    return icon;
  }

  getDescription() {
    return "Visual Padrão";
  }
}

class VisualDecorator {
  constructor(wrapped) {
    this.wrapped = wrapped;
  }

  getVisual(icon) {
    return this.wrapped.getVisual(icon);
  }

  getDescription() {
    return this.wrapped.getDescription();
  }
}

class CrownDecorator extends VisualDecorator {
  getVisual(icon) {
    return "👑 " + this.wrapped.getVisual(icon);
  }

  getDescription() {
    return this.wrapped.getDescription() + " + Coroa";
  }
}

class SunglassesDecorator extends VisualDecorator {
  getVisual(icon) {
    return this.wrapped.getVisual(icon) + " 🕶️";
  }

  getDescription() {
    return this.wrapped.getDescription() + " + Óculos";
  }
}

class ShieldDecorator extends VisualDecorator {
  getVisual(icon) {
    return this.wrapped.getVisual(icon) + " 🛡️";
  }

  getDescription() {
    return this.wrapped.getDescription() + " + Escudo";
  }
}
