document.addEventListener('DOMContentLoaded', () => {
    "use strict";

    /**
     * Inisialisasi AOS (Animate on Scroll)
     * Menganimasikan elemen saat masuk ke viewport.
     */
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    /**
     * Efek Navbar saat di-scroll
     * Menambahkan kelas 'scrolled' pada navbar saat halaman digulir.
     */
    const navbar = document.querySelector('#navbar');
    if (navbar) {
        const handleScroll = () => {
            window.scrollY > 50 ? navbar.classList.add('scrolled') : navbar.classList.remove('scrolled');
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Cek posisi awal saat halaman dimuat
    }

    /**
     * Animasi Progress Bar pada Section Keahlian
     * Menggunakan Intersection Observer untuk efisiensi.
     */
    const skillsSection = document.querySelector('#skills');
    if (skillsSection) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBars = skillsSection.querySelectorAll('.progress-bar');
                    progressBars.forEach(bar => {
                        bar.style.width = bar.getAttribute('data-width') + '%';
                    });
                    obs.unobserve(entry.target); // Hentikan observasi setelah animasi berjalan
                }
            });
        }, { threshold: 0.2 }); // Animasi berjalan saat 20% bagian terlihat
        observer.observe(skillsSection);
    }

    /**
     * Portfolio Isotope Filter
     * Mengelola filter pada galeri portofolio.
     */
    const portfolioContainer = document.querySelector('.portfolio-container');
    if (portfolioContainer) {
        const portfolioIsotope = new Isotope(portfolioContainer, {
            itemSelector: '.portfolio-item',
            layoutMode: 'fitRows'
        });

        const portfolioFilters = document.querySelectorAll('#portfolio-filters button');
        portfolioFilters.forEach(filter => {
            filter.addEventListener('click', function(e) {
                e.preventDefault();
                portfolioFilters.forEach(el => el.classList.remove('active'));
                this.classList.add('active');
                portfolioIsotope.arrange({ filter: this.getAttribute('data-filter') });
            });
        });
    }

    /**
     * Inisialisasi Lightbox untuk Galeri
     */
    lightbox.option({
        'resizeDuration': 200,
        'wrapAround': true,
        'fadeDuration': 300
    });
});