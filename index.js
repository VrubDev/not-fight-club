"use strict";

const localStoragePlayerName = "characterName";
const localStoragePlayerAvatar = "characterAvatar";
const localStorageWins = "winsCount";
const localStorageLosses = "lossesCount";

const creationScreen = document.querySelector(".registration");
const mainScreen = document.querySelector(".mainScreen");
const characterScreen = document.querySelector(".character-screen");
const settingsScreen = document.querySelector(".settings-screen");
const battleScreen = document.querySelector(".battle-screen");
const popupOverlay = document.querySelector(".popup-overlay");
const closeButton = document.querySelector(".close-button");
const battleResultModal = document.querySelector("#battleResultModal");

const nameInput = document.querySelector(".nameInput");
const characterForm = document.querySelector(".characterForm");
const startBattle = document.querySelector(".startBattle");

const homeIcon = document.querySelector(".home-icon");
const userIcon = document.querySelector(".user-icon");
const settingsIcon = document.querySelector(".settings-icon");
const mainScreenStart = document.querySelector(".mainScreen-start");
const headerTitle = document.querySelector(".header-title");
const editAvatarButton = document.querySelector(".editAvatar-button");

const playerNameHeading = document.querySelector("#playerName");
const mainAvatar = document.querySelector(".mainAvatar");
const avatarImages = document.querySelectorAll(".AvatarImage");
const winsSpan = document.querySelector("#wins");
const lossesSpan = document.querySelector("#losses");
const settingsPlayerNameSpan = document.querySelector(".settings-playerNameSpan");
const settingsPlayerNameInput = document.querySelector(".settings-playerNameInput");
const settingsEditButton = document.querySelector(".settings-editButton");
const settingsSaveButton = document.querySelector(".settings-saveButton");

const battlePlayerName = document.querySelector("#battlePlayerName");
const battlePlayerAvatar = document.querySelector("#battlePlayerAvatar");
const battlePlayerHpFill = document.querySelector(".player-hp-fill");
const battlePlayerHpText = document.querySelector("#battlePlayerHpText");
const battleOpponentName = document.querySelector("#battleOpponentName");
const battleOpponentAvatar = document.querySelector("#battleOpponentAvatar");
const battleOpponentHpFill = document.querySelector(".opponent-hp-fill");
const battleOpponentHpText = document.querySelector("#battleOpponentHpText");
const battleOpponentProfile = document.querySelector("#battleOpponentProfile");
const strikeBtn = document.querySelector("#strikeBtn");
const battleLog = document.querySelector("#battleLog");
const zoneBtns = document.querySelectorAll(".zone-btn");
const resultTitle = document.querySelector("#resultTitle");
const resultDesc = document.querySelector("#resultDesc");
const rematchBtn = document.querySelector("#rematchBtn");
const mainMenuBtn = document.querySelector("#mainMenuBtn");

const OPPONENTS = [
  {
    name: "Ceramic Chevaliere",
    avatar: "./assets/img/chevaliere.jpg",
    maxHp: 90,
    baseDamage: 15,
    attackZonesCount: 1,
    defenseZonesCount: 2,
    profileText: "Duelist (2 Attack, 1 Defense)"
  },
  {
    name: "Mime",
    avatar: "./assets/img/mime.jpg",
    maxHp: 90,
    baseDamage: 18,
    attackZonesCount: 2,
    defenseZonesCount: 1,
    profileText: "Tank (1 Attack, 2 Defense)"
  },
  {
    name: "Simon",
    avatar: "./assets/img/simon.jpg",
    maxHp: 150,
    baseDamage: 20,
    attackZonesCount: 1,
    defenseZonesCount: 2,
    profileText: "Berserker (1 Attack, 2 Defense)"
  }
];

let currentOpponent = null;
let playerHp = 100;
let playerMaxHp = 100;
let playerBaseDamage = 18;
let opponentHp = 100;
let opponentMaxHp = 100;
let selectedAttackZone = null;
let selectedDefenseZones = [];
let roundNumber = 0;

function updatePlayerNameDisplays(name) {
  if (playerNameHeading) {
    playerNameHeading.textContent = name;
  }
  if (settingsPlayerNameSpan) {
    settingsPlayerNameSpan.textContent = name;
  }
}

