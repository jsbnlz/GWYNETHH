function moveButton() {
    const noButton = document.getElementById('noButton');
    
    // Change position to fixed only when the user hovers
    noButton.style.position = 'fixed';
    
    // Calculate random coordinates
    const x = Math.random() * (window.innerWidth - noButton.offsetWidth);
    const y = Math.random() * (window.innerHeight - noButton.offsetHeight);
    
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
}

function handleYes() {
    alert("Yay! ❤️ I'll see you on the 13th!");
}