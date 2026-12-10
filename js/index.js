const eventBus = new Event();
const interfaceManager = new InterfaceManager();
const soundManager = new SoundManager();

eventBus.subscribe(interfaceManager);
eventBus.subscribe(soundManager);

const robot = Robot.instance(interfaceManager, soundManager, eventBus);
const facade = new AppFacade(robot);

const btnCharge = document.getElementById("btn-charge");
const btnDamage = document.getElementById("btn-damage");
const btnRepair = document.getElementById("btn-repair");
const btnReset = document.getElementById("btn-reset");
const strategySelect = document.getElementById("strategy-select");

const decCrown = document.getElementById("dec-crown");
const decGlasses = document.getElementById("dec-glasses");
const decShield = document.getElementById("dec-shield");

btnCharge.onclick = function () {
  facade.chargeRobot();
};

btnDamage.onclick = function () {
  facade.damageRobot();
};

btnRepair.onclick = function () {
  facade.repairRobot();
};

btnReset.onclick = function () {
  facade.resetRobot();
};

strategySelect.onchange = function () {
  facade.changeStrategy(strategySelect.value);
};

function handleDecoratorChange() {
  facade.updateVisual(decCrown.checked, decGlasses.checked, decShield.checked);
}

decCrown.onchange = handleDecoratorChange;
decGlasses.onchange = handleDecoratorChange;
decShield.onchange = handleDecoratorChange;

eventBus.notify("init", robot);
