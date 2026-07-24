const ben = document.querySelector('.ben');
const gwen= document.querySelector('.gwen');
const ms = document.querySelector('#ms');
const musc = document.getElementById('fud');
let tocando = false;

const jump = () => {
    if(ms){
        ms.play();
        ms.currentTime =0;
        ms.volume = 0.2;

    }
    
    ben.classList.add('pulo');

    if(!tocando && musc){
        musc.play();
        musc.volume = 0.2;
        musc.loop = true;
        tocando= true;
    }

    setTimeout(() => {
        ben.classList.remove('pulo')

    }, 500)

}

const loop = setInterval(() => {
    const gwenPosition = gwen.offsetLeft;
    const benPosition = +window.getComputedStyle(ben).bottom.replace('px','');


    if (gwenPosition <= 120 && gwenPosition > 0 && benPosition < 190) {
        gwen.style.animation = 'none';
        gwen.style.left= `${gwenPosition}px`;


        ben.style.animation = 'none';
        ben.style.left= `${benPosition}px`;

        ben.src='./img/benio.jpeg';
        ben.style.width = "100px";
        ben.style.marginLeft = '50px';

        if(musc) musc.pause();

        clearInterval(loop);

        
    }
},10)



document.addEventListener('keydown', jump);