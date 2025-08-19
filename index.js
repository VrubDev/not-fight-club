"use strict"

const creationScreen = document.querySelector(".registration");
const mainScreen = document.querySelector(".mainScreen");

const nameInput = document.querySelector(".nameInput");
const characterForm = document.querySelector(".characterForm");



characterForm.addEventListener('click', function (event) {
    const characterName = nameInput.value.trim();

    if (characterName === '') {
        alert('Пожалуйста, введите имя персонажа.');
        return;
    }

    localStorage.setItem('characterName', characterName);

    alert(`Персонаж "${characterName}" успешно создан!`);

    creationScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');

})