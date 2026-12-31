// Banco de exercícios, fontes, perguntas da entrevista e regras que montam a ficha.
// eq: equipamento de cada variação. nv: nível mínimo (0 iniciante, 1 com prática, 2 avançado).
// sec: músculos secundários (contam meia série). ev: A comparou ganho de músculo; B mediu ativação muscular; C sem comparação direta.
// Vídeo vazio: o app abre a busca do YouTube com o nome do exercício.
const EXS=[
{id:"supino",name:"Supino na máquina",g:"Peito",reg:"Peito inteiro e parte de cima",eq:["maquina", "maquina"],nv:[0, 0],sec:["Tríceps", "Ombro"],ev:"A",fonte:"maquina",pq:"Máquina e peso livre dão ganho de músculo parecido. A variação inclinada dá mais ênfase à parte de cima do peito.",
 v:[["Reto", "e-F32H5SF6E"], ["Inclinado articulado", "Q9wHSxunDlU"]],d:["Ajuste o banco para a pegada ficar na linha do peito.", "Mantenha as costas e os ombros apoiados no encosto."],e:"Descolar as costas para empurrar mais peso."},
{id:"suph",name:"Supino com halteres",g:"Peito",reg:"Peito inteiro e parte de cima",eq:["halter", "halter"],nv:[0,0],sec:["Tríceps", "Ombro"],ev:"A",fonte:"inclinado",pq:"O supino inclinado engrossou mais a parte de cima do peito em estudo de 8 semanas. O reto cobre bem o resto.",
 v:[["Reto", "Spbmm66NsuY"], ["Inclinado", "G-i3jMIbDmo"]],d:["Desça os halteres até a linha do peito, com os cotovelos a uns 45° do tronco.", "Junte as escápulas no banco antes de começar."],e:"Bater os halteres no alto ou deixar os punhos dobrarem."},
{id:"supb",name:"Supino com barra",g:"Peito",reg:"Peito inteiro e parte de cima",eq:["barra", "barra"],nv:[2, 2],sec:["Tríceps", "Ombro"],ev:"A",fonte:"inclinado",pq:"Permite carga alta e progressão fácil. O inclinado favorece a parte de cima do peito.",
 v:[["Reto", ""], ["Inclinado", "E4kHll79yHE"]],d:["Pés firmes no chão e escápulas juntas.", "Encoste a barra de leve no peito e suba."],e:"Fazer série pesada sem travas de segurança ou alguém por perto."},
{id:"flexao",name:"Flexão de braços",g:"Peito",reg:"Peito inteiro",eq:["corpo", "corpo"],nv:[1, 0],sec:["Tríceps", "Ombro"],ev:"C",fonte:"acsm",pq:"O ACSM reconhece que treinar com o peso do corpo também traz resultado.",
 v:[["No chão", ""], ["Com joelhos apoiados", ""]],d:["Mantenha o corpo reto da cabeça ao apoio.", "Desça até o peito quase tocar o chão."],e:"Deixar o quadril cair."},
{id:"crossover",name:"Crossover na polia",g:"Peito",reg:"Meio e parte de baixo do peito",eq:["polia", "polia"],nv:[0, 0],sec:[],ev:"C",fonte:"",pq:"Isola o peito sem cansar o tríceps. Bom complemento do supino.",
 v:[["Polia alta", "E3aha5zhlc0"], ["Polia baixa", "QUcXXwxa6hE"]],d:["Deixe os cotovelos levemente dobrados o tempo todo.", "Junte as mãos à frente do corpo e volte devagar."],e:"Transformar o movimento em um supino, dobrando demais os braços."},
{id:"peck",name:"Peck deck (voador)",g:"Peito",reg:"Meio do peito ou posterior de ombro",eq:["maquina", "maquina"],nv:[0, 0],sec:[],ev:"C",fonte:"",pq:"Movimento guiado, fácil de aprender e de levar perto do limite com segurança.",
 v:[["Peito", "Pf4zwrfJ5bg"], ["Invertido, para posterior de ombro", "5-HhI9yCuUo"]],d:["Ajuste o banco para as mãos ficarem na altura do peito.", "Pare de abrir antes de sentir o ombro repuxar."],e:"Bater os braços da máquina e perder o controle na volta."},
{id:"puxada",name:"Puxada alta",g:"Costas",reg:"Dorsal",eq:["maquina", "maquina"],nv:[0, 0],sec:["Bíceps"],ev:"B",fonte:"puxada",pq:"A pegada muda pouco o trabalho do dorsal. Use a que for confortável para o ombro.",
 v:[["Pegada aberta", "BOW9my4J_ek"], ["Triângulo", "uAnrJBnxrZ0"]],d:["Puxe até perto do peito, nunca atrás da nuca.", "Comece o movimento baixando os ombros."],e:"Jogar o tronco para trás a cada repetição."},
{id:"barraf",name:"Barra fixa",g:"Costas",reg:"Dorsal",eq:["barrafixa", "barrafixa"],nv:[3,3],sec:["Bíceps"],ev:"B",fonte:"costas",pq:"Mesmo padrão da puxada, com o peso do corpo. Ótima quando você já consegue 5 ou mais repetições.",
 v:[["Pegada aberta", ""], ["Pegada supinada", ""]],d:["Comece baixando os ombros, depois puxe.", "Suba até o queixo passar da barra e desça até esticar."],e:"Balançar o corpo para ganhar impulso."},
{id:"remada",name:"Remada baixa",g:"Costas",reg:"Meio das costas",eq:["polia", "polia"],nv:[0, 0],sec:["Bíceps"],ev:"B",fonte:"remada",pq:"Entre os exercícios comparados, foi o que mais ativou o meio das costas.",
 v:[["Triângulo", "2YebbYuuBJQ"], ["Pegada aberta", "1mG1G5sav1E"]],d:["Mantenha a coluna reta e o peito aberto.", "Puxe com os cotovelos, sem balançar o tronco."],e:"Arredondar a coluna quando os braços esticam."},
{id:"remcurv",name:"Remada curvada",g:"Costas",reg:"Costas inteiras",eq:["barra", "halter"],nv:[2, 1],sec:["Bíceps", "Posterior"],ev:"B",fonte:"costas",pq:"Em teste do ACE, foi o exercício que mais ativou as costas no conjunto.",
 v:[["Com barra", ""], ["Com halteres", "aEk2KG_DmOk"]],d:["Incline o tronco com a coluna reta e os joelhos soltos.", "Puxe em direção ao umbigo."],e:"Arredondar a lombar ou subir o tronco a cada repetição."},
{id:"serrote",name:"Remada com halter",g:"Costas",reg:"Dorsal e meio das costas",eq:["halter", "halter"],nv:[0, 0],sec:["Bíceps"],ev:"C",fonte:"",pq:"Um lado por vez, com a lombar apoiada. Boa opção quando a remada curvada incomoda.",
 v:[["Serrote no banco", "LhLDYH-ExbE"], ["Apoiado no banco inclinado", "EzlZRKPVsag"]],d:["Leve o cotovelo para trás, perto do corpo.", "Estique bem o braço embaixo."],e:"Girar o tronco para puxar mais peso."},
{id:"pulldown",name:"Pulldown na polia",g:"Costas",reg:"Dorsal",eq:["polia", "polia"],nv:[1, 1],sec:[],ev:"C",fonte:"",pq:"Trabalha o dorsal sem depender do bíceps.",
 v:[["Corda", ""], ["Barra reta", ""]],d:["Braços quase esticados do começo ao fim.", "Leve as mãos até as coxas, sentindo as costas."],e:"Dobrar os cotovelos e virar um tríceps."},
{id:"desenv",name:"Desenvolvimento na máquina",g:"Ombro",reg:"Parte da frente e do meio",eq:["maquina", "maquina"],nv:[0, 0],sec:["Tríceps"],ev:"A",fonte:"maquina",pq:"Máquina e peso livre dão ganho de músculo parecido, e a máquina exige menos equilíbrio.",
 v:[["Pegada neutra", "2MrbRJN4CuU"], ["Pegada aberta", "JzicyWYUw0c"]],d:["Comece com as mãos na altura das orelhas.", "Suba sem tirar a lombar do encosto."],e:"Travar os cotovelos com força no alto."},
{id:"desh",name:"Desenvolvimento com halteres",g:"Ombro",reg:"Parte da frente e do meio",eq:["halter", "halter"],nv:[0,1],sec:["Tríceps"],ev:"A",fonte:"maquina",pq:"Mesmo resultado da máquina, com mais trabalho de estabilização.",
 v:[["Sentado", "pirav4NJIts"], ["Em pé", ""]],d:["Comece com os halteres na altura das orelhas.", "Contraia o abdômen para proteger a lombar."],e:"Arquear as costas para terminar a subida."},
{id:"lateral",name:"Elevação lateral na polia",g:"Ombro",reg:"Parte do meio",eq:["polia", "polia"],nv:[1, 1],sec:[],ev:"A",fonte:"lateral",pq:"Estudo de 2025 comparou polia e halter: os dois aumentaram o ombro de forma parecida.",
 v:[["Unilateral", "lKY3r_a5XcQ"], ["Cabo por trás do corpo", "P-3v8ieYCSc"]],d:["Suba o braço só até a altura do ombro.", "Use pouca carga e desça controlando."],e:"Encolher os ombros ou dar impulso com o corpo."},
{id:"lath",name:"Elevação lateral com halteres",g:"Ombro",reg:"Parte do meio",eq:["halter", "halter"],nv:[0, 0],sec:[],ev:"A",fonte:"lateral",pq:"Estudo de 2025 comparou halter e polia: os dois aumentaram o ombro de forma parecida.",
 v:[["Em pé", "89K5H0Vvhnw"], ["Sentado", ""]],d:["Suba até a altura do ombro, com o cotovelo levemente dobrado.", "Desça devagar."],e:"Encolher os ombros ou balançar o corpo."},
{id:"posth",name:"Crucifixo inverso com halteres",g:"Ombro",reg:"Parte de trás",eq:["halter", "halter"],nv:[1, 1],sec:["Costas"],ev:"C",fonte:"",pq:"Equilibra o ombro de quem faz muito supino.",
 v:[["Tronco curvado", "USIPpF1l0ec"], ["Apoiado no banco inclinado", ""]],d:["Abra os braços para os lados, com os cotovelos levemente dobrados.", "Use carga leve."],e:"Puxar com as costas e transformar em remada."},
{id:"triceps",name:"Tríceps na polia",g:"Tríceps",reg:"Cabeças lateral e medial",eq:["polia", "polia"],nv:[0, 0],sec:[],ev:"A",fonte:"frances",pq:"Funciona, mas cresceu menos do que o tríceps com o braço acima da cabeça.",
 v:[["Corda", "7le1JRUUagM"], ["Barra reta", "Npv_xl76XWM"]],d:["Cotovelos parados ao lado do corpo.", "Estenda até o fim e volte sem deixar o peso puxar."],e:"Abrir os cotovelos e empurrar com o peso do corpo."},
{id:"frances",name:"Tríceps francês",g:"Tríceps",reg:"Tríceps inteiro, com ênfase na cabeça longa",eq:["polia", "halter"],nv:[1,0],sec:[],ev:"A",fonte:"frances",pq:"Com o braço acima da cabeça, o tríceps cresceu cerca de 1,4 vez o que cresceu no tríceps polia, em 12 semanas.",
 v:[["Na polia, com corda", "SCt6eS9x_DQ"], ["Com halter", "ZFCydwcePfU"]],d:["Braço ao lado da cabeça, cotovelo apontado para cima.", "Dobre bem o cotovelo antes de esticar."],e:"Abrir os cotovelos ou arquear a lombar."},
{id:"scott",name:"Rosca Scott na máquina",g:"Bíceps",reg:"Parte de baixo do bíceps",eq:["maquina", "maquina"],nv:[0, 0],sec:[],ev:"A",fonte:"biceps",pq:"Aumentou mais a parte do bíceps perto do cotovelo.",
 v:[["Dois braços", "E61lSehwtjM"], ["Unilateral", "adbE0IgDFf8"]],d:["Apoie todo o braço na almofada.", "Desça devagar, sem travar o cotovelo com força."],e:"Descolar o cotovelo da almofada na subida."},
{id:"roscainc",name:"Rosca no banco inclinado",g:"Bíceps",reg:"Parte de cima do bíceps",eq:["halter", "halter"],nv:[1, 1],sec:[],ev:"A",fonte:"biceps",pq:"Aumentou mais a parte do bíceps perto do ombro. Combina bem com a rosca Scott.",
 v:[["Dois braços", "ioML_NZH16M"], ["Alternada", "mUEDnCGrNP4"]],d:["Deixe os braços caírem atrás da linha do corpo.", "Suba sem levar o cotovelo para a frente."],e:"Tirar as costas do banco."},
{id:"rosca",name:"Rosca na polia baixa",g:"Bíceps",reg:"Bíceps inteiro",eq:["polia", "polia"],nv:[0, 0],sec:[],ev:"B",fonte:"bayesian",pq:"Em estudo com polia, mudar a posição do braço não mudou o ganho de bíceps.",
 v:[["Unilateral em pé", "v2fdn9-olIA"], ["Deitado", "6HIC2n3BTqc"]],d:["Mantenha o cotovelo no mesmo lugar.", "Não use o balanço do corpo para subir."],e:"Levar o cotovelo para a frente."},
{id:"martelo",name:"Rosca martelo",g:"Bíceps",reg:"Braquial e antebraço",eq:["halter", "halter"],nv:[0, 0],sec:[],ev:"C",fonte:"",pq:"A pegada neutra divide o esforço com o braquial e o antebraço.",
 v:[["Em pé", ""], ["No banco inclinado", "GRVPkgASStk"]],d:["Palmas viradas uma para a outra.", "Cotovelos parados ao lado do corpo."],e:"Jogar o quadril para subir o peso."},
{id:"leg",name:"Leg press 45°",g:"Quadríceps",reg:"Quadríceps, com ênfase na parte de fora",eq:["maquina", "maquina"],nv:[0, 0],sec:["Glúteo"],ev:"A",fonte:"leg",pq:"Aumentou mais a parte de fora da coxa do que a cadeira extensora.",
 v:[["Duas pernas", "FeZ8D00iK5E"], ["Unilateral", "lyrGzfjVnBU"]],d:["Desça até onde o quadril não descola do banco.", "Empurre com o pé inteiro e não trave os joelhos."],e:"Juntar os joelhos ou descer tanto que a lombar sai do banco."},
{id:"hack",name:"Agachamento no hack",g:"Quadríceps",reg:"Quadríceps",eq:["maquina", "maquina"],nv:[1, 1],sec:["Glúteo"],ev:"C",fonte:"",pq:"Agachamento guiado: carga alta sem depender do equilíbrio.",
 v:[["Costas no encosto", "Whp712OHPl8"], ["Invertido", "IaJu0O-qTgc"]],d:["Joelhos na mesma direção das pontas dos pés.", "Desça só até onde mantém a coluna apoiada."],e:"Tirar os calcanhares da plataforma."},
{id:"agach",name:"Agachamento livre",g:"Quadríceps",reg:"Quadríceps",eq:["barra", "halter"],nv:[2, 0],sec:["Glúteo", "Adutores"],ev:"A",fonte:"agacha",pq:"Fez o glúteo crescer tanto quanto a elevação pélvica, e a coxa cresceu mais.",
 v:[["Com barra", "rM6SDUdl9fs"], ["Goblet, com halter", ""]],d:["Desça como se fosse sentar, com o peito aberto.", "Joelhos na direção dos pés."],e:"Descer mais do que consegue com a coluna firme."},
{id:"bulgaro",name:"Agachamento búlgaro",g:"Quadríceps",reg:"Quadríceps e glúteo",eq:["halter", "maquina"],nv:[1, 1],sec:["Glúteo", "Adutores"],ev:"C",fonte:"",pq:"Uma perna por vez: usa menos peso e corrige diferença entre os lados.",
 v:[["Com halteres", "MzjO0-M-wns"], ["No Smith", "46gelZUTHBY"]],d:["A força fica na perna da frente.", "Desça reto, até a coxa ficar quase paralela ao chão."],e:"Dar um passo curto demais e perder o equilíbrio."},
{id:"extensora",name:"Cadeira extensora",g:"Quadríceps",reg:"Reto femoral, no meio da coxa",eq:["maquina", "maquina"],nv:[0, 0],sec:[],ev:"A",fonte:"extensora",pq:"É o que mais aumenta o reto femoral, músculo que o agachamento quase não atinge.",
 v:[["Duas pernas", "pJZXbaF-MCM"], ["Unilateral", "SFydjG-LOPA"]],d:["Alinhe o joelho com o eixo da máquina.", "Suba até quase esticar e desça devagar."],e:"Chutar o peso com impulso."},
{id:"flexora",name:"Flexora",g:"Posterior",reg:"Posterior inteiro",eq:["maquina", "maquina"],nv:[0, 0],sec:[],ev:"A",fonte:"flexora",pq:"Sentado, o posterior cresceu 14%, contra 9% deitado, em 12 semanas.",
 v:[["Deitado (mesa)", "8Nat6GRiEoc"], ["Sentado (cadeira)", "_TDeIBSoKzk"]],d:["Alinhe o joelho com o eixo da máquina.", "Não levante o quadril para ajudar."],e:"Soltar o peso rápido na volta."},
{id:"stiff",name:"Stiff",g:"Posterior",reg:"Posterior, perto do quadril",eq:["barra", "halter"],nv:[1,0],sec:["Glúteo"],ev:"C",fonte:"",pq:"Treina o posterior alongado, dobrando o quadril. Completa a cadeira flexora.",
 v:[["Com barra", "BHfY5-jGNDA"], ["Com halteres", ""]],d:["Leve o quadril para trás, com os joelhos levemente dobrados.", "Desça até sentir alongar atrás da coxa."],e:"Arredondar as costas para chegar mais embaixo."},
{id:"romano",name:"Extensão no banco romano",g:"Posterior",reg:"Posterior, glúteo e lombar",eq:["maquina", "maquina"],nv:[1, 1],sec:["Glúteo"],ev:"C",fonte:"",pq:"Fortalece a parte de trás do corpo com pouca carga.",
 v:[["Sem peso", ""], ["Com anilha", ""]],d:["Apoie o quadril na almofada e dobre só nele.", "Suba até alinhar o corpo."],e:"Passar da linha do corpo, arqueando a lombar."},
{id:"pelvica",name:"Elevação pélvica",g:"Glúteo",reg:"Glúteo máximo",eq:["maquina", "maquina"],nv:[0, 0],sec:["Posterior"],ev:"A",fonte:"agacha",pq:"Empatou com o agachamento no crescimento do glúteo, cansando menos a coxa.",
 v:[["No Smith", "Ag4-jTlLYqM"], ["Na máquina", "CQebwTfJjas"]],d:["Suba até alinhar joelho, quadril e ombro.", "Contraia o glúteo no alto, sem arquear a lombar."],e:"Subir empurrando com a lombar."},
{id:"pelvb",name:"Elevação pélvica com barra",g:"Glúteo",reg:"Glúteo máximo",eq:["barra", "barra"],nv:[1, 1],sec:["Posterior"],ev:"A",fonte:"agacha",pq:"Empatou com o agachamento no crescimento do glúteo, cansando menos a coxa.",
 v:[["Duas pernas", "vvIc6wdDyTc"], ["Unilateral", "jqj_4t7fmz4"]],d:["Apoie a parte de baixo das escápulas no banco.", "Suba até alinhar joelho, quadril e ombro."],e:"Terminar o movimento com a lombar."},
{id:"coice",name:"Glúteo coice",g:"Glúteo",reg:"Glúteo máximo",eq:["polia", "maquina"],nv:[0, 0],sec:[],ev:"C",fonte:"",pq:"Isola o glúteo sem carregar a coluna.",
 v:[["Na polia", "KoGf9T179Vg"], ["Na máquina", ""]],d:["Leve a perna para trás sem mexer a lombar.", "Segure um segundo no fim."],e:"Subir a perna além do que o quadril permite."},
{id:"abdutora",name:"Cadeira abdutora",g:"Glúteo",reg:"Glúteo médio, na lateral do quadril",eq:["maquina", "maquina"],nv:[0, 0],sec:[],ev:"C",fonte:"agacha",pq:"Agachamento e elevação pélvica quase não aumentaram o glúteo médio. Este mira nele.",
 v:[["Tronco reto", "50qHGus1TZk"], ["Tronco inclinado", "FCOinIQvLnc"]],d:["Abra devagar e segure um segundo.", "Volte controlando, sem bater os pesos."],e:"Usar o impulso do tronco para abrir."},
{id:"panturrilha",name:"Panturrilha na máquina",g:"Panturrilha",reg:"Gastrocnêmio e sóleo",eq:["maquina", "maquina"],nv:[0, 0],sec:[],ev:"A",fonte:"panturrilha",pq:"Em pé, os gastrocnêmios cresceram de 9% a 12%. Sentado, quase nada.",
 v:[["Em pé", "qWHH0We_9r0"], ["Sentado", "VMF0WZZ_BTU"]],d:["Desça bem o calcanhar e suba o máximo que puder.", "Pare um segundo no alto."],e:"Fazer meio movimento, quicando embaixo."},
{id:"pantc",name:"Panturrilha com halter",g:"Panturrilha",reg:"Gastrocnêmio e sóleo",eq:["halter", "halter"],nv:[0, 0],sec:[],ev:"A",fonte:"panturrilha",pq:"Joelho esticado, como na versão que mais fez a panturrilha crescer.",
 v:[["Duas pernas", ""], ["Uma perna", ""]],d:["Use um degrau para o calcanhar descer bem.", "Joelho esticado."],e:"Fazer rápido, sem descer tudo."},
{id:"abd",name:"Abdominal na polia",g:"Abdômen",reg:"Reto abdominal",eq:["polia", "polia"],nv:[0, 0],sec:[],ev:"C",fonte:"",pq:"Permite aumentar a carga aos poucos, como em qualquer outro músculo.",
 v:[["Ajoelhado", "iqIDyRbXAMc"], ["Em pé", "Yddemo_KcUo"]],d:["Enrole o tronco, levando as costelas ao quadril.", "Os braços só seguram a corda."],e:"Puxar a corda com os braços."},
{id:"pernas",name:"Elevação de pernas",g:"Abdômen",reg:"Abdômen inteiro",eq:["barrafixa", "corpo"],nv:[3,0],sec:[],ev:"B",fonte:"abdomen",pq:"Pendurado, ficou entre os exercícios que mais ativaram o abdômen.",
 v:[["Pendurado na barra", ""], ["Deitado no chão", ""]],d:["Suba enrolando o quadril, não só as pernas.", "Desça devagar."],e:"Balançar ou descolar a lombar na versão deitada."},
{id:"crunch",name:"Abdominal no solo",g:"Abdômen",reg:"Reto abdominal",eq:["corpo", "corpo"],nv:[0, 0],sec:[],ev:"B",fonte:"abdomen2",pq:"O abdominal simples ativou o abdômen tão bem quanto vários aparelhos vendidos para isso.",
 v:[["Pés no chão", ""], ["Pernas no banco", ""]],d:["Tire só as escápulas do chão.", "Solte o ar enquanto sobe."],e:"Puxar a cabeça com as mãos."},
{id:"adutora",name:"Cadeira adutora",g:"Adutores",reg:"Parte interna da coxa",eq:["maquina", "maquina"],nv:[0, 0],sec:[],ev:"C",fonte:"",pq:"Trabalha direto a parte interna da coxa.",
 v:[["Tronco reto", ""], ["Tronco inclinado", ""]],d:["Feche devagar e segure um segundo.", "Abra só até onde for confortável."],e:"Começar com carga alta: o adutor lesiona fácil."}];
