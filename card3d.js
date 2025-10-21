const card = document.getElementById('productCard');

card.addEventListener('mousemove', (e) => {
    // Get the card's dimensions and position
    const rect = card.getBoundingClientRect();
    
    // Calculate normalized position (-1 to 1) relative to the center of the card
    const x = e.clientX - rect.left; // x position within the element
    const y = e.clientY - rect.top;  // y position within the element
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * 15; // Max 15 degree rotation
    const rotateY = ((x - centerX) / centerX) * -15; // Invert Y for correct perspective

    // Apply the 3D transform to the card
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

card.addEventListener('mouseleave', () => {
    // Reset the card rotation smoothly when the mouse leaves
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
});