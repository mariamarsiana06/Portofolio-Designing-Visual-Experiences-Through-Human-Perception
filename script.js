document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    // Jalankan sekali saat halaman pertama kali dimuat
    revealOnScroll();

    // Jalankan setiap kali user melakukan scroll
    window.addEventListener('scroll', revealOnScroll);
});