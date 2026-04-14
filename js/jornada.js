const missions = [
  {
    id: 1,
    title: "Variables - As Fundações",
    icon: "🧱",
    concept: `
      <div class="concept-explanation">
        <h3>🧱 O Primeiro Passo: Variáveis</h3>
        <p>Assim como um mapa precisa de pontos de referência, JavaScript precisa de <strong>variáveis</strong> para guardar informações. Pense nelas como caixinhas onde você armazena valores.</p>
        <p>Existem três formas de criar variáveis:</p>
        <ul>
          <li><code>let</code> - Variável que pode mudar (reassign)</li>
          <li><code>const</code> - Variável que não pode mudar (constante)</li>
          <li><code>var</code> - Forma antiga (evitar)</li>
        </ul>
        <div class="tip-box">
          <strong>💡 Dica:</strong> Use <code>const</code> por padrão, e <code>let</code> apenas quando precisar mudar o valor. Isso torna seu código mais previsível!
        </div>
      </div>
    `,
    code: `// Vamos criar nosso primeiro mapa de sabedoria
// Cada variável é um ponto no mapa

const nome = "Conhecimento Oculto";  // Texto (string)
let nivel = 1;                        // Número (number)
const descoberta = true;               // Verdadeiro/Falso (boolean)

// Console.log é como escrever no diário de bordo
console.log("%c=== JORNADA INICIADA ===", "color: #c9a84c; font-size: 14px;");
console.log("Nome:", nome);
console.log("Nível:", nivel);
console.log("Descoberta em andamento:", descoberta);

// Arrays - listas de valores
const mapas = ["Correspondência", "Não-Dualidade", "Sombra", "Ritmo"];
console.log("\\nMapas conhecidos:", mapas);

// Objects - mapas complexos
const viajante = {
  nome: nome,
  nivel: nivel,
  habilidades: ["observação", "reflexão", "prática"]
};

console.log("Viajante:", viajante);`,
    expectedConcepts: ["let", "const", "console.log", "array", "object"]
  },
  {
    id: 2,
    title: "Functions - Os Feitiços",
    icon: "✨",
    concept: `
      <div class="concept-explanation">
        <h3>✨ O Poder das Funções</h3>
        <p>Funções são como <strong>feitiços</strong> - elas executam ações específicas. Pense nelas como receitas: você define os ingredientes (parâmetros) e o que fazer com eles.</p>
        <p>Uma função pode:</p>
        <ul>
          <li>Receber dados (parâmetros)</li>
          <li>Processar esses dados</li>
          <li>Retornar um resultado</li>
        </ul>
        <div class="tip-box">
          <strong>💡 Dica:</strong> Funções devem fazer <strong>uma coisa só</strong>. Isso é o princípio da responsabilidade única!
        </div>
      </div>
    `,
    code: `// Função tradicional
function calcularDescoberta(xp) {
  return xp * 2;
}

// Arrow function (forma moderna)
const transcender = (medo) => {
  return !medo;  // Inverte o valor booleano
};

// Arrow function curta (implicit return)
const dobrar = x => x * 2;

// Executando nossos feitiços
console.log("%c=== FUNÇÕES MÁGICAS ===", "color: #c9a84c;");

const xpInicial = 100;
const xpGanho = calcularDescoberta(xpInicial);
console.log("XP calculado:", xpGanho);

const meuMedo = true;
console.log("Medo original:", meuMedo);
console.log("Após transcender:", transcender(meuMedo));

console.log("Dobrar 7:", dobrar(7));

// Callback - função como argumento
const executarFeitico = (feitico, valor) => {
  console.log("Executando feitiço...");
  return feitico(valor);
};

const resultado = executarFeitico(dobrar, 5);
console.log("Resultado do callback:", resultado);`,
    expectedConcepts: ["function", "arrow function", "return", "callback"]
  },
  {
    id: 3,
    title: "Arrays - As Lists de Sabedoria",
    icon: "📜",
    concept: `
      <div class="concept-explanation">
        <h3>📜 Dominando Arrays</h3>
        <p>Arrays são <strong>listas ordenadas</strong> de valores. No nosso mapa de sabedoria, cada item tem uma posição (índice) que começa em <strong>0</strong>.</p>
        <p>Métodos essenciais:</p>
        <ul>
          <li><code>push()</code> - Adiciona no final</li>
          <li><code>pop()</code> - Remove do final</li>
          <li><code>map()</code> - Transforma cada item</li>
          <li><code>filter()</code> - Filtra itens</li>
          <li><code>reduce()</code> - Reduz a um valor</li>
          <li><code>find()</code> - Encontra primeiro item</li>
          <li><code>includes()</code> - Verifica se contém</li>
        </ul>
        <div class="tip-box">
          <strong>💡 Dica:</strong> <code>map</code> e <code>filter</code> são imutáveis - eles retornam novos arrays sem modificar o original!
        </div>
      </div>
    `,
    code: `// Criando nossa lista de mapas
const mapas = [
  { nome: "Correspondência", nivel: 1 },
  { nome: "Não-Dualidade", nivel: 2 },
  { nome: "Sombra", nivel: 3 },
  { nome: "Ritmo", nivel: 2 }
];

console.log("%c=== ARRAY MÁGICO ===", "color: #c9a84c;");

// forEach - iterar sem retornar
console.log("\\n--- forEach ---");
mapas.forEach((mapa, index) => {
  console.log(\`[\${index}] \${mapa.nome} (Nível \${mapa.nivel})\`);
});

// map - transformar (cria novo array)
console.log("\\n--- map ---");
const nomes = mapas.map(m => m.nome);
console.log("Nomes:", nomes);

// filter - filtrar elementos
console.log("\\n--- filter ---");
const nivelAlto = mapas.filter(m => m.nivel >= 2);
console.log("Mapas nível 2+:", nivelAlto);

// find - encontrar primeiro match
console.log("\\n--- find ---");
const encontrado = mapas.find(m => m.nome === "Sombra");
console.log("Encontrado:", encontrado);

// reduce - reduzir a um valor
console.log("\\n--- reduce ---");
const totalNivel = mapas.reduce((acc, m) => acc + m.nivel, 0);
console.log("Soma total de níveis:", totalNivel);

// chaining - encadeando métodos
console.log("\\n--- Encadeamento ---");
const resultado = mapas
  .filter(m => m.nivel >= 2)
  .map(m => m.nome);
console.log("Nomes filtrados:", resultado);

// includes - verificação
console.log("\\n--- includes ---");
console.log("Tem 'Sombra'?", mapas.map(m => m.nome).includes("Sombra"));`,
    expectedConcepts: ["forEach", "map", "filter", "reduce", "find", "includes", "chaining"]
  },
  {
    id: 4,
    title: "Objects - Mapas Complexos",
    icon: "🗺️",
    concept: `
      <div class="concept-explanation">
        <h3>🗺️ Objetos Estruturados</h3>
        <p>Objetos são como <strong>mapas detalhados</strong> - eles contêm múltiplas informações relacionadas. Cada informação é uma <strong>propriedade</strong> (chave: valor).</p>
        <p>Operações essenciais:</p>
        <ul>
          <li><code>Object.keys()</code> - Pegar todas as chaves</li>
          <li><code>Object.values()</code> - Pegar todos os valores</li>
          <li><code>Object.entries()</code> - Pegar pares [chave, valor]</li>
          <li><code>Object.assign()</code> - Copiar/mesclar objetos</li>
          <li><code>Object.freeze()</code> - Impedir modificações</li>
        </ul>
        <div class="tip-box">
          <strong>💡 Dica:</strong> Use <code>...</code> (spread operator) para copiar objetos de forma rasa: <code>{...obj}</code>
        </div>
      </div>
    `,
    code: `// Objeto Viajante - nosso personagem
const viajante = {
  nome: "Adepto",
  nivel: 1,
  descobertas: [],
  
  // Método - função dentro de objeto
  ganharExperiencia: function(pontos) {
    this.nivel += Math.floor(pontos / 100);
    console.log(\`\${this.nome} ganhou \${pontos} XP!\`);
  },
  
  registrarDescoberta: function(mapa) {
    this.descobertas.push(mapa);
    console.log(\`Nova descoberta: \${mapa}\`);
  }
};

console.log("%c=== OBJETO VIAJANTE ===", "color: #c9a84c;");
console.log("Viajante:", viajante);

// Destructuring - extrair valores
console.log("\\n--- Destructuring ---");
const { nome, nivel } = viajante;
console.log(\`Nome: \${nome}, Nível: \${nivel}\`);

// Spread operator - copiar e modificar
console.log("\\n--- Spread Operator ---");
const viajanteCopy = { ...viajante, nivel: 5 };
console.log("Cópia modificada:", viajanteCopy);

// Object.keys/values/entries
console.log("\\n--- Object Methods ---");
console.log("Chaves:", Object.keys(viajante));
console.log("Valores:", Object.values(viajante));
console.log("Entries:", Object.entries(viajante));

// Object.freeze - proteção
console.log("\\n--- Freeze ---");
const mapaSecreto = Object.freeze({
  nome: "Transcendência",
  nivel: 99
});

// mapaSecreto.nivel = 100; // Erro em strict mode!
// console.log(mapaSecreto); // Still original
console.log("Mapa secreto (protegido):", mapaSecreto);`,
    expectedConcepts: ["object", "this", "destructuring", "spread", "Object.keys", "Object.freeze"]
  },
  {
    id: 5,
    title: "DOM - Interagindo com o Mundo",
    icon: "🌐",
    concept: `
      <div class="concept-explanation">
        <h3>🌐 O DOM é o Mundo</h3>
        <p>O <strong>Document Object Model</strong> é como a realidade que você vê. É a representação da página HTML que o navegador cria. JavaScript pode <strong>ler</strong> e <strong>modificar</strong> esse mundo.</p>
        <p>Seleção de elementos:</p>
        <ul>
          <li><code>document.getElementById()</code> - Por ID</li>
          <li><code>document.querySelector()</code> - Primeiro match</li>
          <li><code>document.querySelectorAll()</code> - Todos os matches</li>
        </ul>
        <div class="tip-box">
          <strong>💡 Dica:</strong> <code>querySelector</code> é mais flexível - aceita qualquer selector CSS (.class, #id, tag, etc)
        </div>
      </div>
    `,
    code: `// === DOM - O Mundo Real ===

// Selecionando elementos
const hero = document.querySelector('.hero');
const title = document.querySelector('h1');
const navLinks = document.querySelectorAll('nav a');

console.log("%c=== DOM ===", "color: #c9a84c;");
console.log("Hero element:", hero);
console.log("Title:", title.textContent);
console.log("Nav links count:", navLinks.length);

// Modificando elementos
console.log("\\n--- Modificando ---");
title.textContent = "Conhecimento Oculto: JS";
title.style.color = "#c9a84c";
title.style.transition = "all 0.3s";

// Criando novos elementos
console.log("\\n--- Criando ---");
const novoElemento = document.createElement('div');
novoElemento.className = 'debug-info';
novoElemento.innerHTML = '<p>Jornada JS Ativa</p>';
novoElemento.style.cssText = 'position:fixed; bottom:20px; right:20px; background:#16161c; padding:10px; border-radius:8px; font-size:12px; color:#888;';
document.body.appendChild(novoElemento);
console.log("Debug info criado!");

// Eventos - ouvindo o mundo
console.log("\\n--- Eventos ---");
const contarClique = () => {
  console.log("Clique detectado!");
};

// title.addEventListener('click', contarClique);

// setTimeout - executa após tempo
console.log("\\n--- setTimeout ---");
setTimeout(() => {
  console.log("3 segundos se passaram...");
}, 3000);

// setInterval - executa repetidamente
console.log("\\n--- setInterval ---");
let contador = 0;
const intervalo = setInterval(() => {
  contador++;
  console.log("Tick:", contador);
  if (contador >= 3) clearInterval(intervalo);
}, 1000);`,
    expectedConcepts: ["document.querySelector", "querySelectorAll", "createElement", "addEventListener", "setTimeout", "setInterval"]
  },
  {
    id: 6,
    title: "Async - O Tempo e o Fluxo",
    icon: "⏰",
    concept: `
      <div class="concept-explanation">
        <h3>⏰ Assincronicidade</h3>
        <p>JavaScript é <strong>single-threaded</strong> - faz uma coisa por vez. Mas pode <strong>delegar</strong> tarefas para o navegador (APIs) e usar <strong>promises</strong> para lidar com resultados futuros.</p>
        <p>Padrões principais:</p>
        <ul>
          <li><code>Promise</code> - Representa um valor futuro</li>
          <li><code>.then()/.catch()</code> - Lida com sucesso/erro</li>
          <li><code>async/await</code> - Sintaxe mais limpa</li>
          <li><code>fetch()</code> - Requisições HTTP</li>
        </ul>
        <div class="tip-box">
          <strong>💡 Dica:</strong> Use <code>async/await</code> quando possível - é mais fácil de ler e debugar!
        </div>
      </div>
    `,
    code: `// === ASSINCRONICIDADE ===

console.log("%c=== ASSINCRONICIDADE ===", "color: #c9a84c;");

// Promise simples
const buscarSabedoria = new Promise((resolve, reject) => {
  console.log("Buscando sabedoria...");
  
  setTimeout(() => {
    const sabedoria = {
      texto: "O conhecimento é poder",
      autor: "Francis Bacon"
    };
    resolve(sabedoria);
  }, 2000);
});

// Usando .then()
console.log("\\n--- Promise .then() ---");
buscarSabedoria
  .then(resultado => {
    console.log("Recebido:", resultado);
    return resultado.texto;
  })
  .then(texto => {
    console.log("Texto:", texto);
  })
  .catch(erro => {
    console.error("Erro:", erro);
  });

// async/await
console.log("\\n--- async/await ---");
async function executarJornada() {
  try {
    const resultado = await new Promise(resolve => {
      setTimeout(() => resolve("Descoberta!"), 1500);
    });
    console.log("Resultado:", resultado);
  } catch (erro) {
    console.error("Erro:", erro);
  }
}

executarJornada();

// Promise.all - executar múltiplas promises
console.log("\\n--- Promise.all ---");
const promises = [
  new Promise(r => setTimeout(() => r("Mapa 1"), 1000)),
  new Promise(r => setTimeout(() => r("Mapa 2"), 500)),
  new Promise(r => setTimeout(() => r("Mapa 3"), 800))
];

Promise.all(promises).then(resultados => {
  console.log("Todos prontos:", resultados);
});

// fetch - requisição HTTP
console.log("\\n--- fetch ---");
// fetch('https://jsonplaceholder.typicode.com/todos/1')
//   .then(response => response.json())
//   .then(data => console.log("Dados:", data));`,
    expectedConcepts: ["Promise", "then", "catch", "async", "await", "fetch", "Promise.all"]
  },
  {
    id: 7,
    title: "Modern JS - ES6+",
    icon: "🚀",
    concept: `
      <div class="concept-explanation">
        <h3>🚀 JavaScript Moderno</h3>
        <p>ES6+ trouxe muitas melhorias. Vamos conhecer as principais que tornam o código mais <strong>limpo</strong> e <strong>seguro</strong>.</p>
        <p>Recursos essenciais:</p>
        <ul>
          <li><code>template literals</code> - Strings interpoladas</li>
          <li><code>destructuring</code> - Extrair valores</li>
          <li><code>spread/rest</code> - Espalhar/agrupar</li>
          <li><code>Optional chaining</code> - Acesso seguro</li>
          <li><code>Nullish coalescing</code> - Valor default</li>
          <li><code>Array/at</code> - Acesso moderno</li>
          <li><code>BigInt</code> - Números gigantes</li>
        </ul>
      </div>
    `,
    code: `// === MODERN JS (ES6+) ===

console.log("%c=== MODERN JS ===", "color: #c9a84c;");

// Template literals
console.log("\\n--- Template Literals ---");
const nome = "Viajante";
const nivel = 5;
console.log(\`\${nome} está no nível \${nivel}!\`);

// Destructuring
console.log("\\n--- Destructuring ---");
const pessoa = { nome: "Maria", idade: 25, cidade: "São Paulo" };
const { nome: nomePessoa, idade } = pessoa;
console.log(\`\${nomePessoa}, \${idade} anos\`);

const numeros = [1, 2, 3];
const [a, b, c] = numeros;
console.log(\`Primeiro: \${a}, Segundo: \${b}\`);

// Spread operator
console.log("\\n--- Spread ---");
const base = { a: 1, b: 2 };
const extendido = { ...base, c: 3 };
console.log("Objeto extendido:", extendido);

const parte1 = [1, 2];
const parte2 = [3, 4];
const combinado = [...parte1, ...parte2];
console.log("Array combinado:", combinado);

// Rest parameters
console.log("\\n--- Rest ---");
function somarTodos(...numeros) {
  return numeros.reduce((a, b) => a + b, 0);
}
console.log("Soma:", somarTodos(1, 2, 3, 4, 5));

// Optional chaining
console.log("\\n--- Optional Chaining ---");
const usuario = {
  perfil: {
    nome: "João"
  }
};
console.log("Nome:", usuario?.perfil?.nome);
console.log("Email:", usuario?.perfil?.email); // undefined (não dá erro)

// Nullish coalescing
console.log("\\n--- Nullish ---");
const valor = null ?? "Padrão";
const valor2 = 0 ?? "Padrão";
console.log("Nullish 1:", valor);
console.log("Nullish 2:", valor2); // 0 é diferente de null/undefined

// Array.at()
console.log("\\n--- Array.at ---");
const arr = [10, 20, 30];
console.log("Último:", arr.at(-1));
console.log("Primeiro:", arr.at(0));`,
    expectedConcepts: ["template literals", "destructuring", "spread", "rest", "optional chaining", "nullish coalescing"]
  },
  {
    id: 8,
    title: "Classes - Templates de Sabedoria",
    icon: "🏛️",
    concept: `
      <div class="concept-explanation">
        <h3>🏛️ Programação Orientada a Objetos</h3>
        <p><strong>Classes</strong> são modelos (templates) para criar objetos. Elas definem o "DNA" que cada instância vai ter. É como ter um mapa-base e criar várias cópias.</p>
        <p>Conceitos fundamentais:</p>
        <ul>
          <li><code>class</code> - Definição do modelo</li>
          <li><code>constructor</code> - Inicialização</li>
          <li><code>extends</code> - Herança</li>
          <li><code>super</code> - Chamar construtor pai</li>
          <li><code>static</code> - Método da classe</li>
          <li><code>#private</code> - Propriedade privada</li>
        </ul>
        <div class="tip-box">
          <strong>💡 Dica:</strong> JS moderno usa <code>#</code> para privacidade real, não mais convenções como _privado
        </div>
      </div>
    `,
    code: `// === CLASSES ===

console.log("%c=== CLASSES ===", "color: #c9a84c;");

// Classe base - O mapa original
class Mapa {
  #segredo; // Propriedade privada
  
  constructor(nome, nivel) {
    this.nome = nome;
    this.nivel = nivel;
    this.#segredo = "Verdade oculta";
  }
  
  // Getter
  get segredo() {
    return "Você precisa se aprofundar mais...";
  }
  
  // Método
  revelar() {
    return \`\${this.nome}: \${this.#segredo}\`;
  }
  
  static criarBase(nome) {
    return new Mapa(nome, 1);
  }
}

console.log("\\n--- Classe Mapa ---");
const mapa1 = new Mapa("Correspondência", 1);
console.log(mapa1);
console.log(mapa1.revelar());
// console.log(mapa1.#segredo); // Erro! Privado

const mapaBase = Mapa.criarBase("Base");
console.log("Criado via static:", mapaBase);

// Herança - especializando
class MapaAvancado extends Mapa {
  constructor(nome, nivel, poder) {
    super(nome, nivel); // Chama o construtor pai
    this.poder = poder;
  }
  
  // Override - sobrescrever método
  revelar() {
    return \`\${super.revelar()} | Poder: \${this.poder}\`;
  }
}

console.log("\\n--- Herança ---");
const mapaAvancado = new MapaAvancado("Transcendência", 5, "Invencibilidade");
console.log(mapaAvancado.revelar());

// Verificar tipo
console.log("\\n--- Instanceof ---");
console.log("mapa1 é Mapa?", mapa1 instanceof Mapa);
console.log("mapaAvancado é MapaAvancado?", mapaAvancado instanceof MapaAvancado);
console.log("mapaAvancado é Mapa?", mapaAvancado instanceof Mapa);`,
    expectedConcepts: ["class", "constructor", "extends", "super", "static", "private fields", "getter"]
  }
];

