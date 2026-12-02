# AGENTS.md — Portfólio Eduardo Oliveira

Portfólio de freelancer (desenvolvedor full stack). Objetivo: passar profissionalismo, ter impacto visual e converter visitantes em conversa (Instagram e e-mail).

## Repositório e limpeza
- O projeto Vite (export do Google AI Studio) está na subpasta `eduardo-oliveira-—-portfólio/` e deve virar a raiz do repositório. O nome dessa pasta tem travessão e acento: não usar em caminhos nem no deploy.
- `index.html`, `script.js` e `style.css` na raiz são do portfólio antigo e serão substituídos pelo projeto novo.
- Antes de qualquer remoção: criar a branch `portfolio-v2` e fazer commit do estado atual.
- Nunca apagar arquivo sem listar antes e receber aprovação do Eduardo. Usar `git mv` ao mover.
- Resíduos típicos do AI Studio para revisar: `metadata.json`, `.env.example`, README padrão, dependências e `define` de Gemini/`GEMINI_API_KEY` em `vite.config.ts` e `package.json`.

## Stack
- Vite + React + TypeScript
- Tailwind CSS v4 (`@import "tailwindcss"`). Os tokens ficam no bloco `@theme` de `src/index.css`. NÃO criar `tailwind.config`.
- GSAP + ScrollTrigger via npm (`import { gsap } from 'gsap'`, `import { ScrollTrigger } from 'gsap/ScrollTrigger'`). Não usar CDN nem `window.gsap`. Ao migrar, apagar `src/types/gsap.d.ts`.
- lucide-react para ícones
- Deploy: Vercel

Confira os scripts reais no `package.json` e rode `build` e `lint` antes de concluir qualquer tarefa.

## Estrutura
```
src/
  index.css                 tokens (@theme) e estilos base
  App.tsx                   intro (sessionStorage), heroReady, composição
  components/               Intro, CustomCursor, Navbar, Hero, About, Services,
                            Projects, Process, Stack, Contact, Footer, MarqueeStrip
  components/ui/            Button, Eyebrow, SectionHeader, SectionNumber, Chip
  data/portfolio.ts         TODO o conteúdo (textos, projetos, links)
  hooks/usePortfolioAnimations.ts   reveals, parallax, marquee, linha do processo
```
Conteúdo vive só em `data/portfolio.ts`. Trocar texto, print ou link não pode exigir mexer em componente.

## Design system: Cobalt & Lime (regra 60-30-10)
Tokens no `@theme` (proibido hex solto nos componentes). Nomes alvo:

| Token | Valor | Uso |
|---|---|---|
| `canvas` | #F8FAFC | fundo principal (60%) |
| `canvas-alt` | #EFF3F8 | fundo secundário |
| `surface` | #FFFFFF | cards |
| `line` | #D5DCE8 | bordas |
| `cobalt` | #1D3FBF | navbar, Sobre, Contato, títulos (30%) |
| `cobalt-tint` | #E8EDFB | chips e badges sobre fundo claro |
| `on-cobalt` | #F8FAFC | texto sobre cobalto |
| `lime` | #D9F24A | CTAs e destaques (10%) |
| `on-lime` | #0F172A | texto sobre lima |
| `ink` | #0A2540 | texto principal |
| `ink-soft` | #475569 | texto secundário |

- Fontes: `font-display` Space Grotesk 700, `font-body` Inter, `font-mono` JetBrains Mono.
- Sombras: `--shadow-editorial` e `--shadow-card-float` dentro do `@theme` (não como classes CSS soltas).
- Proibido: preto puro, roxo, gradientes coloridos, qualquer cor fora dos tokens.
- Lima nunca como texto sobre fundo claro.
- Texto mínimo: 16px no corpo, 12px nos rótulos mono. Contraste mínimo 4.5:1.
- O design system em .md tem trechos antigos (paleta bege/petróleo/laranja). Esta tabela é a fonte de verdade.

## Ordem das seções
Intro → Navbar → Hero (com marquee) → Sobre (cobalto) → Serviços → Projetos → Processo → Stack (com marquee) → Contato (cobalto) → Rodapé (`canvas-alt`, nunca cobalto).
Não colocar duas seções cobalto coladas.