function updateStatsDisplay() {
  const wins = localStorage.getItem(localStorageWins) || "0";
  const losses = localStorage.getItem(localStorageLosses) || "0";
  if (winsSpan) winsSpan.textContent = wins;
  if (lossesSpan) lossesSpan.textContent = losses;
}

function init() {
  const savedName = localStorage.getItem(localStoragePlayerName);
  if (savedName) {
    updatePlayerNameDisplays(savedName);
    creationScreen.classList.add("hidden");
    mainScreen.classList.remove("hidden");
  }

  const savedAvatar = localStorage.getItem(localStoragePlayerAvatar);
  if (savedAvatar && mainAvatar) {
    mainAvatar.src = savedAvatar;
  }

  updateStatsDisplay();
}

init();

characterForm.addEventListener("click", function () {
  const characterName = nameInput.value.trim();

  if (characterName === "") {
    alert("Пожалуйста, введите имя персонажа.");
    return;
  }

  localStorage.setItem(localStoragePlayerName, characterName);
  updatePlayerNameDisplays(characterName);

  creationScreen.classList.add("hidden");
  mainScreen.classList.remove("hidden");
});

homeIcon.addEventListener("click", function () {
  HideElement(settingsScreen);
  HideElement(characterScreen);
  HideElement(battleScreen);
  ShowElement(mainScreenStart);
  ShowElement(startBattle);

  headerTitle.innerHTML = "Main";
});

userIcon.addEventListener("click", function () {
  HideElement(mainScreenStart);
  HideElement(settingsScreen);
  HideElement(battleScreen);
  ShowElement(characterScreen);

  headerTitle.innerHTML = "Character";

  const playerName = localStorage.getItem(localStoragePlayerName);
  if (playerName) {
    updatePlayerNameDisplays(playerName);
  }
  updateStatsDisplay();
});

settingsIcon.addEventListener("click", function () {
  HideElement(mainScreenStart);
  HideElement(characterScreen);
  HideElement(battleScreen);
  ShowElement(settingsScreen);

  headerTitle.innerHTML = "Settings";

  const playerName = localStorage.getItem(localStoragePlayerName);
  if (playerName) {
    updatePlayerNameDisplays(playerName);
  }
});

settingsEditButton.addEventListener("click", function () {
  HideElement(settingsEditButton);
  HideElement(settingsPlayerNameSpan);

  ShowElement(settingsPlayerNameInput);
  ShowElement(settingsSaveButton);

  const playerName = localStorage.getItem(localStoragePlayerName);
  settingsPlayerNameInput.value = playerName || "";
});

settingsSaveButton.addEventListener("click", function () {
  const newPlayerName = settingsPlayerNameInput.value.trim();

  if (newPlayerName === "") {
    alert("Пожалуйста, введите имя персонажа.");
    return;
  }

  HideElement(settingsPlayerNameInput);
  HideElement(settingsSaveButton);

  ShowElement(settingsPlayerNameSpan);
  ShowElement(settingsEditButton);

  localStorage.setItem(localStoragePlayerName, newPlayerName);
  updatePlayerNameDisplays(newPlayerName);
});

editAvatarButton.addEventListener("click", function () {
  ShowElement(popupOverlay);
});

if (closeButton) {
  closeButton.addEventListener("click", function () {
    HideElement(popupOverlay);
  });
}

avatarImages.forEach(function (avatarImg) {
  avatarImg.addEventListener("click", function () {
    const selectedSrc = avatarImg.getAttribute("src");
    if (mainAvatar && selectedSrc) {
      mainAvatar.src = selectedSrc;
      localStorage.setItem(localStoragePlayerAvatar, selectedSrc);
    }
    HideElement(popupOverlay);
  });
});

// ==========================================
// BATTLE SYSTEM & MECHANICS
// ==========================================

startBattle.addEventListener("click", function () {
  startNewBattle();
});

rematchBtn.addEventListener("click", function () {
  startNewBattle();
});

mainMenuBtn.addEventListener("click", function () {
  HideElement(battleResultModal);
  HideElement(battleScreen);
  ShowElement(mainScreenStart);
  ShowElement(startBattle);
  headerTitle.innerHTML = "Main";
});

