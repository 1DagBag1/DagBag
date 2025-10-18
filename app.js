const button = document.getElementById('btn');
const color = document.querySelector('.color');

button.addEventListener('click', () => {

    let randomNumber1 = getRandomNumber();
    let randomNumber2 = getRandomNumber();
    let randomNumber3 = getRandomNumber();

    document.body.style.background = `rgb(${randomNumber1}, ${randomNumber2}, ${randomNumber3})`;

    color.textContent = `rgb(${randomNumber1}, ${randomNumber2}, ${randomNumber3})`;
});

function getRandomNumber() {
    return Math.floor(Math.random() * 254);
}