let currentMission = 1;
const completedMissions = new Set();

function init() {
  renderMissionList();
  loadMission(1);
  setupAutoRun();
}

function renderMissionList() {
  const list = document.getElementById('missionList');
  list.innerHTML = missions.map(m => `
    <li class="mission-item ${m.id === currentMission ? 'active' : ''} ${completedMissions.has(m.id) ? 'completed' : ''}" 
        onclick="loadMission(${m.id})">
      <span class="mission-icon">${m.icon}</span>
      <span>${m.id}. ${m.title}</span>
    </li>
  `).join('');
}

function loadMission(id) {
  currentMission = id;
  const mission = missions.find(m => m.id === id);
  
  if (!mission) return;
  
  renderMissionList();
  
  const content = document.getElementById('missionContent');
  content.innerHTML = `
    ${mission.concept}
    <div class="js-editor">
      <div class="code-panel">
        <div class="code-header">
          <span>// editor.js</span>
          <button class="run-btn" onclick="runCode()">▶ Executar</button>
        </div>
        <textarea class="code-editor" id="codeEditor">${mission.code}</textarea>
      </div>
      <div class="output-panel">
        <div class="output-header">console output</div>
        <div class="output-console" id="outputConsole"></div>
      </div>
    </div>
  `;
  
  document.getElementById('codeEditor').value = mission.code;
  document.getElementById('outputConsole').innerHTML = '<span class="info">Clique em "Executar" para ver o resultado...</span>';
}

