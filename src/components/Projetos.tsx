import { CabecalhoSecao } from './CabecalhoSecao';
import { Ancora } from './Ancora';
import { VerCase } from './VerCase';
import { FaixaCorte, type Etapa } from './FaixaCorte';
import { rotas } from '../conteudo';

// App de mochilas (nome ainda indefinido): a mesma tela Início nas três etapas.
const etapasMochila: [Etapa, Etapa, Etapa] = [
  {
    rotulo: 'Rascunho',
    nota: 'Por Fabiano, dev do projeto',
    imagem: '/projetos/beready/rascunho-celular.webp',
    alt: 'Rascunho da tela Início: situação de três mochilas e lista de compras, com uma seta para o detalhe de um item',
    largura: 693,
    altura: 1404,
    detalhe: '/projetos/beready/rascunho-sheet.webp',
  },
  {
    rotulo: 'Média',
    nota: 'Minhas melhorias',
    imagem: '/projetos/beready/tela-inicio.webp',
    alt: 'Tela Início em média fidelidade: alerta de atenção, itens vencidos e vencendo, e as mochilas que precisam de revisão',
    largura: 720,
    altura: 1752,
  },
  {
    rotulo: 'Alta',
    nota: 'Em andamento',
    imagem: '/projetos/beready/inicio-alta.webp',
    alt: 'Tela Início em alta fidelidade: três itens para resolver, com prazo, mochila e bolso de cada um',
    largura: 804,
    altura: 1840,
  },
];

// Focus Clínica: ideias dela, imagens dos estudos geradas com IA.
const etapasFocus: [Etapa, Etapa, Etapa] = [
  {
    rotulo: 'Direção explorada',
    nota: 'Ideia minha, gerada com IA',
    imagem: '/projetos/focus-clinica/estudo-explorado.webp',
    alt: 'Estudo de topo de página em verde e grafite, com a frase "Gestão e cuidado em perfeita harmonia"',
    largura: 1080,
    altura: 720,
    escala: 0.52,
    forma: 'janela',
  },
  {
    rotulo: 'Direção escolhida',
    nota: 'Também com IA, já com a frase final',
    imagem: '/projetos/focus-clinica/estudo-escolhido.webp',
    alt: 'Estudo claro com uma médica sorrindo e a frase "Cuidar de pessoas também é organizar melhor"',
    largura: 1080,
    altura: 720,
    escala: 0.52,
    forma: 'janela',
  },
  {
    rotulo: 'Página final',
    nota: 'Projeto fictício',
    imagem: '/projetos/focus-clinica/pagina-topo.webp',
    alt: 'Topo da landing page final da Focus Clínica, com a mesma frase e o painel de agendamentos',
    largura: 1080,
    altura: 720,
    escala: 0.52,
    forma: 'janela',
  },
];

// Fast Money: a mesma tela (confirmação do Pix) em três versões. Monitor modelado e renderizado em 3D, com as telas do Figma.
const etapasFastMoney: [Etapa, Etapa, Etapa] = [
  {
    rotulo: 'Wireframe',
    nota: 'Média fidelidade, 2023',
    imagem: '/projetos/fast-money/monitor-confirmacao-wireframe.webp',
    alt: 'Monitor com o wireframe da confirmação do Pix, com ícones de espaço reservado e textos provisórios',
    largura: 1800,
    altura: 1440,
  },
  {
    rotulo: 'Protótipo',
    nota: 'Alta fidelidade, 2023',
    imagem: '/projetos/fast-money/monitor-confirmacao-2023.webp',
    alt: 'Monitor com a confirmação do Pix de 2023: resumo com valor, recebedor, CPF mascarado, banco e data',
    largura: 1800,
    altura: 1440,
  },
  {
    rotulo: 'Iteração',
    nota: 'Novos alertas, 2026',
    imagem: '/projetos/fast-money/monitor-confirmacao-2026.webp',
    alt: 'Monitor com a confirmação do Pix de 2026: nome de quem vai receber em destaque e alerta de primeiro Pix para a chave',
    largura: 1800,
    altura: 1440,
  },
];

// Placas: fotos reais, sem pessoas (a inclinação 3D deformaria).
const etapasPlacas: [Etapa, Etapa, Etapa] = [
  {
    rotulo: 'Placa antiga',
    nota: 'A que já estava na rua',
    imagem: '/projetos/placas-de-ruas/placa-antiga.webp',
    alt: 'Placa antiga, azul e branca, com o nome da rua apagado',
    largura: 840,
    altura: 467,
    escala: 0.62,
    forma: 'foto',
  },
  {
    rotulo: 'Placa nova',
    nota: 'Cada elemento responde a uma dor',
    imagem: '/projetos/placas-de-ruas/placa-redesenhada.webp',
    alt: 'Placa redesenhada: nome da rua em letras grandes, numeração com seta de dois sentidos, ícones, bairro e CEP',
    largura: 1800,
    altura: 1356,
    escala: 0.82,
    forma: 'foto',
  },
  {
    rotulo: 'Na esquina',
    nota: 'Impressa e testada',
    imagem: '/projetos/placas-de-ruas/placa-na-esquina.webp',
    alt: 'Placa nova presa no poste, logo abaixo da placa antiga',
    largura: 800,
    altura: 1000,
    forma: 'foto',
  },
];

