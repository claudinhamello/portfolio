import { useEffect } from 'react';
import { Header } from '../components/Header';
import { Rodape } from '../components/Rodape';
import { Ancora } from '../components/Ancora';
import { rotas, type ItemMenu } from '../conteudo';

const inicio: ItemMenu = { id: 'home', rotulo: 'Início', href: rotas.home };

/** Endereço que não existe */
export function NaoEncontrada() {
  useEffect(() => {
    const anterior = document.title;
    document.title = 'Página não encontrada · Claudia Mello';
    return () => {
      document.title = anterior;
    };
  }, []);

  return (
    <div>
      <Header secaoAtiva={null} inicio={inicio} secoes={[]} />
      <main id="conteudo" className="bg-claro">
        <section aria-labelledby="titulo-404" className="mx-auto flex min-h-[70vh] max-w-pagina flex-col justify-center px-5 pb-20 pt-36 sm:px-8">
          <p className="font-serif text-[96px] leading-none text-transparent [-webkit-text-stroke:1.5px_theme(colors.roxo)] sm:text-[150px]" aria-hidden="true">
            404
          </p>
          <h1 id="titulo-404" className="mt-4 text-[44px] leading-tight text-processo sm:text-[56px]">
            Página não encontrada
          </h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-secundario">
            Este endereço não existe ou mudou de lugar.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Ancora href={rotas.home} className="btn-acao px-8 py-4 text-[15px]">
              Voltar para o início
            </Ancora>
            <Ancora
              href="/#projetos"
              className="inline-flex items-center rounded-full border border-roxo/40 px-8 py-4 text-[15px] font-semibold text-roxo transition hover:bg-roxo/5"
            >
              Ver os projetos
            </Ancora>
          </div>
        </section>
      </main>
      <Rodape secoes={[{ rotulo: 'Início', href: rotas.home }, { rotulo: 'Projetos', href: '/#projetos' }]} />
    </div>
  );
}
