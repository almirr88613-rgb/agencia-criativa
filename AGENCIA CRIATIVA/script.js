const formulario = document.querySelector('form');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault(); // Impede a página de recarregar
    alert('Obrigado! Sua mensagem foi enviada para a Agência Criativa.');
});