/**
 * Faixa no fim da seção: a experiência em squad multidisciplinar (Hackathon SouJunior).
 * Sem cortes, porque o destaque é a equipe.
 */
function DestaqueSquad() {
  return (
    <Ancora
      href={rotas.soujunior}
      className="group mt-20 grid overflow-hidden rounded-3xl border border-nevoa bg-white transition duration-300 hover:-translate-y-1 hover:border-roxo/40 hover:shadow-[0_24px_50px_-30px_rgba(18,59,90,0.45)] md:grid-cols-[1.05fr_1fr] lg:mt-24"
    >
      <img
        src="/projetos/soujunior/daily-squad.webp"
        alt="Daily da Squad DevLevelUp por videochamada, com nove integrantes"
        loading="lazy"
        width={1600}
        height={739}
        className="h-full min-h-[200px] w-full object-cover object-left"
      />
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-roxo">Experiência em squad · Hackathon SouJunior 2026</p>
        <h3 className="mt-2 text-[28px] leading-tight text-processo sm:text-[32px]">Minha primeira squad multidisciplinar</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-secundario">
          15 dias com PM, PO, mentor, devs e QA para criar a landing page de doações da comunidade. Do kickoff às dailys e ao
          handoff, acompanhando os devs até a entrega.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Competências">
          {['Trabalho em squad', 'UI Design', 'Handoff com devs'].map((t) => (
            <li key={t} className="rounded-full bg-nevoa px-3 py-1 text-[12px] font-semibold text-processo">
              {t}
            </li>
          ))}
        </ul>
        <VerCase className="mt-6" />
      </div>
    </Ancora>
  );
}

export function Projetos() {
  return (
    <section id="projetos" aria-labelledby="titulo-projetos" className="bg-claro py-20 sm:py-28">
      <div className="mx-auto max-w-pagina px-5 sm:px-8">
        <CabecalhoSecao
          id="titulo-projetos"
          rotulo="Projetos"
          titulo="Projetos selecionados"
          apoio="Uma seleção de projetos que reúne desafios, descobertas e soluções desenvolvidas em diferentes contextos."
        />
        {/* Ritmo: larga, duas menores lado a lado (com os cortes invertidos), larga */}
        <div className="mt-12 grid gap-x-8 gap-y-20 lg:grid-cols-2 lg:gap-y-24">
          <div className="min-w-0 lg:col-span-2">
            <FaixaCorte
              id="mochilas"
              nome="App de preparação de mochilas de emergência"
              categoria="Product Design · App mobile"
              contexto="Projeto autoral · em andamento"
              descricao="App que ajuda famílias a montar, organizar e manter mochilas de emergência, com controle de validade dos itens."
              href={rotas.beready}
              matiz="mochila"
              etapas={etapasMochila}
            />
          </div>
          <div className="min-w-0">
            <FaixaCorte
              id="focus"
              nome="Focus Clínica"
              categoria="UI/UX Design · SaaS"
              contexto="Voluntário · 2026"
              descricao="Landing page de um SaaS para clínicas. Única designer do time, acompanhei três devs na implementação."
              href={rotas.focusClinica}
              matiz="focus"
              meia
              invertida
              etapas={etapasFocus}
            />
          </div>
          <div className="min-w-0">
            <FaixaCorte
              id="fast-money"
              nome="Fast Money"
              categoria="UX/UI Design · Fintech"
              contexto="Certificação Google UX · 2023 · Iteração em 2026"
              descricao="App responsivo de transferência via Pix, do erro de destinatário ao saldo insuficiente."
              href={rotas.fastMoney}
              matiz="fast"
              meia
              palco={{ palavra: 'Fast Money', tamanho: 26.5, inicial: 2 }}
              etapas={etapasFastMoney}
            />
          </div>
          <div className="min-w-0 lg:col-span-2">
            <FaixaCorte
              id="placas"
              nome="Redesign de placas de ruas"
              categoria="UX Research · Design de informação"
              contexto="Extensão acadêmica · 2024"
              descricao="Nova sinalização de ruas a partir de uma pesquisa em que 6 de 8 motoristas tinham dificuldade para se localizar."
              href={rotas.placas}
              matiz="placas"
              etapas={etapasPlacas}
            />
          </div>
        </div>
        <DestaqueSquad />
      </div>
    </section>
  );
}
