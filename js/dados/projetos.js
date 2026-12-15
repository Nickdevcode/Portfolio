/**
 * Catálogo de projetos, em ordem de relevância (o mais forte primeiro).
 * Os três primeiros do filtro ativo ganham destaque com vídeo; o resto
 * entra no índice. Textos (título, resumo, descrição) ficam em
 * traducoes.js, chaveados pelo `id`.
 *
 * Campos de mídia:
 *  - capa:    imagem leve (960px) usada como pôster e na prévia do índice
 *  - previa:  loop curto e mudo (~10s, 960px) para os destaques; null = usa a capa
 *  - completo: mídia original exibida no modal
 *
 * `repositorio: null` = código privado (o modal avisa); `site: null` = sem versão pública.
 * `artigo` (opcional) = endereço do artigo científico publicado sobre o projeto.
 * `estudo` (opcional) = exercício de aula: fica no bloco recolhido "Estudos e exercícios",
 *   fora da vitrine, para os projetos fortes não se diluírem no meio dos exercícios.
 *
 * @typedef {'front-end'|'back-end'|'full-stack'|'jogos'} Categoria
 * @typedef {{
 *   id: string,
 *   categoria: Categoria,
 *   tecnologias: string[],
 *   capa: string,
 *   previa: string|null,
 *   completo: { tipo: 'video'|'imagem', src: string },
 *   repositorio: string|null,
 *   site: string|null,
 *   artigo?: string,
 *   estudo?: boolean
 * }} Projeto
 */

