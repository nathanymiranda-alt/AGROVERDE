// Ajuste da rolagem suave considerando a altura do menu fixo
document.querySelectorAll('.navbar a, .hero-content .btn').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        const navbarHeight = document.querySelector('.navbar').offsetHeight;

        if (targetSection) {
            const targetPosition = targetSection.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});
