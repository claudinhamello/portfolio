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
  /** Altura da peça em relação à mais alta da faixa (1 = a mais alta) */
  escala?: number;
  /** Cantos: tela de celular, janela de desktop ou foto/placa */
  forma?: 'celular' | 'janela' | 'foto';
  /** Desenho ao lado do celular (seta + caixa), como segunda placa */
  detalhe?: string;
}

/** Matizes das faixas (tons no index.css): mesma luz e mesma saturação, só a cor muda */
export type Matiz = 'mochila' | 'focus' | 'fast' | 'placas';

interface Props {
  id: string;
  nome: string;
  categoria: string;
  contexto: string;
  descricao: string;
  href: string;
  matiz: Matiz;
  /** Meia largura no desktop (duas faixas lado a lado) */
  meia?: boolean;
  /** Cortes inclinados para o outro lado */
  invertida?: boolean;
  /** Em vez dos cortes: quadro de uma cor só, com o nome do projeto ao fundo (ver Palco) */
  palco?: { palavra: string; tamanho: number; inicial: number };
  /** Do começo ao resultado: três etapas, da esquerda para a direita */
  etapas: [Etapa, Etapa, Etapa];
}

/** Uma forma por projeto, tom sobre tom, só na fatia do resultado */
const formas: Record<Matiz, ReactNode> = {
  // Bolso da mochila
  mochila: (
    <>
      <path d="M70 420V210C70 120 140 50 230 50h60c90 0 160 70 160 160v210" />
      <rect x="140" y="215" width="240" height="250" rx="54" />
      <path d="M140 300h240" />
    </>
  ),
  // Arcos
  focus: (
    <>
      <circle cx="300" cy="230" r="230" />
      <circle cx="300" cy="230" r="150" />
      <circle cx="300" cy="230" r="70" />
    </>
  ),
  // Paralelogramos em movimento
  fast: (
    <>
      <path d="M20 190 120 60h190l-100 130z" />
      <path d="M150 320 250 190h190L340 320z" />
      <path d="M280 450 380 320h190L470 450z" />
    </>
  ),
  // Placa com seta
  placas: (
    <>
      <path d="M60 40h330l170 210-170 210H60z" />
      <path d="M190 130h155l100 120-100 120H190" />
    </>
  ),
};

/**
 * Faixa de projeto cortada por duas diagonais (a inclinação dos cortes do logo): o caminho e o resultado na mesma imagem.
 * Começa quase toda no resultado e se abre quando entra na tela. Mouse, foco ou toque ampliam uma etapa.
 * A geometria fica no index.css (.corte): os cortes são calculados a partir da largura de cada peça, para nada ser cortado.
 */
