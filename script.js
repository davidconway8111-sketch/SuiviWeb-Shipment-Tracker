const pins = [
    document.getElementById('pin1'),
    document.getElementById('pin2'),
    document.getElementById('pin3'),
    document.getElementById('pin4')
];

const startBtn = document.getElementById('startBtn');
const speedInput = document.getElementById('speed');

startBtn.addEventListener('click', () => {
    let index = 0;
    const speed = parseInt(speedInput.value) || 1000;

    function activatePin() {
        if (index > 0) pins[index - 1].classList.remove('active');
        if (index < pins.length) {
            pins[index].classList.add('active');
            index++;
            setTimeout(activatePin, speed);
        }
    }

    activatePin();
});