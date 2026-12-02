import { useCallback, useRef, useState, type KeyboardEvent, type Ref } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRoda } from '../hooks/useRoda';
import { CabecalhoSecao } from './CabecalhoSecao';

/**
 * Ferramentas. Para colocar o ícone de uma ferramenta, salve o arquivo em /public
 * e preencha `icone` (ex.: icone: '/comum/logos/Figma_logo.svg'). Sem ícone, aparece um placeholder com as iniciais.
 */
const ferramentas = {
  figma: { nome: 'Figma', icone: '/comum/logos/Figma_logo.svg' },
  figmaAi: { nome: 'Figma AI', icone: '/comum/logos/Figma_logo.svg' },
  figjam: { nome: 'FigJam', icone: '/comum/logos/Figma_logo.svg' },
  miro: { nome: 'Miro', icone: '/comum/logos/Miro_logo.svg' },
  googleForms: { nome: 'Google Forms', icone: '/comum/logos/Google_Forms_logo.svg' },
  notion: { nome: 'Notion', icone: '/comum/logos/Notion_logo.svg' },
  trello: { nome: 'Trello', icone: '/comum/logos/Trello_logo.svg' },
  googleKeep: { nome: 'Google Keep', icone: '/comum/logos/Google_Keep_logo.svg' },
  chatgpt: { nome: 'ChatGPT', icone: '/comum/logos/ChatGPT_logo.svg' },
  gemini: { nome: 'Gemini', icone: '/comum/logos/Gemini_logo.svg' },
  claude: { nome: 'Claude', icone: '/comum/logos/Claude_logo.svg' },
  materialThemeBuilder: { nome: 'Material Theme Builder', icone: '/comum/logos/Material_Design_logo.svg' },
  material3: { nome: 'Material Design 3', icone: '/comum/logos/Material_Design_logo.svg' },
} satisfies Record<string, { nome: string; icone: string }>;

type Ferramenta = keyof typeof ferramentas;

interface Competencia {
  titulo: string;
  ferramentas: Ferramenta[];
  /** Texto de apoio, na faixa de ferramentas, abaixo das pílulas */
  nota?: string;
  /** Projetos em que a competência foi usada (inclui projetos que ainda vão ganhar página) */
  usadoEm?: string[] | 'todos';
}

// Edite aqui as competências e as ferramentas usadas em cada uma.
const competencias: Competencia[] = [
  {
    titulo: 'UX/UI Design',
    ferramentas: ['figma', 'figmaAi', 'figjam', 'miro', 'materialThemeBuilder'],
    nota: 'Interfaces do wireframe à alta fidelidade, com componentes reutilizáveis.',
    usadoEm: 'todos'
  },
  {
    titulo: 'Pesquisa com usuários',
    ferramentas: ['googleForms', 'notion', 'trello', 'googleKeep', 'miro'],
    nota: 'Entrevistas, questionários e síntese em mapas de empatia e personas.',
    usadoEm: ['App de mochilas', 'Fast Money', 'Wok Saudável'],
  },
  {
    titulo: 'Arquitetura da informação',
    ferramentas: ['figjam', 'miro'],
    nota: 'Fluxos, mapas de navegação e organização do conteúdo antes das telas.',
    usadoEm: ['App de mochilas', 'Fast Money', 'Wok Saudável'],
  },
  {
    titulo: 'IA aplicada à análise e síntese de insights',
    ferramentas: ['chatgpt', 'gemini', 'claude'],
    nota: 'Apoio à organização, interpretação e síntese de dados de pesquisa reais — nunca à geração de respostas de usuários.',
    usadoEm: ['App de mochilas', 'Fast Money', 'Wok Saudável', 'Focus Clínica', 'SouJunior', 'Prothera', 'Passos de Luz'],
  },
  {
    titulo: 'Wireframes e prototipação',
    ferramentas: ['figma'],
    nota: 'Do esboço em papel ao protótipo navegável para testar com usuários.',
    usadoEm: ['App de mochilas', 'Fast Money', 'Wok Saudável', 'Focus Clínica', 'SouJunior', 'Passos de Luz'],
  },
  {
    titulo: 'Design systems',
    ferramentas: ['material3', 'figma'],
    nota: 'Variáveis de cor Light e Dark, tipografia e componentes com auto layout.',
    usadoEm: ['App de mochilas', 'Fast Money', 'Wok Saudável', 'Focus Clínica', 'SouJunior'],
  },
  {
    titulo: 'Testes de usabilidade',
    ferramentas: ['figma', 'googleForms'],
    nota: 'Testes moderados e remotos, com roteiro e síntese dos achados.',
    usadoEm: ['App de mochilas', 'Fast Money', 'Wok Saudável'],
  },
];

const iniciais = (nome: string) =>
  nome
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

