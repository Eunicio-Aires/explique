
export type Disciplina = "Matematica" | "Fisica" | "Quimica";
export type Classe = "10.ª classe" | "11.ª classe" | "12.ª classe";
export type Dificuldade = "Basico" | "Intermedio" | "Avancado";

export type Exercicio = {
  id: string;
  disciplina: Disciplina;
  classe: Classe;
  tema: string;
  dificuldade: Dificuldade;
  enunciado: string;
};

const criarExercicios = (
  disciplina: Disciplina,
  classe: Classe,
  exercicios: Omit<Exercicio, "disciplina" | "classe" | "id">[]
): Exercicio[] =>
  exercicios.map((exercicio, index) => ({
    ...exercicio,
    id: `${disciplina.toLowerCase()}-${classe.slice(0, 2)}-${index + 1}`,
    disciplina,
    classe,
  }));

export const exercicios: Exercicio[] = [
  // MATEMÁTICA — 10.ª CLASSE
  ...criarExercicios("Matematica", "10.ª classe", [
    { tema: "Equações do 2.º grau", dificuldade: "Basico", enunciado: "Resolve a equação: $$x^2-5x+6=0$$" },
    { tema: "Equações do 2.º grau", dificuldade: "Intermedio", enunciado: "Determina as raízes da equação: $$2x^2-7x+3=0$$" },
    { tema: "Funções", dificuldade: "Basico", enunciado: "Dada a função $$f(x)=2x+3$$, calcula $f(4)$ e determina o zero da função." },
    { tema: "Funções", dificuldade: "Intermedio", enunciado: "Considera $$f(x)=x^2-4x+3$$. Determina os zeros, o vértice e o eixo de simetria da parábola." },
    { tema: "Trigonometria", dificuldade: "Basico", enunciado: "Num triângulo rectângulo, a hipotenusa mede 10 cm e o cateto oposto a um ângulo mede 5 cm. Determina o seno desse ângulo." },
    { tema: "Trigonometria", dificuldade: "Intermedio", enunciado: "Calcula o valor de $$\\sin 30^\\circ+\\cos 60^\\circ+\\tan 45^\\circ$$" },
    { tema: "Radicais", dificuldade: "Basico", enunciado: "Simplifica a expressão: $$\\sqrt{50}+2\\sqrt{8}-\\sqrt{18}$$" },
    { tema: "Potências", dificuldade: "Intermedio", enunciado: "Simplifica, apresentando o resultado como uma única potência: $$\\frac{2^5\\times 2^3}{2^4}$$" },
    { tema: "Geometria analítica", dificuldade: "Intermedio", enunciado: "Determina a distância entre os pontos $A(2,3)$ e $B(6,6)$ no plano cartesiano." },
    { tema: "Progressões", dificuldade: "Avancado", enunciado: "Numa progressão aritmética, o primeiro termo é 4 e a razão é 3. Determina o 20.º termo e a soma dos primeiros 20 termos." },
  ]),

  // MATEMÁTICA — 11.ª CLASSE
  ...criarExercicios("Matematica", "11.ª classe", [
    { tema: "Trigonometria", dificuldade: "Basico", enunciado: "Sabendo que $$\\sin x=\\frac{3}{5}$$ e que $x$ é um ângulo agudo, determina $\\cos x$ e $\\tan x$." },
    { tema: "Trigonometria", dificuldade: "Intermedio", enunciado: "Resolve, no intervalo $[0^\\circ,360^\\circ]$: $$2\\sin x=1$$" },
    { tema: "Logaritmos", dificuldade: "Basico", enunciado: "Calcula: $$\\log_2 32+\\log_3 27$$" },
    { tema: "Logaritmos", dificuldade: "Intermedio", enunciado: "Resolve a equação: $$\\log_2(x-1)=3$$" },
    { tema: "Funções exponenciais", dificuldade: "Basico", enunciado: "Calcula o valor de $$f(3)$$, sabendo que $$f(x)=2^{x+1}$$." },
    { tema: "Funções exponenciais", dificuldade: "Intermedio", enunciado: "Resolve a equação exponencial: $$3^{2x-1}=27$$" },
    { tema: "Sucessões", dificuldade: "Intermedio", enunciado: "Uma sucessão é definida por $$u_n=2n^2-1$$. Determina os quatro primeiros termos e o 10.º termo." },
    { tema: "Combinatória", dificuldade: "Basico", enunciado: "De quantas maneiras diferentes se podem organizar 5 livros distintos numa prateleira?" },
    { tema: "Probabilidades", dificuldade: "Intermedio", enunciado: "Lança-se um dado equilibrado de seis faces. Qual é a probabilidade de sair um número par ou maior que 4?" },
    { tema: "Geometria analítica", dificuldade: "Avancado", enunciado: "Determina a equação da recta que passa pelos pontos $A(1,2)$ e $B(3,6)$." },
  ]),

  // MATEMÁTICA — 12.ª CLASSE
  ...criarExercicios("Matematica", "12.ª classe", [
    { tema: "Números complexos", dificuldade: "Basico", enunciado: "Considera $z=3+4i$. Determina a parte real, a parte imaginária, o conjugado e o módulo de $z$." },
    { tema: "Números complexos", dificuldade: "Intermedio", enunciado: "Calcula o quociente e apresenta o resultado na forma algébrica: $$z=\\frac{2+2\\sqrt{3}i}{1+\\sqrt{3}i}$$" },
    { tema: "Números complexos", dificuldade: "Avancado", enunciado: "Considera $w=-1+\\sqrt{3}i$. Determina $w^6$ na forma algébrica, utilizando a forma trigonométrica." },
    { tema: "Limites", dificuldade: "Basico", enunciado: "Calcula o limite: $$\\lim_{x\\to 2}(3x+1)$$" },
    { tema: "Limites", dificuldade: "Intermedio", enunciado: "Determina: $$\\lim_{x\\to 2}\\frac{x^2-4}{x-2}$$" },
    { tema: "Derivadas", dificuldade: "Basico", enunciado: "Determina a derivada da função: $$f(x)=3x^2+5x-2$$" },
    { tema: "Derivadas", dificuldade: "Intermedio", enunciado: "Dada a função $$f(x)=x^3-3x^2+2$$, determina os pontos críticos." },
    { tema: "Estudo de funções", dificuldade: "Avancado", enunciado: "Estuda a monotonia da função $$f(x)=x^2-4x+1$$, identificando os intervalos de crescimento e decrescimento." },
    { tema: "Probabilidades", dificuldade: "Intermedio", enunciado: "Uma caixa contém 4 bolas vermelhas e 6 azuis. Retiram-se duas bolas sem reposição. Determina a probabilidade de ambas serem vermelhas." },
    { tema: "Integrais", dificuldade: "Avancado", enunciado: "Calcula a integral indefinida: $$\\int(3x^2-4x+2)\\,dx$$" },
  ]),

  // FÍSICA — 10.ª CLASSE
  ...criarExercicios("Fisica", "10.ª classe", [
    { tema: "Cinemática", dificuldade: "Basico", enunciado: "Um automóvel percorre 150 km em 3 horas, com velocidade constante. Determina a sua velocidade média em km/h e em m/s." },
    { tema: "Movimento uniforme", dificuldade: "Basico", enunciado: "Um ciclista desloca-se a 5 m/s durante 40 segundos. Calcula a distância percorrida." },
    { tema: "Movimento uniformemente variado", dificuldade: "Intermedio", enunciado: "Um corpo parte do repouso e adquire uma aceleração constante de $2\\,m/s^2$. Determina a velocidade ao fim de 8 segundos." },
    { tema: "Queda livre", dificuldade: "Intermedio", enunciado: "Um objecto é abandonado de uma altura de 20 m. Desprezando a resistência do ar e considerando $g=10\\,m/s^2$, calcula o tempo de queda." },
    { tema: "Forças", dificuldade: "Basico", enunciado: "Um corpo de massa 5 kg sofre uma aceleração de $3\\,m/s^2$. Determina a força resultante aplicada." },
    { tema: "Leis de Newton", dificuldade: "Intermedio", enunciado: "Um bloco de 10 kg é puxado por uma força horizontal de 50 N. Se a força de atrito for 10 N, determina a aceleração do bloco." },
    { tema: "Trabalho e energia", dificuldade: "Basico", enunciado: "Uma força constante de 20 N desloca um objecto por 5 m na mesma direcção da força. Calcula o trabalho realizado." },
    { tema: "Energia potencial", dificuldade: "Intermedio", enunciado: "Um corpo de 2 kg encontra-se a uma altura de 10 m. Considerando $g=10\\,m/s^2$, determina a sua energia potencial gravítica." },
    { tema: "Pressão", dificuldade: "Basico", enunciado: "Uma força de 200 N actua perpendicularmente sobre uma superfície de $4\\,m^2$. Calcula a pressão exercida." },
    { tema: "Densidade", dificuldade: "Avancado", enunciado: "Um objecto tem massa de 540 g e volume de $200\\,cm^3$. Determina a sua densidade em $g/cm^3$ e em $kg/m^3$." },
  ]),

  // FÍSICA — 11.ª CLASSE
  ...criarExercicios("Fisica", "11.ª classe", [
    { tema: "Dinâmica", dificuldade: "Intermedio", enunciado: "Um corpo de 4 kg parte do repouso e fica sujeito a uma força resultante de 12 N. Determina a aceleração e a velocidade após 5 segundos." },
    { tema: "Quantidade de movimento", dificuldade: "Basico", enunciado: "Uma bola de 0,5 kg desloca-se a 8 m/s. Calcula a sua quantidade de movimento." },
    { tema: "Impulso", dificuldade: "Intermedio", enunciado: "Uma força média de 30 N actua durante 0,2 s sobre um corpo. Determina o impulso da força." },
    { tema: "Conservação da energia", dificuldade: "Intermedio", enunciado: "Um corpo de 2 kg cai de uma altura de 5 m. Desprezando a resistência do ar, determina a velocidade imediatamente antes de atingir o solo. Considera $g=10\\,m/s^2$." },
    { tema: "Movimento circular", dificuldade: "Basico", enunciado: "Uma roda completa 20 voltas em 10 segundos. Determina a frequência e o período do movimento." },
    { tema: "Gravitação", dificuldade: "Avancado", enunciado: "Dois corpos de massas 5 kg e 10 kg estão separados por 2 m. Calcula a força gravitacional entre eles, usando $G=6,67\\times10^{-11}\\,N\\,m^2/kg^2$." },
    { tema: "Termodinâmica", dificuldade: "Basico", enunciado: "Uma quantidade de calor de 4 200 J é fornecida a 1 kg de água. Considerando o calor específico da água igual a $4 200\\,J/(kg\\cdot^\\circ C)$, determina a variação da temperatura." },
    { tema: "Ondas", dificuldade: "Intermedio", enunciado: "Uma onda tem frequência de 50 Hz e comprimento de onda de 4 m. Calcula a velocidade de propagação." },
    { tema: "Óptica", dificuldade: "Intermedio", enunciado: "Um objecto encontra-se a 30 cm de uma lente convergente cuja distância focal é 10 cm. Determina a distância da imagem usando a equação das lentes." },
    { tema: "Electricidade", dificuldade: "Avancado", enunciado: "Um resistor de 6 Ω é ligado a uma fonte de 12 V. Calcula a corrente eléctrica e a potência dissipada." },
  ]),

  // FÍSICA — 12.ª CLASSE
  ...criarExercicios("Fisica", "12.ª classe", [
    { tema: "Campo eléctrico", dificuldade: "Basico", enunciado: "Uma carga de $2\\times10^{-6}\\,C$ está sujeita a uma força eléctrica de $0,04\\,N$. Determina a intensidade do campo eléctrico." },
    { tema: "Lei de Coulomb", dificuldade: "Intermedio", enunciado: "Duas cargas de $2\\times10^{-6}\\,C$ e $3\\times10^{-6}\\,C$ estão separadas por 0,3 m no vácuo. Calcula a força eléctrica entre elas. Usa $k=9\\times10^9\\,N\\,m^2/C^2$." },
    { tema: "Potencial eléctrico", dificuldade: "Intermedio", enunciado: "Uma carga de $4\\,\\mu C$ possui energia potencial eléctrica de 0,02 J. Determina o potencial eléctrico." },
    { tema: "Corrente eléctrica", dificuldade: "Basico", enunciado: "Uma carga eléctrica de 120 C atravessa a secção de um condutor em 2 minutos. Calcula a intensidade da corrente." },
    { tema: "Circuitos eléctricos", dificuldade: "Intermedio", enunciado: "Três resistências de 2 Ω, 4 Ω e 6 Ω estão ligadas em série a uma fonte de 24 V. Determina a resistência equivalente e a corrente total." },
    { tema: "Magnetismo", dificuldade: "Intermedio", enunciado: "Um fio de 0,5 m percorrido por uma corrente de 4 A está perpendicular a um campo magnético de 0,2 T. Determina a força magnética." },
    { tema: "Indução electromagnética", dificuldade: "Avancado", enunciado: "O fluxo magnético através de uma bobina de 100 espiras varia de 0,02 Wb para 0,08 Wb em 0,3 s. Determina a força electromotriz induzida média." },
    { tema: "Física moderna", dificuldade: "Intermedio", enunciado: "Calcula a energia de um fotão cuja frequência é $5\\times10^{14}\\,Hz$. Usa $h=6,63\\times10^{-34}\\,J\\cdot s$." },
    { tema: "Efeito fotoeléctrico", dificuldade: "Avancado", enunciado: "A energia de um fotão incidente é $5\\times10^{-19}\\,J$ e a função trabalho de um material é $2\\times10^{-19}\\,J$. Determina a energia cinética máxima dos electrões emitidos." },
    { tema: "Radioactividade", dificuldade: "Avancado", enunciado: "Uma amostra radioactiva tem massa inicial de 80 g e período de semidesintegração de 5 dias. Determina a massa restante após 15 dias." },
  ]),

  // QUÍMICA — 10.ª CLASSE
  ...criarExercicios("Quimica", "10.ª classe", [
    { tema: "Estrutura atómica", dificuldade: "Basico", enunciado: "Um átomo possui número atómico 11 e número de massa 23. Determina o número de protões, neutrões e electrões do átomo neutro." },
    { tema: "Tabela periódica", dificuldade: "Basico", enunciado: "Indica o período, o grupo e o número de electrões de valência de um elemento com número atómico 17." },
    { tema: "Distribuição electrónica", dificuldade: "Intermedio", enunciado: "Escreve a distribuição electrónica do átomo de cálcio, cujo número atómico é 20." },
    { tema: "Ligações químicas", dificuldade: "Basico", enunciado: "Explica a formação da ligação iónica no cloreto de sódio ($NaCl$), identificando os iões envolvidos." },
    { tema: "Ligações químicas", dificuldade: "Intermedio", enunciado: "Representa a estrutura de Lewis da molécula de água ($H_2O$) e explica o tipo de ligação existente." },
    { tema: "Funções inorgânicas", dificuldade: "Basico", enunciado: "Classifica as seguintes substâncias como ácido, base, óxido ou sal: $HCl$, $NaOH$, $CaO$ e $NaCl$." },
    { tema: "Reacções químicas", dificuldade: "Intermedio", enunciado: "Acerta a equação química: $$Fe+O_2\\rightarrow Fe_2O_3$$" },
    { tema: "Massa molar", dificuldade: "Intermedio", enunciado: "Calcula a massa molar da água ($H_2O$), considerando $H=1$ e $O=16\\,g/mol$." },
    { tema: "Quantidade de matéria", dificuldade: "Basico", enunciado: "Determina o número de mols existentes em 36 g de água. Considera a massa molar igual a 18 g/mol." },
    { tema: "Soluções", dificuldade: "Avancado", enunciado: "Dissolvem-se 10 g de sal em água até obter 500 mL de solução. Calcula a concentração comum em g/L." },
  ]),

  // QUÍMICA — 11.ª CLASSE
  ...criarExercicios("Quimica", "11.ª classe", [
    { tema: "Estequiometria", dificuldade: "Intermedio", enunciado: "Considera a reacção $$2H_2+O_2\\rightarrow 2H_2O$$. Se reagirem 4 mol de hidrogénio com oxigénio em excesso, quantos mol de água se formam?" },
    { tema: "Estequiometria", dificuldade: "Avancado", enunciado: "Na reacção $$CaCO_3\\rightarrow CaO+CO_2$$, calcula a massa de $CO_2$ produzida pela decomposição de 100 g de $CaCO_3$. Usa $Ca=40$, $C=12$ e $O=16$." },
    { tema: "Concentração molar", dificuldade: "Basico", enunciado: "Dissolvem-se 0,5 mol de soluto até perfazer 2 L de solução. Determina a molaridade." },
    { tema: "Diluição", dificuldade: "Intermedio", enunciado: "Que volume de uma solução de 2 mol/L é necessário para preparar 500 mL de uma solução de 0,5 mol/L?" },
    { tema: "Ácidos e bases", dificuldade: "Basico", enunciado: "Identifica os ácidos e as bases segundo Brønsted-Lowry na reacção: $$HCl+H_2O\\rightarrow H_3O^++Cl^-$$" },
    { tema: "pH", dificuldade: "Intermedio", enunciado: "Calcula o pH de uma solução cuja concentração de iões hidrogénio é $[H^+]=10^{-3}\\,mol/L$." },
    { tema: "Oxidação-redução", dificuldade: "Intermedio", enunciado: "Determina os números de oxidação de todos os elementos na substância $H_2SO_4$." },
    { tema: "Termoquímica", dificuldade: "Intermedio", enunciado: "Uma reacção liberta 250 kJ de energia. Classifica-a como endotérmica ou exotérmica e indica o sinal de $\\Delta H$." },
    { tema: "Velocidade das reacções", dificuldade: "Basico", enunciado: "Explica como o aumento da temperatura influencia a velocidade de uma reacção química, utilizando a teoria das colisões." },
    { tema: "Equilíbrio químico", dificuldade: "Avancado", enunciado: "Considera $$N_2+3H_2\\rightleftharpoons 2NH_3$$. Explica como o aumento da pressão afecta o equilíbrio, segundo o princípio de Le Chatelier." },
  ]),

  // QUÍMICA — 12.ª CLASSE
  ...criarExercicios("Quimica", "12.ª classe", [
    { tema: "Equilíbrio químico", dificuldade: "Intermedio", enunciado: "Para a reacção $$H_2+I_2\\rightleftharpoons 2HI$$, escreve a expressão da constante de equilíbrio $K_c$." },
    { tema: "Equilíbrio químico", dificuldade: "Avancado", enunciado: "Num recipiente de 1 L, no equilíbrio existem 0,2 mol de $H_2$, 0,2 mol de $I_2$ e 1,2 mol de $HI$. Calcula $K_c$ para $$H_2+I_2\\rightleftharpoons 2HI$$." },
    { tema: "Ácidos e bases", dificuldade: "Intermedio", enunciado: "Uma solução de ácido forte apresenta concentração de $10^{-2}\\,mol/L$. Determina o pH e o pOH, considerando 25 °C." },
    { tema: "Produto de solubilidade", dificuldade: "Avancado", enunciado: "Para um sal pouco solúvel $AgCl$, escreve a expressão do produto de solubilidade $K_{ps}$ em função das concentrações dos iões." },
    { tema: "Electroquímica", dificuldade: "Basico", enunciado: "Define oxidação e redução em termos de transferência de electrões e identifica qual ocorre no ânodo." },
    { tema: "Pilhas electroquímicas", dificuldade: "Intermedio", enunciado: "Numa pilha, o eléctrodo de zinco tem potencial padrão de redução de -0,76 V e o de cobre de +0,34 V. Calcula a força electromotriz padrão da pilha." },
    { tema: "Electrólise", dificuldade: "Avancado", enunciado: "Durante uma electrólise, uma corrente de 2 A atravessa uma solução durante 30 minutos. Calcula a carga eléctrica total transportada." },
    { tema: "Química orgânica", dificuldade: "Basico", enunciado: "Identifica a função orgânica dos seguintes compostos: $CH_3OH$, $CH_3COOH$ e $CH_3CHO$." },
    { tema: "Hidrocarbonetos", dificuldade: "Intermedio", enunciado: "Escreve as fórmulas estruturais e os nomes dos três primeiros alcanos da série homóloga." },
    { tema: "Reacções orgânicas", dificuldade: "Avancado", enunciado: "Escreve a equação da reacção de esterificação entre ácido etanoico e etanol, identificando o éster e a água formados." },
  ]),
];

export const disciplinas: Disciplina[] = [
  "Matematica",
  "Fisica",
  "Quimica",
];

export const classes: Classe[] = [
  "10.ª classe",
  "11.ª classe",
  "12.ª classe",
];

export const nomesDisciplinas: Record<Disciplina, string> = {
  Matematica: "Matemática",
  Fisica: "Física",
  Quimica: "Química",
};