const FONTES={
maquina:['Haugen e colegas, 2023: máquinas e pesos livres','https://pmc.ncbi.nlm.nih.gov/articles/PMC10426227/'],
inclinado:['Estudo de 8 semanas com supino reto e inclinado','https://pmc.ncbi.nlm.nih.gov/articles/PMC7449336'],
acsm:['ACSM, diretriz de treino de força de 2026','https://acsm.org/resistance-training-guidelines-update-2026/'],
puxada:['Estudo da largura e tipo de pegada na puxada, 2010','https://pubmed.ncbi.nlm.nih.gov/20543740/'],
remada:['Ativação muscular em puxadas e remadas, 2004','https://pmc.ncbi.nlm.nih.gov/articles/PMC449729'],
costas:['ACE: qual o melhor exercício de costas, 2018','https://www.acefitness.org/continuing-education/certified/december-2018/7138/ace-sponsored-research-what-is-the-best-back-exercise'],
lateral:['Larsen e colegas, 2025: halter e polia na elevação lateral','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12277279/'],
frances:['Maeo e colegas, 2023: tríceps acima da cabeça','https://pubmed.ncbi.nlm.nih.gov/35819335/'],
biceps:['Rosca Scott e rosca inclinada, 2025','https://pubmed.ncbi.nlm.nih.gov/39809454/'],
bayesian:['Posição do ombro na rosca com polia, 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC11906226/'],
leg:['Leg press e cadeira extensora, 2024 (resumo)','https://barbend.com/best-leg-exercise-for-quad-sweep'],
extensora:['Agachamento e cadeira extensora (resumo)','https://www.strengthlog.com/?p=11703'],
agacha:['Plotkin e colegas, 2023: agachamento e elevação pélvica','https://pmc.ncbi.nlm.nih.gov/articles/PMC10593473/'],
flexora:['Maeo e colegas, 2021: flexora sentada e deitada','https://pmc.ncbi.nlm.nih.gov/articles/PMC7969179'],
panturrilha:['Kinoshita e colegas, 2023: panturrilha em pé e sentada','https://pmc.ncbi.nlm.nih.gov/articles/PMC10753835'],
abdomen:['Ativação em exercícios de abdômen, 2006','https://pubmed.ncbi.nlm.nih.gov/16649890/'],
abdomen2:['Aparelhos de abdômen e abdominal comum, 2006','https://pubmed.ncbi.nlm.nih.gov/16494072/'],
volume:['Pelland e colegas: séries por semana','https://sportrxiv.org/index.php/server/preprint/view/460'],
descanso:['Singer e colegas, 2024: descanso entre séries','https://pubmed.ncbi.nlm.nih.gov/39205815/']};
const NIVEL_EV={D:'Do banco ampliado, sem avaliação de estudo',A:'Estudo comparou ganho de músculo',B:'Estudo mediu ativação do músculo',C:'Uso consagrado, sem comparação direta'};
const EQUIP={maquina:'Máquina',polia:'Polia',halter:'Halteres',barra:'Barra',corpo:'Peso do corpo',barrafixa:'Barra fixa ou paralelas',kettlebell:'Kettlebell',elastico:'Elástico',caneleira:'Caneleira',bola:'Bola ou rolo',cardio:'Aparelho de cardio',outro:'Outros'};
const TIPOS={forca:'Força',potencia:'Potência e explosão',cardio:'Cardio',alongamento:'Alongamento e mobilidade'};
const EXTRAS=['Trapézio','Antebraço','Lombar','Pescoço','Corpo todo','Cardio']; // só na biblioteca
const GROUPS=['Peito','Costas','Ombro','Bíceps','Tríceps','Quadríceps','Posterior','Glúteo','Adutores','Panturrilha','Abdômen'];
const CORG={Peito:'#ee4757',Costas:'#4d8df6',Ombro:'#f8ca24','Bíceps':'#3dbb74','Tríceps':'#8bcf3f','Quadríceps':'#a37be8',Posterior:'#d977d0','Glúteo':'#f7894f',Adutores:'#e8a0b8',Panturrilha:'#5ec4e6','Abdômen':'#35b8bd','Trapézio':'#7fa6ff','Antebraço':'#9ed8a0',Lombar:'#c9a27a','Pescoço':'#b9b2c4','Corpo todo':'#ff8f7a',Cardio:'#ffb347'};
const ANTIGO={'Braço':'Bíceps',Perna:'Quadríceps'}; // nomes de versões anteriores
const PLACA=Array(7).fill('#ffb01f'); // uma cor só: o âmbar marca o que é seu ou o que falta fazer
// O núcleo (41 exercícios) monta as fichas. O banco ampliado entra na biblioteca e nas trocas.
const NUCLEO=EXS.slice();
const PNUC={supino:'SP',suph:'SP',supb:'SP',flexao:'FL',crossover:'CR',peck:'CX',puxada:'PX',barraf:'PB',remada:'RB',remcurv:'RM',serrote:'RS',pulldown:'BR',desenv:'DV',desh:'DV',lateral:'EL',lath:'EL',posth:'PS',triceps:'TP',frances:'TF',scott:'RK',roscainc:'RN',rosca:'RC',martelo:'RL',leg:'LP',hack:'AG',agach:'AG',bulgaro:'AF',extensora:'EX',flexora:'FX',stiff:'ST',romano:'LO',pelvica:'EP',pelvb:'EP',coice:'CG',abdutora:'AD',panturrilha:'PT',pantc:'PT',abd:'CH',pernas:'PE',crunch:'CH',adutora:'AU'};
for(const x of NUCLEO){x.tipo='forca';x.p=PNUC[x.id]}
for(const[id,name,p,g,eq,nv,sec,un,capa,en]of EXT)EXS.push({id,name,p,g,tipo:PADRAO[p][1],eq:[eq],nv:[nv],sec,un:un||'',capa:capa||'',en,ev:'D',fonte:'',pq:'',reg:'',v:[['','']],d:PADRAO[p][2],e:PADRAO[p][3],risco:RISCO.includes(id)});
const E0=Object.fromEntries(EXS.map(x=>[x.id,x]));

