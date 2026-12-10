-- =============================================================
-- Essência Blog — conteúdo demonstrativo
-- Execute depois da migration. Pode ser executado mais de uma vez.
-- =============================================================

insert into public.categories (name, slug) values
  ('Tecnologia', 'tecnologia'),
  ('Design', 'design'),
  ('Criatividade', 'criatividade'),
  ('Desenvolvimento Web', 'desenvolvimento-web'),
  ('Produtividade', 'produtividade'),
  ('Inovação', 'inovacao')
on conflict (slug) do nothing;

-- -------------------------------------------------------------
-- 1. Tecnologia
-- -------------------------------------------------------------
insert into public.posts (title, slug, excerpt, content, cover_image_url, category_id, author_id, author_name, status, created_at, published_at)
values (
  'A tecnologia que desaparece: por que as melhores ferramentas são invisíveis',
  'a-tecnologia-que-desaparece',
  'As ferramentas que mais transformam a nossa rotina são justamente as que deixamos de perceber. Entender esse movimento muda a forma como projetamos produtos digitais.',
  $html$
<p>Ninguém acorda de manhã pensando na rede elétrica. Ela simplesmente está lá quando o interruptor é acionado. Essa é, talvez, a maior conquista que uma tecnologia pode alcançar: tornar-se tão confiável que deixa de ser notada.</p>
<p>O cientista Mark Weiser, ainda no início dos anos 1990, chamou isso de <strong>computação ubíqua</strong>. A ideia era simples e ousada ao mesmo tempo: os computadores deveriam se dissolver no ambiente, servindo às pessoas sem exigir atenção constante. Três décadas depois, estamos mais perto disso do que nunca — e, paradoxalmente, mais distraídos do que nunca.</p>
<h2>Presença sem ruído</h2>
<p>Pense no pagamento por aproximação. Há poucos anos, pagar uma conta envolvia contar notas, esperar troco, assinar comprovantes. Hoje, o gesto dura menos de um segundo. A tecnologia por trás é complexa — criptografia, tokenização, comunicação de campo próximo —, mas nada disso aparece para quem está na fila da padaria.</p>
<p>O mesmo vale para a sincronização de arquivos, as atualizações automáticas de sistema e a correção ortográfica. Quando funcionam bem, ninguém comenta. Quando falham, todos percebem.</p>
<blockquote><p>As tecnologias mais profundas são aquelas que desaparecem. Elas se entrelaçam no tecido da vida cotidiana até se tornarem indistinguíveis dela.</p></blockquote>
<h2>O custo da atenção</h2>
<p>O oposto da tecnologia invisível é a tecnologia que disputa cada segundo do nosso foco. Notificações em excesso, interfaces que mudam de lugar a cada atualização, fluxos que pedem confirmação para tudo. Cada uma dessas fricções parece pequena, mas somadas elas consomem algo valioso: a nossa capacidade de pensar com calma.</p>
<p>Para quem projeta produtos digitais, isso leva a uma pergunta incômoda: <em>o meu produto está ajudando a pessoa a terminar uma tarefa ou está tentando mantê-la ali dentro?</em></p>
<h2>Princípios para construir algo que some</h2>
<ul>
<li><strong>Padrões previsíveis:</strong> elementos que se comportam sempre da mesma forma reduzem o esforço mental.</li>
<li><strong>Automação com transparência:</strong> automatize o que é repetitivo, mas deixe claro o que foi feito e como desfazer.</li>
<li><strong>Silêncio por padrão:</strong> notifique apenas quando houver algo que realmente dependa da pessoa.</li>
<li><strong>Desempenho como recurso:</strong> uma interface que responde em milissegundos parece mais simples do que uma que faz o usuário esperar.</li>
</ul>
<h2>O futuro é discreto</h2>
<p>Assistentes que entendem contexto, sensores que ajustam a iluminação de um ambiente, sistemas que antecipam uma necessidade antes de ela virar problema. A próxima geração de produtos não será lembrada pelas telas que exibe, mas pelas tarefas que eliminou da nossa lista.</p>
<p>No fim, o elogio mais sincero que uma ferramenta pode receber é o silêncio de quem a usa todos os dias sem precisar pensar nela.</p>
$html$,
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80',
  (select id from public.categories where slug = 'tecnologia'),
  null,
  'Marina Albuquerque',
  'published',
  now() - interval '2 days',
  now() - interval '2 days'
)
on conflict (slug) do nothing;

