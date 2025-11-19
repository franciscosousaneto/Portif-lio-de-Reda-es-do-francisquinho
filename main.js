document.addEventListener('DOMContentLoaded', function() {
    const menuNav = document.getElementById('menu');

    // Cria os links do menu
    const links = [
        { nome: '🏰 Início', href: '#inicio' },
        { nome: '📜 Crônicas', href: '#cronicas' },
        { nome: '🖋️ Ensaios', href: '#ensaios' },
        { nome: '🔍 Sobre o Sábio', href: '#sobre' }
    ];

    let menuHTML = '';
    links.forEach(link => {
        menuHTML += `<a href="${link.href}">${link.nome}</a>`;
    });

    menuNav.innerHTML = menuHTML;
});