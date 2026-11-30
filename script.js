// Alterna a cor de fundo da moldura ao clicar na fotografia.
document.querySelectorAll('.image').forEach(image => {
    image.addEventListener('click', () => {
        const selected = image.classList.toggle('selected');
        image.setAttribute('aria-pressed', String(selected));
    });
});