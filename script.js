const CONTENT = {
1:{title:"Parte 1: Medidas de dispersão",sections:[
["O que é dispersão",[
"As medidas de dispersão mostram o quanto as observações se afastam da <b>média</b>.",
"Três séries com média 10: <b>X</b> (todos iguais a 10) tem dispersão nula, <b>Y</b> (7 a 13) tem dispersão fraca e <b>Z</b> (3 a 17) tem dispersão grande.",
"Quanto menor a dispersão, melhor a média representa a série."]],
["Amplitude total",[
"<b>AT = xmáx − xmín</b>, a diferença entre o maior e o menor valor.",
"Só olha os dois extremos e ignora os valores intermediários, por isso é instável.",
"<b>Exemplo:</b> acidentes de 0 a 30, então AT = 30 − 0 = 30."]],
["Variância e desvio padrão",[
"<b>Amostral:</b> s² = Σ(xi − x̄)²·fi / (n − 1). <b>Populacional:</b> σ² = Σ(xi − μ)²·fi / n. O desvio padrão é <b>s = √s²</b>.",
"<b>Exemplo (fundos, média 11%):</b> Megainvest (12, 10, 13, 9, 11) tem s² = 2,5 e s = 1,58%. Dinâmica (13, 12, 14, 10, 6) tem s² = 10 e s = 3,16%.",
"O fundo mais seguro é o de <b>menor desvio padrão</b> (menor risco): a Megainvest."]],
["Coeficiente de variação",[
"<b>CV = (s / x̄) · 100</b>, uma medida <b>relativa</b> de dispersão.",
"Um desvio padrão de 2 é pequeno para média 200, mas grande para média 20. O CV resolve essa comparação.",
"<b>Exemplo (TAL):</b> passageiros 12,14 / 79,20 = 15,33%. Milhas 152,7 / 1267,5 = 12,05%. Os passageiros variam mais, embora o desvio padrão das milhas seja maior."]]
]},
2:{title:"Parte 2: Probabilidade, dados e acaso",sections:[
["Espaço amostral e eventos",[
"<b>Espaço amostral S</b> é o conjunto de todos os resultados possíveis. <b>Evento</b> é qualquer subconjunto de S.",
"Moeda: S = {c, k}. Duas moedas: S = {cc, ck, kc, kk}. Princípio da contagem: m · n maneiras.",
"<b>Propriedades:</b> 0 ≤ P ≤ 1 (certeza = 1, impossível = 0) e ΣP = 1."]],
["Probabilidade clássica",[
"Para casos equiprováveis: <b>P(E) = n(E) / n</b>, os casos favoráveis sobre os casos possíveis.",
"Cara numa moeda: 1/2 = 0,5. Duas caras: 1/4 = 0,25. Pelo menos uma cara em duas moedas: 3/4 = 0,75.",
"Bola ≥ 11 numa urna de 1 a 15: 5/15 = 0,333."]],
["Brincadeira dos dados",[
"Dois dados têm <b>36</b> combinações. Quantidade de modos para cada soma, de 2 a 12: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1.",
"Soma par: 18/36 = 0,50. Múltiplo de 3 (3, 6, 9, 12): 12/36. Número primo (2, 3, 5, 7, 11): 15/36. Soma ≥ 7: 21/36.",
"Passos: monte o espaço amostral, conte os casos favoráveis e divida."]],
["Brincadeira do acaso: sortear x",[
"Lista de 1 a 20: par = 10/20. Múltiplo de 5 = 4/20, então <b>não</b> múltiplo de 5 = 16/20 = 0,80.",
"Maior que 12 e múltiplo de 3: só 15 e 18, então 2/20 = 0,10. Menor que 7 e múltiplo de 4: só o 4, então 1/20.",
"Evento impossível (menor que 13, maior que 8 e múltiplo de 7) = 0. Evento certo = 1.",
"Lista de 1 a 30: múltiplo de 5 = 6/30 = 0,20. Liste os favoráveis e divida por 30."]]
]},
3:{title:"Parte 3: Intersecções e tabela de dupla entrada",sections:[
["Intersecção e união (RED/BLUE)",[
"1500 consumidores: 300 consomem <b>os dois</b>, 450 consomem RED e 550 consomem BLUE.",
"Só RED = 150, só BLUE = 250, e <b>nem um nem outro</b> = 1500 − 700 = 800. P(nem RED nem BLUE) = 800/1500 = 0,533.",
"<b>União:</b> P(E1 ∪ E2) = P(E1) + P(E2) − P(E1 ∩ E2). Se a interseção é vazia, basta somar.",
"Pegadinha: 450 + 550 conta a interseção duas vezes."]],
["Probabilidade condicional",[
"<b>P(E1/E2) = n(E1 ∩ E2) / n(E2)</b>, ou P(E1 ∩ E2) = P(E2) · P(E1/E2).",
"P(BLUE/RED) = 300/450 = 0,667. P(RED/BLUE) = 300/550 = 0,545.",
"Urna com 6 azuis e 4 amarelas, <b>sem reposição</b>: azul e azul = 6/10 · 5/9 = 0,333."]],
["Eventos independentes",[
"Independentes: <b>P(E1 ∩ E2) = P(E1) · P(E2)</b>.",
"Com <b>reposição</b>, azul e depois amarela: 6/10 · 4/10 = 0,24. Dois filhos do sexo feminino: 1/2 · 1/2 = 0,25.",
"Sem reposição os eventos são dependentes, então a segunda probabilidade muda."]],
["Tabela de dupla entrada",[
"A <b>tabela de contingência</b> cruza duas variáveis com frequências. Dividindo cada célula pelo total, obtém-se a <b>tabela de probabilidade conjunta</b>.",
"<b>Exemplo (200 clientes):</b> abaixo de 30 anos = 60 homens e 50 mulheres. Com 30 ou mais = 80 homens e 10 mulheres.",
"P(mulher) = 60/200 = 0,30. P(menos de 30) = 110/200 = 0,55. P(homem e 30 ou mais) = 0,40. P(mulher e menos de 30) = 0,25.",
"<b>Condicional:</b> divide pelo total da linha ou coluna. Com 500 funcionários, P(mulher/gerente) = 10/40 = 0,25."]]
]},
4:{title:"Parte 4: Regressão linear e correlação",sections:[
["Diagrama de dispersão",[
"Cada ponto é um par (x, y): <b>x</b> (independente) no eixo horizontal e <b>y</b> (dependente) no vertical.",
"Se os pontos seguem uma linha, a <b>regressão linear</b> é apropriada. O modelo é <b>y = a·x + b</b>.",
"Para traçar a reta: calcule y para dois valores de x e ligue os pontos."]],
["Reta de regressão (mínimos quadrados)",[
"<b>a = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²)</b> e <b>b = ȳ − a·x̄</b>.",
"<b>Exemplo (entregas):</b> n = 10, Σx = 7620, Σy = 28,5, Σxy = 26370, Σx² = 7104300, então a = 0,0035851 e b ≈ 0,12.",
"Reta: y ≈ 0,0036x + 0,12. Para 1000 km: 3,72 dias. Só estime dentro do intervalo dos dados (até 1350 km)."]],
["Correlação de Pearson",[
"<b>r = (nΣxy − ΣxΣy) / √([nΣx² − (Σx)²][nΣy² − (Σy)²])</b>, sempre entre −1 e +1.",
"+1: relação linear positiva perfeita. 0: ausência de relação linear. −1: relação linear negativa perfeita.",
"Nas entregas, r = 0,95 (excelente relação linear)."]],
["Valor provável e custo estimado",[
"<b>Exercício das bolas:</b> x = 10 a 15 e y = 100, 112, 119, 130, 139, 142. Σx = 75, Σy = 742, Σxy = 9426, Σx² = 955, n = 6.",
"a = 906/105 ≈ 8,63 e b ≈ 15,81, então <b>y ≈ 8,63x + 15,81</b> (crescente, com r ≈ 0,99).",
"<b>Valor mais provável dos custos fixos</b> = b (custo com x = 0) ≈ R$ 15,81.",
"<b>Custo estimado</b> para 16 bolas: 8,6286 · 16 + 15,81 ≈ R$ 153,87. Substitua x na reta."]]
]}
};
const $=id=>document.getElementById(id),$$=s=>[...document.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let mute=store.get("est-mute")==="1";
$("snd").textContent=mute?"🔇":"🔊";
$("snd").onclick=()=>{mute=!mute;store.set("est-mute",mute?"1":"0");$("snd").textContent=mute?"🔇":"🔊"};
function beep(f,d=.12){if(mute)return;try{const c=beep.c||(beep.c=new(window.AudioContext||window.webkitAudioContext)()),o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.value=.05;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+d)}catch(e){}}
function burst(x,y,n=16,cols=["#F4B279","#F5BF8F","#ffffff","#F5D6BB"],spread=90){for(let k=0;k<n;k++){const p=document.createElement("span");p.className="p";const a=Math.random()*6.28,r=spread*(.4+Math.random());p.style.cssText=`left:${x}px;top:${y}px;background:${cols[k%cols.length]};--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r+30}px`;document.body.appendChild(p);setTimeout(()=>p.remove(),950)}}
function tab(n){$(n==="res"?"conteudo":"quiz").scrollIntoView({behavior:"smooth",block:"start"})}