-- -------------------------------------------------------------
-- 2. Design
-- -------------------------------------------------------------
insert into public.posts (title, slug, excerpt, content, cover_image_url, category_id, author_id, author_name, status, created_at, published_at)
values (
  'Espaço em branco não é espaço vazio',
  'espaco-em-branco-nao-e-espaco-vazio',
  'O respiro entre os elementos é uma das decisões mais importantes de uma interface. Quando bem usado, ele organiza, hierarquiza e transmite sofisticação sem dizer uma palavra.',
  $html$
<p>Quem começa a estudar design costuma ter uma reação parecida diante de uma página com muitas margens: <em>dá para colocar mais coisa aqui</em>. É um impulso compreensível. Espaço parece desperdício. Mas, em um bom layout, o espaço em branco trabalha tanto quanto qualquer texto ou imagem.</p>
<h2>O que o espaço comunica</h2>
<p>O espaço em branco — ou espaço negativo — é a área entre os elementos de uma composição. Ele não precisa ser branco: pode ser preto, cinza ou até uma textura sutil. O que importa é a sua função.</p>
<ul>
<li><strong>Agrupamento:</strong> elementos próximos são percebidos como relacionados. Elementos distantes, como independentes.</li>
<li><strong>Hierarquia:</strong> um título cercado de espaço ganha importância sem precisar ser maior ou mais colorido.</li>
<li><strong>Ritmo:</strong> intervalos consistentes criam uma cadência de leitura agradável, quase musical.</li>
<li><strong>Percepção de valor:</strong> marcas de luxo usam espaço generoso porque ele sugere calma, confiança e cuidado.</li>
</ul>
<h2>Micro e macro</h2>
<p>Vale separar duas escalas. O <strong>macroespaço</strong> é o que existe entre grandes blocos: seções de uma página, colunas, margens externas. O <strong>microespaço</strong> está nos detalhes: entrelinha, espaçamento entre letras, distância entre um ícone e seu rótulo.</p>
<p>Um site pode ter seções bem distribuídas e, ainda assim, parecer apertado se a entrelinha do texto for curta demais. Da mesma forma, uma tipografia impecável perde força se estiver espremida entre um cabeçalho e um rodapé sem respiro.</p>
<blockquote><p>O design não está apenas no que você coloca na página, mas também no que você decide deixar de fora.</p></blockquote>
<h2>Uma escala para não decidir no improviso</h2>
<p>Uma das práticas mais eficazes é adotar uma escala fixa de espaçamentos, geralmente baseada em múltiplos de 4 ou 8 pixels: 4, 8, 12, 16, 24, 32, 48, 64, 96. Com ela, as decisões deixam de ser arbitrárias e o layout ganha uma coerência que o usuário sente, mesmo sem saber explicar.</p>
<ol>
<li>Defina a escala antes de desenhar as primeiras telas.</li>
<li>Use os valores menores dentro de componentes e os maiores entre seções.</li>
<li>Revise cada exceção: se um valor fora da escala parece necessário, talvez o problema esteja em outro lugar.</li>
</ol>
<h2>Menos, mas melhor</h2>
<p>Dieter Rams resumiu boa parte da sua filosofia em três palavras: <em>menos, mas melhor</em>. O espaço em branco é a tradução visual mais direta dessa ideia. Ele obriga a escolher o que realmente importa e dá a esse conteúdo a atenção que merece.</p>
<p>Na próxima vez que a vontade de preencher uma área vazia aparecer, vale a pergunta: esse elemento vai ajudar a pessoa a entender melhor a página ou só vai disputar a atenção dela?</p>
$html$,
  'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1800&q=80',
  (select id from public.categories where slug = 'design'),
  null,
  'Rafael Tavares',
  'published',
  now() - interval '5 days',
  now() - interval '5 days'
)
on conflict (slug) do nothing;

