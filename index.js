"use strict"

const localStoragePlayerName = 'characterName';

const creationScreen = document.querySelector(".registration");
const mainScreen = document.querySelector(".mainScreen");
const characterScreen = document.querySelector(".character-screen");
const settingsScreen = document.querySelector(".settings-screen");
const popupOverlay = document.querySelector(".popup-overlay");

const nameInput = document.querySelector(".nameInput");
const characterForm = document.querySelector(".characterForm");
const startBattle = document.querySelector(".startBattle");
const homeIcon = document.querySelector(".home-icon");
const userIcon = document.querySelector(".user-icon");
const settingsIcon = document.querySelector(".settings-icon");
const mainScreenStart = document.querySelector(".mainScreen-start");
const headerTitle = document.querySelector(".header-title");
const editAvatarButton = document.querySelector(".editAvatar-button");

const settingsPlayerNameSpan = document.querySelector(".settings-playerNameSpan");
const settingsPlayerNameInput = document.querySelector(".settings-playerNameInput");
const settingsEditButton = document.querySelector(".settings-editButton");
const settingsSaveButton = document.querySelector(".settings-saveButton");




characterForm.addEventListener('click', function (event) {
    const characterName = nameInput.value.trim();

    if (characterName === '') {
        alert('Пожалуйста, введите имя персонажа.');
        return;
    }

    localStorage.setItem(localStoragePlayerName, characterName);

    alert(`Персонаж "${characterName}" успешно создан!`);

    creationScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');

});

startBattle.addEventListener('click', function (event) {
    startBattle.classList.add('hidden');
});

userIcon.addEventListener('click', function (event) {

    mainScreenStart.classList.add('hidden');
    settingsScreen.classList.add('hidden');
    characterScreen.classList.remove('hidden');
homeIcon.addEventListener("click", function (event) {
  HideElement(settingsScreen);
  HideElement(characterScreen);
  ShowElement(mainScreenStart);

  headerTitle.innerHTML = "Main";
});

settingsIcon.addEventListener('click', function (event) {

    HideElement(mainScreenStart);
    HideElement(characterScreen);
    ShowElement(settingsScreen);

    headerTitle.innerHTML = "Settings";

    var playerName = localStorage.getItem(localStoragePlayerName);

    settingsPlayerNameSpan.innerHTML = playerName;
});

settingsEditButton.addEventListener('click', function (event) {

    HideElement(settingsEditButton);
    HideElement(settingsPlayerNameSpan);

    ShowElement(settingsPlayerNameInput);
    ShowElement(settingsSaveButton);

    var playerName = localStorage.getItem(localStoragePlayerName);

    settingsPlayerNameInput.value = playerName;
});

settingsSaveButton.addEventListener('click', function (event) {

    HideElement(settingsPlayerNameInput);
    HideElement(settingsSaveButton);

    ShowElement(settingsPlayerNameSpan);
    ShowElement(settingsEditButton);

    var newPlayerName = settingsPlayerNameInput.value;

    localStorage.setItem(localStoragePlayerName, newPlayerName);

    settingsPlayerNameSpan.innerHTML = newPlayerName;
});

editAvatarButton.addEventListener('click', function (event) {
    ShowElement(popupOverlay);

});

function HideElement(element) {
    element.classList.add('hidden');
}

function ShowElement(element) {
    element.classList.remove('hidden');
}