/** @type {Projeto[]} */
export const projetos = [
    {
        id: 'cogni',
        categoria: 'full-stack',
        tecnologias: ['ESP32', 'Node.js', 'Express', 'PostgreSQL', 'OpenAI API', 'JavaScript', 'Godot'],
        capa: 'projetos/capas/cogni.webp',
        previa: 'projetos/previas/cogni.mp4',
        completo: { tipo: 'video', src: 'projetos/cogni.mp4' },
        repositorio: null,
        site: 'https://cogniapp.vercel.app/',
        artigo: 'https://eventos.unasp.edu.br/anais/sipic2026/1885835'
    },
    {
        id: 'newsdev',
        categoria: 'full-stack',
        tecnologias: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Supabase'],
        capa: 'projetos/capas/newsdev.webp',
        previa: 'projetos/previas/newsdev.mp4',
        completo: { tipo: 'video', src: 'projetos/newsdev.mp4' },
        repositorio: null,
        site: 'https://newsdev.com.br/'
    },
    {
        id: 'dawnroll',
        categoria: 'jogos',
        tecnologias: ['Three.js', 'TypeScript', 'Rapier', 'Vite', 'Supabase'],
        capa: 'projetos/capas/dawnroll.webp',
        previa: 'projetos/previas/dawnroll.mp4',
        completo: { tipo: 'video', src: 'projetos/dawnroll.mp4' },
        repositorio: null,
        site: 'https://dawnroll.vercel.app/'
    },
    {
        id: 'ringly',
        categoria: 'back-end',
        tecnologias: ['Node.js', 'TypeScript', 'React', 'npm'],
        capa: 'projetos/capas/ringly.webp',
        previa: 'projetos/previas/ringly.mp4',
        completo: { tipo: 'video', src: 'projetos/ringly.mp4' },
        repositorio: 'https://github.com/Nickdevcode/Ringly',
        site: 'https://ringlycc.vercel.app/'
    },
    {
        id: 'dustform',
        categoria: 'jogos',
        tecnologias: ['Three.js', 'GLSL', 'JavaScript', 'Vite', 'Claude API'],
        capa: 'projetos/capas/dustform.webp',
        previa: 'projetos/previas/dustform.mp4',
        completo: { tipo: 'video', src: 'projetos/dustform.mp4' },
        repositorio: 'https://github.com/Nickdevcode/dustform',
        site: 'https://dustformnd.vercel.app/'
    },
    {
        id: 'startech',
        categoria: 'full-stack',
        tecnologias: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'MySQL'],
        capa: 'projetos/capas/startech.webp',
        previa: 'projetos/previas/startech.mp4',
        completo: { tipo: 'video', src: 'projetos/Startech.mp4' },
        repositorio: 'https://github.com/Nickdevcode/StarTech',
        site: 'https://startechgg.vercel.app/'
    },
    {
        id: 'playshelf',
        // Sem link de propósito: o login é da época de estudo e não deve receber cadastro de visitante.
        categoria: 'full-stack',
        tecnologias: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'RAWG API'],
        capa: 'projetos/capas/playshelf.webp',
        previa: 'projetos/previas/playshelf.mp4',
        completo: { tipo: 'video', src: 'projetos/playshelf.mp4' },
        repositorio: null,
        site: null
    },
    {
        id: 'cashflow',
        estudo: true,
        // Era "full-stack", mas o repositório é só HTML/CSS/JS (sem servidor).
        categoria: 'front-end',
        tecnologias: ['HTML', 'CSS', 'JavaScript'],
        capa: 'projetos/capas/cashflow.webp',
        previa: 'projetos/previas/cashflow.mp4',
        completo: { tipo: 'video', src: 'projetos/Cashflow.mp4' },
        repositorio: 'https://github.com/Nickdevcode/CashFlow',
        site: 'https://cashflowxyz.vercel.app/'
    },
    {
        id: 'api-crud',
        estudo: true,
        categoria: 'back-end',
        tecnologias: ['Node.js', 'Express', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
        capa: 'projetos/capas/api-crud.webp',
        previa: 'projetos/previas/api-crud.mp4',
        completo: { tipo: 'video', src: 'projetos/API_CRUD_Ecormmece.mp4' },
        repositorio: 'https://github.com/Nickdevcode/API_CRUD',
        site: null
    },
    {
        id: 'impressora-elgin',
        estudo: true,
        categoria: 'back-end',
        tecnologias: ['Java'],
        capa: 'projetos/capas/impressora-elgin.webp',
        previa: null,
        completo: { tipo: 'imagem', src: 'projetos/impressora_elgin.jpg' },
        repositorio: 'https://github.com/Nickdevcode/ImpressoraNF',
        site: null
    },
    {
        id: 'api-boas-vindas',
        estudo: true,
        categoria: 'back-end',
        tecnologias: ['Node.js', 'Express', 'JavaScript', 'HTML', 'CSS'],
        capa: 'projetos/capas/api-boas-vindas.webp',
        previa: 'projetos/previas/api-boas-vindas.mp4',
        completo: { tipo: 'video', src: 'projetos/API_EMAIL.mp4' },
        repositorio: 'https://github.com/Nickdevcode/APIwelcome',
        site: null
    },
    {
        id: 'noticias',
        estudo: true,
        categoria: 'front-end',
        tecnologias: ['HTML', 'CSS', 'JavaScript'],
        capa: 'projetos/capas/noticias.webp',
        previa: null,
        completo: { tipo: 'imagem', src: 'projetos/Noticias.jpeg' },
        repositorio: 'https://github.com/Nickdevcode/Noticias',
        site: 'https://noticias-nicolascarvalho22b.vercel.app/'
    },
    {
        id: 'login',
        estudo: true,
        categoria: 'front-end',
        tecnologias: ['HTML', 'CSS', 'JavaScript'],
        capa: 'projetos/capas/login.webp',
        previa: null,
        completo: { tipo: 'imagem', src: 'projetos/Login.jpeg' },
        repositorio: 'https://github.com/Nickdevcode/projeto-vertigo',
        site: 'https://vertigo-nicolas-carvalho12b.netlify.app/'
    },
    {
        id: 'feedback',
        estudo: true,
        categoria: 'front-end',
        tecnologias: ['HTML', 'CSS', 'JavaScript'],
        capa: 'projetos/capas/feedback.webp',
        previa: 'projetos/previas/feedback.mp4',
        completo: { tipo: 'video', src: 'projetos/Feedback.mp4' },
        repositorio: 'https://github.com/Nickdevcode/Feedback',
        site: 'https://feedback-nicolas-carvalho-12b-ti-tarde.vercel.app/'
    },
    {
        id: 'carros',
        estudo: true,
        categoria: 'front-end',
        tecnologias: ['HTML', 'CSS'],
        capa: 'projetos/capas/carros.webp',
        previa: 'projetos/previas/carros.mp4',
        completo: { tipo: 'video', src: 'projetos/Carros.mp4' },
        repositorio: 'https://github.com/Nickdevcode/Carros',
        site: 'https://carros-amber.vercel.app/'
    },
    {
        id: 'resultados',
        estudo: true,
        categoria: 'front-end',
        tecnologias: ['HTML', 'CSS'],
        capa: 'projetos/capas/resultados.webp',
        previa: null,
        completo: { tipo: 'imagem', src: 'projetos/Resultados.jpeg' },
        repositorio: 'https://github.com/Nickdevcode/Resultados',
        site: 'https://resultados-nicolascarvalho12b.vercel.app/'
    },
    {
        id: 'receita',
        estudo: true,
        categoria: 'front-end',
        tecnologias: ['HTML', 'CSS'],
        capa: 'projetos/capas/receita.webp',
        previa: 'projetos/previas/receita.mp4',
        completo: { tipo: 'video', src: 'projetos/Receita.mp4' },
        repositorio: 'https://github.com/Nickdevcode/Receita',
        site: 'https://receita-nicolas-carvalho-nascimento-12b.vercel.app/'
    },
    {
        id: 'links',
        estudo: true,
        categoria: 'front-end',
        tecnologias: ['HTML', 'CSS'],
        capa: 'projetos/capas/links.webp',
        previa: 'projetos/previas/links.mp4',
        completo: { tipo: 'video', src: 'projetos/Links.mp4' },
        repositorio: 'https://github.com/Nickdevcode/Meus-Links',
        site: 'https://links-nicolas-carvalho-12b-tarde.vercel.app/'
    }
];
