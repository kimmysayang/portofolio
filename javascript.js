// 1. Efek gulir halus saat mengklik tautan navigasi
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth', // <<< DITAMBAHKAN INI
                block: 'start'
            });
        }
    });
});

// 2. Efek bayangan pada navigasi saat halaman digulir
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 10) {
        nav.classList.add('shadow-md');
    } else {
        nav.classList.remove('shadow-md');
    }
});

// 3. Efek sedikit membesar saat kursor menunjuk
// <<< DIGANTI SELECTORNYA AGAR AKTIF >>>
document.querySelectorAll('.flex.items-start.gap-4, .bg-putihMuda').forEach(item => {
    item.addEventListener('mouseover', () => {
        item.classList.add('scale-105', 'transition-transform', 'duration-300');
    });
    item.addEventListener('mouseout', () => {
        item.classList.remove('scale-105', 'transition-transform', 'duration-300');
    });
});