// Cada vaga da ficha tem candidatos em ordem de preferência: evidência, segurança e facilidade.
const VAGA={
peito:['supino:0','suph:0','supb:0','flexao:0','flexao:1'],peitoalto:['supino:1','suph:1','supb:1'],peitoiso:['peck:0','crossover:0'],
puxar:['puxada:0','barraf:0','pulldown:0'],remar:['remada:0','serrote:0','serrote:1','remcurv:0','remcurv:1'],
ombro:['desenv:0','desh:0','desh:1'],lateral:['lath:0','lateral:0','lateral:1'],posterior:['peck:1','posth:0','posth:1'],
triceps:['frances:0','frances:1','triceps:0','triceps:1'],biceps:['scott:0','roscainc:0','rosca:0','martelo:0'],
quadri:['leg:0','agach:0','hack:0','agach:1','bulgaro:0','leg:1'],extensao:['extensora:0','bulgaro:0','bulgaro:1'],
flexao_j:['flexora:1','flexora:0'],quadril:['stiff:0','stiff:1','romano:0'],gluteo:['pelvica:0','pelvb:0','pelvica:1','pelvb:1'],gluteomed:['abdutora:0','coice:0'],
adutor:['adutora:0'],panturrilha:['panturrilha:0','pantc:0','pantc:1'],abdomen:['abd:0','crunch:0','pernas:0','pernas:1']};
const COMPOSTO=['peito','peitoalto','puxar','remar','ombro','quadri','quadril','gluteo'];
const DIA={
fa:'quadri peito puxar flexao_j lateral triceps biceps panturrilha abdomen gluteo',
fb:'quadril peitoalto remar extensao gluteo posterior abdomen biceps triceps panturrilha',
fc:'gluteo puxar peito quadri flexao_j lateral abdomen panturrilha triceps biceps gluteomed',
push:'peito peitoalto ombro lateral triceps peitoiso triceps abdomen',pull:'puxar remar posterior biceps biceps puxar abdomen',legs:'quadri quadril extensao flexao_j gluteo panturrilha gluteomed adutor abdomen',
up:'peito puxar peitoalto remar lateral triceps biceps ombro posterior',low:'quadri quadril flexao_j extensao gluteo panturrilha abdomen gluteomed adutor'};
const NM={fa:'Corpo todo 1',fb:'Corpo todo 2',fc:'Corpo todo 3',push:'Peito, ombro e tríceps',pull:'Costas e bíceps',legs:'Pernas e glúteos',up:'Superior',low:'Inferior'};
const EVITA={ombro:['desenv','desh','crossover','lateral','lath','supb','barraf','frances'],cotovelo:['scott','frances','flexao','barraf','martelo'],lombar:['hack','agach','remada','remcurv','stiff','romano','abd','pernas','pelvb'],joelho:['hack','extensora','agach','bulgaro']};
const LOCAL={completa:Object.keys(EQUIP),simples:['polia','halter','barra','corpo','barrafixa','kettlebell','elastico','caneleira','bola'],casa:['halter','corpo','elastico','caneleira']};
// quem treina em casa ou em academia simples diz o que tem; peso do corpo e exercícios sem aparelho valem sempre
const temEq=a=>Array.isArray(a?.tem)&&['casa','simples'].includes(a.local)?['corpo',...a.tem]:LOCAL[a?.local]||LOCAL.completa;

