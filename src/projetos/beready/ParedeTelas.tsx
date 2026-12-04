import type { CSSProperties } from 'react';
import { parede } from './dados';

// Inclinação da parede inteira (a partir do "Modelo de mockup", mais suave): as telas parecem deitadas,
// com as laterais pendendo para a direita, e o texto das telas em foco continua legível.
// O rotateZ é aplicado primeiro e o rotateX deita a parede.
export const INCLINACAO = 'rotateX(28deg) rotateY(-6deg) rotateZ(15deg)';

const tela = 'block h-auto w-full border border-white/60';
// No mobile a sombra é mais curta: a longa deixava um risco claro sob a primeira tela (defeito do Chrome com perspectiva)
const sombraDesktop = 'shadow-[0_30px_60px_rgba(23,32,51,0.18)]';
const sombraCelular = 'shadow-[0_18px_36px_rgba(23,32,51,0.18)]';

interface ItemProps {
  item: (typeof parede.colunas)[number][number];
  raio: string;
  /** Só nas telas nítidas: nas desfocadas, a sombra deixava uma faixa clara (defeito do Chrome com blur e perspectiva) */
  sombra: string;
}

// A profundidade vem do tamanho (foco) e do desfoque/opacidade (borda), não de translateZ nem de scale:
// com preserve-3d, o Chrome cortava pedaços das telas na diagonal, e com scale cortava a sombra.
// A parede é um plano só, inclinado.
function Tela({ item, raio, sombra }: ItemProps) {
  const estilo: CSSProperties = {
    filter: item.borda ? 'blur(2px)' : undefined,
    opacity: item.borda ? 0.8 : 1,
  };
  return (
    // As telas em foco são ~15% maiores que as demais (centralizadas na coluna) e ficam por cima das vizinhas
    <div style={estilo} className={item.foco ? 'relative z-10 -mx-[7.5%] w-[115%]' : undefined}>
      <img
        src={item.tela.imagem}
        alt=""
        width={item.tela.largura}
        height={item.tela.altura}
        loading={item.foco ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className={`${tela} ${raio} ${item.borda ? '' : sombra}`}
      />
    </div>
  );
}

// Colunas desencontradas: a do meio começa mais alta. A terceira sobe a tela da borda para o topo,
// e a escura fica inteira abaixo dela.
const deslocamento = ['mt-[160px]', 'mt-[70px]', '-mt-[250px]'];

// As telas somem antes de chegar ao header (a cápsula termina por volta de 92px do topo da seção)
const mascaraTopo: CSSProperties = {
  maskImage: 'linear-gradient(to bottom, transparent 0, transparent 96px, black 216px)',
  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, transparent 96px, black 216px)',
};

/** Parede de telas (decorativa). Desktop: 3 colunas em perspectiva que sangram pelas bordas; tablet: 3 telas inclinadas;
 *  celular: 3 telas em leque, sem 3D. */
export function ParedeTelas() {
  const doCelular = parede.colunas.flat().filter((i) => i.celular);

  return (
    <div role="img" aria-label={parede.rotulo} className="pointer-events-none select-none">
      {/* Desktop: metade direita da seção, sangrando pela direita e por baixo; some no topo antes do header */}
      <div className="absolute inset-y-0 right-0 hidden w-[56%] overflow-hidden lg:block" style={mascaraTopo}>
        <div className="absolute inset-0 [perspective:1800px]">
          <div
            className="absolute left-[14%] top-1/2 flex gap-8 xl:left-[22%]"
            style={{ transform: `translateY(-30%) ${INCLINACAO}` }}
          >
            {parede.colunas.map((coluna, c) => (
              <div key={c} className={`flex w-[115px] xl:w-[clamp(130px,9.4vw,180px)] flex-col gap-10 ${deslocamento[c]}`}>
                {coluna.map((item) => (
                  <Tela key={item.tela.imagem} item={item} raio="rounded-[28px]" sombra={sombraDesktop} />
                ))}
              </div>
            ))}
          </div>
        </div>
        {/* Degradê na borda esquerda: o título nunca disputa com as telas */}
        <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-claro to-transparent" />
      </div>

      {/* Tablet (768–1023px): as mesmas 3 telas, com a mesma inclinação do desktop */}
      <div className="relative mt-4 hidden h-[460px] md:block lg:hidden">
        <div className="absolute inset-0 [perspective:1200px]">
          <div
            className="absolute left-1/2 top-1/2 flex items-start gap-7"
            style={{ transform: `translate(-48%, -50%) ${INCLINACAO}` }}
          >
            {doCelular.map((item, i) => (
              <div key={item.tela.imagem} className={`w-[130px] ${i === 1 ? '' : 'mt-10'}`}>
                <Tela item={item} raio="rounded-[16px]" sombra={sombraCelular} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Celular (até 767px): sem 3D. Leque com a tela do meio reta e na frente; as laterais giram 8°,
          ficam atrás e só encostam nas margens dela. Todas inteiras. */}
      <div className="relative mx-auto mt-10 flex max-w-[440px] items-center justify-center pb-6 md:hidden">
        {doCelular.map((item, i) => {
          const lado = i === 0 ? '-mr-[1%] -rotate-[8deg]' : i === 2 ? '-ml-[1%] rotate-[8deg]' : '';
          return (
            <div
              key={item.tela.imagem}
              className={i === 1 ? 'relative z-10 w-[38%] shrink-0' : `relative z-0 mt-8 w-[32%] shrink-0 ${lado}`}
            >
              <img
                src={item.tela.imagem}
                alt=""
                width={item.tela.largura}
                height={item.tela.altura}
                loading={item.foco ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                className={`${tela} rounded-[18px] ${sombraCelular}`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
