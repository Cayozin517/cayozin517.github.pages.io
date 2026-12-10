class InterfaceManager {
  update(eventName, robot) {
    const visualEl = document.getElementById("robot-visual");
    const stateEl = document.getElementById("robot-state");
    const messageEl = document.getElementById("robot-message");
    const visualInfoEl = document.getElementById("visual-info");
    const energyTextEl = document.getElementById("energy-text");
    const energyBarEl = document.getElementById("energy-bar");

    visualEl.textContent = robot.visual.getVisual(robot.state.icon);
    stateEl.textContent = "Estado: " + robot.state.name;
    stateEl.className = "badge " + robot.state.cssClass;
    messageEl.textContent = robot.state.message;
    visualInfoEl.textContent = "Visual: " + robot.visual.getDescription();

    energyTextEl.textContent = robot.energy + "%";
    energyBarEl.style.width = robot.energy + "%";

    if (robot.energy > 60) {
      energyBarEl.style.backgroundColor = "#22c55e";
    } else if (robot.energy > 0) {
      energyBarEl.style.backgroundColor = "#f59e0b";
    } else {
      energyBarEl.style.backgroundColor = "#ef4444";
    }
  }
}