/* Resumos */
const AC={a:"aáàâãä",e:"eéèêë",i:"iíìîï",o:"oóòôõö",u:"uúùûü",c:"cç"};
const rxSrc=q=>q.trim().split("").map(ch=>{const l=ch.toLowerCase();return AC[l]?"["+AC[l]+"]":ch.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}).join("");
const hl=(h,s)=>s?h.replace(new RegExp("(<[^>]+>)|("+s+")","gi"),(m,t,x)=>t?t:"<mark>"+x+"</mark>"):h;
/* Avatares cartoon */
const SK=["#f5d0b0","#e0ac82","#b9805a","#8a5a3c"];
function av(o){const s=SK[o.sk],h=o.hc||"#333";
 const back=o.h==="long"?`<path d="M34 46c-4 24 0 42 10 44l4-34zM86 46c4 24 0 42-10 44l-4-34z" fill="${h}"/>`:o.h==="bun"?`<circle cx="60" cy="17" r="10" fill="${h}"/>`:"";
 const front=o.h==="bald"?"":`<path d="M35 48C33 26 47 21 60 21s27 5 25 27c-4-9-10-14-25-14s-21 5-25 14z" fill="${h}"/>`;
 return `<svg viewBox="0 0 120 120" aria-hidden="true">${back}<path d="M22 120c0-26 16-42 38-42s38 16 38 42z" fill="${o.shirt}"/><rect x="52" y="66" width="16" height="14" rx="6" fill="${s}"/><circle cx="60" cy="48" r="24" fill="${s}"/>${front}<circle cx="51" cy="50" r="3" fill="#2b2b2b"/><circle cx="69" cy="50" r="3" fill="#2b2b2b"/><path d="M52 60q8 7 16 0" stroke="#2b2b2b" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="45" cy="58" r="4" fill="#f28b82" opacity=".35"/><circle cx="75" cy="58" r="4" fill="#f28b82" opacity=".35"/>${o.x||""}</svg>`}