const grupoDe=(e,v)=>e==='peck'&&+v?'Ombro':E0[e]?.g;
const secDe=(e,v)=>e==='peck'&&+v?['Costas']:E0[e]?.sec||[];
const minutos=items=>Math.round((300+items.reduce((t,i)=>t+i.s*(i.r*({s:1,min:60}[E0[i.e]?.un]||3.5)+i.rest)+60,0))/300)*5;
const volume=lista=>{const v=Object.fromEntries(GROUPS.map(g=>[g,0]));for(const[g,sec,n]of lista){if(g in v)v[g]+=n;for(const s of sec)if(s in v)v[s]+=n/2}return v};
const it=(z,s=3,r=12,rest=60)=>{const[e,v]=z.split(':');return{e,s,r,rest,v:+(v||0)}};
// outros exercícios que ocupam a mesma vaga, e depois os do mesmo músculo
const trocas=(e,v)=>{const k=e+':'+v,ids=[];for(const l of Object.values(VAGA))if(l.includes(k))ids.push(...l);const p=E0[e]?.p,g=grupoDe(e,v),tp=E0[e]?.tipo;for(const x of NUCLEO)for(const i of[0,1])if(grupoDe(x.id,i)===g&&tp==='forca')ids.push(x.id+':'+i);
  const mesmos=EXS.filter(x=>x.ev==='D'&&x.tipo===tp&&!x.risco);ids.push(...mesmos.filter(x=>x.p===p).map(x=>x.id+':0'),...mesmos.filter(x=>x.p!==p&&x.g===g).map(x=>x.id+':0'));return[...new Set(ids)].filter(z=>z.split(':')[0]!==e)};
// valores iniciais ao adicionar um exercício a um treino
const padrao=e=>{const x=E0[e],t=x?.tipo;return !x?it(e):x.un==='min'?it(e,1,10,0):x.un==='s'?it(e,t==='alongamento'?2:3,30,t==='alongamento'?10:60):t==='alongamento'?it(e,2,10,10):t==='potencia'?it(e,3,x.p==='OL'?5:8,120):['PT','CH','PE','OB'].includes(x.p)?it(e,3,15,60):it(e)};
const TPL={
full:['Corpo todo','1 treino para repetir nos dias em que você for',[['Corpo todo',[it('leg',3,10,120),it('supino',3,10,90),it('puxada',3,10,90),it('flexora:1'),it('lath'),it('abd',3,15)]]]],
ab:['Superior e inferior','2 treinos, bom para 4 dias na semana',[['Superior',[it('supino',3,10,90),it('puxada',3,10,90),it('desenv',3,10,90),it('remada',3,10,90),it('frances'),it('scott')]],['Inferior',[it('leg',4,10,120),it('stiff',3,10,90),it('extensora'),it('flexora:1'),it('panturrilha',4,15),it('abd',3,15)]]]],
abc:['ABC','3 treinos, bom para 6 dias na semana',[['Peito, ombro e tríceps',[it('supino',4,10,90),it('suph:1',3,10,90),it('desenv',3,10,90),it('lath'),it('frances')]],['Costas e bíceps',[it('puxada',4,10,90),it('remada',4,10,90),it('peck:1'),it('scott'),it('roscainc')]],['Pernas e abdômen',[it('leg',4,10,120),it('stiff',3,10,90),it('extensora'),it('flexora:1'),it('panturrilha',4,15),it('abd',3,15)]]]],
halter:['Só halteres','2 treinos para casa ou academia cheia',[['Superior com halteres',[it('suph',3,10,90),it('serrote',3,10,90),it('desh',3,10,90),it('lath'),it('frances:1'),it('roscainc')]],['Inferior com halteres',[it('agach:1',4,12,90),it('stiff:1',3,10,90),it('bulgaro',3,10,90),it('pantc',3,15),it('crunch',3,15)]]]],
gluteos:['Foco em glúteos','2 treinos para combinar com o seu treino de superior',[['Glúteos 1',[it('pelvb',4,10,90),it('bulgaro',3,10,90),it('stiff',3,10,90),it('coice'),it('abdutora',3,15)]],['Glúteos 2',[it('agach',4,10,120),it('pelvb:1',3,10,90),it('b-gluteo-quatro-apoios-com-caneleira'),it('b-ostra-com-miniband',3,15),it('b-abducao-de-quadril-na-polia',3,15)]]]],
elastico:['Só elástico','1 treino de corpo todo para casa ou viagem',[['Corpo todo com elástico',[it('f757',3,15),it('b-supino-com-elastico',3,15),it('b-remada-baixa-com-elastico',3,15),it('f39',3,15),it('f418',3,15),it('b-rosca-com-elastico',3,15),it('b-triceps-na-polia-com-elastico',3,15)]]]],
kettlebell:['Só kettlebell','1 treino de corpo todo, para quem já tem prática',[['Corpo todo com kettlebell',[it('b-agachamento-sumo-com-kettlebell',3,12,90),it('f501',3,10,90),it('f506',3,10,90),it('b-swing-com-kettlebell',4,15,75),it('f503',3,10,90),it('b-prancha-alta-com-toque-no-ombro',3,30)]]]],
mobil:['Alongamento e mobilidade','1 sessão curta para dias de descanso',[['Alongamento e mobilidade',[it('f148',2,10,10),it('b-rotacao-toracica-em-quatro-apoios',2,10,10),it('f889',2,8,10),it('f409',2,30,10),it('f316',2,30,10),it('b-alongamento-do-pombo',2,30,10),it('b-alongamento-de-peito-na-porta',2,30,10),it('f143',2,30,10),it('f162',2,30,10)]]]],
zero:['Do zero','Um treino vazio para você montar',[['Meu treino',[]]]]};