## Animação
- Intro: letra "E" se fragmenta e forma "Eduardo Oliveira" (cerca de 3,5s). Só na primeira visita da sessão. `onComplete` estável (`useCallback`). O hero só anima depois que a intro termina.
- Animar apenas `transform`, `opacity` e cor.
- Respeitar `prefers-reduced-motion` em tudo (intro, marquee, parallax, cursor, reveals).
- Cursor customizado só com `(pointer: fine)` e a partir de `lg`.
- Marquee: velocidade constante em px/s. Cada sequência deve ser maior que a largura da tela (repetir os itens) e a duração calculada pela largura medida, depois de `document.fonts.ready`.
- Chamar `ScrollTrigger.refresh()` quando a intro terminar (o body fica com overflow oculto durante ela) e no evento `load`.
- Limpar tudo no unmount (`gsap.context` + `revert`).

## Acessibilidade
- Foco visível em todo link e botão. Em fundo cobalto, o anel de foco é lima.
- Modal de projeto: Escape fecha, foco preso dentro, foco volta ao botão de origem, rolagem do body travada, `z-index` acima da navbar.
- Não colocar `div` dentro de `button`; usar `<a>` ou `div role="button"` quando houver conteúdo em bloco.
- `scroll-padding-top` e `scroll-behavior: smooth` no `html` (reduzir para `auto` com reduced motion).

## Imagens
- Fonte oficial: pasta `img/` (foto do Eduardo e prints dos projetos). Nunca usar imagem externa nem inventar imagem que não esteja lá.
- Copiar (não mover) para `public/assets/`: foto em `/assets/eduardo.webp` e prints em `/assets/projects/<id>.webp` (nomes minúsculos, sem espaços nem acentos). Manter `img/` com os originais até o Eduardo confirmar.
- Imagem acima de 500KB: gerar cópia otimizada em WebP (screenshots até 1600px de largura, foto até 1000px), mantendo o original.
- Sempre `alt` descritivo, `width` e `height` (evita salto de layout), `decoding="async"`; `loading="lazy"` nos prints e eager na foto do hero.
- Prints de projeto usam `object-cover object-top` para o topo da página aparecer no mockup 16:10.

## Conteúdo
- Não incluir: depoimentos, FAQ, preços, botão de currículo, métricas ou números inventados, barras de progresso de skill.
- Não inventar URLs. O `urlLabel` dos projetos deve ser o endereço real do deploy ou um rótulo neutro.
- Textos de projeto precisam refletir o que o projeto realmente é e faz. Marcar com `TODO(eduardo)` o que não puder ser confirmado.
- Nenhum texto de placeholder visível ao visitante em produção (como "Espaço reservado para print" ou "16:10").
- Interface sempre em português do Brasil.

## Problemas conhecidos (corrigir)
1. `CustomCursor`: a div só existe depois de `enabled`, então `cursorRef.current` é null quando o GSAP inicia; classes `-translate-*` do Tailwind brigam com o transform do GSAP (usar `xPercent/yPercent: -50`).
2. `MarqueeStrip` do hero: com 5 itens a sequência fica menor que telas acima de ~1000px e abre buraco no loop.
3. Fotos (`ABOUT_CONTENT.photoUrl`) apontam para URL temporária do Google. Usar as imagens da pasta `img/` (foto do Eduardo e prints dos projetos) e preencher `screenshotUrl` de cada projeto.
4. Números gigantes de seção em `canvas-alt` (Projetos, Stack) quase invisíveis. Aumentar contraste.
5. E-mail do botão de contato passa de 320px no mobile e é cortado.
6. Foco da navbar em cobalto sobre cobalto.
7. Hex solto e `font-['...']` em todos os componentes: migrar para tokens e extrair componentes `ui/`.

## Definição de pronto
- `build` e lint sem erros
- Testado em 360px, 768px e 1440px (sem rolagem horizontal, marquee sem buraco em 1920px)
- Sem hex solto nem `window.gsap`
- Foto e prints vindos da pasta `img/`, servidos localmente (sem URL externa)
- Lighthouse de acessibilidade e boas práticas acima de 90