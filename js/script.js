// CURSOR

const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', (e) => {

    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

});

// SCROLL REVEAL

const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', revealSection);

function revealSection() {

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < windowHeight - 100) {

            section.classList.add('active');

        }

    });

}

revealSection();