const DN=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const nDias=a=>(a.dias||[]).length;
// ---------- Perda de peso, com limites de segurança
const querPeso=a=>a?.obj==='peso';
const imc=(a,kg)=>{const p=+kg||+a?.pa?.kg,h=+a?.pa?.cm;return p&&h?p/(h/100)**2:0};
// menor de idade, relação difícil com a comida, gravidez ou cirurgia recente e peso já baixo: o app não incentiva perder peso
const protege=(a,kg)=>!a?'':a.rel==='dif'?'rel':+a.idade<18?'idade':(a.med||[]).includes('cir')?'cir':imc(a,kg)&&imc(a,kg)<18.5?'imc':'';
const PROTE={rel:'Por cuidado com você, esta ficha não usa peso, medidas nem metas de cardio. Um psicólogo e um nutricionista podem ajudar na relação com a comida.',idade:'Antes dos 18 anos, perder peso precisa de médico e nutricionista. Esta ficha cuida da sua saúde e da sua força.',cir:'Com gravidez ou cirurgia recente, este não é o momento de buscar perda de peso por conta própria. Esta ficha é leve. Fale com seu médico.',imc:'Pelo peso e altura que você informou, perder peso não é indicado. Esta ficha cuida da sua força. Converse com um médico ou nutricionista.'};
// minutos de movimento por semana: parte do que a pessoa já faz e sobe 15 por semana, até 150
const metaMov=(a,sem)=>Math.min(150,Math.max(45,+(a.mov||0)+30)+((a.med||[]).length?0:15*Math.max(0,sem)));
const Q=[
// r: também entra na versão rápida. se: só aparece se fizer sentido. nota: o que a resposta muda na ficha.
{k:'obj',r:1,e:'Objetivo',q:'O que você mais quer com o treino?',h:'Define carga, repetições e descanso.',o:[['hip','Ganhar massa muscular'],['forca','Ganhar força'],['peso','Perder peso'],['emag','Ter mais fôlego e resistência'],['saude','Cuidar da saúde e ter disposição']],
 nota:a=>({hip:'8 a 12 repetições, com 60 a 90 segundos de descanso.',forca:'Carga alta, poucas repetições e descanso longo.',peso:'Musculação para proteger o músculo, e cardio que aumenta aos poucos.',emag:'Mais repetições e descanso curto.',saude:'12 repetições com carga confortável.'})[a.obj]},
{k:'exp',r:1,e:'Experiência',q:'Há quanto tempo você faz musculação sem parar?',h:'Define quantas séries e quais exercícios você já pode fazer.',o:[['0','Nunca fiz ou estou voltando agora'],['1','Menos de 6 meses'],['2','De 6 meses a 2 anos'],['3','Mais de 2 anos']],
 nota:a=>['2 séries por exercício no começo e movimentos mais simples.','3 séries por exercício, sem movimentos avançados.','3 séries e exercícios variados.','Até 4 séries nos exercícios principais.'][+a.exp]},
{k:'ritmo',e:'Experiência',q:'Nas últimas 4 semanas, quantas vezes você treinou por semana?',h:'Quem ficou parado volta com menos séries, para evitar dor em excesso.',se:a=>+a.exp>0,o:[['0','Quase nenhuma'],['1','1 ou 2 vezes'],['3','3 vezes ou mais']],
 nota:a=>a.ritmo==='0'?'Volta gradual: 2 séries por exercício e 20% menos carga.':''},
{k:'idade',r:1,e:'Experiência',q:'Qual é a sua idade?',h:'Ajusta o descanso e a faixa de repetições.',num:[16,95,'anos'],nota:a=>+a.idade>=60?'Mais descanso e pelo menos 12 repetições.':''},
{k:'rel',r:1,e:'Perda de peso',q:'Como está sua relação com a comida?',h:'Pergunto para cuidar bem de você. Isso muda o que o app mostra.',se:querPeso,o:[['bem','Tranquila'],['ansia','Às vezes como por ansiedade ou estresse'],['dif','Difícil: já tive transtorno alimentar, passo longos períodos sem comer ou perco o controle']],
 nota:a=>a.rel==='dif'?'Vou deixar peso e medidas de fora e cuidar da sua disposição.':a.rel==='ansia'?'As sugestões de alimentação vão levar isso em conta.':''},
{k:'pa',e:'Perda de peso',q:'Qual é seu peso e sua altura hoje?',h:'Serve para sugerir um ritmo seguro. Se preferir, pule.',se:a=>querPeso(a)&&!protege(a),pa:1,opt:1,none:'Prefiro não informar'},
{k:'prog',e:'Perda de peso',q:'Como você quer acompanhar o progresso?',h:'A balança sozinha engana: ela não mostra o músculo que você manteve.',se:a=>querPeso(a)&&!protege(a),m:4,opt:1,none:'Só pelos treinos',o:[['peso','Peso, uma vez por semana'],['cint','Medida da cintura'],['carga','Carga nos exercícios'],['folego','Minutos de movimento']]},
{k:'mov',r:1,e:'Perda de peso',q:'Quanto você caminha ou faz cardio por semana hoje?',h:'Começo perto do que você já faz e aumento aos poucos.',se:a=>querPeso(a)&&!protege(a),o:[['0','Quase nada'],['60','Cerca de 1 hora'],['120','2 horas ou mais']],
 nota:a=>`Sua primeira meta é de ${metaMov(a,0)} minutos por semana, somando tudo.`},
{k:'acomp',e:'Perda de peso',q:'Você já tem algum acompanhamento?',se:a=>querPeso(a)&&!protege(a),m:4,opt:1,none:'Ainda não',o:[['nut','Nutricionista'],['medico','Médico'],['remedio','Uso remédio para emagrecer'],['bari','Fiz cirurgia bariátrica']],
 nota:a=>(a.acomp||[]).some(x=>x==='remedio'||x==='bari')?'A musculação fica ainda mais importante. Mostre a ficha para quem te acompanha.':''},
{k:'local',r:1,e:'Onde você treina',q:'O que você tem para treinar?',o:[['completa','Academia completa, com máquinas'],['simples','Academia simples ou de condomínio'],['casa','Em casa']],},
{k:'tem',r:1,e:'Onde você treina',q:'Quais equipamentos você tem aí?',h:'Marque tudo o que dá para usar. A ficha só usa o que estiver marcado.',se:a=>a.local==='casa'||a.local==='simples',m:9,opt:1,two:1,none:'Só o peso do corpo',o:a=>[['halter','Halteres e banco'],['barra','Barra e anilhas'],['kettlebell','Kettlebell'],['elastico','Elástico'],['caneleira','Caneleira'],['barrafixa','Barra fixa'],['bola','Bola ou rolo'],...(a.local==='simples'?[['polia','Polia'],['maquina','Alguma máquina']]:[])],
 nota:a=>(a.tem||[]).length?'':'Vou montar só com o peso do corpo.'},
{k:'pref',e:'Onde você treina',q:'Você prefere máquinas ou pesos livres?',h:'O ganho de músculo é parecido. Escolha o que te dá mais segurança.',se:a=>a.local!=='casa',o:[['mix','Um pouco de cada'],['maq','Máquinas e polias'],['livre','Halteres e barras']]},
{k:'sabe',e:'Onde você treina',q:'Quais destes você já faz com segurança?',h:'Os que você não marcar ficam fora por enquanto. Aprenda com o professor antes.',se:a=>+a.exp>0&&a.local!=='casa'&&a.pref!=='maq',m:9,opt:1,none:'Nenhum ainda',cv:1,o:[['agach','Agachamento com barra'],['supb','Supino com barra'],['stiff','Stiff'],['remcurv','Remada curvada'],['barraf','Barra fixa']],
 nota:a=>(a.sabe||[]).length?'Liberados: '+a.sabe.map(e=>E0[e].name.toLowerCase()).join(', ')+'.':'Vou usar versões mais simples.'},
{k:'cargas',e:'Onde você treina',q:'Que carga você usa hoje nestes exercícios?',h:'Seu primeiro treino já abre com ela. Deixe em branco o que não souber.',se:a=>+a.exp>0,cargas:1,opt:1,none:'Não sei, pular',
 o:a=>(a.local==='casa'?['suph:0','serrote:0','agach:1','desh:0']:a.local==='simples'?['suph:0','supb:0','remada:0','agach:0','triceps:0']:['supino:0','suph:0','supb:0','puxada:0','remada:0','leg:0','agach:0','extensora:0']).filter(z=>a.local==='casa'||!['supb:0','agach:0'].includes(z)||(a.sabe||[]).includes(z.split(':')[0])).map(z=>[z,E0[z.split(':')[0]].name])},
{k:'dias',r:1,e:'Rotina',q:'Em quais dias você consegue treinar?',h:'Pense na semana comum, não na ideal.',m:7,two:1,o:[[1,'Segunda'],[2,'Terça'],[3,'Quarta'],[4,'Quinta'],[5,'Sexta'],[6,'Sábado'],[0,'Domingo']],
 tip:a=>['','Um dia já traz resultado. Com dois, cada músculo grande é treinado duas vezes na semana, que é o recomendado.','Com 2 dias, o corpo todo em cada treino funciona melhor.','Com 3 dias, o corpo todo em cada treino mantém a frequência recomendada.','Com 4 dias, dá para dividir em superior e inferior, duas vezes cada.','Com 5 dias, cada músculo grande é treinado duas vezes.','Com 6 dias, são três treinos por região, duas vezes cada.','São seis treinos. No sétimo dia, repita um deles leve ou descanse.'][nDias(a)]},
{k:'tempo',r:1,e:'Rotina',q:'Quanto tempo você tem por treino?',h:'Conte o tempo dentro da academia.',o:[[30,'Até 30 minutos'],[45,'Uns 45 minutos'],[60,'Cerca de 1 hora'],[80,'Mais de 1 hora']]},
{k:'div',e:'Rotina',q:'Como você prefere dividir os treinos?',se:a=>nDias(a)>1,o:a=>[['auto','Escolha o melhor para mim'],['corpo','Corpo todo em cada treino'],['si','Superior e inferior'],...(nDias(a)>2?[['abc','Por músculo: peito, costas e pernas']]:[])],
 nota:a=>a.div==='abc'&&nDias(a)<6?'Nessa divisão, alguns músculos são treinados só uma vez por semana.':''},
{k:'trab',e:'Rotina',q:'Como é o seu dia, fora do treino?',h:'Ficar sentado pede mobilidade. Trabalho pesado pede menos séries.',o:[['sentado','Passo a maior parte sentado'],['pe','Fico em pé ou andando'],['fisico','Trabalho pesado, com esforço físico']],
 nota:a=>({sentado:'Mobilidade de quadril e coluna, se você quiser aquecimento.',fisico:'Uma série a menos por exercício.'})[a.trab]||''},
{k:'sono',e:'Rotina',q:'Como você tem dormido?',h:'O músculo se recupera no sono.',o:[['bem','Bem, 7 horas ou mais'],['medio','Mais ou menos, 5 a 7 horas'],['mal','Mal, menos de 5 horas']],nota:a=>a.sono==='mal'?'Uma série a menos por exercício até o sono melhorar.':''},
{k:'barreira',e:'Rotina',q:'O que mais te fez faltar ou desistir antes?',h:'Monto a ficha para evitar isso.',o:[['tempo','Falta de tempo'],['tedio','Enjoei do treino'],['duvida','Não sabia direito o que fazer'],['cansaco','Cansaço'],['resultado','Não via resultado'],['nada','Nada disso']],
 nota:a=>({tempo:'Treinos com 10 minutos de folga.',tedio:'Mais variedade de exercícios entre os dias.',duvida:'Preferência por máquinas e movimentos fáceis.',cansaco:'Uma série a menos por exercício.',resultado:'Acompanhe a carga em Evolução. A ficha é revista a cada 4 semanas.'})[a.barreira]||''},
{k:'foco',r:1,e:'Do seu jeito',q:'Quer dar mais atenção a algum músculo?',h:'Escolha até dois.',m:2,opt:1,two:1,mapa:1,none:'Quero equilibrado',o:GROUPS.map(g=>[g,g]),nota:a=>(a.foco||[]).length?a.foco.join(' e ')+': no começo do treino e com mais séries.':''},
{k:'fora',e:'Do seu jeito',q:'Tem algum exercício que você não quer fazer?',h:'Ele fica fora da ficha.',m:99,opt:1,cv:1,none:'Pode usar todos',o:a=>NUCLEO.filter(x=>x.eq.some(q=>temEq(a).includes(q))).map(x=>[x.id,x.name])},
{k:'cardio',e:'Do seu jeito',q:'Quer cardio no fim do treino?',h:'O tempo do cardio sai do tempo que você informou.',o:[['nao','Não, só musculação'],['10','Sim, 10 minutos'],['20','Sim, 20 minutos']]},
{k:'ctipo',dep:'cardio',e:'Do seu jeito',q:'Qual cardio você prefere?',se:a=>a.cardio==='10'||a.cardio==='20',two:1,o:a=>a.local==='casa'?[['f620','Pular corda'],['f378','Polichinelo'],['f867','Caminhada na rua'],['b-danca','Dança']]:[['b-caminhada-inclinada-na-esteira','Caminhada na esteira'],['f628','Corrida na esteira'],['f90','Bicicleta'],['f263','Elíptico'],['f758','Escada'],['f624','Remo']]},
{k:'mob',e:'Do seu jeito',q:'Quer começar com um aquecimento de mobilidade?',h:'São dois movimentos, cerca de 5 minutos.',o:[['sim','Sim, quero'],['nao','Não, vou direto']]},
{k:'dor',r:1,e:'Seu corpo',q:'Sente dor ou tem lesão em algum lugar?',m:9,opt:1,two:1,none:'Não sinto dor',o:[['ombro','Ombro'],['cotovelo','Cotovelo ou punho'],['lombar','Lombar'],['joelho','Joelho']]},
{k:'dorn',r:1,dep:'dor',e:'Seu corpo',q:'Como é essa dor?',h:'Se for em mais de um lugar, pense na pior.',se:a=>(a.dor||[]).length>0,o:[['leve','Leve, só em alguns movimentos'],['media','Atrapalha o treino'],['forte','Forte, em repouso ou com formigamento']],
 nota:a=>({leve:'Saem só os exercícios que mais forçam a região.',media:'Saem todos os exercícios que costumam incomodar a região.',forte:'Procure um médico ou fisioterapeuta antes de treinar essa região.'})[a.dorn]},
{k:'med',r:1,e:'Seu corpo',q:'Alguma destas situações vale para você?',h:'É uma triagem inspirada no PAR-Q, o questionário que as academias usam.',m:9,opt:1,none:'Nenhuma delas',o:[['cor','Tenho ou tive problema no coração'],['peito','Sinto dor no peito, com ou sem esforço'],['tont','Já desmaiei ou perco o equilíbrio por tontura'],['rem','Tomo remédio para pressão ou coração'],['cir','Fiz cirurgia há pouco tempo ou estou grávida'],['outra','Conheço outro motivo para evitar exercício']]},
{k:'lib',r:1,dep:'med',e:'Seu corpo',q:'Um médico já liberou você para treinar?',se:a=>(a.med||[]).length>0,o:[['sim','Sim, já fui liberado'],['nao','Ainda não']]},
{k:'nome',r:1,e:'Para terminar',q:'Como você quer ser chamado?',txt:'Seu nome ou apelido',opt:1}];
const opcoes=(q,a)=>typeof q.o==='function'?q.o(a):q.o||[];
const PERG=a=>Q.filter(q=>(a.modo!=='rapida'||q.r)&&(!q.se||q.se(a)));