-- -------------------------------------------------------------
-- 3. Criatividade
-- -------------------------------------------------------------
insert into public.posts (title, slug, excerpt, content, cover_image_url, category_id, author_id, author_name, status, created_at, published_at)
values (
  'Criatividade é um hábito, não um raio de inspiração',
  'criatividade-e-um-habito',
  'A imagem do gênio iluminado por uma ideia súbita é sedutora, mas pouco útil. Na prática, a criatividade nasce de rotina, repertório e coragem para produzir coisas imperfeitas.',
  $html$
<p>Existe uma cena que o cinema adora repetir: o artista encara a tela em branco, a câmera se aproxima, uma música cresce e, de repente, a ideia surge completa. É uma bela narrativa. Também é, na maior parte das vezes, mentira.</p>
<p>Quem trabalha com criação todos os dias sabe que boas ideias raramente chegam prontas. Elas são montadas aos poucos, a partir de referências, tentativas frustradas e pequenas descobertas que só aparecem porque alguém continuou trabalhando.</p>
<h2>Repertório é matéria-prima</h2>
<p>Nenhuma ideia surge do nada. A criatividade é, em grande parte, a capacidade de combinar elementos conhecidos de um jeito novo. Por isso, quanto mais variado o repertório, mais combinações possíveis.</p>
<ul>
<li>Leia fora da sua área de atuação.</li>
<li>Observe como outras profissões resolvem problemas parecidos com os seus.</li>
<li>Guarde referências em um lugar fácil de consultar — um caderno, uma pasta, um quadro de imagens.</li>
<li>Converse com pessoas que pensam diferente de você.</li>
</ul>
<h2>A quantidade gera qualidade</h2>
<p>Há uma história conhecida sobre uma turma de cerâmica dividida em dois grupos. Um seria avaliado pela quantidade de peças produzidas; o outro, por uma única peça perfeita. No fim do semestre, as melhores peças vieram do grupo da quantidade. Enquanto um grupo teorizava sobre a perfeição, o outro aprendia com cada erro.</p>
<blockquote><p>Inspiração existe, mas ela precisa te encontrar trabalhando.</p></blockquote>
<h2>Rotinas que abrem espaço</h2>
<p>Criar um hábito criativo não significa ter horas livres todos os dias. Significa proteger pequenos intervalos e usá-los com intenção.</p>
<ol>
<li><strong>Escolha um horário fixo.</strong> Vinte minutos no mesmo momento do dia valem mais do que três horas esporádicas.</li>
<li><strong>Comece pequeno.</strong> Um esboço, um parágrafo, uma variação de cor. O objetivo é começar, não terminar.</li>
<li><strong>Separe criar de julgar.</strong> Primeiro produza; avalie depois. Misturar as duas etapas trava o processo.</li>
<li><strong>Registre o caminho.</strong> Versões antigas mostram evolução e evitam que boas ideias se percam.</li>
</ol>
<h2>Permissão para errar</h2>
<p>O maior inimigo da criatividade não é a falta de talento, e sim o medo de fazer algo ruim. Quando cada tentativa precisa ser brilhante, nenhuma tentativa acontece. Aceitar rascunhos imperfeitos é o que permite chegar, eventualmente, a algo que vale a pena mostrar.</p>
<p>Criatividade, no fim, é menos sobre talento e mais sobre presença: aparecer, tentar, observar e tentar de novo.</p>
$html$,
  'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1800&q=80',
  (select id from public.categories where slug = 'criatividade'),
  null,
  'Júlia Menezes',
  'published',
  now() - interval '9 days',
  now() - interval '9 days'
)
on conflict (slug) do nothing;

