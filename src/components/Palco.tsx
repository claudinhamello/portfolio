import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import type { Etapa } from './CardProjeto';

interface Props {
  /** Nome do projeto, gigante e quase imperceptível, atrás dos mockups */
  palavra: string;
  /** Tamanho da palavra, em % da largura do quadro, para ela ir de ponta a ponta */
  tamanho: number;
  /** Aperta a palavra na horizontal (1 = normal), para uma mais comprida caber na mesma linha */
  aperto: number;
  etapas: [Etapa, Etapa, Etapa];
  ativa: number;
  aberta: boolean;
  funde: boolean;
  aoFocar: (i: number) => void;
  /** Foto decorativa que cobre o quadro inteiro, atrás de tudo */
  fundo?: string;
  /** Ficha flutuante no canto superior esquerdo */
  etiqueta?: ReactNode;
}

/**
 * Quadro do projeto: uma cor só, o nome ao fundo e um mockup inteiro por vez.
 * O mouse, o toque ou o teclado trocam a etapa em cena; as outras encolhem para os lados e somem.
 */
export function Palco({ palavra, tamanho, aperto, etapas, ativa, aberta, funde, aoFocar, fundo, etiqueta }: Props) {
  // Um terço do quadro para cada etapa
  const etapaEm = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.min(2, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * 3)));
  };

  return (
    <div
      className={`palco ${funde ? 'palco--funde' : ''} absolute inset-0`}
      data-ativa={aberta ? ativa : 'nenhuma'}
      onPointerMove={(e) => e.pointerType === 'mouse' && aoFocar(etapaEm(e))}
      onClick={(e) => aoFocar(etapaEm(e))}
    >
      {fundo && <img src={fundo} alt="" loading="lazy" draggable={false} className="palco-fundo" />}
      <span aria-hidden="true" className="palco-palavra font-serif" style={{ '--fs': tamanho, '--aperto': aperto } as CSSProperties}>
        {palavra}
      </span>
      {etapas.map((e, i) => (
        <div
          key={e.rotulo}
          data-lado={!aberta ? 'fora' : i === ativa ? 'cena' : i < ativa ? 'antes' : 'depois'}
          className={`palco-peca ${e.foto ? 'palco-peca--foto' : ''}`}
          style={{ height: `${e.alto}%`, bottom: `${e.base}%` }}
        >
          <img src={e.imagem} alt={e.alt} width={e.largura} height={e.altura} loading="lazy" draggable={false} className="h-full w-auto max-w-none" />
        </div>
      ))}
      {etiqueta && (
        <div className="palco-etiqueta" onClick={(ev) => ev.stopPropagation()}>
          {etiqueta}
        </div>
      )}
    </div>
  );
}
