import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { Ancora } from './Ancora';
import { VerCase } from './VerCase';
import { Palco } from './Palco';

export interface Etapa {
  /** Nome curto da etapa (botão da legenda) */
  rotulo: string;
  /** Quem fez ou o que mudou */
  nota: string;
  imagem: string;
  alt: string;
  largura: number;
  altura: number;
  /** Foto real: ganha cantos e sombra. Sem isso, a imagem já é um mockup recortado (com a própria sombra) */
  foto?: boolean;
  /** Altura da peça e distância da base, em % do quadro */
  alto: number;
  base: number;
}

/** Matizes dos quadros (tons no index.css): mesma luz e mesma saturação, só a cor muda */
export type Matiz = 'mochila' | 'focus' | 'fast' | 'placas' | 'soujunior';

interface Props {
  id: string;
  nome: string;
  categoria: string;
  contexto: string;
  descricao: string;
  href: string;
  matiz: Matiz;
  /** Meia largura no desktop (dois cards lado a lado) */
  meia?: boolean;
  /** Nome ao fundo (tamanho em % da largura do quadro) */
  palavra: string;
  tamanho: number;
  /** Aperta a palavra na horizontal (1 = normal) */
  aperto?: number;
  /** Etapa em cena ao chegar na seção */
  inicial?: number;
  /** Atraso da entrada, em ms (card da direita numa dupla) */
  atraso?: number;
  /** A cena é a mesma nas três etapas (só o aparelho muda): troca sem movimento */
  funde?: boolean;
  /** Foto de fundo do quadro e ficha flutuante (ver Palco) */
  fundo?: string;
  etiqueta?: ReactNode;
  /** Do começo ao resultado: três etapas, da esquerda para a direita */
  etapas: [Etapa, Etapa, Etapa];
}

/**
 * Card de projeto da Home: título, quadro com um mockup por vez (Palco), legenda das três etapas e link do case.
 * O mouse, o toque ou o teclado trocam a etapa; a última escolhida continua em cena.
 */
export function CardProjeto({
  id,
  nome,
  categoria,
  contexto,
  descricao,
  href,
  matiz,
  meia = false,
  palavra,
  tamanho,
  aperto = 1,
  inicial = 2,
  atraso = 0,
  funde = false,
  fundo,
  etiqueta,
  etapas,
}: Props) {
  const cartao = useRef<HTMLElement>(null);
  const quadro = useRef<HTMLDivElement>(null);
  const [entrou, setEntrou] = useState(false);
  const [vista, setVista] = useState(false);
  // Com movimento, o card entra na primeira etapa e passa uma vez pelas três; sem movimento, já entra na escolhida
  const [ativa, setAtiva] = useState(() =>
    matchMedia('(prefers-reduced-motion: reduce)').matches ? inicial : 0,
  );
  // Depois que a pessoa escolhe uma etapa, nada mais troca sozinho
  const escolheu = useRef(false);
  const escolher = (i: number) => {
    escolheu.current = true;
    setAtiva(i);
  };

  // Entrada: uma vez só, quando 20% do card aparece (imagem, depois etapas, depois texto; ver .entrada no index.css)
  useEffect(() => {
    const el = cartao.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setEntrou(true);
        obs.disconnect();
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const el = quadro.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setVista(e.isIntersecting), { threshold: 0.45 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Terminada a entrada, as etapas passam uma vez (mostra que a imagem muda) e o card fica parado, reagindo só ao mouse.
  // Em telas sem hover (toque), elas seguem girando enquanto o quadro está visível, até a pessoa escolher uma.
  // Nada disso com movimento reduzido.
  const [girando, setGirando] = useState(false);
  useEffect(() => {
    if (!entrou || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const passos = [1, 2].map((i, n) =>
      setTimeout(() => {
        if (escolheu.current) return;
        setAtiva(i);
        if (i === 2 && matchMedia('(hover: none)').matches) setGirando(true);
      }, atraso + 1100 + n * 1600),
    );
    return () => passos.forEach(clearTimeout);
  }, [entrou, atraso]);
  useEffect(() => {
    if (!girando || !vista) return;
    const id = setInterval(() => {
      if (escolheu.current) return clearInterval(id);
      setAtiva((i) => (i + 1) % 3);
    }, 3800);
    return () => clearInterval(id);
  }, [girando, vista]);

  const soMouse = (fn: () => void) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') fn();
  };

  return (
    <article
      ref={cartao}
      aria-labelledby={`projeto-${id}`}
      data-entrou={entrou || undefined}
      className="cartao-projeto flex h-full flex-col"
      style={{ '--atraso': `${atraso}ms` } as CSSProperties}
    >
      <p className="entrada text-[13px] font-semibold uppercase tracking-[0.12em] text-roxo">{categoria}</p>
      {/* Abaixo do título da seção (38/44px) na hierarquia */}
      <h3 id={`projeto-${id}`} className="entrada mt-2 text-[28px] leading-tight text-processo sm:text-[32px]">
        {nome}
      </h3>
      <p className="entrada mt-1 text-[14px] font-medium text-secundario">{contexto}</p>

      <div
        ref={quadro}
        className={`entrada quadro quadro--${matiz} ${meia ? 'quadro--meio' : ''} relative mt-6 shrink-0 overflow-hidden rounded-3xl`}
      >
        <Palco palavra={palavra} tamanho={tamanho} aperto={aperto} etapas={etapas} ativa={ativa} funde={funde} fundo={fundo} etiqueta={etiqueta} aoFocar={escolher} />
      </div>

      {/* Legenda: também é o controle por teclado e toque */}
      <ul className="entrada entrada--2 mt-4 grid grid-cols-3 gap-3 sm:gap-6" aria-label={`Etapas: ${nome}`}>
        {etapas.map((e, i) => (
          <li key={e.rotulo}>
            <button
              type="button"
              aria-pressed={ativa === i}
              onClick={() => escolher(i)}
              onPointerEnter={soMouse(() => escolher(i))}
              onFocus={(ev) => ev.currentTarget.matches(':focus-visible') && escolher(i)}
              className="group block w-full py-1 text-left focus-visible:outline-roxo"
            >
              <span
                aria-hidden="true"
                className={`mb-3 block h-[2px] origin-left rounded-full bg-roxo transition-[transform,opacity] duration-500 ${
                  ativa === i ? 'opacity-100' : 'scale-x-[0.12] opacity-40 group-hover:scale-x-50'
                }`}
              />
              <span className="block text-[14px] font-semibold text-processo">{e.rotulo}</span>
              <span className="mt-0.5 block text-[14px] leading-snug text-secundario">{e.nota}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* Texto de apoio e, embaixo dele, o link do case: igual em todos os cards */}
      <div className="entrada entrada--3 mt-6 flex flex-1 flex-col justify-between gap-4">
        <p className="max-w-2xl text-[17px] leading-relaxed text-secundario">{descricao}</p>
        <Ancora href={href} aria-label={`Ver case: ${nome}`} className="group inline-block shrink-0 self-start focus-visible:outline-roxo">
          <VerCase />
        </Ancora>
      </div>
    </article>
  );
}