function startNewBattle() {
  const savedName = localStorage.getItem(localStoragePlayerName) || "Player";
  const savedAvatar = localStorage.getItem(localStoragePlayerAvatar) || "./assets/img/avatar/98f72ac4505189e5e644030762637231.jpg";

  // Pick random opponent from pool
  currentOpponent = OPPONENTS[Math.floor(Math.random() * OPPONENTS.length)];

  playerMaxHp = 100;
  playerHp = playerMaxHp;
  opponentMaxHp = currentOpponent.maxHp;
  opponentHp = opponentMaxHp;

  selectedAttackZone = null;
  selectedDefenseZones = [];
  roundNumber = 0;

  battlePlayerName.textContent = savedName;
  battlePlayerAvatar.src = savedAvatar;
  battleOpponentName.textContent = currentOpponent.name;
  battleOpponentAvatar.src = currentOpponent.avatar;
  battleOpponentProfile.textContent = currentOpponent.profileText;

  updateHpBars();
  resetZoneButtons();

  battleLog.innerHTML = "";
  appendLog(`⚔️ Battle started! ${savedName} vs ${currentOpponent.name}`, "crit");

  HideElement(mainScreenStart);
  HideElement(characterScreen);
  HideElement(settingsScreen);
  HideElement(battleResultModal);
  ShowElement(battleScreen);

  headerTitle.innerHTML = "Battle";
}

// Zone selection handling
zoneBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const type = btn.getAttribute("data-type");
    const zone = btn.getAttribute("data-zone");

    if (type === "attack") {
      selectedAttackZone = zone;
      document.querySelectorAll('.zone-btn[data-type="attack"]').forEach(b => b.classList.remove("selected-attack"));
      btn.classList.add("selected-attack");
    } else if (type === "defense") {
      if (selectedDefenseZones.includes(zone)) {
        selectedDefenseZones = selectedDefenseZones.filter(z => z !== zone);
        btn.classList.remove("selected-defense");
      } else {
        if (selectedDefenseZones.length >= 2) {
          const removed = selectedDefenseZones.shift();
          const removedBtn = document.querySelector(`.zone-btn[data-type="defense"][data-zone="${removed}"]`);
          if (removedBtn) removedBtn.classList.remove("selected-defense");
        }
        selectedDefenseZones.push(zone);
        btn.classList.add("selected-defense");
      }
    }

    // Enable strike button ONLY when 1 attack and 2 defense zones are selected
    strikeBtn.disabled = !(selectedAttackZone && selectedDefenseZones.length === 2);
  });
});

function resetZoneButtons() {
  selectedAttackZone = null;
  selectedDefenseZones = [];
  zoneBtns.forEach(b => {
    b.classList.remove("selected-attack");
    b.classList.remove("selected-defense");
  });
  strikeBtn.disabled = true;
}

