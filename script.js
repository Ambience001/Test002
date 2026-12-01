function speak() {
    const input = document.getElementById('input');
    const text = input.value;
    const uttereance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(uttereance);
}