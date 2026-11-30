'use strict';
const categories=[
 {key:'family',name:'Família',desc:'Construir um lar, cuidar e estar presente.',color:'#79aa62',title:'Família em primeiro lugar',meaning:'construir um lar e estar presente para as pessoas que amas',question:'Se um emprego mais bem pago te deixasse pouco tempo para a família, o que pesaria mais na tua decisão?'},
 {key:'money',name:'Dinheiro',desc:'Estabilidade financeira, poupança e segurança.',color:'#b49d57',title:'Segurança financeira',meaning:'ter dinheiro suficiente para viver com segurança e enfrentar imprevistos',question:'Que rendimento ou poupança considerarias suficiente para começares a concretizar outros planos?'},
 {key:'career',name:'Carreira',desc:'Realização profissional, aprendizagem e ambição.',color:'#4e957d',title:'Foco na carreira',meaning:'progredir profissionalmente e concretizar os teus objetivos',question:'Que condições terias de ter num trabalho para que o esforço e os horários compensassem?'},
 {key:'health',name:'Saúde',desc:'Bem-estar físico, mental e qualidade de vida.',color:'#8eb77f',title:'Saúde em primeiro lugar',meaning:'proteger a saúde e a qualidade de vida',question:'Que mudanças aceitarias fazer no trabalho se começasse a prejudicar a tua saúde?'},
 {key:'freedom',name:'Liberdade',desc:'Autonomia, novas experiências e poder de escolha.',color:'#89a8aa',title:'Independência',meaning:'ter autonomia para decidir o teu próprio caminho',question:'Que compromissos aceitarias assumir sem sentires que perdeste a tua independência?'},
 {key:'friends',name:'Amigos',desc:'Amizades, apoio mútuo e sentimento de pertença.',color:'#b18f9f',title:'Amizades em primeiro lugar',meaning:'manter amizades próximas e uma rede de apoio',question:'Como manterias as amizades se o trabalho te obrigasse a mudar de cidade?'},
 {key:'time',name:'Tempo',desc:'Descanso, lazer e momentos para o que importa.',color:'#c39e78',title:'Tempo para viver',meaning:'reservar tempo para descansar, ter lazer e viver fora do trabalho',question:'Quanto rendimento aceitarias perder para ter mais tempo livre todas as semanas?'}
];
// Cada par tem uma interpretação e um dilema próprios. A ordem não altera o par.
const pairNotes={
 'family|money':['Família e estabilidade','Queres construir um lar com condições materiais para o manter. Nesta combinação, o dinheiro pode ser visto como um meio de proteger a família, e não apenas como uma conquista pessoal.','Aceitarias trabalhar mais horas para sustentar a família, mesmo que isso significasse estar menos presente?'],
 'family|career':['Família e carreira','Ter um percurso profissional de que te orgulhes e construir uma família parecem fazer parte do mesmo projeto de vida. A dificuldade poderá estar em conciliar horários, responsabilidades e ambição.','Se recebesses uma promoção que implicasse passar menos tempo em casa, em que condições a aceitarias?'],
 'family|health':['Família e saúde','O teu futuro parece passar por cuidar de ti e das pessoas próximas. A qualidade de vida do agregado pode pesar tanto como os objetivos materiais.','Como protegerias a tua saúde se tivesses de conciliar trabalho e cuidados a um familiar?'],
 'family|freedom':['Família e independência','Valorizas os compromissos familiares sem abdicar da autonomia. A vida que procuras poderá incluir um lar onde cada pessoa conserve espaço para os seus projetos.','Como dividirias as responsabilidades familiares para que todos tivessem liberdade de escolha?'],
 'family|friends':['Família e amizades','As relações próximas são um elemento central das tuas escolhas. Pareces valorizar tanto o apoio familiar como os laços que construíste fora de casa.','Como manterias as amizades ao mesmo tempo que assumisses novas responsabilidades familiares?'],
 'family|time':['Família e tempo','Não parece bastar-te construir uma família: também valorizas ter tempo para participar na sua vida. Um emprego que permita estar presente poderá ter um valor especial para ti.','Preferias um salário maior ou um horário que te permitisse acompanhar os teus filhos no dia a dia?'],
 'money|career':['Carreira e estabilidade','A progressão profissional e a segurança financeira surgem ligadas. Podes procurar um trabalho que ofereça aprendizagem, melhores rendimentos e perspetivas de futuro.','Escolherias um emprego seguro com salário previsível ou um projeto mais arriscado com maior potencial de crescimento?'],
 'money|health':['Dinheiro e saúde','A segurança financeira e o bem-estar parecem ser duas bases da vida que imaginas. O rendimento pode ajudar a lidar com imprevistos, mas nem todos os empregos mais bem pagos protegem a saúde.','Aceitarias um emprego com um salário superior se soubesses que poderia aumentar bastante o teu nível de stress?'],
 'money|freedom':['Estabilidade e independência','A autonomia que procuras pode depender da possibilidade de pagar as tuas despesas e não depender financeiramente de outras pessoas. Poupar e manter margem de escolha podem andar juntos.','Preferias poupar durante mais alguns anos ou sair mais cedo de casa com um orçamento apertado?'],
 'money|friends':['Dinheiro e amizades','As tuas escolhas dão espaço tanto à segurança material como à rede de pessoas em quem podes confiar. Ter estabilidade sem perder essas relações pode ser importante para ti.','Mudarias para uma cidade onde ganhasses mais, mesmo que ficasses longe dos teus amigos?'],
 'money|time':['Dinheiro e tempo','Queres margem financeira, mas também tempo que não esteja ocupado pelo trabalho. Um salário elevado pode ser menos atrativo se exigir demasiadas horas.','Entre um aumento salarial e uma redução do horário, o que escolherias se as despesas essenciais já estivessem pagas?'],
 'career|health':['Carreira e saúde','Progredir no trabalho parece importante, mas o bem-estar também tem peso. O desafio será encontrar um ritmo profissional sustentável.','Recusarias uma promoção se ela implicasse um horário que comprometesse o teu descanso?'],
 'career|freedom':['Carreira e independência','As tuas escolhas aproximam realização profissional e autonomia. Poderás valorizar um percurso onde possas tomar decisões e experimentar oportunidades diferentes.','Preferias um emprego estável com pouca autonomia ou um projeto em que pudesses decidir mais, mas com maior risco?'],
 'career|friends':['Carreira e amizades','O crescimento profissional e as relações de amizade aparecem lado a lado. Mudar de emprego ou de cidade pode significar ganhar oportunidades e perder parte do contacto quotidiano.','Aceitarias uma oportunidade profissional longe das pessoas com quem mais convives?'],
 'career|time':['Carreira e tempo','Pareces querer crescer profissionalmente sem fazer do trabalho toda a tua vida. As escolhas de horários e de responsabilidades poderão ser importantes para manter esse equilíbrio.','Que limite de horas de trabalho por semana colocarias para preservares o teu tempo pessoal?'],
 'health|freedom':['Saúde e independência','O bem-estar e a possibilidade de decidir por ti são duas prioridades próximas. Podes procurar uma rotina que respeite os teus limites e te permita escolher o teu caminho.','Se uma oportunidade de viver noutro país implicasse perder uma rotina que te faz bem, como decidirias?'],
 'health|friends':['Saúde e amizades','Valorizas o bem-estar e os vínculos sociais. Ter pessoas por perto pode contribuir para a qualidade de vida, sem substituir o cuidado com a própria saúde.','Como manterias contacto com os amigos durante uma fase em que precisasses de descansar mais?'],
 'health|time':['Saúde e tempo','O descanso e a qualidade de vida parecem ocupar um lugar importante no futuro que imaginas. Podes dar especial valor a condições de trabalho que permitam cuidar de ti.','Aceitarias ganhar menos se isso te permitisse dormir melhor e ter mais tempo para cuidar da tua saúde?'],
 'freedom|friends':['Independência e amizades','Queres ter espaço para seguir o teu caminho, mas também manter as pessoas importantes por perto. Nem sempre autonomia e proximidade exigem as mesmas escolhas.','Se tivesses a oportunidade de viver sozinho no estrangeiro, como manterias os teus laços de amizade?'],
 'freedom|time':['Independência e tempo','Valorizas decidir como viver e ter tempo para o fazer. A flexibilidade pode contar tanto como o rendimento ou o prestígio profissional.','Escolherias um emprego com horários flexíveis mesmo que o rendimento fosse menos previsível?'],
 'friends|time':['Amizades e tempo','As tuas escolhas deixam espaço para conviver e viver experiências fora das obrigações. Ter tempo disponível pode ajudar-te a preservar essas relações.','Como organizarias a tua semana se o trabalho ocupasse quase todo o teu tempo livre?']
};
const $=id=>document.getElementById(id);
let values=categories.map(()=>0), currentProfile=null;
const nodes=categories.map((cat,i)=>{
 const card=document.createElement('article');card.className='priority';card.style.setProperty('--i',i);
 card.innerHTML=`<div><h3 id="cat-${i}">${cat.name}</h3><p id="desc-${i}">${cat.desc}</p></div><div class="controls"><button type="button" class="step minus" aria-label="Retirar 5 pontos a ${cat.name}">−</button><input class="range" type="range" id="range-${i}" min="0" max="100" step="5" value="0" aria-labelledby="cat-${i}" aria-describedby="desc-${i}"><button type="button" class="step plus" aria-label="Adicionar 5 pontos a ${cat.name}">+</button><output class="points" for="range-${i}">0</output></div>`;
 $('priorities').append(card);
 const minus=card.querySelector('.minus'),plus=card.querySelector('.plus'),range=card.querySelector('.range'),points=card.querySelector('.points');
 minus.addEventListener('click',()=>change(i,values[i]-5));plus.addEventListener('click',()=>change(i,values[i]+5));range.addEventListener('input',()=>change(i,Number(range.value)));
 const segment=document.createElement('span');segment.style.background=cat.color;segment.style.width='0%';$('stack').append(segment);
 return {card,minus,plus,range,points,segment};
});
const sum=()=>values.reduce((a,b)=>a+b,0);
function change(i,value){const max=100-sum()+values[i];values[i]=Math.max(0,Math.min(max,Math.round(value/5)*5));hideResult();render();}
function render(){const allocated=sum(),left=100-allocated;
 nodes.forEach((n,i)=>{const val=values[i],max=left+val;n.card.classList.toggle('active',val>0);n.points.textContent=val;n.range.value=val;n.range.style.setProperty('--fill',`${val}%`);n.range.setAttribute('aria-valuetext',`${val} pontos; máximo disponível ${max}`);n.minus.disabled=val===0;n.plus.disabled=left<5;n.segment.style.width=`${val}%`;});
 $('remaining').textContent=left;$('progress').setAttribute('aria-valuenow',allocated);$('finish').disabled=left!==0;

 $('finish-note').textContent=left===0?'Tudo pronto.':`Faltam distribuir ${left} pontos.`;
}
function hideResult(){if(!$('resultado').hidden){$('resultado').hidden=true;currentProfile=null;}}
function formatList(items){return new Intl.ListFormat('pt-PT',{style:'long',type:'conjunction'}).format(items);}
function getProfile(input=values){
 const ranked=categories.map((c,i)=>({...c,value:input[i],i})).sort((a,b)=>b.value-a.value||a.i-b.i);
 const [a,b,c]=ranked, near=ranked.filter(x=>a.value-x.value<=5&&x.value>0);
 const pair=pairNotes[[a,b].sort((x,y)=>x.i-y.i).map(x=>x.key).join('|')];
 const fmt=x=>`${x.name.toLowerCase()} (${x.value} pontos)`;
 const to=x=>`${x.key==='friends'?'aos':['family','career','health','freedom'].includes(x.key)?'à':'ao'} ${x.name.toLowerCase()}`;
 let title,description,question;
 if(a.value-ranked.at(-1).value<=10){title='Vida equilibrada';description=`Distribuíste entre ${ranked.at(-1).value} e ${a.value} pontos por área. Preferiste dar espaço a todas as prioridades.`;question='Se tivesses de escolher apenas duas, quais manterias?';}
 else if(near.length>=3){title='Várias prioridades';description=`As tuas escolhas principais foram ${formatList(near.map(fmt))}. Nenhuma se destacou muito das outras.`;question=`Se tivesses de escolher entre ${a.name.toLowerCase()} e ${b.name.toLowerCase()}, o que farias?`;}
 else if(a.value-b.value<=10&&b.value>=15&&b.value>c.value&&a.value+b.value>=40){title=pair[0];description=`Deste ${a.value} pontos ${to(a)} e ${b.value} ${to(b)}. ${pair[1]}`;question=pair[2];}
 else{title=a.title;description=`Deste ${a.value} pontos ${to(a)}. Parece ser especialmente importante para ti ${a.meaning}.`;if(b.value>0){const second=ranked.filter(x=>x.value===b.value&&x.i!==a.i);description+=second.length===1?` Em segundo lugar ficou ${fmt(b)}.`:` Em segundo lugar: ${formatList(second.map(fmt))}.`;}question=b.value>=15&&b.value>c.value?pair[2]:a.question;}
 return {title,description,question};
}
function showResult(){if(sum()!==100)return;currentProfile=getProfile();$('result-title').textContent=currentProfile.title;$('profile-description').textContent=currentProfile.description;$('profile-question').textContent=currentProfile.question;$('copy-status').textContent='';
 $('result-bars').innerHTML=categories.map((c,i)=>({...c,value:values[i],i})).sort((a,b)=>b.value-a.value||a.i-b.i).map((c,i)=>`<div class="result-bar"><div class="bar-label"><span>${c.name}</span><strong>${c.value} pts</strong></div><div class="bar-track" aria-hidden="true"><div class="bar-fill" style="--width:${c.value}%;--i:${i};background:${c.color}"></div></div></div>`).join('');
 $('resultado').hidden=false;$('result-title').focus({preventScroll:true});$('resultado').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function reset(){values=categories.map(()=>0);hideResult();render();}
function toGame(){ $('jogo').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
$('reset').addEventListener('click',reset);$('finish').addEventListener('click',showResult);$('edit').addEventListener('click',()=>{hideResult();toGame();});$('restart').addEventListener('click',()=>{reset();toGame();});
$('copy').addEventListener('click',async()=>{if(!currentProfile)return;const summary=`100 pontos para o futuro — ${currentProfile.title}\n${categories.map((c,i)=>`${c.name}: ${values[i]} pts`).join('\n')}\nTotal: 100 pontos\n\n${currentProfile.description}\n\n\nPara refletir: ${currentProfile.question}`;
 try{if(!navigator.clipboard)throw Error('unavailable');await navigator.clipboard.writeText(summary);$('copy-status').textContent='Resumo copiado!';}catch{const t=document.createElement('textarea');t.value=summary;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy');}catch{}t.remove();$('copy-status').textContent=ok?'Resumo copiado!':'Não foi possível copiar automaticamente neste navegador.';}});
render();
