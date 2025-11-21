function criarConfetes(quantidade) {
    const corpo = document.body;
    for (let i = 0; i < quantidade; i++) {
        const confete = document.createElement('div');
        confete.classList.add('confete');

        const randomX = Math.random();
        confete.style.setProperty('--random-x', randomX); 
        
        confete.style.animationDelay = Math.random() * 5 + 's';
        confete.style.animationDuration = (Math.random() * 3 + 4) + 's';
        
        corpo.appendChild(confete);
    }
}

document.getElementById('botao-mensagem').addEventListener('click', function(e) {
    e.preventDefault();
    
    const areaMensagem = document.getElementById('mensagem-secreta');
    const botao = e.target;

    botao.style.display = 'none';

    const caminhoDaImagem = 'src/img/bateria.png'; 

    const mensagem = `
        <p><strong>A Surpresa:</strong> Vida longa eu lhe darei, e lhe mostrarei a minha salvação.</p>
        
        <img src="${caminhoDaImagem}" alt="I Play Drums For Jesus" class="imagem-surpresa">
        
        <p>Que seus dias na Terra sejam multiplicados e que sua vida seja sempre este exemplo de fé.</p>
        <p>Feliz aniversário! 🥳</p>
    `;
    
    areaMensagem.innerHTML = mensagem;
    
    void areaMensagem.offsetWidth; 

    areaMensagem.classList.add('revelada');
});

document.addEventListener('DOMContentLoaded', () => {
    criarConfetes(50); 
});