function IconeFerramenta({ id }: { id: Ferramenta }) {
  const { nome, icone } = ferramentas[id];
  if (icone) {
    return <img src={icone} alt="" draggable={false} width={20} height={20} className="h-5 w-5 shrink-0 object-contain" />;
  }
  // Placeholder até o ícone real existir
  return (
    <span
      aria-hidden="true"
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-lilas text-[9px] font-bold text-roxo"
    >
      {iniciais(nome)}
    </span>
  );
}

const doisDigitos = (n: number) => String(n).padStart(2, '0');

/** Uma das duas faces do card. Têm o mesmo texto no mesmo lugar, então a troca é só um fade de opacity. */
function FaceCard({ c, numero, frente = false }: { c: Competencia; numero: number; frente?: boolean }) {
  return (
    <div className="relative flex h-full flex-col p-5">
      <span
        className={`font-serif text-[20px] leading-none ${
          frente ? 'text-gelo' : 'texto-gradiente texto-gradiente--fundo-claro self-start'
        }`}
      >
        {doisDigitos(numero)}
      </span>
      <h3 className={`mt-2.5 text-[24px] leading-[1.15] ${frente ? 'text-white' : 'text-processo'}`}>{c.titulo}</h3>

      {c.usadoEm && (
        <div className="mt-auto pt-3">
          <p
            className={`border-t pt-3 text-[13px] leading-[1.45] ${
              frente ? 'border-white/25 text-white/85' : 'border-slate-200 text-secundario'
            }`}
          >
            <span
              className={`mr-1.5 font-semibold uppercase tracking-[0.12em] ${frente ? 'text-gelo' : 'text-roxo'}`}
            >
              Usado em
            </span>
            {c.usadoEm === 'todos' ? 'Todos os projetos' : c.usadoEm.join(' · ')}
          </p>
        </div>
      )}
    </div>
  );
}

interface CardProps {
  c: Competencia;
  numero: number;
  naFrente: boolean;
  /** Usa a ferramenta em destaque na faixa */
  contem: boolean;
  aoEscolher: () => void;
  refCard: Ref<HTMLLIElement>;
}

function CardCompetencia({ c, numero, naFrente, contem, aoEscolher, refCard }: CardProps) {
  return (
    <li
      ref={refCard}
      onClick={naFrente ? undefined : aoEscolher}
      className={`relative col-start-1 row-start-1 min-h-[210px] w-[214px] rounded-2xl will-change-transform [backface-visibility:hidden] md:w-[236px] ${
        naFrente ? '' : 'cursor-pointer'
      }`}
    >
      {/* Face dos cards laterais. O useRoda controla a opacity das duas */}
      <div
        data-face="lado"
        className={`h-full rounded-2xl border bg-white ${contem ? 'border-roxo' : 'border-slate-200'}`}
      >
        <FaceCard c={c} numero={numero} />
      </div>
      {/* Face do card da frente: cópia visual, o leitor de tela já leu a outra */}
      <div data-face="frente" aria-hidden="true" className="card-frente absolute inset-0 rounded-2xl p-px opacity-0">
        <FaceCard c={c} numero={numero} frente />
      </div>
    </li>
  );
}

interface FaixaProps {
  c: Competencia;
  /** `parada`: sem animação; `espera`: giro em andamento, as pílulas somem; `entra`: aparecem uma a uma */
  fase: 'parada' | 'espera' | 'entra';
  ativa: Ferramenta | null;
  aoAtivar: (id: Ferramenta | null) => void;
}