// dor leve tira só o que mais força a região
const EVLEVE={ombro:['desenv','supb','barraf','frances'],cotovelo:['scott','barraf','frances'],lombar:['agach','remcurv','stiff','hack'],joelho:['hack','bulgaro']};
const evita=a=>new Set((a?.dor||[]).flatMap(d=>(a.dorn==='leve'?EVLEVE:EVITA)[d]));
const temDor=(e,a)=>evita(a).has(e)||E0[e]?.ev==='D'&&(a?.dor||[]).some(d=>PADRAO[E0[e].p][4].includes(d));
// exercícios que podem substituir outro, respeitando equipamento, nível e dor
const alternativas=(e,v,a,ja=[])=>{const tem=temEq(a),nv=+(a?.exp??3);return trocas(e,v).filter(z=>{const[f,w]=z.split(':'),x=E0[f];return!ja.includes(f)&&tem.includes(x.eq[w])&&x.nv[w]<=nv&&!temDor(f,a)&&!(a?.fora||[]).includes(f)&&!(a?.sabe&&TECNICOS.includes(f)&&x.eq[w]!=='halter'&&!a.sabe.includes(f))})};
const TECNICOS=['agach','supb','stiff','remcurv','barraf'];

function build(a){
  const pr=querPeso(a)&&protege(a);if(pr)a={...a,obj:'saude'};const emagrece=querPeso(a),impacto=emagrece&&imc(a)>=35||(a.dor||[]).includes('joelho');
  const nv=+a.exp,n=Math.min(6,Math.max(1,nDias(a))),jovem=+a.idade<18,leve=(a.med||[]).length>0,old=+a.idade>=60,dor=a.dor||[],foco=a.foco||[],fora=new Set(a.fora||[]);
  const full=a.modo!=='rapida',ct0=!full&&emagrece?(a.local==='casa'?'f867':'b-caminhada-inclinada-na-esteira'):a.ctipo,ctipo=impacto&&['f628','f620','f378'].includes(ct0)?(a.local==='casa'?'f867':'f90'):ct0,volta=full&&nv>0&&a.ritmo==='0',menos=full&&(a.sono==='mal'||a.trab==='fisico'||a.barreira==='cansaco'),tedio=full&&a.barreira==='tedio';
  const tem=temEq(a),av=evita(a),sabe=full&&nv>0&&a.local!=='casa'&&a.pref!=='maq'&&Array.isArray(a.sabe)?a.sabe:null;
  const pref=a.local==='casa'?'livre':full&&a.pref||'mix',facil=full&&a.barreira==='duvida'&&pref==='mix';
  const cardio=!full&&emagrece&&a.tempo>30?10:full&&(a.cardio==='10'||a.cardio==='20')&&ctipo&&E0[ctipo]?+a.cardio:0,mob=full&&a.mob==='sim';
  const util=Math.max(25,a.tempo-(full&&a.barreira==='tempo'?10:0)-(cardio?cardio+1:0)-(mob?4:0));
  const auto=[['fa'],['fa','fb'],['fa','fb','fc'],['up','low','up','low'],['push','pull','legs','up','low'],['push','pull','legs','push','pull','legs']][n-1];
  const ciclo=l=>Array.from({length:n},(_,i)=>l[i%l.length]),div=full&&n>1?a.div:'auto';
  const sp=div==='corpo'?ciclo(['fa','fb','fc']):div==='si'?ciclo(['up','low']):div==='abc'&&n>2?ciclo(['push','pull','legs']):auto;
  let curto=0;const usos={},out=[],seen={},why=[],ehMaq=q=>q==='maquina'||q==='polia';
  const nivel=leve||jovem||old&&nv<2?Math.min(nv,1):nv;
  const escolhe=(vaga,dia)=>{let best=null,bs=1e9;VAGA[vaga].forEach((z,i)=>{const[e,v]=z.split(':'),x=E0[e],q=x.eq[v];let need=x.nv[v];
      if(sabe&&TECNICOS.includes(e)&&q!=='halter'){if(!sabe.includes(e))return;if(!leve)need=Math.min(need,nivel)}
      if(!tem.includes(q)||fora.has(e)||av.has(e)||dia.has(e)||need>nivel)return;
      let s=i+need*(nivel===1?.8:0);if(pref==='maq'&&!ehMaq(q))s+=6;if(pref==='livre'&&ehMaq(q))s+=6;if(facil&&!ehMaq(q))s+=2;
      if(a.obj==='forca'&&nivel>=2&&COMPOSTO.includes(vaga)&&q==='barra')s-=4;
      const vr=tedio?3:nv>=2?1.6:.5;s+=(usos[e]||0)*vr+(usos[z]||0)*(nv>=2||tedio?1:.3);if(s<bs){bs=s;best={e,v:+v}}});
    if(!best&&Array.isArray(a.tem)){const[e,v]=VAGA[vaga][0].split(':'),g=grupoDe(e,v),l=EXS.filter(x=>x.tipo==='forca'&&x.g===g&&x.nv[0]<=nivel&&tem.includes(x.eq[0])&&!x.risco&&!/parceir/.test(x.name)&&!(sabe&&x.eq[0]==='barra'&&TECNICOS.some(t=>!sabe.includes(t)&&(t===x.id||E0[t].p===x.p)))&&!(sabe&&TECNICOS.includes(x.id)&&x.eq[0]!=='halter'&&!sabe.includes(x.id))&&!fora.has(x.id)&&!av.has(x.id)&&!dia.has(x.id)&&!temDor(x.id,a)).sort((x,y)=>(usos[x.id]||0)-(usos[y.id]||0)||x.nv[0]-y.nv[0]);if(l[0])best={e:l[0].id,v:0}}
    return best};
  for(const s of sp){const rep=seen[s]||0;seen[s]=rep+1;
    let vagas=DIA[s].split(' ');const alvo=v=>{const[e,k]=VAGA[v][0].split(':');return foco.includes(grupoDe(e,k))};
    // foco ganha mais um exercício no dia em que o músculo já aparece, e vem na frente
    for(const v of[...new Set(vagas.filter(alvo))].slice(0,1))if(!leve)vagas.splice(vagas.lastIndexOf(v)+1,0,v);
    vagas=[...vagas.filter(alvo),...vagas.filter(v=>!alvo(v))];
    let items=[],dia=new Set(),t=300;
    if(!vagas.some(v=>escolhe(v,dia)))vagas=DIA.fa.split(' ');
    for(const vg of vagas){const z=escolhe(vg,dia);if(!z)continue;const big=COMPOSTO.includes(vg),small=['panturrilha','abdomen'].includes(vg),f=foco.includes(grupoDe(z.e,z.v));
      let st=nv===0||leve||volta?2:a.obj!=='forca'&&nv===3&&big?4:3;if(menos||util<=30)st=Math.max(2,st-1);if(f&&!leve)st=Math.min(4,st+1);
      let[r,d]=a.obj==='forca'?(big?[nv<2?8:6,nv<2?120:150]:[10,75]):emagrece?(big?[10,75]:[12,60]):a.obj==='emag'?[15,45]:a.obj==='saude'?[12,60]:big?[10,90]:[12,60];
      if(small){r=15;d=Math.min(d,60)}if(leve||old||jovem||dor.length)r=Math.max(r,12);if(leve||old)d=Math.max(d,75);
      const c=st*(r*3.5+d)+60;if(items.length>=8||(items.length>=3&&t+c>util*60))continue;t+=c;dia.add(z.e);usos[z.e]=(usos[z.e]||0)+1;usos[z.e+':'+z.v]=(usos[z.e+':'+z.v]||0)+1;items.push({e:z.e,s:st,r,rest:d,v:z.v,_:(f?0:2)+(big?0:1)})}
    items.sort((x,y)=>x._-y._);items.forEach(i=>delete i._);
    const nome=(s==='push'&&!items.some(z=>grupoDe(z.e,z.v)==='Ombro')?'Peito e tríceps':NM[s])+(sp.filter(q=>q===s).length>1?' '+(rep+1):'');
    if(mob)items.unshift(...(a.trab==='sentado'?[it('f148',1,10,0),it('f409',2,30,0)]:[it('f889',1,8,0),it('f148',1,10,0)]));
    if(cardio){const c=it(ctipo,1,cardio,0);while(c.r>5&&minutos([...items,c])>+a.tempo+5)c.r-=5;if(c.r<cardio)curto=1;items.push(c)}
    out.push({name:nome,items,min:minutos(items)})}
  // teto semanal: mais séries que isso rende pouco e cansa mais
  const fz=i=>E0[i.e].tipo==='forca',vv=()=>volume(out.flatMap(p=>p.items.filter(fz).map(i=>[grupoDe(i.e,i.v),secDe(i.e,i.v),i.s])));let corte=0;
  for(const g of GROUPS){const max=foco.includes(g)?22:18;let v=vv();for(let k=0;k<60&&v[g]>max;k++){
    const l=out.flatMap(p=>p.items.filter(i=>fz(i)&&grupoDe(i.e,i.v)===g).map(i=>[p,i])),a1=l.filter(([,i])=>i.s>2).sort((x,y)=>y[1].s-x[1].s||y[0].items.indexOf(y[1])-x[0].items.indexOf(x[1]))[0];
    if(a1)a1[1].s--;else{const r=l.filter(([p,i])=>p.items.filter(fz).length>3&&p.items.filter(j=>fz(j)&&grupoDe(j.e,j.v)===g).length>1).pop();if(!r)break;r[0].items.splice(r[0].items.indexOf(r[1]),1)}corte=1;v=vv()}}
  if(corte)for(const p of out)p.min=minutos(p.items);
  const lab={ombro:'ombro',cotovelo:'cotovelo ou punho',lombar:'lombar',joelho:'joelho'},usa=e=>out.some(p=>p.items.some(i=>i.e===e));
  why.push({hip:'Massa muscular: carga moderada e 60 a 90 segundos de descanso. Descansar mais que isso não mostrou ganho extra.',forca:nv<2?'Força: comece dominando a execução e aumente a carga aos poucos, com descanso longo.':'Força: carga alta e poucas repetições nos exercícios principais, com descanso longo.',peso:'Perder peso: a musculação não faz a balança cair mais rápido, mas ajuda a perder gordura e manter músculo.',emag:'Fôlego e resistência: mais repetições e descanso curto.',saude:'Saúde e disposição: 12 repetições com carga confortável.'}[a.obj]);
  if(emagrece){why.push(`Movimento: comece com ${metaMov(a,0)} minutos por semana, somando o cardio do treino e as caminhadas. ${(a.med||[]).length?'Só aumente com a liberação do seu médico.':'A meta sobe aos poucos, até 150.'}`);why.push('No peso, a alimentação costuma pesar mais que o treino. A aba Alimentação traz sugestões, e o plano certo para você quem faz é o nutricionista.')}
  if(ctipo!==ct0&&cardio)why.push(`Troquei o cardio por ${E0[ctipo].name.toLowerCase()}, que tem menos impacto.`);
  if(foco.length)why.push(`Prioridade para ${foco.join(' e ').toLowerCase()}: vem antes e com mais séries.`);
  if(corte)why.push('Limitei as séries por músculo na semana: quanto mais séries, menos cada uma rende.');
  if(volta)why.push('Você ficou parado: são 2 séries por exercício para voltar sem dor em excesso. Na revisão de 4 semanas você pode aumentar.');
  else if(nv===0||leve)why.push('São 2 séries por exercício no começo, para o corpo se adaptar.');
  else if(menos)why.push(`${[a.sono==='mal'&&'Sono curto',a.trab==='fisico'&&'trabalho pesado',a.barreira==='cansaco'&&'cansaço'].filter(Boolean).join(', ').replace(/^./,c=>c.toUpperCase())}: uma série a menos por exercício, para dar tempo de recuperar.`);
  if(full&&a.barreira==='tempo')why.push('Falta de tempo: os treinos ficaram 10 minutos menores que o seu limite.');
  if(tedio)why.push('Para não enjoar: variei os exercícios entre os dias. Use "Trocar" sempre que quiser.');
  if(facil)why.push('Para não ficar em dúvida: dei preferência a máquinas, e cada exercício tem instruções.');
  if(sabe&&sabe.length<TECNICOS.length&&pref!=='maq')why.push(`Ficaram fora até você aprender com o professor: ${TECNICOS.filter(e=>!sabe.includes(e)).map(e=>E0[e].name.toLowerCase()).join(', ')}.`);
  if(div==='abc'&&n<6)why.push('Divisão por músculo, como você pediu. Com esses dias, alguns músculos são treinados uma vez por semana. O recomendado é duas.');
  if(mob)why.push(a.trab==='sentado'?'Você passa o dia sentado: o aquecimento solta coluna e quadril.':'O aquecimento prepara quadril e coluna.');
  if(cardio)why.push(curto?'Cardio no fim. Encurtei em alguns dias para caber no seu tempo.':`${cardio} minutos de cardio no fim, para não atrapalhar a musculação.`);
  if(usa('frances'))why.push('Tríceps acima da cabeça: cresceu mais do que o tríceps polia em estudo de 12 semanas.');
  if(out.some(p=>p.items.some(i=>i.e==='flexora'&&i.v)))why.push('Flexora sentada: o posterior cresceu mais do que na deitada.');
  if(usa('panturrilha')||usa('pantc'))why.push('Panturrilha em pé: sentado, a parte mais visível quase não cresceu.');
  why.push('Termine cada série sentindo que ainda faria mais 2 ou 3 repetições. Não precisa chegar à falha.');
  if(n===1)why.push('Com um dia por semana, use o corpo todo. Se conseguir um segundo dia, o resultado melhora bastante.');
  for(const d of dor)why.push(`Dor (${lab[d]}): ficaram fora ${(a.dorn==='leve'?EVLEVE:EVITA)[d].filter(e=>E0[e].eq.some(q=>tem.includes(q))).map(e=>E0[e].name.toLowerCase()).join(', ')||'os exercícios que forçam a região'}.`);
  if(leve||old||jovem||dor.length)why.push('Pelo menos 12 repetições por série, com cargas mais leves.');
  if(out.some(p=>p.items.filter(i=>E0[i.e].tipo==='forca').length<3))why.push('Com tantos exercícios fora, algum treino ficou curto. Complete depois na aba Treinos.');
  const vol=volume(out.flatMap(p=>p.items.filter(i=>E0[i.e].tipo==='forca').map(i=>[grupoDe(i.e,i.v),secDe(i.e,i.v),i.s])));
  const aviso=[pr&&PROTE[pr],dor.length&&a.dorn==='forte'&&'Dor forte, em repouso ou com formigamento precisa de avaliação. Procure um médico ou fisioterapeuta antes de treinar essa região.',leve&&(a.lib==='sim'?'Esta é uma versão leve. Mostre ao professor e aumente aos poucos, dentro do que seu médico liberou.':'Converse com seu médico antes de começar. Esta é uma versão leve para você mostrar na consulta e ao professor.'),jovem&&'Treine sempre com a supervisão do professor da academia.'].filter(Boolean).join(' ');
  return{out,why,vol,aviso}}