-- -------------------------------------------------------------
-- 4. Desenvolvimento Web
-- -------------------------------------------------------------
insert into public.posts (title, slug, excerpt, content, cover_image_url, category_id, author_id, author_name, status, created_at, published_at)
values (
  'Performance é experiência: o que realmente importa na velocidade de um site',
  'performance-e-experiencia',
  'Um site rápido não é apenas um detalhe técnico. É respeito pelo tempo de quem acessa. Veja as métricas que importam e as práticas que fazem diferença de verdade.',
  $html$
<p>Todo mundo já desistiu de um site porque ele demorou demais para carregar. Pesquisas de mercado mostram, ano após ano, que cada segundo extra de espera reduz conversões, aumenta o abandono e prejudica a percepção da marca. Ainda assim, performance costuma ser tratada como uma tarefa para o fim do projeto.</p>
<h2>As métricas que contam a história</h2>
<p>O Google consolidou um conjunto de indicadores chamado <strong>Core Web Vitals</strong>, que tenta medir a experiência real de quem acessa uma página:</p>
<ul>
<li><strong>LCP (Largest Contentful Paint):</strong> quanto tempo o maior elemento visível leva para aparecer. O ideal é ficar abaixo de 2,5 segundos.</li>
<li><strong>INP (Interaction to Next Paint):</strong> quão rápido a página responde a cliques e toques. Abaixo de 200 milissegundos é considerado bom.</li>
<li><strong>CLS (Cumulative Layout Shift):</strong> o quanto o layout "pula" durante o carregamento. Quanto mais próximo de zero, melhor.</li>
</ul>
<h2>Imagens: o maior peso da página</h2>
<p>Na maioria dos sites, as imagens representam a maior parte dos bytes transferidos. Algumas práticas simples resolvem boa parte do problema:</p>
<ol>
<li>Use formatos modernos, como <strong>AVIF</strong> e <strong>WebP</strong>.</li>
<li>Entregue tamanhos diferentes para cada tela com <code>srcset</code> e <code>sizes</code>.</li>
<li>Carregue com prioridade apenas a imagem principal; as demais podem usar <em>lazy loading</em>.</li>
<li>Sempre declare largura e altura para evitar saltos de layout.</li>
</ol>
<p>Frameworks como o Next.js automatizam boa parte desse trabalho com componentes de imagem otimizados, mas entender o porquê de cada técnica ajuda a tomar decisões melhores.</p>
<h2>Renderize no lugar certo</h2>
<p>Nem tudo precisa ser processado no navegador. Conteúdos que mudam pouco, como artigos de blog, podem ser gerados no servidor e armazenados em cache. Assim, o visitante recebe HTML pronto, e o JavaScript fica reservado para o que realmente é interativo.</p>
<blockquote><p>O código mais rápido é aquele que nunca precisa ser enviado ao navegador.</p></blockquote>
<h2>Fontes, scripts e o resto</h2>
<p>Fontes personalizadas devem ser carregadas com <code>font-display: swap</code> e, de preferência, hospedadas junto do próprio site. Scripts de terceiros — analytics, chats, pixels de marketing — merecem uma auditoria periódica: cada um deles tem custo, e muitos continuam carregando muito depois de deixarem de ser úteis.</p>
<h2>Meça com dados reais</h2>
<p>Ferramentas de laboratório, como o Lighthouse, são ótimas para diagnóstico. Mas o que importa é a experiência de quem usa o site em um celular intermediário, com conexão instável. Acompanhar dados de campo revela problemas que nenhum computador potente de desenvolvimento vai mostrar.</p>
<p>Performance não é um projeto com data para terminar. É um hábito de time — e um dos sinais mais claros de cuidado com quem está do outro lado da tela.</p>
$html$,
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1800&q=80',
  (select id from public.categories where slug = 'desenvolvimento-web'),
  null,
  'Marina Albuquerque',
  'published',
  now() - interval '13 days',
  now() - interval '13 days'
)
on conflict (slug) do nothing;

-- -------------------------------------------------------------
-- 5. Produtividade
-- -------------------------------------------------------------
insert into public.posts (title, slug, excerpt, content, cover_image_url, category_id, author_id, author_name, status, created_at, published_at)
values (
  'Trabalho profundo em um mundo de notificações',
  'trabalho-profundo-em-um-mundo-de-notificacoes',
  'Concentração virou um recurso raro. Pequenas mudanças de ambiente e de rotina podem devolver horas de foco real à sua semana — sem precisar de aplicativos milagrosos.',
  $html$
<p>Abra o computador, responda a uma mensagem, confira um e-mail, volte para o documento, veja uma notificação, retome o documento. Quando a manhã termina, a sensação é de ter trabalhado muito. O resultado, porém, costuma ser modesto.</p>
<p>O professor Cal Newport chama de <strong>trabalho profundo</strong> as atividades realizadas em estado de concentração total, sem distrações, que levam nossas capacidades ao limite. É nesse estado que aprendemos coisas difíceis e produzimos o que tem mais valor.</p>
<h2>O custo invisível da troca de contexto</h2>
<p>Cada vez que interrompemos uma tarefa para olhar outra coisa, parte da nossa atenção continua presa à atividade anterior. Pesquisadores chamam isso de <em>resíduo de atenção</em>. Na prática, significa que uma "olhadinha rápida" no celular pode custar vários minutos de foco.</p>
<h2>Estratégias que funcionam</h2>
<ul>
<li><strong>Blocos de foco na agenda:</strong> reserve períodos de 60 a 90 minutos e trate-os como reuniões inadiáveis.</li>
<li><strong>Notificações em lote:</strong> confira mensagens em horários definidos, em vez de reagir a cada alerta.</li>
<li><strong>Ambiente preparado:</strong> deixe aberto apenas o que é necessário para a tarefa da vez.</li>
<li><strong>Um objetivo por sessão:</strong> antes de começar, escreva em uma frase o que pretende concluir.</li>
</ul>
<blockquote><p>Não é a falta de tempo que nos impede de fazer o que importa, e sim a fragmentação dele.</p></blockquote>
<h2>Ritual de início e de encerramento</h2>
<p>Rituais simples ajudam o cérebro a entrar e sair do modo de foco. Pode ser preparar um café, colocar uma playlist específica ou revisar as anotações do dia anterior. No fim do expediente, um encerramento consciente — revisar o que foi feito e anotar os próximos passos — evita que o trabalho invada o descanso.</p>
<h2>Descanso também é produtividade</h2>
<p>A capacidade de concentração é limitada. Mesmo pessoas muito disciplinadas raramente conseguem mais de quatro horas diárias de trabalho realmente profundo. Respeitar esse limite, com pausas reais e noites bem dormidas, é parte da estratégia, não uma falha dela.</p>
<ol>
<li>Faça pausas curtas longe das telas.</li>
<li>Caminhe, alongue-se ou apenas olhe pela janela.</li>
<li>Evite substituir o descanso por outra forma de consumo de conteúdo.</li>
</ol>
<p>Produtividade, no fim das contas, não é fazer mais coisas. É fazer as coisas certas com a atenção que elas merecem.</p>
$html$,
  'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1800&q=80',
  (select id from public.categories where slug = 'produtividade'),
  null,
  'Rafael Tavares',
  'published',
  now() - interval '18 days',
  now() - interval '18 days'
)
on conflict (slug) do nothing;

