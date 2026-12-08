/**
 * Portfólio - Lucas Caetano
 * Funcionalidades:
 * 1. Tema claro/escuro (salvo no navegador)
 * 2. Menu responsivo (hambúrguer no celular)
 * 3. Destaque do link ativo no menu
 * 4. Validação do formulário de contato
 * 5. Simulação de envio e caixa modal de confirmação
 * 6. Ano atual no rodapé
 */

document.addEventListener('DOMContentLoaded', function () {

    const root = document.documentElement;

    // ============================================
    // 1. TEMA CLARO/ESCURO
    // ============================================

    const themeButton = document.getElementById('theme-toggle');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

    function savedTheme() {
        try { return localStorage.getItem('theme'); } catch (e) { return null; }
    }

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        const dark = theme === 'dark';
        themeButton.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
        themeButton.title = dark ? 'Tema claro' : 'Tema escuro';
        if (themeColor) themeColor.setAttribute('content', dark ? '#0b0d11' : '#111318');
    }

    applyTheme(root.getAttribute('data-theme') || (prefersDark.matches ? 'dark' : 'light'));

    themeButton.addEventListener('click', function () {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem('theme', next); } catch (e) { /* navegação privada */ }
    });

    // Se a pessoa nunca escolheu um tema, acompanha o tema do sistema
    prefersDark.addEventListener('change', function (e) {
        if (!savedTheme()) applyTheme(e.matches ? 'dark' : 'light');
    });

    // ============================================
    // 2. MENU RESPONSIVO (HAMBÚRGUER PARA MOBILE)
    // ============================================

    const nav = document.getElementById('site-nav');
    const menuButton = document.getElementById('menu-toggle');
    const navLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));

    function setMenu(open) {
        nav.classList.toggle('open', open);
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }

    menuButton.addEventListener('click', function () {
        setMenu(!nav.classList.contains('open'));
    });

    // Fecha o menu ao escolher uma seção
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () { setMenu(false); });
    });

    // Fecha com a tecla Esc
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('open')) {
            setMenu(false);
            menuButton.focus();
        }
    });

    // Fecha ao clicar fora do menu
    document.addEventListener('click', function (e) {
        if (nav.classList.contains('open') && !nav.contains(e.target) && !menuButton.contains(e.target)) {
            setMenu(false);
        }
    });

    // Fecha ao voltar para a tela grande
    window.matchMedia('(min-width: 681px)').addEventListener('change', function (e) {
        if (e.matches) setMenu(false);
    });

    // ============================================
    // 3. DESTAQUE DO LINK ATIVO NO MENU
    // ============================================

    const sections = document.querySelectorAll('main > section[id]');

    function highlight(id) {
        navLinks.forEach(function (link) {
            const active = link.getAttribute('href') === '#' + id;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }

    if ('IntersectionObserver' in window) {
        // Considera "ativa" a seção que cruza uma faixa no meio da tela
        const sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) highlight(entry.target.id);
            });
        }, { rootMargin: '-45% 0px -50% 0px' });

        sections.forEach(function (section) { sectionObserver.observe(section); });
    }

    // ============================================
    // 4. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
    // ============================================

    const form = document.getElementById('contact-form');
    const submitButton = form.querySelector('.btn-submit');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Regras de cada campo: retornam a mensagem de erro ou '' se estiver tudo certo
    const rules = {
        name: function (value) {
            if (value === '') return 'Por favor, preencha seu nome.';
            if (value.length < 2) return 'O nome precisa ter pelo menos 2 letras.';
            return '';
        },
        email: function (value) {
            if (value === '') return 'Por favor, preencha seu e-mail.';
            if (!emailRegex.test(value)) return 'Insira um e-mail válido (ex: nome@dominio.com).';
            return '';
        },
        message: function (value) {
            if (value === '') return 'Por favor, escreva sua mensagem.';
            if (value.length < 10) return 'A mensagem precisa ter pelo menos 10 caracteres.';
            return '';
        }
    };

    function validateField(name) {
        const field = form.elements[name];
        const error = rules[name](field.value.trim());
        document.getElementById(name + '-error').textContent = error;
        field.setAttribute('aria-invalid', error ? 'true' : 'false');
        return error === '';
    }

    Object.keys(rules).forEach(function (name) {
        const field = form.elements[name];
        // Valida quando a pessoa sai do campo
        field.addEventListener('blur', function () {
            if (field.value.trim() !== '') validateField(name);
        });
        // Remove o erro assim que o campo é corrigido
        field.addEventListener('input', function () {
            if (field.getAttribute('aria-invalid') === 'true') validateField(name);
        });
    });

    // ============================================
    // 5. SIMULAÇÃO DE ENVIO E CAIXA MODAL
    // ============================================

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const results = Object.keys(rules).map(validateField);
        if (results.includes(false)) {
            // Leva o foco para o primeiro campo com erro
            form.querySelector('[aria-invalid="true"]').focus();
            return;
        }

        const firstName = form.elements.name.value.trim().split(/\s+/)[0];

        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';

        // Simulação de envio (não há servidor configurado)
        setTimeout(function () {
            showModal(
                'Mensagem enviada!',
                'Obrigado, ' + firstName + '. Recebi sua mensagem e em breve entrarei em contato.'
            );
            form.reset();
            Object.keys(rules).forEach(function (name) {
                form.elements[name].removeAttribute('aria-invalid');
            });
            submitButton.disabled = false;
            submitButton.textContent = 'Enviar mensagem';
        }, 900);
    });

    const modal = document.getElementById('modal');

    function showModal(title, message) {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-message').textContent = message;

        if (typeof modal.showModal === 'function') {
            modal.showModal();
        } else {
            modal.setAttribute('open', ''); // navegadores antigos
        }
        modal.querySelector('[data-close-modal]').focus();
    }

    function closeModal() {
        if (typeof modal.close === 'function') modal.close();
        else modal.removeAttribute('open');
    }

    modal.querySelector('[data-close-modal]').addEventListener('click', closeModal);

    // Fecha ao clicar fora da caixa (no fundo escurecido)
    modal.addEventListener('click', function (e) {
        if (e.target !== modal) return;
        const box = modal.getBoundingClientRect();
        const inside = e.clientX >= box.left && e.clientX <= box.right &&
                       e.clientY >= box.top && e.clientY <= box.bottom;
        if (!inside) closeModal();
    });

    // ============================================
    // 6. ANO ATUAL NO RODAPÉ
    // ============================================

    document.getElementById('year').textContent = new Date().getFullYear();
});
