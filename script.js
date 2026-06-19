/**
 * ============================================================================
 * PORTFOLIO INTERATIVO - SCRIPT PRINCIPAL
 * Filtragem de projetos, galerias modais, smooth scroll e acessibilidade
 * ============================================================================
 */

'use strict';

// ============================================================================
// UTILITÁRIOS
// ============================================================================

const utils = {
    /**
     * Seleciona um elemento DOM
     */
    select: (selector) => document.querySelector(selector),

    /**
     * Seleciona múltiplos elementos DOM
     */
    selectAll: (selector) => document.querySelectorAll(selector),

    /**
     * Adiciona classe a um elemento
     */
    addClass: (el, className) => el?.classList.add(className),

    /**
     * Remove classe de um elemento
     */
    removeClass: (el, className) => el?.classList.remove(className),

    /**
     * Alterna classe em um elemento
     */
    toggleClass: (el, className) => el?.classList.toggle(className),

    /**
     * Verifica se elemento tem classe
     */
    hasClass: (el, className) => el?.classList.contains(className),

    /**
     * Debounce para otimizar performance
     */
    debounce: (func, delay = 250) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func(...args), delay);
        };
    },

    /**
     * Throttle para otimizar performance
     */
    throttle: (func, delay = 250) => {
        let lastCall = 0;
        return (...args) => {
            const now = Date.now();
            if (now - lastCall >= delay) {
                lastCall = now;
                func(...args);
            }
        };
    },
};

// ============================================================================
// MOBILE MENU - Hamburger Menu
// ============================================================================

class MobileMenu {
    constructor() {
        this.toggle = utils.select('.menu-toggle');
        this.menu = utils.select('.nav-menu');
        this.links = utils.selectAll('.nav-link');
        this.isOpen = false;

        this.init();
    }

    init() {
        if (!this.toggle || !this.menu) return;

        this.toggle.addEventListener('click', () => this.toggleMenu());
        this.links.forEach((link) => {
            link.addEventListener('click', () => this.closeMenu());
        });

        // Fechar menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar') && this.isOpen) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        this.isOpen ? this.closeMenu() : this.openMenu();
    }

    openMenu() {
        this.isOpen = true;
        utils.addClass(this.menu, 'active');
        this.toggle.setAttribute('aria-expanded', 'true');
    }

    closeMenu() {
        this.isOpen = false;
        utils.removeClass(this.menu, 'active');
        this.toggle.setAttribute('aria-expanded', 'false');
    }
}

// ============================================================================
// FILTRAGEM DE PROJETOS
// ============================================================================

class ProjectFilter {
    constructor() {
        this.filterBtns = utils.selectAll('.filter-btn');
        this.projectCards = utils.selectAll('.project-card');
        this.activeFilter = '*';

        this.init();
    }

    init() {
        this.filterBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => this.handleFilter(e));
        });
    }

    handleFilter(event) {
        const filter = event.target.dataset.filter;

        // Update button states
        this.filterBtns.forEach((btn) => {
            const isActive = btn.dataset.filter === filter;
            utils.toggleClass(btn, 'active', isActive);
            btn.setAttribute('aria-pressed', isActive);
        });

        // Filter projects
        this.filterProjects(filter);
        this.activeFilter = filter;
    }

    filterProjects(filter) {
        this.projectCards.forEach((card) => {
            const shouldShow =
                filter === '*' ||
                card.dataset.category === filter;

            if (shouldShow) {
                utils.removeClass(card, 'hidden');
                // Trigger reflow for animation
                card.offsetHeight;
                card.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                utils.addClass(card, 'hidden');
            }
        });
    }
}

// ============================================================================
// GALERIA MODAL
// ============================================================================

class ModalGallery {
    constructor() {
        this.modal = utils.select('#modal-gallery');
        this.closeBtn = utils.select('.modal-close');
        this.galleryBtns = utils.selectAll('.btn-gallery');
        this.currentIndex = 0;
        this.projectData = this.getProjectData();

        this.init();
    }