const GL='<g fill="none" stroke="#2b2b2b" stroke-width="2.5"><circle cx="51" cy="50" r="7"/><circle cx="69" cy="50" r="7"/><path d="M58 50h4"/></g>';
const VIS=c=>`<path d="M36 36c6-8 16-10 24-10s18 2 24 10z" fill="${c}"/>`;
const OLD=[
{sk:0,h:"short",hc:"#6b4a2b",shirt:"#a5824a",x:'<ellipse cx="60" cy="31" rx="35" ry="7" fill="#7a5230"/><path d="M42 31c0-16 6-21 18-21s18 5 18 21z" fill="#8f6238"/><g transform="rotate(-15 92 92)"><rect x="80" y="70" width="22" height="34" rx="4" fill="#f3e3b8" stroke="#a5824a" stroke-width="2"/><path d="M84 80h14M84 87h14M84 94h10" stroke="#a5824a" stroke-width="2"/></g>'},
{sk:2,h:"short",hc:"#b8b8b8",shirt:"#6A594A",x:GL+'<path d="M52 82l8 4-8 4zM68 82l-8 4 8 4z" fill="#c2564d"/><rect x="48" y="30" width="24" height="8" fill="#2b2b2b"/><path d="M28 28L60 14l32 14-32 14z" fill="#2b2b2b"/><path d="M88 29v16" stroke="#F4B279" stroke-width="3"/><rect x="80" y="78" width="26" height="30" rx="3" fill="#A87D58"/><path d="M85 78v30" stroke="#0003" stroke-width="2"/>'},
{sk:1,h:"long",hc:"#2b2b2b",shirt:"#ffffff",x:GL+'<path d="M60 80L48 120M60 80l12 40" stroke="#cfcfcf" stroke-width="2"/><path d="M88 74h8v10l8 16a4 4 0 0 1-4 6H84a4 4 0 0 1-4-6l8-16z" fill="#F5D6BB" stroke="#2b2b2b" stroke-width="2"/>'},
{sk:3,h:"short",hc:"#1f1f1f",shirt:"#ffffff",x:'<path d="M60 80l-5 8 5 26 5-26z" fill="#F4B279"/><rect x="78" y="76" width="30" height="24" rx="4" fill="#3b3b3b"/><rect x="81" y="79" width="24" height="16" fill="#F7F0E9"/><path d="M84 92l5-5 4 3 6-7" stroke="#B06B2F" stroke-width="2" fill="none"/>'},
{sk:0,h:"bun",hc:"#7a4a2a",shirt:"#A87D58",x:VIS("#B06B2F")+'<rect x="78" y="74" width="28" height="36" rx="5" fill="#3f3f3f"/><rect x="82" y="79" width="20" height="9" rx="2" fill="#cfcfcf"/><path d="M85 96h3M93 96h3M101 96h1M85 103h3M93 103h3" stroke="#F4B279" stroke-width="4" stroke-linecap="round"/>'},
{sk:1,h:"long",hc:"#8f5a2b",shirt:"#B08D6F",x:GL+'<circle cx="92" cy="86" r="11" fill="#FDEEE1" fill-opacity=".6" stroke="#3f3f3f" stroke-width="4"/><path d="M100 94l10 12" stroke="#3f3f3f" stroke-width="5" stroke-linecap="round"/>'},
{sk:2,h:"short",hc:"#2b2b2b",shirt:"#3f3f3f",x:'<path d="M36 48c0-20 10-28 24-28s24 8 24 28" fill="none" stroke="#F4B279" stroke-width="4"/><rect x="31" y="46" width="8" height="14" rx="4" fill="#F4B279"/><path d="M35 60q4 8 16 8" stroke="#F4B279" stroke-width="3" fill="none"/><path d="M76 106l6-22h26l6 22z" fill="#6f6f6f"/><rect x="72" y="106" width="46" height="5" rx="2" fill="#bdbdbd"/><circle cx="95" cy="94" r="4" fill="#F4B279"/>'},
{sk:0,h:"long",hc:"#d9a441",shirt:"#8f6238",x:'<rect x="78" y="86" width="30" height="22" rx="4" fill="#a5733f"/><path d="M87 86v-5h12v5" stroke="#5b3b1f" stroke-width="3" fill="none"/><rect x="91" y="94" width="4" height="5" fill="#F4B279"/>'},
{sk:3,h:"bald",shirt:"#F4B279",x:'<path d="M34 38c0-14 12-20 26-20s26 6 26 20z" fill="#f2c94c"/><rect x="30" y="36" width="60" height="6" rx="3" fill="#d9a92a"/><rect x="78" y="72" width="28" height="38" rx="4" fill="#c9a26a"/><rect x="84" y="68" width="16" height="7" rx="2" fill="#6f6f6f"/><path d="M84 84l3 3 5-6M84 97l3 3 5-6" stroke="#B06B2F" stroke-width="2.5" fill="none"/>'},
{sk:1,h:"short",hc:"#5a5a5a",shirt:"#66492F",x:GL+'<circle cx="92" cy="92" r="14" fill="#B06B2F"/><path d="M85 92l5 5 9-10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
{sk:2,h:"short",hc:"#4a3320",shirt:"#b06a4a",x:'<path d="M92 72v36M80 108h24" stroke="#3f3f3f" stroke-width="4"/><path d="M78 80h28" stroke="#3f3f3f" stroke-width="3"/><path d="M72 94l6-14 6 14zM100 94l6-14 6 14z" fill="#F4B279"/>'},
{sk:0,h:"short",hc:"#9a9a9a",shirt:"#2b2b2b",x:'<path d="M60 80l-5 8 5 26 5-26z" fill="#c2564d"/><rect x="78" y="74" width="26" height="34" rx="3" fill="#fff" stroke="#8a8a8a" stroke-width="2"/><path d="M83 84h16M83 91h16M83 98h9" stroke="#8a8a8a" stroke-width="2"/><path d="M98 106l10-14 4 3-10 14z" fill="#F4B279"/>'},
{sk:1,h:"bun",hc:"#2b2b2b",shirt:"#d17a5a",x:'<path d="M78 80l24-10v34L78 94z" fill="#F4B279" stroke="#3f3f3f" stroke-width="2"/><rect x="72" y="80" width="8" height="14" rx="3" fill="#3f3f3f"/><path d="M108 78q6 9 0 18M112 74q10 13 0 26" stroke="#3f3f3f" stroke-width="2.5" fill="none"/>'},
{sk:3,h:"long",hc:"#3b2a1a",shirt:"#E89D5B",x:VIS("#7cc99b")+'<path d="M84 96h20l-3 14H87z" fill="#c9835a"/><path d="M94 96V80" stroke="#B06B2F" stroke-width="3"/><path d="M94 86c-12 0-14-10-14-10s12-2 14 10zM94 82c12 0 14-10 14-10s-12-2-14 10z" fill="#E89D5B"/>'}
];
const FR='<rect x="74" y="72" width="38" height="38" rx="6" fill="#fff" stroke="#8a8a8a" stroke-width="2"/>';
const BD=t=>FR+`<text x="93" y="98" text-anchor="middle" font-size="${t.length>2?15:24}" font-weight="700" font-family="Georgia,serif" fill="#3f3f3f">${t}</text>`;
const BARS=FR+'<path d="M80 105h26" stroke="#8a8a8a" stroke-width="2"/><rect x="80" y="92" width="6" height="13" fill="#F4B279"/><rect x="89" y="84" width="6" height="21" fill="#6f6f6f"/><rect x="98" y="78" width="6" height="27" fill="#B06B2F"/>';
const LINE=FR+'<path d="M79 100l9-12 8 6 11-16" stroke="#c2564d" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const PIE='<circle cx="93" cy="91" r="19" fill="#F4B279"/><path d="M93 91V72a19 19 0 0 1 18 14z" fill="#6f6f6f"/><path d="M93 91l-16 11a19 19 0 0 1-3-11z" fill="#B06B2F"/>';
const V=(i,o)=>({...OLD[i],...o});
const AVS=[
V(1,{sk:0,hc:"#9a9a9a"}),V(5,{sk:2}),V(3,{sk:1,h:"long",hc:"#2b2b2b"}),V(2,{sk:0,h:"short",hc:"#6b4a2b"}),
{sk:3,h:"short",hc:"#1f1f1f",shirt:"#B08D6F",x:GL+BD("Var")},
{sk:1,h:"bun",hc:"#7a4a2a",shirt:"#8f6238",x:BD("fi")},
{sk:2,h:"short",hc:"#2b2b2b",shirt:"#A87D58",x:VIS("#F4B279")+BD("√n")},
{sk:0,h:"long",hc:"#d9a441",shirt:"#6A594A",x:BARS},
V(5,{sk:3,h:"short",hc:"#3b2a1a",shirt:"#a5824a"}),
{sk:1,h:"short",hc:"#5a5a5a",shirt:"#3f3f3f",x:BARS},
{sk:0,h:"bun",hc:"#2b2b2b",shirt:"#B08D6F",x:LINE},
{sk:2,h:"bald",shirt:"#F4B279",x:GL+BD("Hist")},
{sk:3,h:"long",hc:"#3b2a1a",shirt:"#d17a5a",x:PIE},
V(8,{sk:1,h:"bun",hc:"#4a3320"}),
{sk:0,h:"short",hc:"#6b4a2b",shirt:"#A87D58",x:BD("x̄")},
V(10,{sk:1,shirt:"#8a6fb0"}),
{sk:2,h:"long",hc:"#2b2b2b",shirt:"#a5824a",x:GL+BD("Md")},
{sk:3,h:"short",hc:"#1f1f1f",shirt:"#66492F",x:BD("Mo")},
{sk:1,h:"short",hc:"#8f5a2b",shirt:"#6A594A",x:GL+BD("?")},
V(4,{sk:3,h:"short",hc:"#1f1f1f"}),
{sk:0,h:"bun",hc:"#9a6a2b",shirt:"#3f3f3f",x:VIS("#6f6f6f")+BD("Cz")},
{sk:2,h:"short",hc:"#4a3320",shirt:"#F4B279",x:BD("Q")},
V(9,{sk:0,hc:"#2b2b2b"})
];
const AV=AVS.map(av);
const SAY=["Dispersão: o quanto os dados se afastam da média.","Amplitude: só olha o maior e o menor valor.","Menor desvio padrão, menor risco.","CV compara variações em unidades diferentes.","S é o conjunto de todos os resultados possíveis.","Probabilidade: casos favoráveis sobre casos possíveis.","Dois dados: 36 combinações. Conte as somas.","Sorteou de 1 a N? Liste os favoráveis e divida.","União: some e tire a interseção.","Condicional: divida pelo total da condição.","Independentes: multiplique as probabilidades.","Tabela de dupla entrada: divida cada célula pelo total.","Dispersão: x na horizontal, y na vertical.","Mínimos quadrados: ache a e depois b.","r vai de −1 a +1.","Custo fixo é o b. Custo estimado é só substituir x."];
let studied=[];try{studied=JSON.parse(store.get("est-studied")||"[]")}catch(e){}
let chap=0,query="";
const ALL=[];Object.keys(CONTENT).forEach(c=>CONTENT[c].sections.forEach((s,i)=>ALL.push({id:c+"-"+i,c:+c,n:ALL.length,t:s[0],b:s[1]})));
function prog(){$$("#side [data-id]").forEach(b=>b.classList.toggle("ok",studied.includes(b.dataset.id)));const n=studied.length;$("progT").textContent=n+" de "+ALL.length+" seções estudadas";$("progB").style.width=(n/ALL.length*100)+"%"}
function render(){
 const src=rxSrc(query),re=src&&new RegExp(src,"i");
 const list=ALL.filter(s=>(!chap||s.c===chap)&&(!re||re.test(s.t+" "+s.b.join(" ").replace(/<[^>]+>/g,""))));
 $("count").textContent=query?(list.length?list.length+" seção(ões) encontrada(s)":""):"";
 let h="",last=0;
 list.forEach(s=>{
  if(s.c!==last){last=s.c;h+=`<div class="ch"><h2>${CONTENT[s.c].title}</h2><button class="pill go" data-c="${s.c}">Praticar ⚡</button></div>`}
  h+=`<details data-id="${s.id}" class="${studied.includes(s.id)?"done":""}" ${query?"open":""}><summary><i class="mini">${AV[s.n]}</i><span>${hl(s.t,src)}</span><i class="tick">✔</i></summary><div class="body"><div class="who"><span class="big">${AV[s.n]}</span><p class="bub">${SAY[s.n]}</p></div><ul>${s.b.map(t=>`<li>${hl(t,src)}</li>`).join("")}</ul><button class="dn">${studied.includes(s.id)?"Estudado ✔":"Marcar como estudado"}</button></div></details>`});
 $("sections").innerHTML=h||`<div class="empty">Nada encontrado para "<b></b>". Tente outra palavra ou mude o filtro.</div>`;
 const b=$("sections").querySelector(".empty b");if(b)b.textContent=query;
 $("clr").hidden=!query;$("exp").textContent="Expandir tudo";side(list);prog();
}
$("q").oninput=e=>{query=e.target.value;render();if(query&&scrollY<$("conteudo").offsetTop-60)tab("res")};
$("clr").onclick=()=>{$("q").value="";query="";render();$("q").focus()};
$$("#chips .chip").forEach(b=>b.onclick=()=>{chap=+b.dataset.c;$$("#chips .chip").forEach(x=>x.setAttribute("aria-pressed",x===b));render()});
$("exp").onclick=()=>{const ds=$$("#sections details"),open=ds.some(d=>!d.open);ds.forEach(d=>d.open=open);$("exp").textContent=open?"Recolher tudo":"Expandir tudo"};
$("sections").onclick=e=>{
 const d=e.target.closest("details");
 if(e.target.classList.contains("dn")){const id=d.dataset.id,on=!studied.includes(id);studied=on?[...studied,id]:studied.filter(x=>x!==id);store.set("est-studied",JSON.stringify(studied));d.classList.toggle("done",on);e.target.textContent=on?"Estudado ✔":"Marcar como estudado";if(on){const r=e.target.getBoundingClientRect();burst(r.left+40,r.top,10);beep(520)}prog()}
 if(e.target.classList.contains("go")){setScope(+e.target.dataset.c);tab("quiz")}
};
document.addEventListener("keydown",e=>{if(e.key==="/"&&document.activeElement.tagName!=="INPUT"){e.preventDefault();$("q").focus()}});
render();

/* Quiz */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const fm=x=>String(+(+x).toFixed(2)).replace(".",",");
const num=s=>parseFloat(String(s).replace(",","."));
const shuffle=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const sum=a=>a.reduce((x,y)=>x+y,0);
const uniq=(n,lo,hi)=>shuffle(Array.from({length:hi-lo+1},(_,i)=>lo+i)).slice(0,n);
const med=a=>{const s=a.slice().sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
const tb=(h,rows)=>"<table><tr>"+h.map(x=>"<th>"+x+"</th>").join("")+"</tr>"+rows.map(r=>"<tr>"+r.map(x=>"<td>"+x+"</td>").join("")+"</tr>").join("")+"</table>";
const cls=(L,h,f)=>tb(["Classe","fi"],L.map((l,i)=>[l+" a "+(l+h),f[i]]));
function mk(a,q,right,wrongs,steps,tbl=""){
 const S=t=>typeof t==="number"?fm(t):String(t);right=S(right);
 const seen=new Set([right]),w=[];
 wrongs.forEach(([t,y])=>{t=S(t);if(!seen.has(t)){seen.add(t);w.push({t,ok:false,why:y})}});
 const sf=right.replace(/[\d.,\-]/g,"");
 for(let d=1;w.length<3;d++){const t=fm(num(right)+d*(num(right)>9?1:.5))+sf;if(!seen.has(t)){seen.add(t);w.push({t,ok:false,why:"Resultado de um erro de conta. Refaça os passos abaixo com calma."})}}
 return {a,q,tbl,steps,opts:shuffle([{t:right,ok:true},...w.slice(0,3)])};
}
const G={1:[],2:[],3:[],4:[]};
const C=[
[1,"Três séries têm média 10: X (todos iguais a 10), Y (7 a 13) e Z (3 a 17). Qual tem a maior dispersão?","Z, pois seus valores estão mais afastados da média",[["X, pois todos os valores são iguais","Em X a dispersão é nula."],["Y, pois está mais próxima da média","Y tem dispersão fraca, menor que a de Z."],["As três têm a mesma, pois a média é igual","Média igual não implica a mesma dispersão."]],["Compare o afastamento dos valores em relação à média 10.","X não se afasta nada e Y se afasta pouco.","Z tem valores de 3 a 17, então a maior dispersão."]],
[1,"Dois fundos têm retorno médio de 11%. A Megainvest tem desvio padrão de 1,58% e a Dinâmica de 3,16%. Qual é o mais seguro?","Megainvest, pois tem o menor desvio padrão (menor risco)",[["Dinâmica, pois tem o maior desvio padrão","Maior desvio padrão significa maior risco."],["Os dois, pois a média é igual","O risco é medido pela dispersão, e não pela média."],["Dinâmica, pois a variância é maior","Variância maior indica mais risco."]],["As médias são iguais, então olhe a dispersão.","Risco = desvio padrão.","1,58% < 3,16%, logo a Megainvest é a mais segura."]],
[1,"Na TAL, passageiros têm média 79,20 e s = 12,14; milhas têm média 1267,5 e s = 152,7. Qual varia mais em termos relativos?","Passageiros (CV ≈ 15,33% contra 12,05%)",[["Milhas, pois o desvio padrão é maior","Comparar só o desvio padrão não basta, pois as unidades diferem."],["Os dois variam igual","Os CVs são diferentes."],["Milhas (CV ≈ 15,33%)","Esse CV é o dos passageiros."]],["CV = s / x̄ · 100.","Passageiros: 12,14 / 79,20 · 100 = 15,33%. Milhas: 152,7 / 1267,5 · 100 = 12,05%.","O maior CV é o dos passageiros."]],
[2,"No lançamento de dois dados, qual é a probabilidade de a soma ser múltiplo de 3?","12/36 = 1/3",[["6/36","Faltam combinações: 3, 6, 9 e 12 somam 12 casos."],["11/36","Conte os modos de cada soma: 2 + 5 + 4 + 1 = 12."],["1/6","A probabilidade correta é 1/3."]],["O espaço amostral tem 36 combinações.","As somas 3, 6, 9 e 12 ocorrem de 2, 5, 4 e 1 modos.","2 + 5 + 4 + 1 = 12, então 12/36 = 1/3."]],
[2,"Sorteia-se um aluno da lista de 1 a 20. Qual é a probabilidade de NÃO sair um múltiplo de 5?","16/20 = 0,80",[["4/20 = 0,20","Esse é o evento ser múltiplo de 5 (5, 10, 15, 20)."],["5/20 = 0,25","Não há 5 múltiplos de 5 até 20."],["15/20 = 0,75","São 16 os não múltiplos."]],["Múltiplos de 5 até 20: 5, 10, 15, 20, que são 4.","Não múltiplos: 20 − 4 = 16.","P = 16/20 = 0,80."]],
[2,"Sorteando um número de 1 a 20, qual é a probabilidade de ser maior que 12 e múltiplo de 3?","2/20 = 0,10 (15 e 18)",[["3/20 = 0,15","Só 15 e 18 atendem às duas condições."],["1/20 = 0,05","Há dois números: 15 e 18."],["8/20 = 0,40","Esses são todos os maiores que 12, sem a condição do múltiplo de 3."]],["Maiores que 12: 13 a 20.","Múltiplos de 3 entre eles: 15 e 18.","P = 2/20 = 0,10."]],
[3,"Em 1500 consumidores, 300 consomem RED e BLUE, 450 consomem RED e 550 consomem BLUE. Qual a probabilidade de consumir nem RED nem BLUE?","800/1500 ≈ 0,533",[["700/1500 ≈ 0,467","Esse é o valor de quem consome RED ou BLUE."],["500/1500 ≈ 0,333","Não corresponde a nenhuma região do diagrama."],["1000/1500 ≈ 0,667","Somar 450 + 550 conta a interseção duas vezes."]],["União = 450 + 550 − 300 = 700.","Nem um nem outro = 1500 − 700 = 800.","P = 800/1500 ≈ 0,533."]],
[3,"Com os mesmos dados, qual é a probabilidade de quem consome RED consumir também BLUE?","300/450 ≈ 0,667",[["300/550 ≈ 0,545","Essa é a probabilidade de quem consome BLUE consumir RED."],["300/1500 = 0,20","É a probabilidade da interseção, sem condicionar."],["450/1500 = 0,30","É a probabilidade de consumir RED."]],["Probabilidade condicional: P(B/R) = n(B ∩ R) / n(R).","n(B ∩ R) = 300 e n(R) = 450.","P = 300/450 ≈ 0,667."]],
[3,"Numa loja de 200 clientes, 80 são homens com 30 anos ou mais. Qual é P(homem e 30 anos ou mais)?","80/200 = 0,40",[["80/140 ≈ 0,571","Dividiu pelo total de homens, o que é uma probabilidade condicional."],["90/200 = 0,45","É o total de pessoas com 30 anos ou mais."],["140/200 = 0,70","É o total de homens."]],["Probabilidade conjunta: divide a célula pelo total geral.","A célula é 80 e o total é 200.","P = 80/200 = 0,40."]],
[4,"Na regressão y = a·x + b, o que é correto?","x é a variável independente, y a dependente, e a reta é ajustada pelos mínimos quadrados",[["x é a dependente e y a independente","Está invertido."],["A reta liga o primeiro e o último ponto","Os mínimos quadrados minimizam a discrepância total."],["Só funciona quando r = 0","r próximo de 0 indica ausência de relação linear."]],["x vai no eixo horizontal (independente).","y vai no vertical (dependente).","a e b saem do método dos mínimos quadrados."]],
[4,"Custos de produção de bolas: y ≈ 8,63x + 15,81 (x = bolas). Qual é o valor mais provável dos custos fixos?","R$ 15,81 (o coeficiente b, quando x = 0)",[["R$ 8,63","É o custo adicional por bola (coeficiente a)."],["R$ 100,00","É o custo observado de 10 bolas."],["R$ 142,00","É o custo observado de 15 bolas."]],["Custo fixo é o custo sem produzir nada, ou seja, x = 0.","Então y = b.","b ≈ R$ 15,81."]],
[4,"Com y ≈ 8,63x + 15,81, qual é o custo estimado para produzir 16 bolas?","Aproximadamente R$ 153,87",[["R$ 142,00","É o custo observado de 15 bolas."],["R$ 138,06","Esqueceu de somar o custo fixo b."],["R$ 24,44","Somou os coeficientes sem multiplicar a por 16."]],["Substitua x = 16 na reta.","8,6286 · 16 ≈ 138,06.","138,06 + 15,81 ≈ R$ 153,87."]],
[1,"Dados: 4, 8, 15, 23 e 42. Qual é a amplitude total?","38 (42 − 4)",[["42","É o maior valor, e falta subtrair o menor."],["46","Somou os extremos em vez de subtrair."],["18,4","É a média, e não a amplitude."]],["AT = xmáx − xmín.","xmáx = 42 e xmín = 4.","AT = 42 − 4 = 38."]],
[1,"Qual é a diferença entre as fórmulas da variância amostral e da populacional?","A amostral divide por n − 1 e a populacional divide por n",[["A populacional divide por n − 1","Está invertido."],["A amostral usa μ e a populacional usa x̄","É o contrário: a populacional usa μ e a amostral usa x̄."],["Não há diferença","Os divisores são diferentes: n − 1 e n."]],["As duas somam Σ(xi − média)²·fi.","Na amostral, divide-se por n − 1.","Na populacional, divide-se por n."]],
[1,"Uma série tem média 200 e desvio padrão 2. Outra tem média 20 e desvio padrão 2. Qual varia mais em termos relativos?","A de média 20 (CV = 10%, contra 1%)",[["A de média 200","O CV dela é só 1%."],["Têm a mesma variação, pois s é igual","O CV considera também a média."],["Não dá para saber","Dá: CV = s / x̄ · 100."]],["CV = s / x̄ · 100.","Média 200: 2/200 · 100 = 1%.","Média 20: 2/20 · 100 = 10%, que é maior."]],
[2,"Lançando uma moeda três vezes, quantos elementos tem o espaço amostral e qual a probabilidade de três caras?","8 elementos; 1/8",[["6 elementos; 1/6","O número de elementos é 2 · 2 · 2 = 8."],["8 elementos; 1/3","Há só um caso favorável (ccc) em 8."],["9 elementos; 1/9","São 2³ = 8 resultados."]],["Cada lançamento tem 2 resultados: 2 · 2 · 2 = 8.","Só ccc atende ao pedido.","P = 1/8."]],
[2,"Carla tem 3 blusas, 2 calças e 2 pares de sapatos. De quantos modos pode se vestir?","12",[["7","Somou em vez de multiplicar."],["6","Esqueceu os sapatos (3 · 2)."],["10","Não corresponde ao princípio da contagem."]],["Princípio fundamental da contagem: multiplique.","3 blusas · 2 calças = 6.","6 · 2 sapatos = 12."]],
[2,"No lançamento de dois dados, qual é a probabilidade de a soma ser 7?","6/36 = 1/6",[["1/12","São 6 combinações, e não 3."],["7/36","7 é o valor da soma, e não o número de casos."],["1/36","Isso seria uma única combinação."]],["Combinações com soma 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).","São 6 casos em 36.","P = 6/36 = 1/6."]],
[3,"Uma urna tem bolas numeradas de 1 a 25. Qual a probabilidade de sortear um múltiplo de 2 ou de 3?","16/25 = 0,64",[["20/25 = 0,80","Somou 12 + 8 sem tirar a interseção (múltiplos de 6)."],["12/25 = 0,48","Só considerou os múltiplos de 2."],["4/25 = 0,16","É a probabilidade da interseção."]],["Múltiplos de 2: 12. Múltiplos de 3: 8. Múltiplos de 6 (interseção): 4.","P(E1 ∪ E2) = 12/25 + 8/25 − 4/25.","P = 16/25 = 0,64."]],
[3,"Lança-se uma moeda e um dado. Qual a probabilidade de sair cara e face 6?","1/12",[["1/8","Não corresponde a 1/2 · 1/6."],["2/3","Somou 1/2 + 1/6 em vez de multiplicar."],["1/6","Ignorou a moeda."]],["Os eventos são independentes.","P(E1 ∩ E2) = P(E1) · P(E2).","1/2 · 1/6 = 1/12."]],
[3,"Num grupo de 500 funcionários, 140 são mulheres que trabalham na linha de produção. Qual é P(mulher e linha de produção)?","140/500 = 0,28",[["140/200 = 0,70","Esse é P(produção / mulher), uma condicional."],["290/500 = 0,58","É P(produção), sem filtrar mulher."],["200/500 = 0,40","É P(mulher)."]],["Probabilidade conjunta: célula dividida pelo total geral.","A célula é 140 e o total é 500.","P = 0,28."]],
[4,"Um coeficiente de correlação r = −0,92 indica:","Forte relação linear negativa",[["Forte relação linear positiva","O sinal negativo indica que, quando x sobe, y desce."],["Ausência de relação linear","Ausência seria r próximo de 0."],["Erro de cálculo, pois r não pode ser negativo","r varia de −1 a +1."]],["r fica entre −1 e +1.","O módulo 0,92 está próximo de 1 (forte).","O sinal negativo indica relação decrescente."]],
[4,"Na reta y = 0,0036x + 0,12 (x em km e y em dias), o que significa o coeficiente 0,0036?","Cada km a mais aumenta o tempo estimado em 0,0036 dia",[["O tempo de entrega com 0 km","Isso é o coeficiente b (0,12)."],["A correlação entre as variáveis","A correlação é o r."],["O tempo máximo de entrega","É a inclinação da reta."]],["Em y = a·x + b, a é a inclinação.","Ela mede a variação de y para cada unidade de x.","Cada km adicional soma 0,0036 dia."]],
[4,"Uma reta foi ajustada com distâncias de até 1350 km. Ela serve para estimar o tempo de 3000 km?","Não é recomendável, pois 3000 km está fora do intervalo dos dados",[["Sim, a reta vale para qualquer valor","A reta só é confiável no intervalo observado."],["Sim, desde que r seja positivo","Mesmo com r alto, extrapolar é arriscado."],["Não, porque a reta passa por apenas dois pontos","Ela passa o mais perto possível de todos os pontos."]],["A equação foi estimada com dados de até 1350 km.","Fora desse intervalo não há garantia de comportamento linear.","Por isso, não extrapole."]]
];

const H=[
[1,"Calcule a variância amostral dos retornos 12, 10, 13, 9 e 11 (%).","2,5",[["2,0","Dividiu por n = 5 em vez de n − 1 = 4."],["10","É a soma dos quadrados dos desvios, e falta dividir por n − 1."],["1,58","É o desvio padrão, e não a variância."]],["Média = 55/5 = 11.","Desvios²: 1 + 1 + 4 + 4 + 0 = 10.","s² = 10/(5 − 1) = 2,5."]],
[2,"No lançamento de dois dados, qual é a probabilidade de a soma ser maior ou igual a 7?","21/36 = 7/12 ≈ 0,583",[["15/36","Esse é o número de casos com soma prima."],["18/36 = 0,50","Conte os casos: 6 + 5 + 4 + 3 + 2 + 1 = 21."],["16/36","Não corresponde à contagem das somas de 7 a 12."]],["Modos para as somas 7 a 12: 6, 5, 4, 3, 2, 1.","6 + 5 + 4 + 3 + 2 + 1 = 21.","P = 21/36 = 7/12."]],
[3,"Urna com 6 bolas azuis e 4 amarelas. Retirando duas sem reposição, qual a probabilidade de as duas serem azuis?","6/10 · 5/9 = 30/90 ≈ 0,333",[["6/10 · 6/10 = 0,36","Isso seria com reposição."],["6/10 · 4/9 ≈ 0,267","A segunda seria amarela, e não azul."],["6/10 + 5/9 ≈ 1,156","Eventos dependentes se multiplicam, e uma probabilidade nunca passa de 1."]],["P(1ª azul) = 6/10.","Sem reposição restam 5 azuis em 9 bolas: P(2ª azul/1ª azul) = 5/9.","P = 6/10 · 5/9 ≈ 0,333."]],
[4,"Casas: idade x = 5, 7, 10, 13, 20 e aluguel y = 6, 5, 4, 3, 2 (mil reais). Com y ≈ −0,261x + 6,870, qual o aluguel estimado aos 16 anos e como é a correlação?","≈ 2,70 mil; correlação negativa forte (r ≈ −0,97)",[["≈ 2,70 mil; correlação positiva","O aluguel cai com a idade, então r é negativo."],["≈ 11,05 mil; correlação negativa","Erro de sinal: 6,870 − 0,261 · 16 ≈ 2,70."],["≈ 6,87 mil; sem correlação","6,87 é o valor para idade 0, e r ≈ −0,97 mostra forte relação linear."]],["Substitua x = 16: −0,261 · 16 + 6,870 ≈ 2,70.","O aluguel diminui quando a idade aumenta.","Logo r é negativo e próximo de −1 (≈ −0,97)."]],
[1,"Dados: 2, 4, 4, 4, 5, 5, 7 e 9. Quais são o desvio padrão populacional e o amostral?","σ = 2 e s ≈ 2,14",[["σ = 2,14 e s = 2","Inverteu os divisores (n e n − 1)."],["σ = 4 e s ≈ 4,57","Esses valores são as variâncias."],["σ = 32 e s ≈ 4,57","32 é a soma dos quadrados dos desvios."]],["Média = 40/8 = 5. Desvios²: 9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32.","Populacional: 32/8 = 4, então σ = 2. Amostral: 32/7 ≈ 4,57, então s ≈ 2,14.","Tire a raiz quadrada de cada variância."]],
[1,"Todos os valores de uma série são multiplicados por 3. O que acontece com a média, o desvio padrão, a variância e o CV?","Média e desvio padrão ×3, variância ×9 e CV inalterado",[["Média e desvio padrão ×3, variância ×3 e CV ×3","A variância usa quadrados, então fica ×9, e o CV é uma razão."],["Só a média triplica; o desvio padrão não muda","O desvio padrão também é multiplicado por 3."],["Tudo triplica, inclusive o CV","No CV, o fator 3 aparece no numerador e no denominador e se cancela."]],["Cada desvio (xi − x̄) também fica ×3.","Variância: (3)² = 9 vezes. Desvio padrão: raiz de 9 = ×3.","CV = 3s / 3x̄ = s / x̄, então não muda."]],
[2,"Um anagrama da palavra BERMUDA (7 letras distintas) é escolhido ao acaso. Qual a probabilidade de começar com B e terminar com A?","5!/7! = 1/42",[["1/7","Considerou só a primeira letra."],["1/49","Multiplicou 1/7 · 1/7, mas as letras não se repõem: a segunda é 1/6."],["1/21","Contou o dobro dos casos favoráveis."]],["Total de anagramas: 7! = 5040.","Com B no início e A no fim, as 5 letras do meio permutam: 5! = 120.","P = 120/5040 = 1/42."]],
[2,"Sorteia-se um número de 1 a 30. Qual a probabilidade de ele ser múltiplo de 2, de 3 ou de 5?","22/30 = 11/15 ≈ 0,733",[["31/30","Somar 15 + 10 + 6 passa de 30: falta tirar as interseções."],["26/30","Tirou só os múltiplos de 6 (31 − 5), faltou tirar 10 e 15 e somar o 30."],["8/30","É o complementar: números que não são múltiplos de 2, 3 nem 5."]],["Múltiplos: de 2 = 15, de 3 = 10, de 5 = 6.","Interseções: de 6 = 5, de 10 = 3, de 15 = 2, de 30 = 1.","15 + 10 + 6 − 5 − 3 − 2 + 1 = 22, então 22/30."]],
[3,"Lançando dois dados, qual a probabilidade de a soma ser maior ou igual a 10, sabendo que pelo menos um dado mostra 6?","5/11 ≈ 0,455",[["6/36 = 1/6","É P(soma ≥ 10) sem a condição."],["5/36","Dividiu pelo espaço amostral completo, e não pelos casos com pelo menos um 6."],["11/36","É P(pelo menos um 6), e não a condicional."]],["Com pelo menos um 6 há 11 casos: n(E2) = 11.","Desses, a soma ≥ 10 ocorre em (4,6), (6,4), (5,6), (6,5) e (6,6): 5 casos.","P(E1/E2) = 5/11."]],
[3,"Em 500 funcionários, há 40 gerentes (30 homens e 10 mulheres) e 200 mulheres. Quais são P(mulher / gerente) e P(gerente / mulher)?","0,25 e 0,05",[["0,05 e 0,25","Trocou o evento pela condição."],["0,02 e 0,02","0,02 é a probabilidade conjunta (10/500)."],["0,25 e 0,25","Cada condicional usa um total diferente (40 e 200)."]],["P(mulher / gerente) = 10/40 = 0,25.","P(gerente / mulher) = 10/200 = 0,05.","O denominador é sempre o total da condição."]],
[4,"Produção de aço (x = ano − 2000): reta y = 4,47x + 15,76. Em que ano a produção seria 78,34 t e qual a estimativa para 2017?","2014 (x = 14) e ≈ 91,75 t",[["2014 e ≈ 75,99 t","75,99 é só 4,47 · 17, e esqueceu de somar o b."],["2017 e ≈ 78,34 t","2017 corresponde a x = 17, e 78,34 resulta de x = 14."],["2012 e ≈ 91,75 t","Para y = 78,34: x = (78,34 − 15,76)/4,47 = 14, e não 12."]],["Para 78,34: x = (78,34 − 15,76)/4,47 = 14, então 2014.","Para 2017: x = 17.","y = 4,47 · 17 + 15,76 ≈ 91,75 t."]],
[4,"Com a reta y ≈ −0,261x + 6,870 (x = idade da casa, y = aluguel em mil reais), qual a idade de uma casa com aluguel de 4,52 mil?","≈ 9 anos",[["≈ 17 anos","Dividiu 4,52 por 0,261 sem subtrair o b."],["≈ −9 anos","Erro de sinal: (4,52 − 6,87)/(−0,261) é positivo."],["≈ 44 anos","Somou b em vez de subtrair: (4,52 + 6,87)/0,261 ≈ 43,6."]],["Isole x: x = (y − b)/a.","x = (4,52 − 6,870)/(−0,261) = (−2,35)/(−0,261).","x ≈ 9 anos."]]
];

let hard=0,qtyC=10,scope=0,qty=10,qi=0,cur=null,pts=0,combo=0,maxc=0,hits=0,tw,locked=true,used={},log=[],queue=[],endT;
function showBest(){const b=store.get("est-best-"+(hard?"h":"")+scope);$("best").textContent=(hard?"HARD: questões difíceis, pontos em dobro. ":"")+(b?"Recorde neste conteúdo: "+b+" pontos":"")}
function setScope(c){scope=c;$$("#qSeg .chip").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.c===c));showBest()}
$$("#qSeg .chip").forEach(b=>b.onclick=()=>setScope(+b.dataset.c));
$$("#qLvl .chip").forEach(b=>b.onclick=()=>{hard=+b.dataset.h;$$("#qLvl .chip").forEach(x=>x.setAttribute("aria-pressed",x===b));showBest()});
$$("#qQty .chip").forEach(b=>b.onclick=()=>{qty=+b.dataset.n;qtyC=qty;$$("#qQty .chip").forEach(x=>x.setAttribute("aria-pressed",x===b))});
const show=id=>["qSetup","qPlay","qEnd"].forEach(x=>$(x).hidden=x!==id);
function countTo(el,to){const from=parseInt(el.dataset.v||0);el.dataset.v=to;const t0=performance.now();(function f(n){const p=Math.min((n-t0)/500,1);el.textContent=Math.round(from+(to-from)*p);if(p<1)requestAnimationFrame(f)})(t0)}
function nextQ(){
 if(hard){const hp=H.filter(r=>!scope||r[0]===scope);if(!queue.length)queue=shuffle(hp);return mk(...queue.pop())}
 const pool=C.filter(r=>!scope||r[0]===scope),gens=scope?G[scope]:[...G[1],...G[2],...G[3]];
 if(pool.length&&(!gens.length||Math.random()<.5)){if(!queue.length)queue=shuffle(pool);return mk(...queue.pop())}
 return pick(gens)();
}
const ol=s=>"<ol>"+s.map(x=>"<li>"+x+"</li>").join("")+"</ol>";
function start(){
 qty=qtyC;{const pc=(hard?H:C).filter(r=>!scope||r[0]===scope).length;qty=Math.min(qty||pc,pc)}
 qi=0;pts=0;combo=0;maxc=0;hits=0;used={};log=[];queue=[];
 $("hPts").dataset.v=0;$("hPts").textContent=0;$("hA").textContent=0;$("hC").textContent="x0";$("hCombo").classList.remove("hot");
 $("nodes").innerHTML=qty?"<i></i>".repeat(qty):"";$("nodes").hidden=!qty;
 $("l5").disabled=false;resetEnd();show("qPlay");ask();
}
function ask(){
 cur=nextQ();locked=false;
 $$("#nodes i").forEach((n,k)=>n.classList.toggle("cur",k===qi));
 $("qNum").textContent="questao_"+String(qi+1).padStart(2,"0")+(qty?" / "+qty:"")+(hard?" [HARD]":"");
 $("qFb").hidden=true;$("next").hidden=true;$("qTbl").innerHTML=cur.tbl;$("qOpts").innerHTML="";
 clearInterval(tw);let n=0;$("qText").textContent="";
 tw=setInterval(()=>{$("qText").textContent=cur.q.slice(0,++n);if(n>=cur.q.length)clearInterval(tw)},8);
 cur.opts.forEach((o,k)=>{const b=document.createElement("button");b.className="opt";b.innerHTML="<kbd>"+(k+1)+"</kbd><span></span>";b.lastChild.textContent=o.t;b.onclick=()=>answer(k);$("qOpts").appendChild(b)});
}
function answer(k){
 if(locked)return;locked=true;clearInterval(tw);
 const q=cur,o=q.opts[k],right=q.opts.find(x=>x.ok),hit=o.ok;$("qText").textContent=q.q;
 const btns=$$("#qOpts .opt");btns.forEach((b,x)=>{b.disabled=true;if(q.opts[x].ok)b.classList.add("ok");else if(x===k)b.classList.add("bad")});
 const r=btns[k].getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 if(hit){combo++;maxc=Math.max(maxc,combo);hits++;$("hA").textContent=hits;const g=(100+(combo-1)*25)*(hard?2:1);pts+=g;countTo($("hPts"),pts);burst(cx,cy,18);beep(660);beep(880,.15);
  const f=document.createElement("div");f.className="fl";f.textContent="+"+g;f.style.cssText="left:"+cx+"px;top:"+cy+"px";document.body.appendChild(f);setTimeout(()=>f.remove(),1000)}
 else{combo=0;$("term").classList.remove("shake");void $("term").offsetWidth;$("term").classList.add("shake");beep(180,.25)}
 $("hC").textContent="x"+combo;$("hCombo").classList.toggle("hot",combo>=3);
 const nd=$$("#nodes i")[qi];if(nd){nd.classList.remove("cur");nd.classList.add(hit?"y":"n")}
 log.push({q:q.q,hit,steps:q.steps});
 $("qFb").hidden=false;
 $("qFb").innerHTML=hit?"<b>Correto!</b><details><summary>Ver resolução</summary>"+ol(q.steps)+"</details>":"<b>Não foi dessa vez.</b><div class='ftabs' role='tablist'><button class='ft on' data-t='why' role='tab' aria-selected='true'>❌ Por que não é essa</button><button class='ft' data-t='stp' role='tab' aria-selected='false'>🧠 Raciocínio certo</button></div><div class='why tp' data-p='why'><b>Por que não era \""+o.t+"\":</b> "+o.why+"</div><div class='stp tp' data-p='stp' hidden><b>Passo a passo até \""+right.t+"\":</b>"+ol(q.steps)+"</div>";
 $("next").hidden=false;$("next").textContent=qty&&qi===qty-1?"Ver resultado":"Próxima";$("next").focus();
}
$("qFb").onclick=e=>{const b=e.target.closest(".ft");if(!b)return;$$("#qFb .ft").forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-selected",on)});$$("#qFb .tp").forEach(x=>x.hidden=x.dataset.p!==b.dataset.t)};
$("next").onclick=()=>{qi++;qty&&qi>=qty?finish():ask()};
function fifty(){if(locked||used.f)return;used.f=1;$("l5").disabled=true;shuffle($$("#qOpts .opt").filter((b,x)=>!cur.opts[x].ok)).slice(0,2).forEach(b=>b.classList.add("gone"));beep(400)}
$("l5").onclick=fifty;
function resetEnd(){const b=$("endBtn");clearTimeout(endT);delete b.dataset.c;b.textContent="⏹ Encerrar quiz"}
$("endBtn").onclick=()=>{const b=$("endBtn");if(b.dataset.c){resetEnd();clearInterval(tw);log.length?finish():(show("qSetup"),showBest())}else{b.dataset.c=1;b.textContent="Confirmar encerramento";endT=setTimeout(resetEnd,3000)}};
document.addEventListener("keydown",e=>{
 if($("qPlay").hidden||document.activeElement.tagName==="INPUT")return;const k=e.key.toLowerCase();
 if(!locked&&"1234".includes(k)&&k&&+k<=cur.opts.length)answer(+k-1);
 else if(k==="f")fifty();
 else if(locked&&(k==="enter"||k===" ")&&!$("next").hidden&&document.activeElement!==$("next")){e.preventDefault();$("next").click()}
});
function finish(){
 const a=log.length,pct=Math.round(hits/a*100);
 countTo($("endScore"),pts);$("eH").textContent=hits+"/"+a;$("eC").textContent="x"+maxc;$("eP").textContent=pct+"%";
 $("rank").textContent=pct>=90?"🏆 Mestre da Estatística":pct>=70?"📊 Quase estatístico":pct>=50?"🌱 Aprendiz promissor":"📚 Calouro em treino";
 $("rev").innerHTML=log.map(l=>"<li><details><summary>"+(l.hit?"✅":"❌")+" "+l.q+"</summary>"+ol(l.steps)+"</details></li>").join("");
 const prev=parseInt(store.get("est-best-"+(hard?"h":"")+scope)||"0");if(pts>prev)store.set("est-best-"+(hard?"h":"")+scope,pts);
 show("qEnd");
 if(pct>=70)for(let k=0;k<6;k++)setTimeout(()=>burst(innerWidth*(.15+Math.random()*.7),innerHeight*.3,24,undefined,220),k*180);
}
$("start").onclick=start;
$("again").onclick=()=>{show("qSetup");showBest()};
$("toSum").onclick=()=>tab("res");
showBest();

/* Navegação, lateral e parallax */
const nav=$("nav"),lks=$$("#nav .lk");
const navScroll=()=>nav.classList.toggle("solid",scrollY>40);
addEventListener("scroll",navScroll,{passive:true});navScroll();
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)lks.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
["home","conteudo","quiz"].forEach(id=>so.observe($(id)));
$("home").addEventListener("mousemove",e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$("#bg [data-d]").forEach(g=>{const d=+g.dataset.d;if(!g.hasAttribute("transform")){g.style.transform=`translate(${-x*d}px,${-y*d}px)`}})});
function side(list){
 let h="",last=0;
 list.forEach(s=>{if(s.c!==last){last=s.c;h+=`<div class="gl">Parte ${s.c}</div>`}h+=`<button data-id="${s.id}" class="${studied.includes(s.id)?"ok":""}">${s.t}</button>`});
 $("side").innerHTML=h||'<div class="gl">Sem resultados</div>';
 side.o&&side.o.disconnect();
 side.o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$("#side button").forEach(b=>b.classList.toggle("act",b.dataset.id===e.target.dataset.id));const a=$("side").querySelector(".act");if(a&&innerWidth<=860)$("side").scrollTo({left:a.offsetLeft-40,behavior:"smooth"})}}),{rootMargin:"-30% 0px -60% 0px"});
 $$("#sections details").forEach(d=>side.o.observe(d));
}
$("side").onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=$("sections").querySelector(`details[data-id="${b.dataset.id}"]`);if(!d)return;d.open=true;d.scrollIntoView({behavior:"smooth",block:"start"});d.classList.remove("fl2");void d.offsetWidth;d.classList.add("fl2")};
$("q").addEventListener("keydown",e=>{if(e.key==="Escape"&&query)$("clr").click()});
render();
const bgBlur=()=>{const b=Math.min(scrollY/(innerHeight*.9),1)*14;document.documentElement.style.setProperty("--bl",b.toFixed(1)+"px")};
addEventListener("scroll",bgBlur,{passive:true});bgBlur();