function FaixaFerramentas({ c, fase, ativa, aoAtivar }: FaixaProps) {
  const tipoPonteiro = useRef<string>('mouse');

  return (
    <div className="mt-4 text-center">
      <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-roxo">Ferramentas</p>
      {/* Altura reservada para o maior conteúdo (duas linhas de pílulas, ou pílulas + frase de apoio do card 04),
          para a página não pular */}
      <div className="mt-4 min-h-[172px] min-[360px]:min-h-[112px] md:min-h-[92px]">
        <ul
          key={c.titulo}
          aria-label={`Ferramentas de ${c.titulo}`}
          className={`flex flex-wrap justify-center gap-2 ${fase === 'espera' ? 'pointer-events-none' : ''}`}
        >
          {c.ferramentas.map((id, i) => {
            const eAtiva = id === ativa;
            return (
              <li
                key={id}
                className={fase === 'parada' ? '' : `pilula--${fase}`}
                style={fase === 'entra' ? { animationDelay: `${i * 110}ms` } : undefined}
              >
                <button
                  type="button"
                  aria-pressed={eAtiva}
                  title={`Ver onde uso ${ferramentas[id].nome}`}
                  onPointerDown={(e) => (tipoPonteiro.current = e.pointerType)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && aoAtivar(id)}
                  onPointerLeave={(e) => e.pointerType === 'mouse' && aoAtivar(null)}
                  onFocus={(e) => e.currentTarget.matches(':focus-visible') && aoAtivar(id)}
                  onBlur={() => aoAtivar(null)}
                  // No toque não existe hover: um toque liga, outro desliga
                  onClick={() => tipoPonteiro.current !== 'mouse' && aoAtivar(eAtiva ? null : id)}
                  className={`inline-flex items-center gap-2 rounded-full border bg-white py-1.5 pl-1.5 pr-3.5 text-[14px] font-medium leading-5 focus-visible:outline-roxo ${
                    eAtiva ? 'border-roxo text-roxo' : 'border-slate-200 text-processo'
                  }`}
                >
                  <IconeFerramenta id={id} />
                  {ferramentas[id].nome}
                </button>
              </li>
            );
          })}
        </ul>
        {c.nota && (
          <p
            key={`nota-${c.titulo}`}
            className={`mx-auto mt-3 max-w-[560px] text-[14px] leading-normal text-secundario [text-wrap:balance] ${
              fase === 'parada' ? '' : `pilula--${fase}`
            }`}
            style={fase === 'entra' ? { animationDelay: `${c.ferramentas.length * 110}ms` } : undefined}
          >
            {c.nota}
          </p>
        )}
      </div>
    </div>
  );
}

const botaoSeta =
  'inline-flex h-12 w-12 items-center justify-center rounded-full border border-processo/15 bg-white text-processo transition-colors duration-300 hover:border-roxo/40 hover:text-roxo focus-visible:outline-roxo';

export function Ferramentas() {
  // Ferramenta em foco: acende em todos os cards em que aparece
  const [ativa, setAtiva] = useState<Ferramenta | null>(null);
  const rodaRef = useRef<HTMLDivElement>(null);
  const faixaRef = useRef<HTMLDivElement>(null);
  const { frente, naFaixa, fase, mover, trazerParaFrente, refCard, eventos } = useRoda(
    competencias.length,
    useCallback(() => setAtiva(null), []),
  );

  const aoTeclar = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    // Se o foco estava numa pílula, ela vai ser trocada: o foco passa para a roda
    if (faixaRef.current?.contains(document.activeElement)) rodaRef.current?.focus({ preventScroll: true });
    mover(e.key === 'ArrowRight' ? 1 : -1);
  };

  return (
    <section
      id="ferramentas"
      aria-labelledby="titulo-ferramentas"
      className="bg-claro py-20 sm:py-28"
      onKeyDown={aoTeclar}
    >
      <div className="mx-auto max-w-pagina px-5 sm:px-8">
        <CabecalhoSecao
          id="titulo-ferramentas"
          rotulo="Repertório · Processo · Ferramentas"
          titulo="Ferramentas e competências"
          apoio="O que sei fazer, com quais ferramentas e em quais projetos isso já aconteceu."
        />

        {/* Roda 3D. No celular vai até as bordas da tela; o que passa delas é cortado aqui, sem rolagem lateral.
            touch-action pan-y: o navegador fica com a rolagem vertical e a roda só recebe o gesto horizontal. */}
        <div
          ref={rodaRef}
          role="group"
          aria-roledescription="carrossel"
          aria-label="Competências: use as setas esquerda e direita para girar"
          tabIndex={0}
          className="-mx-5 mt-8 cursor-grab touch-pan-y touch-pinch-zoom select-none overflow-x-clip rounded-3xl py-4 focus-visible:outline-roxo active:cursor-grabbing sm:mx-0"
          {...eventos}
        >
          <ol className="grid justify-center [perspective:1100px]">
            {competencias.map((c, i) => (
              <CardCompetencia
                key={c.titulo}
                c={c}
                numero={i + 1}
                naFrente={i === frente}
                contem={ativa !== null && c.ferramentas.includes(ativa)}
                aoEscolher={() => trazerParaFrente(i)}
                refCard={refCard(i)}
              />
            ))}
          </ol>
        </div>

        <div ref={faixaRef}>
          <FaixaFerramentas c={competencias[naFaixa]} fase={fase} ativa={ativa} aoAtivar={setAtiva} />
        </div>

        <div className="mt-6 flex items-center justify-center gap-6">
          <button type="button" aria-label="Card anterior" onClick={() => mover(-1)} className={botaoSeta}>
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <p aria-hidden="true" className="min-w-[84px] text-center font-serif text-[24px] leading-none text-processo">
            {doisDigitos(frente + 1)} / {doisDigitos(competencias.length)}
          </p>
          <button type="button" aria-label="Próximo card" onClick={() => mover(1)} className={botaoSeta}>
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {`Card ${frente + 1} de ${competencias.length}: ${competencias[frente].titulo}`}
        </p>
      </div>
    </section>
  );
}
