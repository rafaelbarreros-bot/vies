# ⚡ Quick Start — Deploy em 5 Minutos

## 🎯 Tl;dr

Você tem 3 arquivos prontos para ir ao ar:
- `index.html` (25 KB)
- `styles.css` (23 KB)
- `script.js` (16 KB)

---

## 1️⃣ Escolha o Hosting

### Opção A: GitHub Pages (Gratuito, Recomendado)

```bash
# 1. Criar repositório no GitHub (ex: seu-portfolio)

# 2. Clonar localmente
git clone https://github.com/seu-usuario/seu-portfolio.git
cd seu-portfolio

# 3. Adicionar arquivos
cp index.html styles.css script.js .

# 4. Fazer push
git add .
git commit -m "Add portfolio"
git push origin main

# 5. Habilitar GitHub Pages
# Settings → Pages → Source: main branch → Save
# Seu site estará em: https://seu-usuario.github.io/seu-portfolio/
```

### Opção B: Vercel (Gratuito, Mais rápido)

```bash
# 1. Ir em vercel.com → Sign up
# 2. Conectar repositório GitHub
# 3. Deploy automático em segundos
# Seu site estará em: https://seu-portfolio.vercel.app
```

### Opção C: Seu Servidor

```bash
# SSH no servidor
ssh user@seu-dominio.com

# Criar pasta
mkdir -p /var/www/seu-portfolio

# Upload via SCP
scp index.html styles.css script.js user@seu-dominio.com:/var/www/seu-portfolio/

# Seu site estará em: https://seu-dominio.com/seu-portfolio/
```

---

## 2️⃣ Customizações Essenciais (2 min)

### a) Link Calendly

Abrir `index.html` e encontrar (linha ~395):

```html
<a href="https://calendly.com/seu-calendario" ...>
```

Substituir `seu-calendario` pelo seu calendly.

### b) Cores (Opcional)

Abrir `styles.css` linha ~16:

```css
--color-primary: #0a1428;        /* Alterar aqui */
--color-accent-gold: #d4af37;    /* Alterar aqui */
```

### c) Contato

Abrir `index.html` linhas ~452-454:

```html
<li><a href="mailto:seu-email@dominio.com">seu-email@dominio.com</a></li>
<li><a href="https://wa.me/5511999999999">WhatsApp</a></li>
<li><a href="https://instagram.com/seu-usuario">@seu-usuario</a></li>
```

---

## 3️⃣ Testar Localmente (Opcional)

```bash
# Abrir no navegador
open index.html

# Ou rodar servidor Python
python -m http.server 8000
# Visitar: http://localhost:8000
```

---

## 4️⃣ Verificar Funcionamento

- [ ] Clicar em "Agendar Consultoria" → Abre Calendly
- [ ] Clicar em "Ver Portfólio" → Scroll até seção
- [ ] Clicar em filtro "Identidade" → Mostra só projetos de identidade
- [ ] Clicar em "Ver Galeria" → Abre modal com imagens
- [ ] Clicar em seta → Navega imagens
- [ ] Apertar ESC → Fecha modal
- [ ] Menu mobile (em celular) → Toggle hambúrguer

---

## 5️⃣ (Opcional) Google Analytics

1. Criar projeto em Google Analytics 4
2. Copiar ID de medição (formato: G-XXXXXXXXXX)
3. Adicionar antes de `</body>` em `index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Pronto!** Eventos rastreados automaticamente:
- Cliques em filtros
- Aberturas de galeria
- Cliques em botões CTA

---

## 🎉 Checklist Final

- [ ] Arquivos uploadados (HTML, CSS, JS)
- [ ] Link Calendly customizado
- [ ] Cores customizadas (opcional)
- [ ] Contato atualizado
- [ ] Testado em celular
- [ ] Testado em desktop
- [ ] Lighthouse audit executado
- [ ] HTTPS habilitado
- [ ] Google Analytics configurado (opcional)

---

## ❓ Dúvidas Frequentes

**P: Como adiciono novo projeto?**  
R: Duplicar um `<article class="project-card">` em `index.html` e adicionar entrada em `script.js` → `ModalGallery.getProjectData()`.

**P: Como mudo as cores?**  
R: Editar variáveis CSS no início de `styles.css` (linhas 8-20).

**P: Funciona sem internet?**  
R: Sim, é offline-ready. Só precisa de internet para Calendly e contato.

**P: Posso usar em múltiplas páginas?**  
R: Sim! Copiar pasta para subdomínios ou caminhos diferentes.

**P: Como otimizo ainda mais?**  
R: Minificar HTML/CSS/JS com tools como Google PageSpeed ou UglifyJS.

---

## 📞 Suporte

- **Email:** contato@brandops.com
- **WhatsApp:** +55 (11) 99999-9999
- **Docs:** Ver `DOCUMENTATION.md` para guia completo
- **README:** Ver `README.md` para troubleshooting

---

**✨ Você está pronto! Deploy agora e comece a converter leads.**

Última atualização: 19/06/2026

