import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const SITE = 'https://claudiamellodesigner.com'

// Título, descrição e imagem de compartilhamento (public/og/*.jpg, 1200×630) de cada página.
// O LinkedIn e outras redes não rodam JavaScript: cada rota ganha um HTML próprio no build (ver vercel.json, cleanUrls).
const paginas = [
  {
    rota: '/',
    titulo: 'Claudia Mello — Product Designer',
    descricao:
      'Portfólio de Claudia Mello, Product Designer em Indaiatuba, SP. Pesquisa, erros e iterações de cada projeto — do problema à entrega.',
    imagem: 'home',
  },
  {
    rota: '/app-de-mochilas',
    titulo: 'App de mochilas — estudo de caso · Claudia Mello',
    descricao:
      'Estudo de caso de um app Android que ajuda famílias a montar e manter mochilas de emergência. Pesquisa, testes e design system em Material 3.',
    imagem: 'app-de-mochilas',
  },
  {
    rota: '/focus-clinica',
    titulo: 'Focus Clínica — estudo de caso · Claudia Mello',
    descricao:
      'Estudo de caso da landing page responsiva de um SaaS de gestão clínica, feita como única designer de um time com três devs.',
    imagem: 'focus-clinica',
  },
  {
    rota: '/fast-money',
    titulo: 'Fast Money — estudo de caso · Claudia Mello',
    descricao:
      'Estudo de caso do Fast Money: fluxo de Pix responsivo criado em 2023 a partir de entrevistas e revisitado em 2026 com pesquisa de mercado.',
    imagem: 'fast-money',
  },
  {
    rota: '/redesign-placas-de-ruas',
    titulo: 'Redesign de placas de ruas — estudo de caso · Claudia Mello',
    descricao:
      'Estudo de caso de redesign de placas de rua, a partir de uma pesquisa em que 6 de 8 motoristas tinham dificuldade para se localizar.',
    imagem: 'redesign-placas-de-ruas',
  },
  {
    rota: '/wok-saudavel',
    titulo: 'Wok Saudável — estudo de caso · Claudia Mello',
    descricao: 'Estudo de caso do Wok Saudável, app de receitas para quem quer comer bem mesmo com pouco tempo.',
    imagem: 'wok-saudavel',
  },
  {
    rota: '/hackathon-soujunior',
    titulo: 'Hackathon SouJunior — estudo de caso · Claudia Mello',
    descricao:
      'Estudo de caso do hackathon SouJunior: uma landing page de doações feita em 15 dias, em squad com PM, PO, devs e QA.',
    imagem: 'hackathon-soujunior',
  },
]

type Pagina = (typeof paginas)[number]

const metas = (p: Pagina) => {
  const url = SITE + (p.rota === '/' ? '/' : p.rota)
  const img = `${SITE}/og/${p.imagem}.jpg`
  return [
    `<meta name="description" content="${p.descricao}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="Claudia Mello" />`,
    `<meta property="og:title" content="${p.titulo}" />`,
    `<meta property="og:description" content="${p.descricao}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${p.titulo}" />`,
    `<meta name="twitter:description" content="${p.descricao}" />`,
    `<meta name="twitter:image" content="${img}" />`,
  ].join('\n    ')
}

const bloco = (p: Pagina) => `<title>${p.titulo}</title>\n    <!-- metas -->\n    ${metas(p)}\n    <!-- /metas -->`

function metasPorPagina(): Plugin {
  let saida = 'dist'
  return {
    name: 'metas-por-pagina',
    apply: 'build',
    configResolved(c) {
      saida = resolve(c.root, c.build.outDir)
    },
    // A Home fica no próprio index.html
    transformIndexHtml(html) {
      return html.replace(/<title>[\s\S]*?<\/title>/, bloco(paginas[0]))
    },
    // As outras páginas: uma cópia do index.html com as metas trocadas
    closeBundle() {
      const base = readFileSync(resolve(saida, 'index.html'), 'utf8')
      for (const p of paginas.slice(1)) {
        const html = base.replace(/<title>[\s\S]*?<!-- \/metas -->/, bloco(p))
        writeFileSync(resolve(saida, `${p.rota.slice(1)}.html`), html)
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), metasPorPagina()],
})