    init() {
        if (!this.modal) return;

        this.closeBtn?.addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });

        utils.selectAll('.nav-next').forEach((btn) => {
            btn.addEventListener('click', () => this.nextImage());
        });

        utils.selectAll('.nav-prev').forEach((btn) => {
            btn.addEventListener('click', () => this.prevImage());
        });

        this.galleryBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => this.openModal(e));
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (utils.hasClass(this.modal, 'active')) {
                if (e.key === 'ArrowRight') this.nextImage();
                if (e.key === 'ArrowLeft') this.prevImage();
                if (e.key === 'Escape') this.closeModal();
            }
        });
    }

    getProjectData() {
        return {
            'project-1': {
                title: 'Manual de Identidade Visual',
                images: [
                    'Paleta de Cores Harmônica',
                    'Tipografia Premium',
                    'Iconografia Consistente',
                    'Sistema de Elementos Visuais',
                ],
            },
            'project-2': {
                title: 'Calendário Editorial & Gestão de Redes',
                images: [
                    'Planejamento 90 Dias',
                    'Posts Instagram',
                    'Stories e Reels',
                    'Relatório de Engajamento',
                ],
            },
            'project-3': {
                title: 'Automação de Atendimento & IA',
                images: [
                    'Bot WhatsApp',
                    'Integração Instagram',
                    'Chat em Tempo Real',
                    'Dashboard de Métricas',
                ],
            },
            'project-4': {
                title: 'Roteiro de Vendas & Contrato Digital',
                images: [
                    'Roteiro de Chamada',
                    'Matriz de Objeções',
                    'Contrato Digital',
                    'Onboarding Automático',
                ],
            },
            'project-5': {
                title: 'Material Comercial & Propostas',
                images: [
                    'Proposta em PDF',
                    'Apresentação PowerPoint',
                    'Assinatura de E-mail',
                    'Templates Reutilizáveis',
                ],
            },
            'project-6': {
                title: 'Suporte Omnichannel 24/7',
                images: [
                    'Chat de Atendimento',
                    'Fila de Prioridade',
                    'Sistema de Tickets',
                    'Relatório de Satisfação',
                ],
            },
        };
    }

    openModal(event) {
        const projectId = event.target.dataset.project;
        const projectData = this.projectData[projectId];

        if (!projectData) return;

        this.currentIndex = 0;
        const modalTitle = utils.select('.modal-title');
        const galleryItems = utils.selectAll('.gallery-item');

        modalTitle.textContent = projectData.title;

        galleryItems.forEach((item, index) => {
            item.textContent = projectData.images[index] || `Imagem ${index + 1}`;
            item.setAttribute('aria-label', `${projectData.images[index]}`);
        });

        utils.addClass(this.modal, 'active');
        this.modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        this.updateGalleryDisplay();

        // Focus trap
        this.closeBtn?.focus();
    }

    closeModal() {
        utils.removeClass(this.modal, 'active');
        this.modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    nextImage() {
        const items = utils.selectAll('.gallery-item');
        this.currentIndex = (this.currentIndex + 1) % items.length;
        this.updateGalleryDisplay();
    }

    prevImage() {
        const items = utils.selectAll('.gallery-item');
        this.currentIndex =
            (this.currentIndex - 1 + items.length) % items.length;
        this.updateGalleryDisplay();
    }

    updateGalleryDisplay() {
        const items = utils.selectAll('.gallery-item');
        const counter = utils.select('.gallery-counter');

        items.forEach((item, index) => {
            item.style.opacity = index === this.currentIndex ? '1' : '0.3';
        });

        if (counter) {
            counter.textContent = `${this.currentIndex + 1} / ${items.length}`;
        }
    }
}

// ============================================================================
// SMOOTH SCROLL
// ============================================================================

class SmoothScroll {
    constructor() {
        this.links = utils.selectAll('a[href^="#"]');
        this.init();
    }

    init() {
        this.links.forEach((link) => {
            link.addEventListener('click', (e) => this.handleScroll(e));
        });
    }

    handleScroll(event) {
        const href = event.currentTarget.getAttribute('href');
        if (href === '#') return;

        const target = utils.select(href);
        if (!target) return;

        event.preventDefault();

        const offsetTop = target.offsetTop - 80; // Header height
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth',
        });
    }
}

// ============================================================================
// LAZY LOADING OTIMIZADO
// ============================================================================

class LazyLoader {
    constructor() {
        this.images = utils.selectAll('img');
        this.init();
    }

    init() {
        // Usar Intersection Observer para lazy loading nativo
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.style.opacity = '0';
                        img.onload = () => {
                            img.style.transition = 'opacity 0.3s ease-in';
                            img.style.opacity = '1';
                        };
                        observer.unobserve(img);
                    }
                });
            });

            this.images.forEach((img) => observer.observe(img));
        }
    }
}

// ============================================================================
// ANALYTICS E TRACKING
// ============================================================================

class Analytics {
    constructor() {
        this.init();
    }

    init() {
        // Track filter interactions
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                this.trackEvent('portfolio_filter', {
                    filter: e.target.dataset.filter,
                });
            }
        });

        // Track gallery opens
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-gallery')) {
                this.trackEvent('gallery_open', {
                    project: e.target.dataset.project,
                });
            }
        });

        // Track CTA clicks
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-primary')) {
                this.trackEvent('cta_click', {
                    text: e.target.textContent,
                });
            }
        });
    }

    trackEvent(eventName, data = {}) {
        if (window.gtag) {
            gtag('event', eventName, data);
        }
        console.log(`[Analytics] ${eventName}:`, data);
    }
}

// ============================================================================
// PERFORMANCE MONITORING
// ============================================================================

class PerformanceMonitor {
    constructor() {
        this.init();
    }

    init() {
        if ('PerformanceObserver' in window) {
            // Monitor Largest Contentful Paint (LCP)
            try {
                const observer = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    const lastEntry = entries[entries.length - 1];
                    console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
                });
                observer.observe({ entryTypes: ['largest-contentful-paint'] });
            } catch (e) {
                console.log('LCP observation not supported');
            }
        }

        // Log Core Web Vitals
        this.logWebVitals();
    }

    logWebVitals() {
        // Simular relatório de performance
        window.addEventListener('load', () => {
            const perfData = performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(
                `[Performance] Page Load Time: ${pageLoadTime}ms`
            );
        });
    }
}

// ============================================================================
// INICIALIZAÇÃO GERAL
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('[Portfolio] Inicializando aplicação...');

    // Inicializar módulos
    new MobileMenu();
    new ProjectFilter();
    new ModalGallery();
    new SmoothScroll();
    new LazyLoader();
    new Analytics();
    new PerformanceMonitor();

    console.log('[Portfolio] Aplicação inicializada com sucesso');

    // Accessibility: Announce page load to screen readers
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = 'Página de portfólio carregada com sucesso';
    document.body.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);
});

// ============================================================================
// ERROR HANDLING
// ============================================================================

window.addEventListener('error', (event) => {
    console.error('[Error]', event.error);
    // Enviar para serviço de logging em produção
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('[Unhandled Promise Rejection]', event.reason);
    // Enviar para serviço de logging em produção
});

// ============================================================================
// SERVICE WORKER REGISTRATION (Opcional para PWA)
// ============================================================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Descomentar para produção com service worker
        // navigator.serviceWorker.register('/sw.js').catch((err) => {
        //     console.log('[Service Worker] Registration failed:', err);
        // });
    });
}