-- -------------------------------------------------------------
-- 6. Inovação
-- -------------------------------------------------------------
insert into public.posts (title, slug, excerpt, content, cover_image_url, category_id, author_id, author_name, status, created_at, published_at)
values (
  'Inovar é fazer perguntas melhores',
  'inovar-e-fazer-perguntas-melhores',
  'Grandes avanços raramente começam com uma resposta genial. Começam com alguém disposto a questionar o óbvio e a observar problemas que todos já tinham aprendido a ignorar.',
  $html$
<p>Quando se fala em inovação, a imagem mais comum é a de um laboratório cheio de equipamentos ou de uma startup com uma tecnologia revolucionária. Mas muitas das mudanças mais relevantes das últimas décadas nasceram de algo bem mais simples: uma pergunta que ninguém tinha feito do jeito certo.</p>
<h2>Do "como fazer" ao "por que fazemos assim"</h2>
<p>Organizações costumam ser muito boas em otimizar processos existentes. Fazer o mesmo, só que mais rápido ou mais barato. Inovar exige um passo anterior: questionar se aquele processo ainda faz sentido.</p>
<ul>
<li>Por que o cliente precisa preencher este formulário?</li>
<li>Por que esta etapa depende de aprovação manual?</li>
<li>Por que aceitamos que esse problema "sempre foi assim"?</li>
</ul>
<h2>Observar antes de propor</h2>
<p>Algumas das melhores soluções surgem da observação atenta do comportamento real das pessoas. Os chamados <em>workarounds</em> — atalhos improvisados que os usuários criam para contornar limitações — são pistas valiosas. Um post-it colado no monitor, uma planilha paralela, um grupo de mensagens criado para resolver o que o sistema oficial não resolve.</p>
<blockquote><p>Se eu tivesse uma hora para resolver um problema, passaria cinquenta e cinco minutos pensando no problema e cinco minutos pensando na solução.</p></blockquote>
<h2>Experimentar barato, aprender rápido</h2>
<p>Inovação não precisa começar com grandes investimentos. Protótipos simples, testes com poucos usuários e pilotos de curta duração permitem validar hipóteses antes de comprometer recursos.</p>
<ol>
<li><strong>Formule uma hipótese clara:</strong> "acreditamos que X vai resolver Y para Z".</li>
<li><strong>Defina como medir:</strong> o que precisa acontecer para considerar o teste um sucesso?</li>
<li><strong>Teste com o mínimo necessário:</strong> um protótipo em papel pode responder mais perguntas do que imaginamos.</li>
<li><strong>Decida com base no aprendizado:</strong> avançar, ajustar ou abandonar são resultados igualmente válidos.</li>
</ol>
<h2>Cultura antes de ferramenta</h2>
<p>Nenhuma metodologia funciona em um ambiente onde errar é punido. Equipes inovadoras compartilham uma característica: segurança para propor ideias incompletas, discordar com respeito e admitir quando algo não deu certo.</p>
<p>No fim, inovar é menos sobre tecnologia e mais sobre curiosidade organizada. É manter viva a disposição de olhar para o cotidiano e perguntar, com honestidade: <em>e se houvesse um jeito melhor?</em></p>
$html$,
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80',
  (select id from public.categories where slug = 'inovacao'),
  null,
  'Júlia Menezes',
  'published',
  now() - interval '24 days',
  now() - interval '24 days'
)
on conflict (slug) do nothing;
