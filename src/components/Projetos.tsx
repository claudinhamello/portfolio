import { Backpack } from 'lucide-react';
import { CabecalhoSecao } from './CabecalhoSecao';
import { CardProjeto, type Etapa } from './CardProjeto';
import { rotas } from '../conteudo';

// App de mochilas (nome ainda indefinido): a mesma tela Início nas três etapas, no mesmo celular sobre o tecido da mochila.
// Fundo gerado por ela no Leonardo AI; o celular é render 3D.
const etapasMochila: [Etapa, Etapa, Etapa] = [
  {
    rotulo: 'Rascunho',
    nota: 'Por Fabiano, dev do projeto',
    imagem: '/projetos/beready/celular-rascunho.webp',
    alt: 'Celular com o rascunho da tela Início: situação de três mochilas, lista de compras e menu inferior',
    largura: 900,
    altura: 1440,
    alto: 106,
    base: -5,
  },
  {
    rotulo: 'Média fidelidade',
    nota: 'Minhas melhorias',
    imagem: '/projetos/beready/celular-media-v2.webp',
    alt: 'Celular com a tela Início em média fidelidade: alerta de atenção, itens vencidos e vencendo, e as mochilas que precisam de revisão',
    largura: 900,
    altura: 1440,
    alto: 106,
    base: -5,
  },
  {
    rotulo: 'Alta fidelidade',
    nota: 'Em andamento',
    imagem: '/projetos/beready/celular-alta.webp',
    alt: 'Celular com a tela Início em alta fidelidade: três itens para resolver, com prazo, mochila e bolso de cada um',
    largura: 900,
    altura: 1440,
    alto: 106,
    base: -5,
  },
];

/** Ficha do app no canto do quadro, como a etiqueta de um case no Behance */
const fichaMochilas = (
  <div className="text-processo">
    <div className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#173f4a] text-white" aria-hidden="true">
        <Backpack size={18} strokeWidth={1.8} />
      </span>
      <span>
        <span className="block text-[14px] font-semibold leading-tight">Mochilas de emergência</span>
        <span className="block text-[12px] leading-tight text-secundario">App Android</span>
      </span>
    </div>
    <dl className="mt-2.5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-[12px] leading-snug">
      <dt className="text-secundario">Disciplina</dt>
      <dd className="font-medium">Product design</dd>
      <dt className="text-secundario">Dev</dt>
      <dd className="font-medium">Fabiano</dd>
      <dt className="text-secundario">Status</dt>
      <dd className="font-medium">Em andamento</dd>
    </dl>
  </div>
);

// Focus Clínica: ideias dela, imagens dos estudos geradas com IA.
const etapasFocus: [Etapa, Etapa, Etapa] = [
  {
    rotulo: 'Direção explorada',
    nota: 'Ideia minha, gerada com IA',
    imagem: '/projetos/focus-clinica/notebook-explorado.webp',
    alt: 'Estudo de topo de página em verde e grafite, com a frase "Gestão e cuidado em perfeita harmonia"',
    largura: 1700,
    altura: 1292,
    alto: 104,
    base: -4,
  },
  {
    rotulo: 'Direção escolhida',
    nota: 'Também com IA, já com a frase final',
    imagem: '/projetos/focus-clinica/notebook-escolhido-v3.webp',
    alt: 'Estudo claro com uma médica sorrindo e a frase "Cuidar de pessoas também é organizar melhor"',
    largura: 1700,
    altura: 1292,
    alto: 104,
    base: -4,
  },
  {
    rotulo: 'Página final',
    nota: 'Projeto fictício',
    imagem: '/projetos/focus-clinica/notebook-final.webp',
    alt: 'Topo da landing page final da Focus Clínica, com a mesma frase e o painel de agendamentos',
    largura: 1700,
    altura: 1292,
    alto: 104,
    base: -4,
  },
];

// Fast Money: a mesma tela (confirmação do Pix) em três versões. Monitor modelado e renderizado em 3D, com as telas do Figma.
const etapasFastMoney: [Etapa, Etapa, Etapa] = [
  {
    rotulo: 'Wireframe',
    nota: 'Média fidelidade, 2023',
    imagem: '/projetos/fast-money/monitor-confirmacao-wireframe-branco.webp',
    alt: 'Monitor com o wireframe da confirmação do Pix, com ícones de espaço reservado e textos provisórios',
    largura: 1800,
    altura: 1440,
    alto: 91.25,
    base: -1,
  },
  {
    rotulo: 'Protótipo',
    nota: 'Alta fidelidade, 2023',
    imagem: '/projetos/fast-money/monitor-confirmacao-2023.webp',
    alt: 'Monitor com a confirmação do Pix de 2023: resumo com valor, recebedor, CPF mascarado, banco e data',
    largura: 1800,
    altura: 1440,
    alto: 91.25,
    base: -1,
  },
  {
    rotulo: 'Iteração',
    nota: 'Novos alertas, 2026',
    imagem: '/projetos/fast-money/monitor-confirmacao-2026.webp',
    alt: 'Monitor com a confirmação do Pix de 2026: nome de quem vai receber em destaque e alerta de primeiro Pix para a chave',
    largura: 1800,
    altura: 1440,
    alto: 91.25,
    base: -1,
  },
];

