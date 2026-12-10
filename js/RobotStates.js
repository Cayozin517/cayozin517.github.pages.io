class HappyState {
  constructor() {
    this.name = "Feliz";
    this.cssClass = "happy";
    this.icon = "🤖";
    this.message = "O robô está feliz e com energia cheia!";
  }
}

class SadState {
  constructor() {
    this.name = "Triste";
    this.cssClass = "sad";
    this.icon = "🪫";
    this.message = "Energia baixa! O robô está triste e fraco.";
  }
}

class DeadState {
  constructor() {
    this.name = "Morto";
    this.cssClass = "dead";
    this.icon = "💀";
    this.message = "Bateria zerada! O robô desligou. Clique em Reiniciar.";
  }
}
