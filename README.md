# Portfólio Interativo — Gestão de Marca e Vendas

> Framework operacional visual que transforma marcas em máquinas de vendas

**Status:** ✓ Production Ready  
**Conformidade:** WCAG 2.1 AA | 100% Vanilla | Zero Dependencies

---

## 🎯 O Que É

Portfólio profissional sofisticado que implementa visualmente o **Playbook Operacional de Gestão de Marca e Vendas** com:

- **HTML5 semântico** — estrutura acessível e SEO-otimizada
- **CSS moderno** — variáveis, Grid/Flexbox, tipografia fluida
- **JavaScript interativo** — filtragem, galerias modais, smooth scroll
- **Design ousado** — paleta azul marinho + ouro + esmeralda
- **Acessibilidade** — WCAG 2.1 AA, ARIA labels, keyboard navigation
- **Performance** — lazy loading, zero dependências, ~52KB total

---

## 📦 O Que Você Recebe

```
/
├── index.html        (25 KB) — Estrutura HTML5
├── styles.css        (23 KB) — Design system CSS
├── script.js         (16 KB) — Interatividade JavaScript
├── DOCUMENTATION.md  (20 KB) — Documentação técnica completa
├── README.md         (este arquivo)
└── artifact_manifest.json   — Manifest de especificações
```

**Tamanho total:** 52 KB (sem gzip) → ~15 KB (com gzip)

---

## 🚀 Quick Start

### 1. Upload para um Servidor

**Opção A: GitHub Pages** (gratuito)
```bash
# Criar repositório, adicionar os 3 arquivos e fazer push
git add index.html styles.css script.js
git commit -m "Add portfolio"
git push origin main
# Habilitar GitHub Pages em Settings → Pages
```

**Opção B: Vercel/Netlify** (gratuito)
```bash
# Conectar repositório GitHub e fazer deploy automático
# Sem configuração necessária
```

**Opção C: Seu Servidor**
```bash
# Copiar 3 arquivos para root do servidor
scp index.html styles.css script.js user@server:/var/www/html/
```

### 2. Customizações Essenciais

#### a) Link do Calendly
**Abrir `index.html`** e encontrar:
```html
<a href="https://calendly.com/seu-calendario" class="btn btn-primary">
```
Substituir `seu-calendario` pelo seu usuário Calendly.

#### b) Cores da Brand
**Abrir `styles.css`** e customizar:
```css
:root {
    --color-primary: #0a1428;        /* Alterar azul */
    --color-accent-gold: #d4af37;    /* Alterar ouro */
    --color-accent-emerald: #005747; /* Alterar esmeralda */
}
```

#### c) Contato
**Abrir `index.html`** e atualizar:
```html
<li><a href="mailto:seu@email.com">seu@email.com</a></li>
<li><a href="https://wa.me/seu-numero">WhatsApp</a></li>
<li><a href="https://instagram.com/seu-usuario">@seu-usuario</a></li>
```

### 3. Testar Localmente

```bash
# Abrir em qualquer navegador
open index.html
# ou
python -m http.server 8000
# Visitar http://localhost:8000
```

---

## 📋 Funcionalidades

### Filtragem de Projetos
Clique nos botões de filtro (Todos, Identidade, Gestão, Operação, Conversão) para exibir projetos categorizados.

**Como adicionar novo projeto:**
1. Duplicar um `<article class="project-card">`
2. Alterar `data-category`, título, descrição
3. Adicionar entrada em `script.js` → `ModalGallery.getProjectData()`

### Galeria Modal
Clique em "Ver Galeria" para abrir lightbox com imagens do projeto.

**Navegação:**
- Setas (← →) ou botões na galeria
- Teclado: Arrow Keys ou Escape para fechar

### Smooth Scroll
Clique em links de navegação para scroll suave até a seção correspondente.

### Menu Mobile
Em telas pequenas, hambúrguer menu ativa/desativa com animação.

---

## ♿ Acessibilidade

### Checklist WCAG 2.1 AA

- ✓ **Skip Link** — Pule direto para conteúdo
- ✓ **ARIA Labels** — 49 descritivos em elementos interativos
- ✓ **Semantic HTML** — 18 elementos semânticos
- ✓ **Keyboard Navigation** — Tab, Enter, Arrow Keys, Escape
- ✓ **Color Contrast** — 4.5:1 (text), 3:1 (graphics)
- ✓ **Focus Visible** — Outline 2px em elementos focáveis
- ✓ **Screen Reader** — Estrutura navegável com screen readers
- ✓ **Reduced Motion** — Respeita `prefers-reduced-motion`

### Testar com Screen Reader

**Mac (VoiceOver):**
```bash
cmd + F5 # Ativar VoiceOver
```

**Windows (NVDA):**
```
Baixar em nvaccess.org
Ativar e navegar com Tab
```

---

## ⚡ Performance

### Métricas Esperadas

| Métrica | Alvo | Status |
|---------|------|--------|
| **LCP** (Largest Contentful Paint) | < 2.5s | ✓ Esperado |
| **FID** (First Input Delay) | < 100ms | ✓ Esperado |
| **CLS** (Cumulative Layout Shift) | < 0.1 | ✓ Esperado |
| **Page Size** | < 100KB | ✓ 52KB (gzip ~15KB) |
| **Dependencies** | 0 | ✓ Vanilla only |

### Otimizações Implementadas

