class Sound {
  constructor(frequency, duration) {
    this.frequency = frequency;
    this.duration = duration;
  }

  play() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    osc.frequency.value = this.frequency;
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + this.duration);
  }
}

class SoundFactory {
  static create(type) {
    if (type === "charge") {
      return new Sound(600, 0.15);
    }
    if (type === "damage") {
      return new Sound(220, 0.25);
    }
    if (type === "dead") {
      return new Sound(110, 0.5);
    }
    if (type === "repair") {
      return new Sound(440, 0.2);
    }
    return new Sound(350, 0.1);
  }
}