// Placas: o mesmo poste, ângulo e posição (render 3D com as fotos das placas); só a placa troca.
// No teste, a placa nova fica e entra a foto real da esquina, ao lado da placa (montada à parte, ver mockups-3d).
const etapasPlacas: [Etapa, Etapa, Etapa] = [
  {
    rotulo: 'Diagnóstico',
    nota: '6 de 8 motoristas tinham dificuldade',
    imagem: '/projetos/placas-de-ruas/poste-v3-antiga.webp',
    alt: 'Placa antiga no poste: faixa azul desbotada com o nome da rua em letra pequena, presa por um suporte enferrujado',
    largura: 1500,
    altura: 1000,
    alto: 90,
    base: 0,
  },
  {
    rotulo: 'Proposta',
    nota: 'Cada elemento responde a uma dor',
    imagem: '/projetos/placas-de-ruas/poste-v3-nova.webp',
    alt: 'Placa nova no poste: nome da rua em letras grandes, numeração 139 e 489 com seta de dois sentidos, ícones, bairro, CEP e cidade',
    largura: 1500,
    altura: 1000,
    alto: 90,
    base: 0,
  },
  {
    rotulo: 'Teste',
    nota: 'Impressa e instalada na esquina',
    imagem: '/projetos/placas-de-ruas/poste-v3-teste-meia.webp',
    alt: 'Placa nova no poste e, ao lado dela, a foto real da placa instalada na esquina, logo abaixo da placa antiga',
    largura: 1500,
    altura: 1000,
    alto: 90,
    base: 0,
  },
];

// SouJunior: a mesma seção da LP ("Jornada de evolução") do wireframe à entrega, no monitor do Fast Money em 16:9 e na
// diagonal (render 3D, ver mockups-3d/mon_sj.py). Na banca, o celular com a versão mobile entra em pé à frente do monitor,
// na mesma cena. O "Lv." é a única referência ao tema de game.
const pastaSouJunior = '/projetos/soujunior';
const etapasSouJunior: [Etapa, Etapa, Etapa] = [
  {
    rotulo: 'Lv.1 · Wireframe',
    nota: 'Estrutura em low-fi',
    imagem: `${pastaSouJunior}/monitor-jornada-wireframe.webp`,
    alt: 'Wireframe da seção Jornada de evolução da landing page Apoia-se da SouJunior.',
    largura: 1800,
    altura: 1440,
    alto: 99,
    base: -1,
  },
  {
    rotulo: 'Lv.2 · Hi-fi',
    nota: 'Tema RPG escolhido pelo time',
    imagem: `${pastaSouJunior}/monitor-jornada-desktop.webp`,
    alt: 'Seção Jornada de evolução em alta fidelidade, com cinco níveis de carreira em cards.',
    largura: 1800,
    altura: 1440,
    alto: 99,
    base: -1,
  },
  {
    rotulo: 'Lv.3 · Banca',
    nota: 'Desktop e mobile entregues',
    imagem: `${pastaSouJunior}/monitor-celular-jornada.webp`,
    alt: 'Seção Jornada de evolução no desktop e no celular, com o botão Desbloquear nível por R$2,00.',
    largura: 1800,
    altura: 1440,
    alto: 99,
    base: -1,
  },
];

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
        {/* Ritmo: uma larga (app de mochilas) e duas duplas */}
        <div className="mt-12 grid gap-x-8 gap-y-20 lg:grid-cols-2 lg:gap-y-24">
          <div className="min-w-0 lg:col-span-2">
            <CardProjeto
              id="mochilas"
              nome="App de preparação de mochilas de emergência"
              categoria="Product Design · App mobile"
              contexto="Projeto autoral · em andamento"
              descricao="App que ajuda famílias a montar, organizar e manter mochilas de emergência, com controle de validade dos itens."
              href={rotas.beready}
              matiz="mochila"
              palavra="Mochilas"
              tamanho={33}
              funde
              fundo="/projetos/beready/mochilas-fundo.webp"
              etiqueta={fichaMochilas}
              etapas={etapasMochila}
            />
          </div>
          <div className="min-w-0">
            <CardProjeto
              id="focus"
              nome="Landing page Focus Clínica"
              categoria="UI/UX Design · SaaS"
              contexto="Voluntário · 2026"
              descricao="Landing page de um SaaS para clínicas. Única designer do time, acompanhei três devs na implementação."
              href={rotas.focusClinica}
              matiz="focus"
              meia
              palavra="Landing Page"
              tamanho={26.5}
              aperto={0.82}
              etapas={etapasFocus}
            />
          </div>
          <div className="min-w-0">
            <CardProjeto
              id="fast-money"
              nome="Fast Money"
              categoria="UX/UI Design · Fintech"
              contexto="Certificação Google UX · 2023 · redesign 2026"
              descricao="Fluxo de Pix responsivo, do erro de destinatário ao saldo insuficiente, revisitado em 2026 com pesquisa de mercado e funcionalidades novas."
              href={rotas.fastMoney}
              matiz="fast"
              meia
              atraso={150}
              palavra="Fast Money"
              tamanho={26.5}
              etapas={etapasFastMoney}
            />
          </div>
          <div className="min-w-0">
            <CardProjeto
              id="placas"
              nome="Redesign de placas de ruas"
              categoria="UX Research · Design de informação"
              contexto="Extensão acadêmica · 2024"
              descricao="Sinalização de ruas redesenhada a partir de pesquisa com motoristas, impressa e testada em campo."
              href={rotas.placas}
              matiz="placas"
              meia
              palavra="Placas"
              tamanho={24}
              etapas={etapasPlacas}
            />
          </div>
          <div className="min-w-0">
            <CardProjeto
              id="soujunior"
              nome="Landing page Apoia-se da SouJunior"
              categoria="UI/UX Design · Hackathon"
              contexto="Squad DevLevelUp · 2026"
              descricao="15 dias com PM, PO, mentor, devs e QA para criar a landing page de doações da comunidade. Do kickoff às dailies e ao handoff, acompanhando os devs até a entrega."
              href={rotas.soujunior}
              matiz="soujunior"
              meia
              atraso={150}
              palavra="Level Up"
              tamanho={26.5}
              etapas={etapasSouJunior}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
