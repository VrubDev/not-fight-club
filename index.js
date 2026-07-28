"use strict";

const localStoragePlayerName = "characterName";
const localStoragePlayerAvatar = "characterAvatar";

const creationScreen = document.querySelector(".registration");
const mainScreen = document.querySelector(".mainScreen");
const characterScreen = document.querySelector(".character-screen");
const settingsScreen = document.querySelector(".settings-screen");
const popupOverlay = document.querySelector(".popup-overlay");
const closeButton = document.querySelector(".close-button");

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
const settingsPlayerNameSpan = document.querySelector(
  ".settings-playerNameSpan",
);
const settingsPlayerNameInput = document.querySelector(
  ".settings-playerNameInput",
);
const settingsEditButton = document.querySelector(".settings-editButton");
const settingsSaveButton = document.querySelector(".settings-saveButton");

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
function updatePlayerNameDisplays(name) {
  if (playerNameHeading) {
    playerNameHeading.textContent = name;
  }
  if (settingsPlayerNameSpan) {
    settingsPlayerNameSpan.textContent = name;
  }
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
}

init();

characterForm.addEventListener("click", function (event) {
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

startBattle.addEventListener("click", function (event) {
  startBattle.classList.add("hidden");
});

homeIcon.addEventListener("click", function (event) {
  HideElement(settingsScreen);
  HideElement(characterScreen);
  ShowElement(mainScreenStart);

  headerTitle.innerHTML = "Main";
});

userIcon.addEventListener("click", function (event) {
  mainScreenStart.classList.add("hidden");
  settingsScreen.classList.add("hidden");
  characterScreen.classList.remove("hidden");

  headerTitle.innerHTML = "Character";

  const playerName = localStorage.getItem(localStoragePlayerName);
  if (playerName) {
    updatePlayerNameDisplays(playerName);
  }
});

settingsIcon.addEventListener("click", function (event) {
  HideElement(mainScreenStart);
  HideElement(characterScreen);
  ShowElement(settingsScreen);

  headerTitle.innerHTML = "Settings";

  const playerName = localStorage.getItem(localStoragePlayerName);
  if (playerName) {
    updatePlayerNameDisplays(playerName);
  }
});

settingsEditButton.addEventListener("click", function (event) {
  HideElement(settingsEditButton);
  HideElement(settingsPlayerNameSpan);

  ShowElement(settingsPlayerNameInput);
  ShowElement(settingsSaveButton);

  const playerName = localStorage.getItem(localStoragePlayerName);

  settingsPlayerNameInput.value = playerName || "";
});

settingsSaveButton.addEventListener("click", function (event) {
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

editAvatarButton.addEventListener("click", function (event) {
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

function HideElement(element) {
  element.classList.add("hidden");
}

function ShowElement(element) {
  element.classList.remove("hidden");
}


