import type { CSSProperties, MouseEvent } from 'react';
import type { Etapa } from './FaixaCorte';

interface Props {
  /** Nome do projeto, gigante e quase imperceptível, atrás dos mockups */
  palavra: string;
  /** Tamanho da palavra, em % da largura do quadro, para ela ir de ponta a ponta */
  tamanho: number;
  etapas: [Etapa, Etapa, Etapa];
  ativa: number;
  aberta: boolean;
  aoFocar: (i: number) => void;
}

/**
 * Quadro do projeto: uma cor só, o nome ao fundo e um mockup inteiro por vez.
 * O mouse, o toque ou o teclado trocam a etapa em cena; as outras encolhem para os lados e somem.
 */
export function Palco({ palavra, tamanho, etapas, ativa, aberta, aoFocar }: Props) {
  // Um terço do quadro para cada etapa
  const etapaEm = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.min(2, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * 3)));
  };

  return (
    <div
      className="palco absolute inset-0"
      data-ativa={aberta ? ativa : 'nenhuma'}
      onPointerMove={(e) => e.pointerType === 'mouse' && aoFocar(etapaEm(e))}
      onClick={(e) => aoFocar(etapaEm(e))}
    >
      <span aria-hidden="true" className="palco-palavra font-serif" style={{ '--fs': tamanho } as CSSProperties}>
        {palavra}
      </span>
      {etapas.map((e, i) => (
        <div
          key={e.rotulo}
          data-lado={!aberta ? 'fora' : i === ativa ? 'cena' : i < ativa ? 'antes' : 'depois'}
          className="palco-peca"
        >
          <img src={e.imagem} alt={e.alt} width={e.largura} height={e.altura} loading="lazy" draggable={false} className="h-auto w-full" />
        </div>
      ))}
    </div>
  );
}
