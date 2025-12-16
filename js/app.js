document.addEventListener('DOMContentLoaded', function () {
    const promoTitle = document.getElementById('promoTitle');
    const modal = document.getElementById('nameModal');
    const nameInput = document.getElementById('userNameInput');
    const submitButton = document.getElementById('submitName');

    const savedName = localStorage.getItem('userName');

    if (savedName) {
        setWelcomeMessage(savedName);
    } else {
        modal.style.display = 'block';
    }

    submitButton.addEventListener('click', handleNameSubmit);
    nameInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') handleNameSubmit();
    });

    function handleNameSubmit() {
        let name = nameInput.value.trim();
        if (name === '') {
            name = 'Гость';
        }
        localStorage.setItem('userName', name);
        setWelcomeMessage(name);
        modal.style.display = 'none';
    }

    function setWelcomeMessage(name) {
        const titleText = `Привет, ${name}! Добро пожаловать на сайт группы отелей Selly Hotels!`;
        promoTitle.innerText = titleText;
    }
});