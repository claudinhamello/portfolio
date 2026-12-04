import { ArrowRight } from 'lucide-react';
import { CabecalhoCase } from '../CabecalhoCase';
import { ImagemComReserva } from '../../components/ImagemComReserva';
import { altaFidelidade, produto, type TelaAlta } from './dados';

const container = 'mx-auto max-w-pagina px-5 sm:px-8';

// Proporção das telas de alta (402 × 920): a média é recortada no topo com a mesma proporção, para o par ficar lado a lado
const proporcao = 'aspect-[402/920]';
export const sombraTela = 'shadow-[0_28px_60px_-24px_rgba(28,16,64,0.45),0_8px_20px_-12px_rgba(28,16,64,0.25)]';

interface TelaProps {
  tela: TelaAlta;
  className?: string;
  prioridade?: boolean;
}

/** Tela do app sem moldura de celular: cantos arredondados e sombra suave. */
export function TelaSemMoldura({ tela, className = '', prioridade = false }: TelaProps) {
  return (
    <ImagemComReserva
      src={tela.imagem}
      alt={tela.alt}
      width={tela.largura}
      height={tela.altura}
      loading={prioridade ? 'eager' : 'lazy'}
      decoding="async"
      className={`block h-auto w-full rounded-[18px] sm:rounded-[24px] lg:rounded-[28px] ${sombraTela} ${className}`}
      classeReserva={`${proporcao} w-full rounded-[18px] sm:rounded-[24px] ${className}`}
    />
  );
}

const rotuloPar = 'mb-3 block text-[12px] font-semibold uppercase tracking-[0.14em]';

export function AltaFidelidade() {
  const { antesDepois } = altaFidelidade;
  return (
    <section
      id="alta-fidelidade"
      aria-labelledby="titulo-alta-fidelidade"
      className="bg-[rgb(var(--acento)/0.06)] py-20 sm:py-28"
    >
      <div className={container}>
        <CabecalhoCase id="titulo-alta-fidelidade" rotulo={altaFidelidade.rotulo} titulo={altaFidelidade.titulo} />

        {/* Um grupo por fluxo: 2 colunas no desktop, 1 no celular */}
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {altaFidelidade.fluxos.map((f) => (
            <li key={f.titulo} className="flex flex-col rounded-3xl border border-nevoa bg-white p-6 sm:p-8">
              <h3 className="font-sans text-[18px] font-semibold text-processo">{f.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-secundario lg:min-h-[3.25em]">{f.legenda}</p>
              <div className="mt-6 flex flex-1 items-start justify-center gap-4 sm:gap-6">
                {f.telas.map((t) => (
                  <div key={t.imagem} className="w-[calc(50%-0.5rem)] max-w-[230px] sm:w-[calc(50%-0.75rem)]">
                    <TelaSemMoldura tela={t} />
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>

        {/* Pares média → alta, com as telas do carrossel "O produto" */}
        <h3 className="mt-20 text-[28px] leading-tight text-processo sm:text-[32px]">{antesDepois.titulo}</h3>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
          {antesDepois.pares.map((p) => {
            const media = produto.telas[p.media];
            return (
              <li key={p.titulo} className="rounded-3xl border border-nevoa bg-white p-6 sm:p-8">
                <h4 className="font-sans text-[18px] font-semibold text-processo">{p.titulo}</h4>
                <div className="mt-6 flex items-center justify-center gap-3 sm:gap-5">
                  <figure className="w-[calc(50%-1.25rem)] max-w-[210px]">
                    <figcaption className={`${rotuloPar} text-secundario`}>Média</figcaption>
                    <ImagemComReserva
                      src={media.imagem}
                      alt={`Média fidelidade. ${media.alt}`}
                      loading="lazy"
                      decoding="async"
                      className={`block w-full ${proporcao} rounded-[18px] object-cover object-top sm:rounded-[24px] ${sombraTela}`}
                      classeReserva={`${proporcao} w-full rounded-[18px]`}
                    />
                  </figure>
                  <ArrowRight className="mt-7 h-5 w-5 shrink-0 text-acento" aria-hidden="true" />
                  <figure className="w-[calc(50%-1.25rem)] max-w-[210px]">
                    <figcaption className={`${rotuloPar} text-acento`}>Alta</figcaption>
                    <TelaSemMoldura tela={{ ...p.alta, alt: `Alta fidelidade. ${p.alta.alt}` }} />
                  </figure>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