// ---------- Check-in do dia: adapta só o treino de hoje
function ajusta(items,ck,a){
  const l=JSON.parse(JSON.stringify(items)),muda=[],b={...a,dor:ck.dor,dorn:'media'};let o=[];
  for(const i of l){if(!ck.dor.length||!temDor(i.e,b)){o.push(i);continue}
    const z=alternativas(i.e,i.v,{...b,dor:[...new Set([...(a?.dor||[]),...ck.dor])]},[...l,...o].map(x=>x.e)).find(z=>E0[z.split(':')[0]].ev!=='D');
    if(z){const[e,v]=z.split(':');muda.push(`${E0[i.e].name} virou ${E0[e].name.toLowerCase()}`);o.push({...i,e,v:+v,r:Math.max(i.r,12)})}else muda.push(`${E0[i.e].name} saiu`)}
  if(ck.en==='baixa'){if(o.some(i=>i.s>2))muda.push('Uma série a menos por exercício');o.forEach(i=>i.s=i.s>2?i.s-1:i.s);muda.push('Carga 10% menor')}
  if(ck.t){const q=o.length;o=caber(o,ck.t);if(o.length<q)muda.push(`${q-o.length===1?'1 exercício ficou':q-o.length+' exercícios ficaram'} de fora para caber em ${ck.t} min`)}
  return{o,muda}}
// corta exercícios do fim até caber no tempo
const caber=(items,min)=>{let l=JSON.parse(JSON.stringify(items));if(!min)return l;while(l.length>2&&minutos(l)>min)l.pop();while(minutos(l)>min&&l.some(i=>i.s>2))l.forEach(i=>i.s=Math.max(2,i.s-1));return l};