- 🖼️ **Lazy Loading** — Intersection Observer para imagens
- 📦 **Zero Dependencies** — Sem jQuery, Bootstrap, etc.
- 🎨 **CSS Variables** — Sem duplicação, reutilizável
- ⚙️ **Debounce/Throttle** — Events otimizados
- 📱 **Mobile-First** — Progressivo enhancement
- 🔤 **System Fonts** — Sem web fonts pesadas
- 🎥 **SVG Inline** — Gradientes otimizados

### Testar Performance

```bash
# Google PageSpeed Insights
https://pagespeed.web.dev/

# Lighthouse (DevTools)
F12 → Lighthouse → Audit
```

---

## 🔧 Configurações Avançadas

### Google Analytics (Opcional)

1. **Criar projeto em Google Analytics 4**
2. **Adicionar tag antes de `</body>` em `index.html`:**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

**Eventos rastreados automaticamente:**
- `portfolio_filter` — Quando usuário filtra projetos
- `gallery_open` — Quando abre galeria modal
- `cta_click` — Quando clica em botão CTA

### Integrar Formulário de Contato (Opcional)

Substituir Calendly por formulário de contato usando Formspree:

```html
<form action="https://formspree.io/f/seu-form-id" method="POST">
    <input type="email" name="email" required>
    <textarea name="message" required></textarea>
    <button type="submit">Enviar</button>
</form>
```

### Dark Mode (Opcional)

Adicionar toggle em `index.html`:
```html
<button id="theme-toggle">🌙 Dark Mode</button>

<script>
    const toggle = document.getElementById('theme-toggle');
    toggle.addEventListener('click', () => {
        document.documentElement.style.colorScheme = 
            document.documentElement.style.colorScheme === 'dark' 
            ? 'light' 
            : 'dark';
    });
</script>
```

---

## 🧪 Testing & QA

### Testes Manuais

```
□ Desktop (Chrome, Firefox, Safari, Edge)
□ Tablet (iPad, Android tablet)
□ Mobile (iPhone, Android phone)
□ Keyboard navigation (Tab, Enter, Arrow, Escape)
□ Screen reader (VoiceOver, NVDA)
□ Lighthouse audit (Performance, Accessibility)
□ Links de contato (email, WhatsApp, Instagram)
□ Filtro de projetos (todos os 5 categorias)
□ Galeria modal (abrir, navegar, fechar)
□ Smooth scroll (todos os links internos)
```

### Validações Automáticas

```bash
# HTML Validation
https://validator.w3.org/

# CSS Validation
https://jigsaw.w3.org/css-validator/

# Accessibility Audit
https://www.wave.webaim.org/
```

---

## 📚 Documentação

- **DOCUMENTATION.md** — Guia técnico completo (20 KB)
- **artifact_manifest.json** — Especificações detalhadas (JSON)

---

## 🛡️ Segurança

### Headers Recomendados (Configure no Servidor)

```
Content-Security-Policy: default-src 'self'; script-src 'self'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

### HTTPS

⚠️ **Obrigatório em produção:**
```bash
# Use Let's Encrypt ou certificado SSL
# Redirecionar HTTP → HTTPS
```

---

## 🚨 Troubleshooting

### Problema: Galeria não abre

**Solução:** Verificar console (F12 → Console) para erros. Confirmar que `script.js` foi carregado.

### Problema: Menu mobile não funciona

**Solução:** Confirmar que `styles.css` e `script.js` estão sendo carregados (Network tab do DevTools).

### Problema: Imagens não carregam

**Solução:** As imagens são SVG inline (data:image/svg+xml). Se customizar, garantir que URLs sejam absolutas.

### Problema: Cores estranhas em Dark Mode

**Solução:** Adicionar ao CSS:
```css
@media (prefers-color-scheme: dark) {
    :root {
        --color-bg: var(--color-primary);
        --color-text: var(--color-white);
    }
}
```

---

## 📈 Roadmap (Melhorias Futuras)

- [ ] Service Worker para PWA
- [ ] Dark mode completo
- [ ] Blog/case studies dinâmicos
- [ ] CMS headless (Strapi, Sanity, Contentful)
- [ ] Analytics avançado (heatmap, user sessions)
- [ ] A/B testing integration
- [ ] Multi-language support (i18n)

---

## 💬 Suporte

**Email:** contato@brandops.com  
**WhatsApp:** +55 (11) 99999-9999  
**Instagram:** @brandops

---

## 📄 Licença

© 2026 BrandOps. Todos os direitos reservados.

**Você pode:**
- ✓ Usar em projetos pessoais e comerciais
- ✓ Modificar HTML, CSS, JavaScript
- ✓ Integrar com outras ferramentas

**Você não pode:**
- ✗ Reivindicar como seu próprio trabalho
- ✗ Redistribuir sem atribuição
- ✗ Vender código sem permissão

---

## 🎉 Deploy Checklist

Antes de ir ao ar:

- [ ] Customizar cores e contato
- [ ] Atualizar URL Calendly
- [ ] Testar em 3+ navegadores
- [ ] Testar mobile responsividade
- [ ] Testar keyboard navigation
- [ ] Executar Lighthouse audit
- [ ] Configurar HTTPS
- [ ] Configurar Google Analytics (opcional)
- [ ] Adicionar DNS records
- [ ] Habilitar compression (gzip)
- [ ] Monitorar Core Web Vitals

---

**Desenvolvido com excelência técnica e foco em experiência.**

Última atualização: 19/06/2026 | Versão: 1.0.0