export function FaixaCorte({
  id,
  nome,
  categoria,
  contexto,
  descricao,
  href,
  matiz,
  meia = false,
  invertida = false,
  palco,
  etapas,
}: Props) {
  const faixa = useRef<HTMLDivElement>(null);
  const [aberta, setAberta] = useState(false);
  const [foco, setFoco] = useState<number | null>(null);

  useEffect(() => {
    const el = faixa.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setAberta(true);
        obs.disconnect();
      },
      { threshold: 0.45 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // No palco há sempre uma etapa em cena: a última escolhida continua quando o mouse sai
  const ativa = foco ?? palco?.inicial ?? null;
  const sair = () => {
    if (!palco) setFoco(null);
  };

  const soMouse = (fn: () => void) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') fn();
  };

  // Zonas fixas (terços, com a mesma diagonal): a etapa não fica "presa" sob o mouse quando se amplia
  const aoMover = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const y = (e.clientY - r.top) / r.height;
    const sentido = invertida ? -1 : 1;
    const x = (e.clientX - r.left - sentido * 0.226 * r.height * (1 - 2 * y)) / r.width;
    setFoco(x < 0.36 ? 0 : x < 0.67 ? 1 : 2);
  };

  const estado = !aberta ? 'fechada' : foco === null ? 'aberta' : String(foco);

  // Tamanho de cada peça, em relação à mais alta: --p0..2 (proporção) e --e0..2 (escala)
  const medidas: Record<string, string> = {};
  etapas.forEach((e, i) => {
    medidas[`--e${i}`] = String(e.escala ?? 1);
    // Com o detalhe ao lado, o conjunto tem quase o dobro da largura do celular
    medidas[`--w${i}`] = (((e.escala ?? 1) * e.largura) / e.altura * (e.detalhe ? 1.99 : 1)).toFixed(3);
  });

  return (
    <article aria-labelledby={`projeto-${id}`} className="corte-projeto flex h-full flex-col">
      <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-roxo">{categoria}</p>
      {/* Abaixo do título da seção (38/44px) na hierarquia */}
      <h3 id={`projeto-${id}`} className="mt-2 text-[28px] leading-tight text-processo sm:text-[32px]">
        {nome}
      </h3>
      <p className="mt-1 text-[14px] font-medium text-secundario">{contexto}</p>

      <div
        ref={faixa}
        data-estado={estado}
        style={medidas as CSSProperties}
        onPointerMove={palco ? undefined : aoMover}
        onPointerLeave={soMouse(sair)}
        className={`corte corte--${matiz} ${meia ? 'corte--meia' : ''} ${invertida ? 'corte--invertida' : ''} relative mt-6 shrink-0 overflow-hidden rounded-3xl`}
      >
        {palco ? (
          <Palco palavra={palco.palavra} tamanho={palco.tamanho} etapas={etapas} ativa={foco ?? palco.inicial} aberta={aberta} aoFocar={setFoco} />
        ) : (
          <>
            {etapas.map((e, i) => (
              <div key={e.rotulo} onClick={() => setFoco(i)} className={`corte-fatia corte-fatia--${i}`}>
                {i === 2 && (
                  <svg aria-hidden="true" viewBox="0 0 590 500" className="corte-forma">
                    {formas[matiz]}
                  </svg>
                )}
                <div className="corte-trilho">
                  <div
                    className={`corte-arte corte-arte--${e.forma ?? 'celular'}`}
                    style={{ '--escala': e.escala ?? 1, '--prop': `${e.largura} / ${e.altura}` } as CSSProperties}
                  >
                    <span aria-hidden="true" className="corte-placa" />
                    <img
                      src={e.imagem}
                      alt={e.alt}
                      width={e.largura}
                      height={e.altura}
                      loading="lazy"
                      draggable={false}
                      className="corte-tela"
                    />
                    {e.detalhe && (
                      <span aria-hidden="true" className="corte-detalhe">
                        <span className="corte-placa corte-placa--detalhe" />
                        <img src={e.detalhe} alt="" width={1254} height={499} loading="lazy" draggable={false} />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <span aria-hidden="true" className="corte-linha corte-linha--a" />
            <span aria-hidden="true" className="corte-linha corte-linha--b" />
          </>
        )}
      </div>

      {/* Legenda: também é o controle por teclado e toque */}
      <ul className="mt-4 grid grid-cols-3 gap-3 sm:gap-6" aria-label={`Etapas: ${nome}`}>
        {etapas.map((e, i) => (
          <li key={e.rotulo}>
            <button
              type="button"
              aria-pressed={ativa === i}
              onClick={() => setFoco(i)}
              onPointerEnter={soMouse(() => setFoco(i))}
              onPointerLeave={soMouse(sair)}
              onFocus={(ev) => ev.currentTarget.matches(':focus-visible') && setFoco(i)}
              onBlur={sair}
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

      <div
        className={`mt-6 flex flex-col gap-4 ${
          meia ? 'flex-1 justify-between' : 'lg:flex-row lg:items-baseline lg:justify-between lg:gap-16'
        }`}
      >
        <p className="max-w-2xl text-[17px] leading-relaxed text-secundario">{descricao}</p>
        <Ancora
          href={href}
          aria-label={`Ver case: ${nome}`}
          className={`group inline-block shrink-0 self-start focus-visible:outline-roxo ${meia ? '' : 'lg:self-auto'}`}
        >
          <VerCase />
        </Ancora>
      </div>
    </article>
  );
}
