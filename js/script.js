document.addEventListener('DOMContentLoaded', function() {
    // 1. Inicializa o AOS com as opções desejadas
    // DEVE SER CHAMADO APENAS UMA VEZ NO SEU ARQUIVO JS
    AOS.init({
        duration: 1000, // Duração padrão da animação em milissegundos (1000ms = 1 segundo)
        once: true     // Se true, a animação só ocorre uma vez ao rolar para baixo
    });

    // --- Funcionalidade do Menu Hambúrguer e Navegação ---
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    const dropdown = document.querySelector('.dropdown');
    const dropbtn = document.querySelector('.dropbtn');

    if (hamburgerMenu && navLinks) {
        hamburgerMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburgerMenu.classList.toggle('active');
            if (dropdown) {
                dropdown.classList.remove('active'); // Garante que o dropdown feche ao abrir/fechar o hambúrguer
            }
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburgerMenu.classList.remove('active');
                }
                if (dropdown) {
                    dropdown.classList.remove('active'); // Fecha o dropdown também
                }
            });
        });

        if (dropbtn && dropdown) {
            dropbtn.addEventListener('click', (e) => {
                e.preventDefault();
                dropdown.classList.toggle('active');
            });
        }
    }

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            if (navLinks) {
                navLinks.classList.remove('active');
            }
            if (hamburgerMenu) {
                hamburgerMenu.classList.remove('active');
            }
            if (dropdown) {
                dropdown.classList.remove('active');
            }
        }
    });

    // --- Funcionalidade do FAQ Interativo ---
    const faqItems = document.querySelectorAll('.faq-item h3');

    faqItems.forEach(item => {
        item.addEventListener('click', function() {
            const parentItem = this.closest('.faq-item');

            faqItems.forEach(otherItem => {
                const otherParent = otherItem.closest('.faq-item');
                if (otherParent !== parentItem && otherParent.classList.contains('active')) {
                    otherParent.classList.remove('active');
                }
            });

            parentItem.classList.toggle('active');
        });
    });

    // --- Formulário - Validação dos Termos de Uso ---
    const contactForm = document.getElementById('contact-form');
    const termsCheckbox = document.getElementById('terms');

    if (contactForm && termsCheckbox) {
        contactForm.addEventListener('submit', function(event) {
            const termsErrorElement = document.querySelector('label[for="terms"] + .error-message');
            if (termsErrorElement) {
                termsErrorElement.remove();
            }

            if (!termsCheckbox.checked) {
                event.preventDefault();

                const label = document.querySelector('label[for="terms"]');
                const errorDiv = document.createElement('div');
                errorDiv.classList.add('error-message');
                errorDiv.textContent = 'Você deve aceitar os termos de uso para continuar.';
                errorDiv.style.color = 'red';
                errorDiv.style.fontSize = '0.85em';
                errorDiv.style.marginTop = '5px';
                label.parentNode.insertBefore(errorDiv, label.nextSibling);
            }
        });

        termsCheckbox.addEventListener('change', function() {
            const termsErrorElement = document.querySelector('label[for="terms"] + .error-message');
            if (termsErrorElement && this.checked) {
                termsErrorElement.remove();
            }
        });
    }

    // --- Funcionalidade do Modal (Termos de Consentimento) ---
    const termsModal = document.getElementById('terms-modal');
    const openTermsModalBtn = document.getElementById('open-terms-modal');
    const openTermsModalBtn2 = document.getElementById('open-terms-modal2');
    const closeButton = termsModal ? termsModal.querySelector('.close-button') : null;

    if (openTermsModalBtn && termsModal && closeButton) {
        openTermsModalBtn.addEventListener('click', function(event) {
            event.preventDefault();
            termsModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });

        closeButton.addEventListener('click', function() {
            termsModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });

        window.addEventListener('click', function(event) {
            if (event.target === termsModal) {
                termsModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    if (openTermsModalBtn2 && termsModal && closeButton) {
        openTermsModalBtn2.addEventListener('click', function(event) {
            event.preventDefault();
            termsModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });

        closeButton.addEventListener('click', function() {
            termsModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });

        window.addEventListener('click', function(event) {
            if (event.target === termsModal) {
                termsModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // --- Funcionalidade do Floating Action Button (FAB) e Compartilhamento (com nova lógica) ---
    const mainFab = document.querySelector('.main-fab');
    const fabContainer = document.querySelector('.social-links-fab-container');
    const shareLink = document.querySelector('.social-link.share');

    if (mainFab && fabContainer) {
        // Adiciona a classe de animação inicialmente para o pulso começar
        mainFab.classList.add('animated-fab');

        mainFab.addEventListener('click', (e) => {
            e.stopPropagation(); // Impede o evento de clique de propagar para o documento
            fabContainer.classList.toggle('active');

            // Gerencia a animação: Remove quando abre, adiciona quando fecha
            if (fabContainer.classList.contains('active')) {
                mainFab.classList.remove('animated-fab');
            } else {
                mainFab.classList.add('animated-fab');
            }
        });

        document.addEventListener('click', (event) => {
            if (fabContainer.classList.contains('active') && !fabContainer.contains(event.target)) {
                fabContainer.classList.remove('active');
                mainFab.classList.add('animated-fab'); // Retorna a animação quando o menu é fechado
            }
        });
    }

    if (shareLink) {
        shareLink.addEventListener('click', async (event) => {
            event.preventDefault();

            if (navigator.share) {
                try {
                    await navigator.share({
                        title: document.title,
                        text: 'Sua jornada tech em outro nível com a APE! 🚀 Otimize seu perfil (CV, LinkedIn, GitHub), crie um portfólio web exclusivo, e impulsione seus projetos com desenvolvimento sob medida e soluções de dados para empresas. Acesse também nossos Ebooks essenciais! ✨\n\nPronto para acelerar sua carreira? Visite nosso site e descubra como a APE pode te impulsionar! 🌐',
                        url: window.location.href
                    });
                    console.log('Link compartilhado com sucesso!');
                } catch (error) {
                    console.error('Erro ao compartilhar o link:', error);
                    alert('Não foi possível compartilhar automaticamente. Por favor, copie e cole o link: ' + window.location.href);
                }
            } else {
                try {
                    await navigator.clipboard.writeText(window.location.href);
                    alert('Link copiado para a área de transferência! Cole onde quiser.');
                } catch (err) {
                    console.error('Falha ao copiar o link: ', err);
                    alert('Não foi possível copiar o link. Por favor, copie manualmente: ' + window.location.href);
                }
            }
            if (fabContainer) {
                fabContainer.classList.remove('active'); // Fecha o menu de links após o compartilhamento
                mainFab.classList.add('animated-fab'); // Retorna a animação após o compartilhamento
            }
        });
    }
});



// --- Lógica para a animação do mascote Tango (VERSÃO ATUALIZADA) ---
document.addEventListener('DOMContentLoaded', () => {
    const tangoContainer = document.getElementById('tango-mascot-container');
    const tangoImage = document.getElementById('tango-image');
    const tangoMessage = document.getElementById('tango-text');

    if (tangoContainer && tangoImage && tangoMessage) {
        // As imagens que você irá usar
        const imageInitial = 'Imagens_Mascote/Boas_Vindas_Tango-removebg-preview.png';
        const imageWaving = 'Imagens_Mascote/Dizendo_Tchau_Tango-removebg-preview.png';
        
        // Ponto de entrada da animação (por exemplo, após 1 segundo que a página carregou)
        setTimeout(() => {
            // 1. Mascote entra na tela de baixo para cima
            tangoContainer.classList.add('show');
            tangoContainer.style.display = 'flex';

            // 2. Após 4 segundos, a transição da imagem começa
            setTimeout(() => {
                // Inicia o fade-out da imagem
                tangoImage.style.opacity = '0';

                // Espera a transição de fade-out terminar (0.5s)
                setTimeout(() => {
                    // Troca a imagem
                    tangoImage.src = imageWaving;
                    tangoMessage.textContent = 'Sinta-se em casa! Explore nosso site e descubra como podemos te ajudar. 😊';
                    
                    // Inicia o fade-in da nova imagem
                    tangoImage.style.opacity = '1';
                }, 500); // 0.5s, tempo da transição no CSS
            }, 4000); // 4 segundos

            // 3. Após mais 4 segundos (8 segundos no total), o mascote sai da tela
            setTimeout(() => {
                tangoContainer.classList.remove('show');
                tangoContainer.classList.add('hide');

                // 4. Efeito final: some completamente após a transição
                setTimeout(() => {
                    tangoContainer.style.display = 'none';
                }, 500);
            }, 9000); // 8 segundos no total (4s + 4s)
        }, 1000);
    }
});