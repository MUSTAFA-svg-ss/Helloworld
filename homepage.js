// CHANGED: updated to implement the evasive button behavior on hover/click/touch
const button = document.querySelector('.my-button');
const header = document.querySelector('header');

if (button) {
    const moveButton = () => {
        const buttonWidth = button.offsetWidth;
        const buttonHeight = button.offsetHeight;
        const headerHeight = header ? header.offsetHeight : 0;
        const padding = 16;

        const maxX = Math.max(window.innerWidth - buttonWidth - padding, padding);
        const maxY = Math.max(window.innerHeight - buttonHeight - padding, headerHeight + padding);

        const randomX = Math.floor(Math.random() * (maxX - padding + 1)) + padding;
        const randomY = Math.floor(Math.random() * (maxY - headerHeight - padding + 1)) + headerHeight + padding;

        button.style.position = 'fixed';
        button.style.left = `${randomX}px`;
        button.style.top = `${randomY}px`;
        button.style.transform = 'none';
    };

    const evade = (event) => {
        event.preventDefault();
        moveButton();
    };

    button.addEventListener('pointerenter', evade);
    button.addEventListener('mousedown', evade);
    button.addEventListener('touchstart', evade, { passive: true });
    button.addEventListener('click', evade);
}