// ---------- Revisão periódica: ajusta a ficha inteira
function revisa(planos,rv,a){
  const ps=JSON.parse(JSON.stringify(planos)),m=[],f=i=>E0[i.e]?.tipo==='forca';
  if(rv.dif==='facil'){let n=0;for(const p of ps)for(const i of p.items.filter(f).slice(0,3))if(i.s<4){i.s++;n++}if(n)m.push('Mais uma série nos 3 primeiros exercícios de cada treino')}
  if(rv.dif==='dificil'){let n=0;for(const p of ps)for(const i of p.items.filter(f))if(i.s>2){i.s--;n++}m.push(n?'Uma série a menos por exercício':'As séries já estão no mínimo. Diminua a carga')}
  for(const k of rv.sai){const[e,v]=k.split(':');let novo='';for(const p of ps)for(const i of p.items)if(i.e===e&&i.v===+v){const z=alternativas(e,v,{...a,fora:[...(a?.fora||[]),...rv.sai.map(q=>q.split(':')[0])]},p.items.map(q=>q.e))[0];if(z){i.e=z.split(':')[0];i.v=+z.split(':')[1];novo=E0[i.e].name}}if(novo)m.push(`${E0[e]?.name} vira ${novo.toLowerCase()}`)}
  if(rv.foco){let n=0;for(const p of ps){const i=p.items.find(i=>f(i)&&grupoDe(i.e,i.v)===rv.foco);if(i&&i.s<5){i.s++;n++}}
    if(n)m.push(`Mais séries de ${rv.foco.toLowerCase()}`);else{const vg=Object.values(VAGA).flat().filter(z=>!ps[0].items.some(i=>i.e===z.split(':')[0])&&!(a?.fora||[]).includes(z.split(':')[0])&&!rv.sai.some(k=>k.split(':')[0]===z.split(':')[0])&&!(a?.sabe&&TECNICOS.includes(z.split(':')[0])&&!a.sabe.includes(z.split(':')[0]))&&grupoDe(...z.split(':'))===rv.foco&&!temDor(z.split(':')[0],a)&&(temEq(a)).includes(E0[z.split(':')[0]].eq[z.split(':')[1]])&&E0[z.split(':')[0]].nv[z.split(':')[1]]<=+(a?.exp??3))[0];if(vg&&ps[0]){ps[0].items.push(it(vg));m.push(`${E0[vg.split(':')[0]].name} entra em ${ps[0].name}`)}}}
  if(rv.t==='curto')for(const p of ps)p.items=caber(p.items,Math.max(25,minutos(p.items)-10));
  if(rv.t==='curto')m.push('Treinos cerca de 10 minutos menores');
  if(rv.t==='sobra'){const vol=volume(ps.flatMap(p=>p.items.filter(f).map(i=>[grupoDe(i.e,i.v),secDe(i.e,i.v),i.s])));
    for(const p of ps){const ja=p.items.map(i=>i.e),tem=temEq(a),gs=new Set(p.items.filter(f).map(i=>grupoDe(i.e,i.v)));
      const c=Object.values(VAGA).flat().filter(z=>{const[e,v]=z.split(':');return!ja.includes(e)&&gs.has(grupoDe(e,v))&&tem.includes(E0[e].eq[v])&&E0[e].nv[v]<=+(a?.exp??3)&&!temDor(e,a)&&!(a?.fora||[]).includes(e)&&!(a?.sabe&&TECNICOS.includes(e)&&!a.sabe.includes(e))}).sort((x,y)=>vol[grupoDe(...x.split(':'))]-vol[grupoDe(...y.split(':'))])[0];
      if(c){const k=p.items.findIndex(i=>E0[i.e]?.tipo==='cardio'),n=it(c);vol[grupoDe(...c.split(':'))]+=3;k<0?p.items.push(n):p.items.splice(k,0,n);m.push(`${E0[n.e].name} entra em ${p.name}`)}}}
  return{ps,m}}

// ---------- Alimentação: só sugestões gerais, baseadas no Guia Alimentar para a População Brasileira. Plano individual é com nutricionista.
const GUIA='https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf';
const ALIM={
fome:[['boa','Como bem'],['pouca','Fico satisfeito rápido']],
cond:[['diab','Diabetes'],['rim','Doença nos rins'],['grav','Gravidez ou amamentação'],['alerg','Alergia alimentar ou doença celíaca'],['bari','Bariátrica ou remédio para emagrecer'],['press','Pressão alta']],
estilo:[['tudo','Como de tudo'],['semverm','Sem carne vermelha'],['pesc','Só peixe'],['veg','Vegetariano'],['vegano','Vegano']],
reg:[['','Tanto faz'],['n','Norte'],['d','Nordeste'],['o','Centro-Oeste'],['u','Sudeste'],['s','Sul']],
evita:[['l','Leite'],['g','Glúten'],['o','Ovo'],['P','Peixe'],['R','Camarão'],['a','Amendoim'],['c','Castanhas'],['j','Soja'],['S','Porco']],
nref:[['3','3 refeições'],['4','4 refeições'],['5','5 refeições']],
hora:[['manha','De manhã'],['almoco','No almoço'],['tarde','À tarde'],['noite','À noite']],
onde:[['casa','Em casa'],['marmita','Levo marmita'],['fora','Restaurante']],
bolso:[['eco','Mais em conta'],['livre','Sem limite']],
dif:[['tempo','Falta de tempo'],['noite','Belisco à noite'],['doce','Muito doce'],['pulo','Pulo refeições'],['fora','Como muito fora'],['bebida','Refrigerante ou suco pronto'],['alcool','Álcool'],['cozinha','Não sei cozinhar']]};
const HABITO={tempo:['Cozinhe uma vez, coma três','Faça arroz e feijão a mais e congele em porções. Assim o almoço de dia corrido já começa pronto.'],
noite:['Jante de verdade','Beliscar à noite costuma ser fome acumulada. Faça uma refeição completa e deixe uma fruta à mão.'],
doce:['Fruta à vista, doce com calma','Deixe frutas onde você vê. Quando quiser um doce, sente e aproveite, sem proibir.'],
pulo:['Escolha uma refeição para não pular','Marque um horário para ela nesta semana. Comer com regularidade evita chegar com fome demais à próxima.'],
fora:['No restaurante, comece pela comida de casa','Prefira lugares por quilo ou prato feito: arroz, feijão, salada, legumes e uma carne ou ovo.'],
bebida:['Água primeiro','Leve uma garrafa com você e troque uma bebida adoçada por dia. Água com limão ou hortelã também vale.'],
alcool:['Combine dias sem álcool','Escolha antes quais dias da semana ficam sem. Se for difícil parar, procure um médico ou o CAPS da sua cidade.'],
cozinha:['Aprenda um prato por semana','Comece por ovo mexido, legumes no forno ou frango na panela. Repita até sair sem receita.'],
geral:['Metade do prato colorida','No almoço ou no jantar, coloque primeiro salada e legumes. Depois arroz, feijão e uma carne, ovo ou outra opção.']};
// pressão alta ainda recebe cardápio; as outras situações vão direto para o profissional
const soProf=(f,a)=>f.rel==='dif'||a?.rel==='dif'?'rel':+a?.idade<18?'idade':(a?.med||[]).includes('cir')||(a?.acomp||[]).some(x=>x==='bari'||x==='remedio')||(f.cond||[]).some(x=>x!=='press')?'cond':'';
const PERGUNTAS=['Qual ritmo de mudança faz sentido para o meu caso?','Quanta proteína preciso para manter o músculo com este treino?','O que comer antes e depois no meu horário de treino?','Preciso de exames ou de suplemento?','Como encaixar as comidas de que gosto e os fins de semana?'];
// desenho do prato: cada alimento é uma forma simples
const COMIDA={arroz:'<g fill="#fff"><ellipse rx="25" ry="17"/></g><g fill="#ddd6cc"><ellipse cx="-10" cy="-4" rx="4" ry="2"/><ellipse cx="4" cy="-8" rx="4" ry="2"/><ellipse cx="11" cy="3" rx="4" ry="2"/><ellipse cx="-3" cy="6" rx="4" ry="2"/></g>',feijao:'<g fill="#7a3b2e"><ellipse cx="-13" cy="-4" rx="9" ry="6"/><ellipse cx="5" cy="-9" rx="9" ry="6"/><ellipse cx="14" cy="4" rx="9" ry="6"/><ellipse cx="-4" cy="7" rx="9" ry="6"/></g>',folha:'<g fill="#3dbb74"><circle cx="-11" cy="0" r="12"/><circle cx="5" cy="-8" r="12"/><circle cx="12" cy="6" r="11"/></g><path d="M-14 4L10-4" stroke="#24804c" stroke-width="3" stroke-linecap="round"/>',frango:'<path d="M-20 6q-4-18 14-18 24-2 26 10 0 12-18 13-20 1-22-5z" fill="#d99a4e"/><path d="M-8-6l7 14M4-8l7 14" stroke="#a86a28" stroke-width="3" stroke-linecap="round"/>',carne:'<g fill="#8a4a35"><circle cx="-10" cy="0" r="10"/><circle cx="4" cy="-6" r="10"/><circle cx="11" cy="5" r="9"/></g>',peixe:'<path d="M-22 0q16-18 34 0-18 18-34 0zM10 0l14-10v20z" fill="#7fb3d5"/><circle cx="-13" cy="-2" r="2" fill="#19171b"/>',ovo:'<path d="M-22 2q0-18 20-16 24-2 23 12-2 16-22 15-20 2-21-11z" fill="#fff"/><circle r="8" fill="#f8ca24"/>',batata:'<g fill="#f0cf6b"><ellipse cx="-8" cy="-3" rx="13" ry="10"/><ellipse cx="9" cy="5" rx="12" ry="9"/></g>',cenoura:'<g fill="#fb8a3c"><circle cx="-11" cy="-3" r="8"/><circle cx="5" cy="-7" r="8"/><circle cx="8" cy="8" r="8"/></g>',tomate:'<g fill="#ee4757"><circle cx="-8" cy="0" r="10"/><circle cx="9" cy="3" r="9"/></g>',macarrao:'<g fill="none" stroke="#f0cf6b" stroke-width="4"><circle r="16"/><circle r="9"/><path d="M-20 4q20 16 40 0"/></g>',grao:'<g fill="#e3bd76"><circle cx="-11" cy="-4" r="7"/><circle cx="4" cy="-8" r="7"/><circle cx="12" cy="4" r="7"/><circle cx="-3" cy="6" r="7"/></g>',pao:'<path d="M-22 10v-12q0-13 22-13t22 13v12q0 4-4 4h-36q-4 0-4-4z" fill="#d99a4e"/><path d="M-16 9v-10q0-9 16-9t16 9v10z" fill="#f6dfb4"/>',mamao:'<path d="M-22-6h44q-4 20-22 20t-22-20z" fill="#fb8a3c"/><g fill="#19171b"><circle cx="-7" cy="1" r="2.5"/><circle cx="1" cy="3" r="2.5"/><circle cx="8" cy="0" r="2.5"/></g>',milho:'<ellipse rx="24" ry="12" fill="#f8ca24"/><path d="M-12-9v18M-4-11v22M4-11v22M12-9v18M-22 0h44" stroke="#c99a10" stroke-width="2"/>',iogurte:'<path d="M-20-12h40l-6 26h-28z" fill="#4c8dff"/><ellipse cy="-12" rx="20" ry="7" fill="#fff"/>',banana:'<path d="M-20-8q6 20 34 12l6-6q-22 4-34-10z" fill="#f8ca24" stroke="#c99a10" stroke-width="1.5"/>',maca:'<path d="M0-8q14-8 17 6 0 18-17 16-17 2-17-16 3-14 17-6z" fill="#ee4757"/><path d="M0-8q0-8 6-10" stroke="#5a3a20" stroke-width="3" fill="none"/>',tapioca:'<path d="M-24 6a24 20 0 0 1 48 0z" fill="#fff"/><path d="M-24 6h48" stroke="#ddd6cc" stroke-width="4"/>',queijo:'<path d="M-18 8v-10l32-10v20z" fill="#fff3c4"/><circle cx="2" cy="2" r="3" fill="#e0c46a"/>'};
