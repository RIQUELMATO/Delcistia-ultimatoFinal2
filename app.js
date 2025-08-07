let tempo;
let tempo2;
let tempo3;
let tempoVideo;

function mostrarVideoTemporario(idContainer, videoSrc, tempoMs) {
    const container = document.getElementById(idContainer);
    if (container) {
        const video = document.createElement('video');
        video.src = videoSrc;
        video.autoplay = true;
        video.controls = false;
        video.style.width = '100%';
        video.style.height = '100%';
        video.style.objectFit = 'cover';

        container.appendChild(video);

        setTimeout(() => {
            container.removeChild(video);
        }, tempoMs);
    }
}

function mudarImagemPorVideoPIdTemporario(id, videoSrc, imagemFinal) {
    const img2 = document.getElementById(id);
    const video = document.createElement('video');
    if (img2) {
        video.src = videoSrc;
        video.autoplay = true;
        video.controls = false;
        video.width = img2.width;
        video.height = img2.height;
        video.style.objectFit = 'cover';
        video.id = id;

        img2.parentNode.replaceChild(video, img2);

        setTimeout(() => {
            const novaImg = document.createElement('img');
            novaImg.id = id;
            novaImg.src = imagemFinal;
            novaImg.width = video.width;
            novaImg.height = video.height;
            novaImg.style.objectFit = 'cover';
            video.parentNode.replaceChild(novaImg, video);
        }, tempoVideo);
    }
}   

function tocarAudio(caminho) {
    const audio = new Audio(caminho);
    audio.play();
}

function mudarImagem(id, caminho) {
    const img = document.getElementById(id);
    if (img) {
        img.src = caminho;
    }
}

function mudarImagemPIdTemporario(id, caminhoTemporario, caminhoFinal) {
    const img = document.getElementById(id);
    if (img) {
        img.src = caminhoTemporario;
        setTimeout(() => {
            img.src = caminhoFinal;
        }, tempo);
    }
}

function mudarImagemPIdTemporario2(id, caminhoTemporario2, caminhoMedio, caminhoFinal2) {
    const img3 = document.getElementById(id);
    if (img3) {
        img3.src = caminhoTemporario2;
        setTimeout(() => {
            img3.src = caminhoMedio;
        }, tempo2);
        setTimeout(() => {
            img3.src = caminhoFinal2;
        }, tempo3);
    }
}

function listarAcoes() {
    tempo = 9000;
    mudarImagemPIdTemporario('imagemMudavel', './img/code.png', 'del.png');
}

function verificarBotao() {
    let textoSelecionado = document.querySelector('input').value;
    console.log(textoSelecionado);
    if (textoSelecionado == 'gritar') {
        tempo = 2500;
        mudarImagemPIdTemporario('imagemAlvo', 'img/aaaaaa.png', 'img/del.png');
        tocarAudio('./img/gritão.mp3');
    }
    if (textoSelecionado == 'cantar') {
        tempo = 12350;
        mudarImagemPIdTemporario('imagemAlvo', 'img/aaaaaa.png', 'img/del.png');
        tocarAudio('./img/cantar.mp3');
    }
    if (textoSelecionado == 'dançar') {
        tempoVideo = 15000;
        mudarImagemPorVideoPIdTemporario('imagemAlvo', './img/deldancando.mp4', './img/del.png');
    }
    if (textoSelecionado == 'comer') {
        tempo = 800;
        tocarAudio('./img/somcomer2.mp3');
        mudarImagemPIdTemporario('imagemAlvo', './img/delcomendo.png', './img/aaaaaa.png');
        setTimeout(() => {
            mudarImagem('imagemAlvo', './img/del.png');
        }, 2000);
    }
    if (textoSelecionado == 'assustar') {
        mostrarVideoTemporario('meuContainer', './img/deljumpscare.mp4', 2350);
    }
    if (textoSelecionado == 'cagar') {
        tempo = 800;
        setTimeout(() => {
            tocarAudio('./img/peido.mp3');
        }, 800);
        mudarImagemPIdTemporario('imagemAlvo', './img/delagachado.png', './img/delcagando.png');
        setTimeout(() => {
            mudarImagem('imagemAlvo', './img/del.png');
        }, 2000);
    }
    if (textoSelecionado == 'chorar') {
        tempo = 4550;
        tocarAudio('./img/Delchorando.mp3');
        mudarImagemPIdTemporario('imagemAlvo', './img/Delchorando.png', './img/del.png');
    }
    if (textoSelecionado == 'dormir') {
        tempo = 3500;
        tocarAudio('./img/deldormindo.mp3');
        mudarImagemPIdTemporario('imagemAlvo', './img/deldormindo.jpg', './img/del.png');
    }
}