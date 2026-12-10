class SoundManager {
  update(eventName, robot) {
    if (eventName === "damage" || eventName === "dead" || eventName === "charge" || eventName === "repair") {
      const sound = SoundFactory.create(eventName);
      sound.play();
    }
  }
}
