let users = {};
let currentUser = null;

// LOGIN/REGISTER FUNCTIONS
function showLogin() {
  document.getElementById("login-box").style.display = "block";
  document.getElementById("register-box").style.display = "none";
}
function showRegister() {
  document.getElementById("login-box").style.display = "none";
  document.getElementById("register-box").style.display = "block";
}
function register() {
  const username = document.getElementById("register-username").value.trim();
  const password = document.getElementById("register-password").value.trim();

  if (!username || !password) return alert("Please fill all fields!");
  if (users[username]) return alert("Username already exists!");
  if (password.length < 6) return alert("Password must be at least 6 characters!");

  users[username] = password;
  alert("Registered successfully! You can now login.");
  showLogin();
}
function login() {
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();

  if (users[username] && users[username] === password) {
    currentUser = username;
    document.getElementById("login-box").style.display = "none";
    document.getElementById("register-box").style.display = "none";
    document.getElementById("game-container").style.display = "block";
    startGame();
  } else {
    alert("Invalid username or password!");
  }
}

// ---------------- GAME LOGIC -----------------
class MainMenu extends Phaser.Scene {
  constructor() { super("MainMenu"); }

  preload() {
    this.load.image("dungeonBg", "assets/dungeon.jpg"); // dungeon background
  }

  create() {
    // Fullscreen background
    this.add.image(this.cameras.main.centerX, this.cameras.main.centerY, "dungeonBg")
      .setOrigin(0.5, 0.5)
      .setDisplaySize(this.cameras.main.width, this.cameras.main.height);

    // Title (still centered on top)
    this.add.text(this.cameras.main.centerX, 80, "DETAX GAME", {
      fontSize: "52px",
      fontStyle: "bold",
      fill: "#fff"
    }).setOrigin(0.5, 0.5);

    // Left-aligned menu (bigger size)
    const menuX = 120;  // distance from left
    let startY = 180;   // starting position down
    let gap = 70;       // spacing between items

    this.add.text(menuX, startY, "▶ Play", {
      fontSize: "36px",
      fontStyle: "bold",
      fill: "#0f0"
    }).setInteractive().on("pointerdown", () => this.scene.start("LevelSelect"));

    this.add.text(menuX, startY + gap, "★ Achievements", {
      fontSize: "32px",
      fontStyle: "bold",
      fill: "#ff0"
    }).setInteractive().on("pointerdown", () => this.scene.start("Achievements"));

    this.add.text(menuX, startY + gap * 2, "⚙ Settings", {
      fontSize: "32px",
      fontStyle: "bold",
      fill: "#0ff"
    }).setInteractive().on("pointerdown", () => this.scene.start("Settings"));

    this.add.text(menuX, startY + gap * 3, "⏻ Logout", {
      fontSize: "32px",
      fontStyle: "bold",
      fill: "#f00"
    }).setInteractive().on("pointerdown", () => {
      this.scene.stop();
      document.getElementById("game-container").style.display = "none";
      showLogin();
    });
  }
}



class LevelSelect extends Phaser.Scene {
  constructor() { super("LevelSelect"); }
  create() {
    const { width, height } = this.scale;
    this.add.text(width/2 - 120, height * 0.1, "Select Difficulty", { fontSize: "28px", fill: "#fff" });

    ["Easy", "Normal", "Hard"].forEach((mode, i) => {
      this.add.text(width/2 - 40, height * 0.25 + i*60, mode, { fontSize: "26px", fill: "#0ff" })
        .setInteractive().on("pointerdown", () => this.scene.start("StageSelect", { difficulty: mode }));
    });

    this.add.text(20, 20, "Back", { fontSize: "20px", fill: "#fff" })
      .setInteractive().on("pointerdown", () => this.scene.start("MainMenu"));
  }
}

class StageSelect extends Phaser.Scene {
  constructor() { super("StageSelect"); }
  init(data) { this.difficulty = data.difficulty; }
  create() {
    const { width, height } = this.scale;
    this.add.text(width/2 - 100, height * 0.1, `${this.difficulty} Mode - Select Stage`, { fontSize: "28px", fill: "#fff" });

    for (let i = 1; i <= 5; i++) {
      this.add.text(width/2 - 40, height * 0.2 + i*60, `Stage ${i}`, { fontSize: "22px", fill: "#0f0" })
        .setInteractive().on("pointerdown", () => this.scene.start("GameScene", { difficulty: this.difficulty, stage: i }));
    }

    this.add.text(20, 20, "Back", { fontSize: "20px", fill: "#fff" })
      .setInteractive().on("pointerdown", () => this.scene.start("LevelSelect"));
  }
}

class Achievements extends Phaser.Scene {
  constructor() { super("Achievements"); }
  create() {
    const { width, height } = this.scale;
    this.add.text(width/2 - 100, height * 0.1, "Achievements", { fontSize: "32px", fill: "#fff" });
    this.add.text(200, 200, "✔ Accomplished: First Kill", { fontSize: "22px", fill: "#0f0" });
    this.add.text(200, 260, "❌ Not Yet: Beat Hard Mode", { fontSize: "22px", fill: "#f00" });
    this.add.text(20, 20, "Back", { fontSize: "20px", fill: "#fff" })
      .setInteractive().on("pointerdown", () => this.scene.start("MainMenu"));
  }
}

class Settings extends Phaser.Scene {
  constructor() { super("Settings"); }
  create() {
    const { width, height } = this.scale;
    this.add.text(width/2 - 60, height * 0.1, "Settings", { fontSize: "32px", fill: "#fff" });
    this.add.text(250, 200, "Volume: [On/Off]", { fontSize: "22px", fill: "#0ff" });
    this.add.text(20, 20, "Back", { fontSize: "20px", fill: "#fff" })
      .setInteractive().on("pointerdown", () => this.scene.start("MainMenu"));
  }
}

class GameScene extends Phaser.Scene {
  constructor() { super("GameScene"); }
  init(data) { this.difficulty = data.difficulty; this.stage = data.stage; }
  create() {
    const { width, height } = this.scale;
    this.add.text(width/2 - 150, height * 0.2, `Game Started - ${this.difficulty} / Stage ${this.stage}`, { fontSize: "28px", fill: "#fff" });
    this.add.text(20, 20, "Back", { fontSize: "20px", fill: "#fff" })
      .setInteractive().on("pointerdown", () => this.scene.start("StageSelect", { difficulty: this.difficulty }));
  }
}

// GAME STARTER (FULL SCREEN)
function startGame() {
  const config = {
    type: Phaser.AUTO,
    width: window.innerWidth,
    height: window.innerHeight,
    parent: "game-container",
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [MainMenu, LevelSelect, StageSelect, Achievements, Settings, GameScene]
  };
  new Phaser.Game(config);
}
showLogin();
