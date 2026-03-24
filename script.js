/**
 * Portfólio - Lucas Caetano
 * JavaScript com todas as funcionalidades:
 * - Validação de formulário
 * - Simulação de envio
 * - Menu responsivo (mobile)
 * - Alternar tema claro/escuro
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // 1. MENU RESPONSIVO (HAMBÚRGUER PARA MOBILE)
    // ============================================
    
    // Criar botão do menu hambúrguer
    const nav = document.querySelector('nav');
    const menuButton = document.createElement('button');
    menuButton.className = 'menu-toggle';
    menuButton.innerHTML = '☰';
    menuButton.setAttribute('aria-label', 'Menu');
    
    // Inserir botão antes do nav
    nav.parentNode.insertBefore(menuButton, nav);
    
    // Adicionar classe para estilização do menu responsivo
    nav.classList.add('nav-menu');
    
    // Evento para abrir/fechar menu no mobile
    menuButton.addEventListener('click', function() {
        nav.classList.toggle('nav-open');
        // Mudar ícone do botão
        if (nav.classList.contains('nav-open')) {
            menuButton.innerHTML = '✕';
        } else {
            menuButton.innerHTML = '☰';
        }
    });
    
    // Fechar menu ao clicar em um link (mobile)
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                nav.classList.remove('nav-open');
                menuButton.innerHTML = '☰';
            }
        });
    });
    
    // ============================================
    // 2. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
    // ============================================
    
    const form = document.getElementById('contact-form');
    const feedbackDiv = document.getElementById('form-feedback');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Captura os valores dos campos
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validação: verifica se todos os campos estão preenchidos
            if (name === '') {
                showModal('Erro!', 'Por favor, preencha seu nome.', 'error');
                return;
            }
            
            if (email === '') {
                showModal('Erro!', 'Por favor, preencha seu e-mail.', 'error');
                return;
            }
            
            // Validação de formato de e-mail
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showModal('Erro!', 'Por favor, insira um e-mail válido (ex: nome@dominio.com).', 'error');
                return;
            }
            
            if (message === '') {
                showModal('Erro!', 'Por favor, escreva sua mensagem.', 'error');
                return;
            }
            
            // Se todas as validações passarem
            // Simulação de envio bem-sucedido
            showModal('Sucesso!', 'Mensagem enviada com sucesso! Em breve entrarei em contato.', 'success');
            
            // Limpa o formulário
            form.reset();
        });
    }
    
    // ============================================
    // 3. MODAL DE CONFIRMAÇÃO (CAIXA MODAL)
    // ============================================
    
    function showModal(title, message, type) {
        // Verificar se já existe um modal e remover
        const existingModal = document.querySelector('.modal-overlay');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Criar estrutura do modal
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        
        const modalContainer = document.createElement('div');
        modalContainer.className = 'modal-container';
        
        const modalHeader = document.createElement('div');
        modalHeader.className = 'modal-header';
        modalHeader.style.backgroundColor = type === 'success' ? '#4caf50' : '#f44336';
        
        const modalTitle = document.createElement('h3');
        modalTitle.textContent = title;
        
        const modalClose = document.createElement('button');
        modalClose.className = 'modal-close';
        modalClose.innerHTML = '&times;';
        modalClose.setAttribute('aria-label', 'Fechar');
        
        modalHeader.appendChild(modalTitle);
        modalHeader.appendChild(modalClose);
        
        const modalBody = document.createElement('div');
        modalBody.className = 'modal-body';
        modalBody.innerHTML = `<p>${message}</p>`;
        
        const modalFooter = document.createElement('div');
        modalFooter.className = 'modal-footer';
        
        const modalButton = document.createElement('button');
        modalButton.className = 'modal-btn';
        modalButton.textContent = 'OK';
        
        modalFooter.appendChild(modalButton);
        
        modalContainer.appendChild(modalHeader);
        modalContainer.appendChild(modalBody);
        modalContainer.appendChild(modalFooter);
        modalOverlay.appendChild(modalContainer);
        
        document.body.appendChild(modalOverlay);
        
        // Função para fechar o modal
        function closeModal() {
            modalOverlay.classList.add('modal-fade-out');
            setTimeout(() => {
                modalOverlay.remove();
            }, 300);
        }
        
        // Eventos para fechar o modal
        modalClose.addEventListener('click', closeModal);
        modalButton.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
        
        // Adicionar animação de entrada
        setTimeout(() => {
            modalContainer.classList.add('modal-show');
        }, 10);
    }
    
    // ============================================
    // 4. TEMA CLARO/ESCURO
    // ============================================
    
    // Criar botão de tema
    const themeButton = document.createElement('button');
    themeButton.className = 'theme-toggle';
    themeButton.innerHTML = '🌙';
    themeButton.setAttribute('aria-label', 'Alternar tema');
    
    // Inserir botão no canto superior direito
    const header = document.querySelector('header');
    header.style.position = 'relative';
    header.appendChild(themeButton);
    
    // Verificar tema salvo no localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeButton.innerHTML = '☀️';
    }
    
    // Evento para alternar tema
    themeButton.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            themeButton.innerHTML = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeButton.innerHTML = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });
    
    // ============================================
    // 5. ROLAGEM SUAVE PARA OS LINKS DO MENU
    // ============================================
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // 6. DESTAQUE DO LINK ATIVO NO MENU
    // ============================================
    
    const sections = document.querySelectorAll('section');
    
    function highlightActiveLink() {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightActiveLink);
    highlightActiveLink();
});