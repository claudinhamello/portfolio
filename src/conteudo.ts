// Dados compartilhados entre as páginas. Edite aqui.

export const contato = {
  linkedin: 'https://www.linkedin.com/in/claudia-ferreira-de-mello',
  email: 'claudinha.fer28@yahoo.com.br',
};

export const rotas = {
  home: '/',
  beready: '/app-de-mochilas',
  focusClinica: '/focus-clinica',
  fastMoney: '/fast-money',
  placas: '/redesign-placas-de-ruas',
  wok: '/wok-saudavel',
  soujunior: '/hackathon-soujunior',
};

/** Item de navegação: `id` é a seção (para o destaque do item ativo), `href` é o destino */
export interface ItemMenu {
  id: string;
  rotulo: string;
  href: string;
}

// Submenu "Projetos" do header. Projetos sem página ainda levam à seção de projetos da Home.
export const projetosMenu = [
  { rotulo: 'App de mochilas', href: rotas.beready },
  { rotulo: 'Focus Clínica', href: rotas.focusClinica },
  { rotulo: 'Fast Money', href: rotas.fastMoney },
  { rotulo: 'Redesign de placas de ruas', href: rotas.placas },
  { rotulo: 'Wok Saudável', href: rotas.wok },
  { rotulo: 'Hackathon SouJunior', href: rotas.soujunior },
];
// Oculto no menu até existir a página com todos os projetos (Prothera, Passos de Luz).
// Para mostrar, troque `disponivel` para true e aponte o href para a nova página.
export const verTodosProjetos = { rotulo: 'Ver todos os projetos', href: '/#projetos', disponivel: false };