function getRandomZones(count) {
  const allZones = ["head", "chest", "belly", "legs", "feet"];
  const shuffled = [...allZones].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function formatZoneName(zone) {
  return zone.charAt(0).toUpperCase() + zone.slice(1);
}

strikeBtn.addEventListener("click", function () {
  if (!selectedAttackZone || selectedDefenseZones.length !== 2) return;

  roundNumber++;
  const playerName = localStorage.getItem(localStoragePlayerName) || "Player";

  // Opponent choices based on profile (no duplicate zones per turn)
  const oppAttacks = getRandomZones(currentOpponent.attackZonesCount);
  const oppDefenses = getRandomZones(currentOpponent.defenseZonesCount);

  // 1. Player attacks Opponent (1 action = 1 log entry containing WHO, WHOM, WHERE, HOW MUCH)
  const isPlayerCrit = Math.random() < 0.2; // 20% critical hit chance
  const isOppBlocked = oppDefenses.includes(selectedAttackZone);
  const attackZoneFormatted = formatZoneName(selectedAttackZone);

  if (isPlayerCrit) {
    const damage = Math.floor(playerBaseDamage * 1.5);
    opponentHp = Math.max(0, opponentHp - damage);
    const blockNote = isOppBlocked ? " (Broke Block!)" : "";
    appendLog(`${playerName} attacked ${currentOpponent.name} in ${attackZoneFormatted} dealing ${damage} critical damage!${blockNote}`, "crit");
  } else if (isOppBlocked) {
    appendLog(`${playerName} attacked ${currentOpponent.name} in ${attackZoneFormatted} (Blocked - 0 damage)`, "blocked");
  } else {
    const damage = playerBaseDamage;
    opponentHp = Math.max(0, opponentHp - damage);
    appendLog(`${playerName} attacked ${currentOpponent.name} in ${attackZoneFormatted} dealing ${damage} damage`, "hit");
  }

  // 2. Opponent attacks Player (1 action per attack zone = 1 log entry each containing WHO, WHOM, WHERE, HOW MUCH)
  oppAttacks.forEach(function (oppZone) {
    const isOppCrit = Math.random() < 0.2;
    const isPlayerBlocked = selectedDefenseZones.includes(oppZone);
    const oppZoneFormatted = formatZoneName(oppZone);

    if (isOppCrit) {
      const damage = Math.floor(currentOpponent.baseDamage * 1.5);
      playerHp = Math.max(0, playerHp - damage);
      const blockNote = isPlayerBlocked ? " (Broke Block!)" : "";
      appendLog(`${currentOpponent.name} attacked ${playerName} in ${oppZoneFormatted} dealing ${damage} critical damage!${blockNote}`, "crit");
    } else if (isPlayerBlocked) {
      appendLog(`${currentOpponent.name} attacked ${playerName} in ${oppZoneFormatted} (Blocked - 0 damage)`, "blocked");
    } else {
      const damage = currentOpponent.baseDamage;
      playerHp = Math.max(0, playerHp - damage);
      appendLog(`${currentOpponent.name} attacked ${playerName} in ${oppZoneFormatted} dealing ${damage} damage`, "hit");
    }
  });

  updateHpBars();
  resetZoneButtons();

  // Check Game Over conditions
  if (opponentHp <= 0 || playerHp <= 0) {
    setTimeout(handleBattleEnd, 600);
  }
});

function updateHpBars() {
  const playerPercent = Math.max(0, Math.min(100, (playerHp / playerMaxHp) * 100));
  battlePlayerHpFill.style.width = playerPercent + "%";
  battlePlayerHpText.textContent = `${playerHp} / ${playerMaxHp} HP`;

  if (playerPercent <= 30) {
    battlePlayerHpFill.className = "hp-bar-fill player-hp-fill low-hp";
  } else if (playerPercent <= 60) {
    battlePlayerHpFill.className = "hp-bar-fill player-hp-fill mid-hp";
  } else {
    battlePlayerHpFill.className = "hp-bar-fill player-hp-fill";
  }

  const oppPercent = Math.max(0, Math.min(100, (opponentHp / opponentMaxHp) * 100));
  battleOpponentHpFill.style.width = oppPercent + "%";
  battleOpponentHpText.textContent = `${opponentHp} / ${opponentMaxHp} HP`;

  if (oppPercent <= 30) {
    battleOpponentHpFill.className = "hp-bar-fill opponent-hp-fill low-hp";
  } else if (oppPercent <= 60) {
    battleOpponentHpFill.className = "hp-bar-fill opponent-hp-fill mid-hp";
  } else {
    battleOpponentHpFill.className = "hp-bar-fill opponent-hp-fill";
  }
}

function appendLog(message, type = "") {
  const entry = document.createElement("div");
  entry.className = `log-entry ${type}`;
  entry.textContent = message;
  battleLog.appendChild(entry);
  battleLog.scrollTop = battleLog.scrollHeight;
}

function handleBattleEnd() {
  if (opponentHp <= 0 && playerHp > 0) {
    let wins = parseInt(localStorage.getItem(localStorageWins) || "0", 10);
    localStorage.setItem(localStorageWins, wins + 1);

    resultTitle.textContent = "VICTORY!";
    resultTitle.style.color = "#f2e9c1";
    resultDesc.textContent = `Glorious victory! You defeated ${currentOpponent.name}.`;
  } else if (playerHp <= 0 && opponentHp > 0) {
    let losses = parseInt(localStorage.getItem(localStorageLosses) || "0", 10);
    localStorage.setItem(localStorageLosses, losses + 1);

    resultTitle.textContent = "DEFEAT!";
    resultTitle.style.color = "#ff4d4d";
    resultDesc.textContent = `You were defeated by ${currentOpponent.name}.`;
  } else {
    resultTitle.textContent = "DRAW!";
    resultTitle.style.color = "#c1b181";
    resultDesc.textContent = `Both warriors collapsed simultaneously!`;
  }

  updateStatsDisplay();
  ShowElement(battleResultModal);
}

function HideElement(element) {
  if (element) element.classList.add("hidden");
}

function ShowElement(element) {
  if (element) element.classList.remove("hidden");
}
