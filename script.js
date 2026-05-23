// CORAZONES FLOTANTES

const heartsContainer = document.querySelector('.hearts');

function createHeart(){

    const heart = document.createElement('div');

    heart.classList.add('heart');

    heart.innerHTML = '❤️';

    heart.style.left = Math.random() * 100 + 'vw';

    heart.style.fontSize = Math.random() * 20 + 20 + 'px';

    heart.style.animationDuration = Math.random() * 3 + 3 + 's';

    heartsContainer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },6000);
}

setInterval(createHeart,300);

// MODAL CARTA

const openBtn = document.getElementById('openLetter');
const modal = document.getElementById('letterModal');
const closeBtn = document.querySelector('.close');

openBtn.addEventListener('click',()=>{
    modal.style.display = 'flex';
});

closeBtn.addEventListener('click',()=>{
    modal.style.display = 'none';
});

window.addEventListener('click',(e)=>{
    if(e.target === modal){
        modal.style.display = 'none';
    }
});