function runCode() {
  const code = document.getElementById('codeEditor').value;
  const output = document.getElementById('outputConsole');
  
  output.innerHTML = '';
  
  const originalLog = console.log;
  const originalError = console.error;
  const originalWarn = console.warn;
  
  console.log = function(...args) {
    const formatted = args.map(arg => {
      if (typeof arg === 'object') {
        try {
          return JSON.stringify(arg, null, 2);
        } catch {
          return String(arg);
        }
      }
      return String(arg);
    }).join(' ');
    
    output.innerHTML += `<span class="log">${formatted}</span>\n`;
    originalLog.apply(console, args);
  };
  
  console.error = function(...args) {
    output.innerHTML += `<span class="error">${args.join(' ')}</span>\n`;
    originalError.apply(console, args);
  };
  
  console.warn = function(...args) {
    output.innerHTML += `<span class="warn">${args.join(' ')}</span>\n`;
    originalWarn.apply(console, args);
  };
  
  try {
    const result = new Function(code)();
    
    output.innerHTML += '\n<span class="success">✓ Código executado com sucesso!</span>';
    completedMissions.add(currentMission);
    renderMissionList();
    
    if (currentMission < missions.length) {
      output.innerHTML += `\n\n<span class="info">Próxima missão disponível: ${missions[currentMission].title}</span>`;
    } else {
      output.innerHTML += '\n\n<span class="success">🎉 Jornada completa! Você dominou os fundamentos!</span>';
    }
    
  } catch (error) {
    output.innerHTML += `\n<span class="error">❌ Erro: ${error.message}</span>`;
  }
  
  console.log = originalLog;
  console.error = originalError;
  console.warn = originalWarn;
}

function setupAutoRun() {
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      runCode();
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
