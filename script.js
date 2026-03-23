tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                display: ['Barlow Condensed', 'sans-serif'],
                body: ['Barlow', 'sans-serif'],
                mono: ['Share Tech Mono', 'monospace'],
            },
            colors: {
                papaya: '#FF8000',
                neon: '#E8FF00',
                carbon: '#0A0A0B',
                asphalt: '#111113',
                pit: '#1A1A1D',
                pitlane: '#222226',
                grid: '#2A2A2E',
                tire: '#FF3333',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                typewriter: {
                    '0%': { width: '0%' },
                    '60%': { width: '100%' },
                    '80%': { width: '100%' },
                    '100%': { width: '0%' },
                },
                blink: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0' },
                },
                equalizer1: {
                    '0%, 100%': { height: '8px' },
                    '50%': { height: '40px' },
                },
                equalizer2: {
                    '0%, 100%': { height: '20px' },
                    '25%': { height: '6px' },
                    '75%': { height: '48px' },
                },
                equalizer3: {
                    '0%, 100%': { height: '32px' },
                    '40%': { height: '8px' },
                    '70%': { height: '44px' },
                },
                equalizer4: {
                    '0%, 100%': { height: '14px' },
                    '30%': { height: '50px' },
                    '60%': { height: '10px' },
                },
                equalizer5: {
                    '0%, 100%': { height: '28px' },
                    '45%': { height: '6px' },
                    '80%': { height: '38px' },
                },
                pulse2: {
                    '0%, 100%': { opacity: '1', transform: 'scale(1)' },
                    '50%': { opacity: '0.4', transform: 'scale(0.85)' },
                },
                slideInLeft: {
                    '0%': { transform: 'translateX(-120px)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                slideInRight: {
                    '0%': { transform: 'translateX(120px)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                slideInUp: {
                    '0%': { transform: 'translateY(60px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                gradientShift: {
                    '0%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                    '100%': { backgroundPosition: '0% 50%' },
                },
                scanline: {
                    '0%': { transform: 'translateY(-100%)' },
                    '100%': { transform: 'translateY(100vh)' },
                },
                revLight: {
                    '0%': { width: '5%', backgroundColor: '#22c55e' },
                    '40%': { width: '45%', backgroundColor: '#22c55e' },
                    '60%': { width: '65%', backgroundColor: '#eab308' },
                    '80%': { width: '85%', backgroundColor: '#FF8000' },
                    '90%, 100%': { width: '97%', backgroundColor: '#ef4444' },
                },
                livePulse: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.2' },
                },
                speedLines: {
                    '0%': { transform: 'translateX(-100%) scaleX(0.3)', opacity: '0' },
                    '50%': { opacity: '0.6' },
                    '100%': { transform: 'translateX(200%) scaleX(1)', opacity: '0' },
                },
            },
            animation: {
                marquee: 'marquee 22s linear infinite',
                equalizer1: 'equalizer1 0.8s ease-in-out infinite',
                equalizer2: 'equalizer2 1.1s ease-in-out infinite',
                equalizer3: 'equalizer3 0.9s ease-in-out infinite',
                equalizer4: 'equalizer4 1.3s ease-in-out infinite',
                equalizer5: 'equalizer5 0.7s ease-in-out infinite',
                pulse2: 'pulse2 1.4s ease-in-out infinite',
                slideInLeft: 'slideInLeft 0.8s cubic-bezier(0.16,1,0.3,1) forwards',
                slideInRight: 'slideInRight 0.8s cubic-bezier(0.16,1,0.3,1) forwards',
                slideInUp: 'slideInUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
                fadeIn: 'fadeIn 1s ease forwards',
                gradientShift: 'gradientShift 6s ease infinite',
                scanline: 'scanline 4s linear infinite',
                revLight: 'revLight 2.5s ease-out 0.5s forwards',
                livePulse: 'livePulse 1.2s ease-in-out infinite',
                speedLines: 'speedLines 1.8s ease-out infinite',
                blink: 'blink 1s step-end infinite',
            },
        },
    },
};

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        observer.observe(el);
    });

    const barObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.h-1\\.5 > div').forEach(bar => {
                    bar.style.width = bar.style.width;
                });
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.telemetry-card').forEach(card => barObserver.observe(card));

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    const typewriterElement = document.querySelector('.js-typewriter');
    if (typewriterElement) {
        const textToType = typewriterElement.getAttribute('data-text');
        let i = 0;
        let isDeleting = false;
        
        function typeWriter() {
            if (i === 0 && typewriterElement.innerHTML === '&nbsp;') {
                typewriterElement.innerHTML = '';
            }
            
            if (!isDeleting && i <= textToType.length) {
                typewriterElement.textContent = textToType.substring(0, i);
                i++;
                setTimeout(typeWriter, 50 + Math.random() * 50);
            } else if (!isDeleting && i > textToType.length) {
                setTimeout(() => {
                    isDeleting = true;
                    typeWriter();
                }, 4000);
            } else if (isDeleting && i >= 0) {
                typewriterElement.textContent = textToType.substring(0, i);
                i--;
                setTimeout(typeWriter, 30);
            } else if (isDeleting && i < 0) {
                isDeleting = false;
                i = 0;
                setTimeout(typeWriter, 800);
            }
        }
        
        setTimeout(typeWriter, 1200);
    }
});
