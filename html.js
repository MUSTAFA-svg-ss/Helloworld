// CHANGED: added guard so this drag script does not error when .my-button is missing
const button = document.querySelector('.my-button');

if (button) {
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    // 1. When the user clicks down on the button
    button.addEventListener('mousedown', (e) => {
        isDragging = true;
        button.style.transform = 'none'; // Remove center alignment transform
        
        // Calculate where the mouse clicked relative to the button's top-left corner
        offsetX = e.clientX - button.getBoundingClientRect().left;
        offsetY = e.clientY - button.getBoundingClientRect().top;
        
        button.style.cursor = 'grabbing';
    });

    // 2. When the user moves the mouse across the screen
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return; // Only move if the mouse is held down

        // Calculate new position based on cursor location minus the original offset
        let x = e.clientX - offsetX;
        let y = e.clientY - offsetY;

        // Apply the position updates
        button.style.left = x + 'px';
        button.style.top = y + 'px';
    });

    // 3. When the user releases the mouse click
    document.addEventListener('mouseup', () => {
        isDragging = false;
        button.style.cursor = 'pointer';
    });
}

// 2. When the user moves the mouse across the screen
document.addEventListener('mousemove', (e) => {
    if (!isDragging) return; // Only move if the mouse is held down

    // Calculate new position based on cursor location minus the original offset
    let x = e.clientX - offsetX;
    let y = e.clientY - offsetY;

    // Apply the position updates
    button.style.left = x + 'px';
    button.style.top = y + 'px';
});

// 3. When the user releases the mouse click
document.addEventListener('mouseup', () => {
    isDragging = false;
    button.style.cursor = 'pointer';
});