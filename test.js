// Cada fila té una referència, una matèria i un cas o criteri d'aplicació.
// La llavor fixa conserva els identificadors i les respostes entre sessions.
(() => {
const BANK=window.BANK=[];
let seed=1729;
function shuffle(list){
 const a=list.slice();
 for(let i=a.length-1;i>0;i--){
  seed=(seed*16807)%2147483647;
  const j=seed%(i+1);
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}
function group(unit,topic,norm,raw,local=false){
 const rows=raw.trim().split('\n').map(l=>l.trim().split('|'));
 if(rows.length<5||rows.some(r=>r.length!==3)||[0,1,2].some(i=>new Set(rows.map(r=>r[i])).size!==rows.length))throw Error(norm);
 const order=shuffle(rows);
 rows.forEach((r,ix)=>{
 const [a,b,c]=r, family=[unit,norm,a].join('/'), prefix=norm+' · ';
 const [u,v,w]=shuffle([1,2,3].map(d=>order[(order.indexOf(r)+d)%rows.length]));
 const x=order[(order.indexOf(r)+4)%rows.length];
 const alt=shuffle(rows.filter(t=>t!==r)).slice(0,3);
 const ref=local?a:'Art. '+a;
 const why=ref+' — '+b+'. '+c+'.';
 function add(form,q,ans,decoy,more=''){
  const options=shuffle([ans,...decoy]);
  if(new Set(options).size!==4)throw Error(q);
  BANK.push({unit,topic,family,form,q:prefix+q,options,correct:options.indexOf(ans),why:why+more,source:local?norm:norm+', art. '+a});
 }
 const pick=i=>alt.map(t=>t[i]);
 add('Aplicació',c+'. A quin dels conceptes següents correspon aquesta descripció?',b,pick(1));
 add('Criteri','Quin enunciat correspon a «'+b+'»?',c,pick(2));
 add('Referència',local?'Quina referència correspon a «'+b+'»?':'Quin article o apartat tracta específicament aquesta matèria? '+b+'.',a,pick(0));
 add('Contingut','Quina matèria correspon a '+(local?'«'+a+'»':'l’article '+a)+'?',b,pick(1));
 add('Context',c+'. '+(local?'Quina referència hi correspon?':'Quin precepte ho recull específicament?'),a,pick(0));
 const pair=(s,t)=>s[0]+' — '+t[1];
 add('Contrast','Quina relació és correcta entre les referències '+[r,u,v,w].map(t=>t[0]).sort().join(', ')+'?',pair(r,r),[pair(u,v),pair(v,w),pair(w,u)]);
 add('Excepció','Quina d’aquestes relacions és INCORRECTA? Revisa especialment les referències '+[r,u,v,w].map(t=>t[0]).sort().join(', ')+'.',pair(r,x),[pair(u,u),pair(v,v),pair(w,w)],' La matèria «'+x[1]+'» correspon a '+x[0]+'.');
 const z=rows[(ix+1)%rows.length], others=rows.filter(t=>t!==r&&t!==z),[s,t]=shuffle(others);
 const duo=(l,k)=>l[0]+' / '+k[0];
 add('Doble relació','Quines dues referències corresponen, en aquest ordre, a «'+b+'» i «'+z[1]+'»?',duo(r,z),[duo(s,t),duo(r,t),duo(s,z)],' '+z[0]+' — '+z[1]+'. '+z[2]+'.');
 });
}
group(1,'Constitució','Constitució espanyola',`
1|Estat social i democràtic de dret|La sobirania nacional resideix en el poble espanyol i la forma política és la monarquia parlamentària
2|Unitat, autonomia i solidaritat|La unitat de la nació es combina amb el dret a l’autonomia de les nacionalitats i regions
3|Llengües oficials|El castellà és oficial a tot l’Estat i les altres llengües espanyoles també ho són a les comunitats respectives d’acord amb els estatuts
6|Partits polítics|Expressen el pluralisme polític i han de tenir una estructura i un funcionament democràtics
7|Sindicats i associacions empresarials|Defensen i promouen els interessos econòmics i socials que els són propis
9.3|Seguretat jurídica|Es garanteixen la jerarquia normativa i la publicitat de les normes i es prohibeix l’arbitrarietat dels poders públics
10|Dignitat de la persona|Els tractats ratificats sobre drets humans orienten la interpretació dels drets fonamentals
14|Igualtat davant la llei|No es pot discriminar una persona per raó de naixement, raça, sexe, religió o opinió
15|Vida i integritat física i moral|En cap cas es pot sotmetre ningú a tortures ni a tractes inhumans o degradants
16|Llibertat ideològica i religiosa|Una administració pretén obligar algú a declarar les seves creences, cosa prohibida constitucionalment
17|Llibertat i seguretat personal|Una persona privada de llibertat il·legalment pot instar un habeas corpus
18.1|Honor, intimitat i imatge|Cal preservar la vida privada personal i familiar davant ingerències indegudes
18.2|Inviolabilitat del domicili|Per entrar en un habitatge cal consentiment del titular o resolució judicial, llevat de delicte flagrant
18.3|Secret de les comunicacions|La intervenció de la correspondència queda subjecta a la garantia de resolució judicial
19|Residència i circulació|Els espanyols poden escollir lliurement on viure dins del territori nacional
20|Llibertat d’expressió i informació|L’exercici d’aquests drets no es pot restringir mitjançant censura prèvia
21|Dret de reunió|Una manifestació pacífica i sense armes a la via pública requereix comunicació prèvia, no autorització
22|Dret d’associació|La inscripció registral d’una entitat associativa té efectes de publicitat
23|Participació en afers públics|Es garanteix l’accés a càrrecs i funcions públiques en condicions d’igualtat amb els requisits legals
24|Tutela judicial efectiva|Tothom té dret a defensar-se, a la presumpció d’innocència i a un procés amb garanties
25|Legalitat penal i sancionadora|Ningú no pot ser condemnat o sancionat per fets que quan es van produir no constituïen delicte ni infracció aplicable
27|Educació|L’ensenyament bàsic és obligatori i gratuït
28|Llibertat sindical i vaga|Es reconeix als treballadors el dret d’aturar la feina col·lectivament per defensar els seus interessos
29|Petició|Els espanyols poden formular peticions individuals o col·lectives per escrit en els termes legals
31|Deure tributari|La contribució a les despeses públiques es basa en la capacitat econòmica i en un sistema just i progressiu
33|Propietat privada|L’expropiació exigeix causa justificada d’utilitat pública o interès social i indemnització en els termes legals
35|Dret i deure de treballar|S’inclouen la lliure elecció de professió o ofici i una remuneració suficient sense discriminació per sexe
45|Medi ambient|Tothom té dret a gaudir d’un entorn adequat i el deure de conservar-lo
53.2|Protecció jurisdiccional reforçada|La tutela de l’article 14 i la secció primera del capítol segon es pot reclamar per via preferent i sumària i, si escau, per empara constitucional
54|Defensor del Poble|Un alt comissionat de les Corts Generals supervisa l’activitat administrativa per defensar els drets del títol I
66|Corts Generals|El Congrés i el Senat exerceixen la potestat legislativa estatal, aproven els pressupostos i controlen el Govern
81|Lleis orgàniques|L’aprovació, modificació o derogació exigeix majoria absoluta del Congrés en votació final sobre el conjunt
97|Govern de l’Estat|Dirigeix la política interior i exterior i exerceix la funció executiva i la potestat reglamentària
103|Administració pública|Serveix amb objectivitat els interessos generals amb submissió plena a la llei i al dret
104|Forces i cossos de seguretat|Protegeixen el lliure exercici dels drets i les llibertats i garanteixen la seguretat ciutadana
117|Poder judicial|La justícia emana del poble i és administrada per jutges i magistrats independents i sotmesos a l’imperi de la llei
`)
group(2,'Organització territorial i Estatut','Constitució espanyola · títol VIII',`
137|Nivells territorials|Municipis, províncies i comunitats autònomes gaudeixen d’autonomia per gestionar els seus interessos
138|Equilibri territorial|Les diferències entre estatuts no poden implicar privilegis econòmics o socials
139|Igualtat entre territoris|Cap autoritat no pot obstaculitzar la lliure circulació de persones i béns per tot Espanya
140|Autonomia municipal|La Constitució garanteix personalitat jurídica plena als municipis i preveu el règim de consell obert
141|Província|Aquesta entitat local agrupa municipis i l’alteració dels seus límits s’ha d’aprovar per llei orgànica
142|Hisendes locals|Les corporacions locals es financen fonamentalment amb tributs propis i participació en tributs estatals i autonòmics
145|Federació autonòmica|Es prohibeix federar comunitats autònomes
147|Estatuts d’autonomia|Constitueixen la norma institucional bàsica de cada comunitat autònoma
148|Competències assumibles|S’hi enumeren matèries que les comunitats autònomes poden assumir, com l’ordenació del territori
149|Competències exclusives estatals|S’hi reserva a l’Estat, entre altres matèries, la legislació penal
`)
group(2,'Organització territorial i Estatut','Estatut d’autonomia de Catalunya · LO 6/2006',`
1|Catalunya|Com a nacionalitat exerceix l’autogovern constituïda en comunitat autònoma
2|Generalitat|El sistema institucional d’autogovern inclou el Parlament, la Presidència, el Govern i altres institucions establertes a l’Estatut
5|Drets històrics|L’autogovern també es fonamenta en les institucions seculars i la tradició jurídica catalana
6|Llengua pròpia i oficialitat|El català és la llengua pròpia i l’aranès és el nom que rep l’occità a l’Aran
8|Símbols nacionals|La bandera, la festa de l’Onze de Setembre i Els Segadors tenen reconeixement estatutari
10|Capital|Barcelona és la seu permanent del Parlament, de la Presidència i del Govern
32|Coneixement i ús de les llengües|Els actes jurídics en qualsevol de les dues llengües oficials tenen plena validesa pel que fa a la llengua
33|Opció lingüística davant l’Administració|Una persona vol triar la llengua oficial per relacionar-se amb una administració pública a Catalunya
37|Garanties dels drets estatutaris|Els drets reconeguts pels capítols I, II i III del títol I vinculen els poders públics de Catalunya
55|Parlament|Representa el poble de Catalunya, exerceix la potestat legislativa i controla l’acció política i de govern
56|Composició i elecció de la cambra|L’Estatut fixa entre cent i cent cinquanta diputats elegits per quatre anys
67|Presidència de la Generalitat|La persona elegida pel Parlament entre els seus membres i nomenada pel rei té la més alta representació de la Generalitat
68|Govern català|És l’òrgan superior col·legiat que dirigeix l’acció política i l’Administració de la Generalitat
76|Consell de Garanties Estatutàries|Dictamina sobre l’adequació de determinades disposicions a la Constitució i a l’Estatut
78|Síndic de Greuges|Protegeix els drets i les llibertats mitjançant la supervisió de les administracions en el seu àmbit
80|Sindicatura de Comptes|Fiscalitza externament la gestió econòmica, financera i comptable del sector públic de Catalunya
83|Organització del govern local|Els municipis i les vegueries constitueixen l’estructura territorial bàsica catalana
86|Municipi estatutari|És l’ens local bàsic i el mitjà essencial per participar en els afers públics de la comunitat local
90|Vegueria|És l’àmbit territorial específic del govern intermunicipal de cooperació local
92|Comarca|Agrupa municipis per gestionar competències i serveis locals i té personalitat jurídica pròpia
132|Emergències i protecció civil|La Generalitat té competència sobre la planificació i execució de mesures per a emergències respectant les competències estatals en seguretat pública
164|Seguretat pública|S’hi regula el comandament suprem dels Mossos d’Esquadra i la coordinació de les policies locals
`)
group(3,'Municipi i competències','Llei 7/1985 · municipi',`
11|Elements municipals|El territori, la població i l’organització constitueixen l’entitat local bàsica
12|Terme municipal|L’àmbit territorial on l’ajuntament exerceix les seves competències pertany a una sola província
13|Alteracions territorials|La creació i la supressió de municipis es regulen per la legislació autonòmica de règim local
15|Deure d’empadronar-se|Qui viu en diversos municipis s’inscriu només en aquell on resideix més temps a l’any
16|Padró municipal|Aquest registre administratiu acredita la residència i el domicili habitual del veïnat
17|Gestió padronal|L’ajuntament és responsable de formar, mantenir, revisar i custodiar el registre de veïns
18|Drets dels veïns|Es pot exigir la prestació d’un servei públic quan sigui competència municipal pròpia obligatòria
25.2.a|Urbanisme|La protecció de la legalitat urbanística i la gestió del planejament són matèries pròpies municipals en els termes legals
25.2.b|Medi ambient urbà|S’hi inclou la protecció contra la contaminació acústica, lumínica i atmosfèrica a zones urbanes
25.2.c|Cicle de l’aigua|L’abastament domiciliari d’aigua potable i la depuració d’aigües residuals comparteixen apartat competencial
25.2.f|Seguretat local|Un mateix apartat agrupa policia local, protecció civil i prevenció i extinció d’incendis
25.2.g|Mobilitat|Comprèn trànsit, estacionament de vehicles i transport col·lectiu urbà
26.1.a|Serveis de tots els municipis|L’enllumenat públic, el cementiri i la neteja viària són mínims sense llindar de població
26.1.b|Llindar superior a 5.000 habitants|A partir d’aquest tram s’afegeixen parc públic, biblioteca pública i tractament de residus
26.1.c|Llindar superior a 20.000 habitants|Aquest tram incorpora com a mínims protecció civil i instal·lacions esportives d’ús públic
26.1.d|Llindar superior a 50.000 habitants|S’hi afegeixen com a serveis mínims el transport col·lectiu urbà de viatgers i el medi ambient urbà
27|Delegació a municipis|L’Estat o la comunitat autònoma poden encarregar l’exercici de competències pròpies amb els mitjans i el finançament exigibles
`)
group(4,'Alcaldia, Ple i Junta','Llei 7/1985 · règim comú',`
20|Organització municipal|Tots els ajuntaments tenen alcalde, tinents d’alcalde i ple
21.1.a|Direcció municipal|Correspon a l’alcaldia dirigir el govern i l’administració del municipi
21.1.b|Representació|L’alcalde representa institucionalment l’ajuntament
21.1.c|Convocatòria i presidència|Com a regla general l’alcaldia convoca i presideix les sessions plenàries i decideix els empats amb vot de qualitat
21.1.e|Bans|L’alcaldia pot dictar aquestes disposicions o comunicacions municipals
21.1.i|Prefectura de policia|L’alcalde exerceix el comandament de la policia municipal
21.1.m|Mesures davant catàstrofes|Davant un infortuni públic greu l’alcalde adopta personalment les mesures necessàries i en dona compte immediat al ple
22.2.a|Control dels òrgans de govern|La fiscalització política dels òrgans de govern municipal correspon al ple
22.2.d|Potestat normativa plenària|El ple aprova el reglament orgànic i les ordenances
22.2.e|Pressupostos i comptes|El ple aprova els pressupostos i els comptes en els termes de la legislació d’hisendes locals
22.2.i|Plantilla|L’aprovació de la relació de llocs de treball és competència plenària
23.1|Composició de la Junta de Govern Local|L’alcalde nomena lliurement un nombre de regidors que no superi un terç del nombre legal de membres i en dona compte al ple
23.2|Funcions de la Junta de Govern Local|Assisteix l’alcalde i exerceix atribucions delegades o assignades per llei
23.3|Tinences d’alcaldia|Substitueixen l’alcalde per ordre de nomenament en cas de vacant, absència o malaltia
46.2.a|Periodicitat i sessió extraordinària|Almenys una quarta part del nombre legal de membres pot sol·licitar un ple extraordinari amb els límits legals
46.2.b|Antelació de la convocatòria|Les sessions plenàries es convoquen amb dos dies hàbils com a mínim, llevat de les extraordinàries urgents
46.2.c|Quòrum del ple ordinari de nou membres|S’exigeixen tres membres electes amb presidència i assistència de secretaria o substituts legals durant tota la sessió
47|Majories|La regla general per adoptar acords és tenir més vots afirmatius que negatius
49|Aprovació d’ordenances locals|Després de l’aprovació inicial s’obre informació pública i audiència durant un mínim de trenta dies
70.1|Publicitat de les sessions|El ple és generalment públic i la Junta de Govern Local funciona com a regla general sense públic
`)
group(5,'Dret administratiu','Llei 39/2015',`
4|Condició de persona interessada|Qui promou el procediment com a titular de drets o interessos legítims té una posició reconeguda a l’expedient
5|Representació|Per presentar una sol·licitud o interposar un recurs en nom d’altri cal acreditar la facultat per actuar-hi
14|Relació electrònica obligatòria|Una societat mercantil ha de tramitar electrònicament les seves gestions administratives
16|Registres|Els documents adreçats a l’Administració es poden presentar a les oficines de correus en la forma reglamentària
21|Obligació de resoldre|Si la norma reguladora no fixa el termini màxim de notificació de la resolució, és de tres mesos
24|Silenci a instància de part|En procediments iniciats a sol·licitud de l’interessat la regla és estimatòria amb excepcions legals
30|Còmput de terminis|Els dies hàbils exclouen dissabtes, diumenges i festius
32|Ampliació|Abans del venciment es pot acordar una pròrroga ordinària de fins a la meitat del termini si concorren els requisits
33|Urgència|La tramitació preferent per interès públic redueix els terminis a la meitat excepte els de sol·licituds i recursos
35|Motivació|Els actes que limiten drets subjectius o interessos legítims exigeixen una referència breu als fets i al dret aplicable
36|Forma dels actes|La producció escrita per mitjans electrònics és la regla si la naturalesa de l’acte no exigeix una altra forma
39|Efectes|Els actes administratius es presumeixen vàlids i normalment produeixen efectes des que es dicten
40|Contingut de la notificació|Cal trametre el text íntegre de la resolució amb indicació dels recursos i altres mencions exigides
42|Lliurament en paper|Si l’interessat no és al domicili pot rebre la notificació una persona major de catorze anys que hi sigui i s’identifiqui
43|Notificació electrònica|Quan sigui obligatòria o escollida es considera rebutjada si passen deu dies naturals sense accedir al contingut posat a disposició
44|Notificació infructuosa|Quan es desconeix el lloc on s’ha de notificar, s’ha de publicar un anunci al BOE
47|Nul·litat de ple dret|Un acte dictat per un òrgan manifestament incompetent per matèria o territori pateix el vici més greu
48|Anul·labilitat|Un defecte formal pot invalidar l’acte quan produeix indefensió o hi falten requisits formals indispensables per assolir la finalitat
52|Convalidació|L’Administració pot esmenar els vicis d’un acte anul·lable per donar-li validesa
53|Drets en el procediment|L’interessat pot conèixer l’estat de tramitació i identificar les autoritats responsables
56|Mesures provisionals|Si es prenen abans de la iniciació per urgència s’han de confirmar, modificar o aixecar en l’acord d’inici dins de quinze dies
62|Denúncia administrativa|Posar fets en coneixement de l’Administració no converteix per si sol el denunciant en interessat
63|Inici sancionador|Es requereix acord d’ofici i separació entre la fase instructora i la sancionadora encomanades a òrgans diferents
66|Sol·licituds|L’escrit d’inici a petició de part ha d’identificar la persona i exposar amb claredat què demana
68|Esmena|Quan falten requisits de la sol·licitud, la regla general és donar deu dies per corregir-la
70|Expedient administratiu|És el conjunt ordenat de documents i actuacions que fonamenten la resolució i les diligències per executar-la
77|Prova|Quan pertoca obrir un període probatori ordinari, dura entre deu i trenta dies
82|Audiència|Abans de la proposta de resolució es permeten al·legacions durant un termini de deu a quinze dies quan escau aquest tràmit
84|Terminació|Entre les formes de finalització hi ha resolució, desistiment, renúncia admissible i declaració de caducitat
98|Executorietat|Els actes administratius són immediatament executius amb excepcions com la suspensió de l’execució
100|Execució forçosa|Es preveuen constrenyiment patrimonial, execució subsidiària, multa coercitiva i compulsió sobre les persones
109|Rectificació|L’òrgan pot corregir en qualsevol moment errors materials, de fet o aritmètics
121|Recurs d’alçada|Els actes recurribles que no exhaureixen la via administrativa s’impugnen davant el superior jeràrquic
123|Reposició potestativa|Davant un acte que posa fi a la via administrativa es pot recórrer al mateix òrgan, com a alternativa general al contenciós directe
125|Revisió extraordinària|Es pot impugnar un acte ferm en via administrativa per causes taxades com un error de fet que resulti dels documents de l’expedient
`)
group(5,'Dret administratiu','Llei 40/2015',`
8|Competència|És irrenunciable i l’exerceix l’òrgan que la té atribuïda llevat dels supòsits legals
9|Delegació de competències|Es trasllada l’exercici, es manté la titularitat i cal publicar l’acord al diari oficial corresponent
10|Avocació|Un òrgan superior assumeix motivadament la resolució d’un assumpte concret que correspon ordinàriament a un dependent
11|Encàrrec de gestió|S’encomanen activitats materials o tècniques sense cedir titularitat ni elements substantius de la decisió
12|Delegació de signatura|Una persona titular d’un òrgan permet que un inferior signi sense modificar la competència i sense publicació necessària
13|Suplència|En cas de vacant o malaltia, una altra persona substitueix temporalment la titular de l’òrgan
23|Abstenció|Un empleat amb interès personal en l’assumpte ha d’apartar-se i comunicar-ho al superior immediat
24|Recusació|L’interessat promou per escrit la separació d’un funcionari per una causa legal d’imparcialitat
25|Legalitat sancionadora|La potestat de sancionar ha de tenir reconeixement exprés en una norma amb rang de llei
26|Irretroactivitat i norma favorable|Una disposició sancionadora posterior beneficiosa es pot aplicar fins i tot a sancions pendents de compliment
27|Tipicitat|No es pot estendre per analogia una norma que defineix infraccions o sancions
28|Responsabilitat sancionadora|Cal que la persona sigui responsable dels fets per dol o culpa
29|Proporcionalitat|La sanció ha de ser idònia, necessària i adequada a la gravetat de la infracció
30|Prescripció|Si la llei sectorial no fixa termini, les infraccions lleus prescriuen als sis mesos
31|Concurrència de sancions|No es pot sancionar dues vegades el mateix subjecte pels mateixos fets i amb el mateix fonament
32|Responsabilitat patrimonial|La lesió indemnitzable ha de ser efectiva, individualitzada i econòmicament avaluable
`)
group(6,'Forces i cossos de seguretat','LO 2/1986',`
1|Responsabilitat pública en seguretat|La competència estatal en seguretat pública es combina amb la participació autonòmica i local dins del marc legal
2|Composició dels cossos de seguretat|La classificació inclou els cossos de l’Estat, els autonòmics i els dependents de corporacions locals
3|Cooperació recíproca|La coordinació entre cossos es canalitza a través dels òrgans establerts legalment
4|Auxili ciutadà|Tothom ha de prestar als cossos de seguretat l’ajuda legalment necessària en la investigació de delictes
5.1|Adequació a l’ordenament jurídic|L’obediència deguda no empara ordres manifestament delictives
5.2|Relacions amb la comunitat|En emprar mitjans d’actuació cal respectar congruència, oportunitat i proporcionalitat
5.3|Tractament de persones detingudes|Qui practica una detenció policial s’ha d’identificar i preservar la integritat de la persona sota custòdia
5.4|Dedicació professional|Els membres dels cossos de seguretat han d’intervenir en defensa de la llei i de la seguretat encara que estiguin fora de servei
5.5|Secret professional|S’ha de guardar reserva estricta sobre la informació coneguda per raó del servei
5.6|Responsabilitat personal|Les actuacions professionals il·legals fan respondre personalment i directament qui les executa
9|Naturalesa dels cossos estatals|Dins els instituts armats estatals es distingeixen la naturalesa civil de la policia i la militar de la Guàrdia Civil
38|Funcions dels cossos autonòmics|Es distingeixen funcions pròpies, de col·laboració amb l’Estat i simultànies i indiferenciades
51|Creació de policies locals|Quan no hi ha policia municipal es preveu personal de custòdia de béns, serveis i instal·lacions amb diverses denominacions
52|Naturalesa de les policies locals|Són instituts armats de naturalesa civil amb estructura i organització jerarquitzades
53|Funcions de la policia local|S’hi inclou instruir atestats per accidents de circulació dins del nucli urbà
54|Junta local de seguretat|La norma estatal preveu aquest òrgan de col·laboració en municipis amb cos de policia propi
`)
group(7,'Vigilants municipals','Llei catalana 16/1991',`
1.2|Denominació dels vigilants|Els municipis sense policia local poden dotar-se de guardes, agents, agutzils o personal similar per a les funcions taxades
7.1|Autoritat de la policia local|Els policies locals en exercici de les seves funcions són agents de l’autoritat a tots els efectes
7.2.a|Requisit funcional i d’identificació|El vigilant ha d’actuar degudament identificat i dins les funcions pròpies amb les limitacions legals
7.2.b|Requisit municipal|Els vigilants que només auxilien una policia local municipal existent no tenen per això la condició d’agents de l’autoritat
8.3|Límit d’armament|Els vigilants de l’article 1.2 no poden portar armes de foc
13.a|Vigilància patrimonial|Un vigilant comprova el tancament de les dependències de l’ajuntament i custodia les instal·lacions municipals
13.b|Trànsit urbà|Un vigilant ordena la circulació al nucli urbà durant l’entrada a l’escola d’acord amb les normes viàries
13.c|Auxili ciutadà|Un vigilant participa en tasques de protecció civil durant una inundació d’acord amb la llei
13.d|Compliment de disposicions locals|Un vigilant constata l’incompliment d’un ban o una ordenança i en dona compte
`)
group(7,'Vigilants municipals','TREBEP · RDL 5/2015 · règim general',`
52|Codi de conducta|Els empleats públics han de vetllar pels interessos generals amb diligència i sotmetiment a l’ordenament
53|Principis ètics|Cal abstenir-se en assumptes amb interès personal i evitar conflictes amb les obligacions públiques
54|Principis de conducta|Cal tractar la ciutadania amb respecte i comunicar immediatament a la inspecció les ordres manifestament il·legals
93|Responsabilitat disciplinària|Qui indueix un altre empleat públic a cometre una falta incorre en la mateixa responsabilitat disciplinària
94|Exercici de la potestat disciplinària|Davant indicis fundats de criminalitat cal suspendre la tramitació disciplinària i informar el Ministeri Fiscal
95|Faltes disciplinàries|L’abandonament del servei és una falta molt greu en el règim general dels empleats públics
96|Sancions|La separació del servei del funcionari només es pot imposar per faltes molt greus
97|Prescripció disciplinària|En el règim general del text refós les faltes molt greus prescriuen als tres anys
98|Procediment disciplinari|La instrucció i la resolució han de correspondre a òrgans diferents
`)
group(8,'Delictes en el càrrec','Codi penal · funció pública',`
404|Prevaricació administrativa|Una autoritat dicta conscientment una resolució arbitrària en un assumpte administratiu
408|Omissió de perseguir delictes|Un funcionari que hi està obligat deixa intencionadament de promoure la persecució d’un delicte del qual té notícia
410|Desobediència funcionarial|Un funcionari es nega obertament a executar una resolució judicial legalment dictada que l’obliga
412|Denegació d’auxili|Un funcionari requerit per una autoritat competent no presta l’ajuda deguda a l’Administració de justícia
413|Infidelitat en la custòdia de documents|Un funcionari destrueix conscientment documentació que tenia confiada pel càrrec
417|Revelació de secrets|Un funcionari divulga informació reservada coneguda per raó del càrrec que no s’ha de difondre
419|Suborn passiu per acte contrari al deure|Un funcionari demana diners a canvi d’ometre una actuació que està obligat a fer
420|Suborn passiu per acte propi|Un funcionari demana una recompensa per practicar un acte propi del càrrec, lícit en si mateix
428|Tràfic d’influències del funcionari|Un funcionari s’aprofita de la jerarquia per influir en un altre i obtenir una resolució amb possible benefici econòmic
432|Malversació apropiatòria|Una autoritat s’apropia amb ànim de lucre de patrimoni públic que té al seu càrrec
443|Sol·licitud sexual abusiva|Un funcionari demana favors sexuals a una persona amb una pretensió pendent de resolució a càrrec seu
`)
group(9,'Detenció','Llei d’enjudiciament criminal',`
489|Reserva legal de la detenció|La privació de llibertat només es pot efectuar en els casos i la forma que prescriuen les lleis
490|Facultat de qualsevol persona|Un particular pot detenir qui troba cometent un delicte flagrant
491|Justificació pel particular|Si el detingut ho exigeix, el particular ha de justificar els motius racionalment suficients que va apreciar
492|Obligació de l’autoritat o agent de policia judicial|La llei enumera els supòsits de detenció obligatòria per a aquests subjectes, inclosos els de flagrància
495|Límit davant delictes lleus|La regla és evitar la detenció, amb l’excepció legal vinculada a manca de domicili conegut i de fiança suficient
520.1|Durada i forma ordinàries|En adults, el temps estrictament necessari té un sostre general de 72 hores i la detenció ha de causar el mínim perjudici
520.2.a|Dret al silenci|La persona detinguda pot no contestar preguntes o manifestar que només declararà davant del jutge
520.2.b|No autoincriminació|No es pot obligar la persona detinguda a declarar contra si mateixa ni a confessar-se culpable
520.2.c|Assistència lletrada|La persona detinguda pot designar advocat i rebre assistència sense demora injustificada amb les excepcions legals
520.2.d|Accés a elements essencials|La defensa pot examinar les actuacions imprescindibles per impugnar la legalitat de la privació de llibertat
520.2.e|Comunicació del lloc de custòdia|La persona detinguda pot demanar que s’informi un familiar o una altra persona escollida sobre la detenció i el lloc on es troba
520.2.f|Trucada telefònica|La persona detinguda pot comunicar-se telefònicament amb un tercer en presència d’un funcionari, dins dels límits legals
520.2.h|Intèrpret gratuït|La barrera lingüística en una detenció dona dret a assistència d’interpretació sense cost
520.2.i|Reconeixement mèdic|Es garanteix l’examen de la persona detinguda per un metge forense o el substitut previst legalment
`)
group(10,'Policia administrativa','Llei 5/2014 de seguretat privada',`
26|Professions de seguretat privada|La norma enumera les categories professionals habilitables, inclosos vigilants de seguretat i detectius privats
27|Habilitació professional|L’exercici d’aquestes funcions exigeix obtenir prèviament l’habilitació corresponent
30|Principis d’actuació|El personal de seguretat privada ha d’actuar amb legalitat, dignitat, correcció, congruència i proporcionalitat
31|Protecció jurídica especial|Es protegeix davant agressions i desobediències el personal identificat que coopera sota comandament de les forces de seguretat en els termes legals
32|Vigilants de seguretat privada|Poden controlar identitats als accessos dels immobles protegits sense retenir la documentació personal
33|Escortes privats|Acompanyen i protegeixen persones determinades davant agressions o actes delictius
34|Guardes rurals|Exerceixen vigilància i protecció de persones i béns en finques rústiques i les instal·lacions previstes
35|Caps de seguretat|Organitzen i inspeccionen personal i serveis de l’empresa de seguretat privada
36|Directors de seguretat|Planifiquen la protecció i gestionen els riscos dins l’empresa o entitat usuària de seguretat
37|Detectius privats|Desenvolupen investigacions privades per encàrrec de tercers legitimats dins els límits legals
`)
group(10,'Policia administrativa','Llei catalana 11/2009 · espectacles',`
3|Definicions|La norma distingeix què s’entén per espectacle públic, activitat recreativa i establiment obert al públic
5|Públic assistent|Els espectadors han de respectar les normes d’ús del recinte i evitar conductes que generin perill
6|Titulars i organitzadors|Els responsables de l’activitat han de respectar l’aforament màxim autoritzat
7|Artistes i personal|Es regulen els drets i deures específics dels intèrprets i altres treballadors de l’espectacle
9|Protecció dels menors|L’accés de persones menors d’edat als espectacles resta sotmès a limitacions específiques
10|Dret d’admissió|Els criteris d’accés a un local no es poden aplicar de manera arbitrària o discriminatòria
13|Competències municipals|S’hi descriuen les atribucions dels ajuntaments en matèria d’espectacles i activitats recreatives
`)
group(10,'Policia administrativa','Llei 13/2011 · joc d’àmbit estatal',`
6|Prohibicions subjectives|Els menors d’edat tenen prohibit participar en els jocs regulats per aquesta llei
8|Joc responsable|Les polítiques de protecció del consumidor han de prevenir els efectes perjudicials del joc
9|Títol habilitant|L’activitat de joc regulada requereix habilitació prèvia amb les excepcions legals
12|Joc ocasional|La celebració esporàdica sotmesa a aquest règim es tramita mitjançant autorització específica
15|Drets dels participants|El jugador té dret a informació clara i veraç sobre les regles de participació
`)
group(11,'Protecció civil i auxili','Llei 17/2015 de protecció civil',`
2|Conceptes bàsics|La llei diferencia perill, vulnerabilitat, amenaça, risc, emergència i catàstrofe
5|Dret de protecció|Els poders públics han de protegir les persones en cas de catàstrofe en condicions d’igualtat
6|Informació preventiva|La població té dret a conèixer els riscos col·lectius importants que l’afecten i les mesures de seguretat
7|Participació ciutadana|Els ciutadans poden intervenir en l’elaboració de normes i plans en els termes legals
7 bis|Deure de col·laboració|En emergència es poden requerir prestacions personals a persones majors d’edat en els termes de la llei
7 ter|Cautela i autoprotecció|La població ha de prendre mesures per evitar riscos i seguir les indicacions dels serveis competents
7 quater|Voluntariat|La participació voluntària en protecció civil es canalitza mitjançant entitats en les condicions legals
8|Anticipació|S’analitzen els riscos potencials per determinar quines amenaces es poden materialitzar
12|Xarxa d’alerta nacional|Facilita que els avisos d’emergència arribin als organismes competents i a la ciutadania
14|Plans de protecció civil|Són instruments que preveuen la mobilització de recursos i l’organització de la resposta
15|Tipus de plans|La classificació inclou els territorials, els especials i els d’autoprotecció
16|Resposta immediata|Després d’una catàstrofe s’actua per rescatar, protegir i cobrir necessitats bàsiques
20|Recuperació|Una vegada finalitzada la resposta immediata, es busca restablir la normalitat a la zona afectada
29|Declaració d’interès nacional|Correspon al titular del Ministeri de l’Interior declarar una emergència d’aquest nivell
`)
group(12,'Trànsit i sancions','RDL 6/2015 · trànsit',`
7|Competències municipals|L’ajuntament regula mitjançant ordenança els usos de les vies urbanes i pot establir estacionament limitat
11|Obligacions del titular|El titular del vehicle ha de facilitar la identificació del conductor responsable quan l’Administració ho requereix
13|Atenció permanent|Qui condueix ha de conservar la llibertat de moviments i el camp de visió necessaris
14|Alcohol i drogues|La norma preveu proves d’alcoholèmia i de presència de drogues i l’obligació legal de sotmetre-s’hi
39|Forma de parar o estacionar|Cal situar el vehicle sense obstaculitzar la circulació ni crear risc i evitar que es mogui en absència del conductor
40|Llocs prohibits|No es pot parar als passos de vianants ni estacionar davant de guals correctament senyalitzats
45|Obertura de portes|Abans que el vehicle s’immobilitzi completament no se’n poden obrir les portes
47|Elements de protecció|Cal utilitzar el cinturó i el casc en els casos i condicions reglamentaris
51|Accident o avaria|Els usuaris implicats en un sinistre o que en són testimonis han d’auxiliar o demanar ajuda quan sigui necessari
54|Preferència entre senyals|Les ordres dels agents de circulació tenen prioritat sobre els semàfors
57|Manteniment de la via|El titular de la carretera respon de mantenir-la en les millors condicions possibles de seguretat
63|Crèdit inicial de punts|La regla general és una assignació de dotze punts amb excepcions com els conductors novells
76|Infracció greu|No respectar un semàfor vermell és una conducta tipificada en aquest nivell administratiu si no constitueix delicte
77|Infracció molt greu|La conducció temerària sense arribar a delicte es classifica en el grau administratiu més alt
80|Imports de les multes|La regla general estableix fins a 100 euros, 200 euros i 500 euros segons la gravetat, amb excepcions
87|Dades de la denúncia|La descripció del fet ha d’indicar lloc o tram, data i hora
88|Valor probatori|Les denúncies dels agents encarregats de vigilar el trànsit tenen valor probatori en els termes legals, admeten prova en contra i cal aportar proves possibles
89|Notificació en el lloc|Com a regla general es comunica la denúncia a l’acte, però es pot diferir si aturar el vehicle suposa un risc
94|Procediment abreujat|Quan és aplicable, pagar voluntàriament dins de vint dies naturals redueix la multa a la meitat i implica renunciar a al·legacions
104|Immobilització|La manca d’assegurança obligatòria permet adoptar aquesta mesura sobre el vehicle en els termes legals
105|Retirada i dipòsit|L’autoritat de gestió del trànsit pot traslladar un vehicle que crea perill quan no ho fa qui hi està obligat
106|Tractament residual|Amb els requisits i tràmits legals es pot ordenar el trasllat del vehicle abandonat a un centre autoritzat per destruir-lo
112|Prescripció viària|Les infraccions lleus prescriuen als tres mesos i les greus i molt greus als sis, sens perjudici de les interrupcions
`)
group(13,'Urbanisme i medi ambient','Codi penal · territori i entorn',`
319|Obres no autoritzables|Un promotor executa una construcció no autoritzable en sòl no urbanitzable amb els requisits del tipus penal
320|Prevaricació urbanística|Un funcionari informa favorablement sobre una llicència contrària a la normativa urbanística sabent que és injusta
321|Enderroc de patrimoni protegit|S’enderroca un edifici singularment protegit pel seu interès històric
323|Danys al patrimoni cultural|Es causen danys en un jaciment arqueològic
325|Contaminació|Es produeixen abocaments contraris a la normativa ambiental capaços de causar danys substancials a les aigües
326|Gestió il·lícita de residus|El tractament irregular de residus, infringint normes generals, pot ocasionar danys substancials al sòl
329|Prevaricació ambiental|Una autoritat silencia conscientment infraccions de les normes ambientals durant una inspecció d’indústries contaminants
330|Espai natural protegit|Es danya greument un element que va motivar la qualificació protectora d’un espai natural
332|Flora protegida|S’arrenquen exemplars d’una espècie protegida de flora silvestre contra la normativa i amb rellevància penal
333|Espècies no autòctones|S’allibera fauna forana contra la normativa i es perjudica l’equilibri biològic
334|Fauna protegida|Es capturen il·legalment animals d’una espècie protegida de fauna silvestre amb rellevància penal
`)
group(14,'Conflictes privats','Llei catalana 15/2009 · mediació de dret privat',`
1|Finalitat de la mediació|La comunicació facilitada per un tercer busca que les mateixes parts gestionin la solució sense decisió jurisdiccional
5|Voluntarietat|Una part pot decidir no continuar la mediació encara que hagi assistit a una sessió inicial obligatòria
6|Imparcialitat i neutralitat|La persona mediadora evita prendre partit o imposar la seva solució
7|Confidencialitat|El contingut de les sessions resta reservat llevat de les excepcions previstes legalment
8|Caràcter personalíssim|La regla és que les persones físiques implicades assisteixin personalment a les reunions
9|Bona fe|Les parts han d’actuar amb lleialtat i respecte mutu
16|Acta inicial|Es documenta a l’inici la voluntat de participar i l’abast de la qüestió plantejada
18|Acta final|En concloure es deixa constància dels acords assolits o de la manca d’acord
`)
group(15,'Joventut, gent gran i immigració','LO 4/2000 · estrangeria',`
4|Documentació|Els estrangers tenen dret i deure de conservar la documentació acreditativa de la seva identitat i situació
5|Circulació|Els estrangers en situació regular poden escollir residència i desplaçar-se dins d’Espanya amb els límits legals
6|Participació pública|En els termes constitucionals i legals els residents estrangers poden tenir dret de sufragi a les eleccions municipals
7|Reunió|Les persones estrangeres poden manifestar-se en les mateixes condicions que les espanyoles
8|Associació|Les persones estrangeres poden constituir associacions en les mateixes condicions que les espanyoles
9|Educació|Els menors estrangers de setze anys tenen dret i deure d’accedir a l’ensenyament bàsic gratuït i obligatori
11|Sindicació i vaga|La nacionalitat estrangera no exclou el dret d’afiliar-se a una organització sindical
12|Assistència sanitària|L’accés a l’atenció mèdica pública es regeix per la legislació sanitària vigent
14|Serveis socials bàsics|Les prestacions socials bàsiques corresponen a les persones estrangeres sigui quina sigui la seva situació administrativa
35|Menors no acompanyats|Davant un estranger indocumentat d’edat incerta amb possible minoria d’edat, cal protegir-lo i informar immediatament la Fiscalia en els supòsits previstos
`)
group(15,'Joventut, gent gran i immigració','Constitució espanyola · principis socials',`
39|Protecció de la família|Els poders públics han d’assegurar la protecció integral dels fills amb independència de la filiació
43|Salut|Els poders públics organitzen i tutelen la salut pública mitjançant mesures preventives i prestacions
47|Habitatge|Es reconeix als espanyols el dret de gaudir d’un habitatge digne i adequat
48|Joventut|Cal promoure la participació lliure i eficaç dels joves en el desenvolupament polític, social, econòmic i cultural
50|Gent gran|Es preveuen pensions adequades i actualitzades periòdicament i serveis socials per a la tercera edat
`)
group(16,'Violència de gènere','LO 1/2004',`
1|Objecte i àmbit|La llei aborda la violència contra les dones exercida per la parella o exparella masculina, fins i tot sense convivència, i preveu la violència vicària
5|Escolarització immediata|Un canvi de residència per violència de gènere exigeix garantir sense demora una plaça escolar als fills afectats
10|Publicitat il·lícita|Un anunci utilitza la imatge de la dona de manera vexatòria o discriminatòria
15|Formació sanitària|Les administracions sanitàries han de promoure la detecció precoç de la violència de gènere entre els professionals
18|Dret a la informació|La víctima necessita orientació accessible sobre drets, protecció i recursos d’ajuda disponibles
19|Atenció integral|Es garanteixen serveis socials d’atenció, emergència, suport, acollida i recuperació
19 bis|Atenció sanitària|S’ha de garantir assistència clínica amb atenció especial a la recuperació psicològica
20|Assistència jurídica|La víctima té dret a assessorament jurídic gratuït immediatament abans d’interposar denúncia
21|Drets laborals|La treballadora pot sol·licitar reducció o reordenació del temps de treball i mobilitat geogràfica en els termes legals
22|Programa d’ocupació|S’inclou un programa específic per a víctimes inscrites com a demandants de feina
23|Acreditació de la situació|A més de la sentència condemnatòria, poden servir una ordre de protecció o determinats informes dels serveis competents
27|Ajuda econòmica|Es preveu un pagament únic quan es compleixen requisits de renda i dificultat especial per trobar feina
28|Accés a l’habitatge|Les víctimes tenen consideració prioritària en l’accés a habitatges protegits en els termes aplicables
31|Forces i cossos de seguretat|S’hi preveu afavorir la cooperació de les policies locals en el compliment de les mesures judicials de protecció
32|Plans de col·laboració|Els protocols han d’articular les actuacions sanitàries, socials, policials i judicials implicades
`)
group(17,'Garanties i responsabilitat penal','Codi penal · part general',`
1|Legalitat del delicte|Una acció o omissió només es pot castigar si la llei anterior la preveia com a delicte
2|Llei penal més favorable|La reforma beneficiosa té efecte retroactiu encara que ja hi hagi sentència ferma i s’estigui complint condemna
3|Garantia jurisdiccional|Per executar una pena cal sentència ferma de l’òrgan judicial competent
5|Principi de culpabilitat|No hi ha pena sense dol o imprudència
10|Concepte de delicte|La definició legal inclou accions i omissions doloses o imprudents penades per la llei
11|Comissió per omissió|En delictes de resultat la inacció pot equivaler a causar-lo quan hi ha un deure jurídic especial i es compleixen les altres exigències
12|Imprudència punible|Les conductes imprudents només es castiguen quan la llei ho disposa expressament
13|Classes de delicte|La pena legalment prevista permet distingir entre infraccions penals greus, menys greus i lleus
14|Error|Una equivocació invencible sobre la il·licitud del fet exclou responsabilitat criminal
16|Temptativa|L’autor comença l’execució amb fets externs però no arriba al resultat per causes independents de la seva voluntat
17|Conspiració|Dues o més persones acorden executar un delicte i decideixen dur-lo a terme, conducta punible només en els casos previstos
19|Minoria d’edat penal ordinària|Els menors de divuit anys queden fora de la responsabilitat criminal segons el Codi, sens perjudici de la llei específica
20|Eximents|La legítima defensa completa requereix agressió il·legítima, necessitat racional del mitjà i manca de provocació suficient
21|Atenuants|Reparar el dany abans de la celebració del judici oral pot disminuir la responsabilitat
22|Agreujants|Actuar amb traïdoria en delictes contra les persones pot augmentar la responsabilitat penal
23|Parentiu|La relació familiar amb la víctima pot agreujar o atenuar segons la naturalesa, els motius i els efectes del delicte
24|Funcionari a efectes penals|S’inclou qui participa en funcions públiques per disposició legal, elecció o nomenament d’autoritat competent
28|Autoria|Es consideren autors també els inductors directes i els cooperadors necessaris
29|Complicitat|La cooperació no inclosa en l’autoria mitjançant actes anteriors o simultanis pot constituir participació accessòria
32|Classes de pena segons el contingut|Es distingeixen les privatives de llibertat, les privatives d’altres drets i la multa
33|Gravetat de les penes|Les penes es classifiquen en greus, menys greus i lleus segons la naturalesa i durada
35|Penes privatives de llibertat|S’hi inclouen la presó, la localització permanent i la responsabilitat personal subsidiària per impagament de multa
39|Penes privatives de drets|La inhabilitació absoluta i la privació del dret a conduir pertanyen a aquesta categoria
49|Treballs en benefici de la comunitat|Cal el consentiment del penat per imposar aquesta cooperació no retribuïda d’utilitat pública
50|Multa|La sanció pecuniària penal s’imposa com a regla general pel sistema de dies multa
130|Extinció de la responsabilitat criminal|El compliment de la condemna i la prescripció són causes legals de finalització de la responsabilitat
`)
group(18,'Menors i detenció','LO 5/2000',`
1|Àmbit penal juvenil|La llei s’aplica a fets delictius comesos a partir dels catorze anys i abans dels divuit
3|Menor de catorze anys|Un infant de tretze anys no respon penalment sota aquesta llei i s’aplica el marc de protecció
4|Víctimes i perjudicats|Fiscalia i jutjat han de vetllar per la protecció dels drets de qui ha patit el fet
6|Funció del Ministeri Fiscal|Li correspon dirigir personalment la investigació dels fets i defensar els drets dels menors
7|Catàleg de mesures|La llibertat vigilada, l’amonestació i l’internament són possibles respostes judicials
8|Principi acusatori|El jutge no pot imposar una mesura que restringeixi més drets o duri més del que demanen les acusacions
17.1|Informació inicial de la detenció|Cal explicar immediatament els fets i drets en llenguatge comprensible i avisar representants legals i Fiscalia
17.2|Declaració del menor detingut|L’assistència lletrada inclou entrevista reservada abans i després de declarar i hi ha garanties de presència dels representants
17.3|Custòdia separada|S’han d’utilitzar dependències adequades separades de les dels adults i proporcionar les cures necessàries
17.4|Límit policial ordinari|La detenció dura el temps imprescindible i en tot cas abans de superar vint-i-quatre hores cal alliberar o posar a disposició fiscal
17.5|Decisió fiscal en termini ordinari|La Fiscalia ha de resoldre en un màxim de quaranta-vuit hores des de la detenció, sense sumar-hi un altre dia policial
17.6|Habeas corpus del menor|La competència correspon en primer terme al jutge d’instrucció del lloc on es troba el menor privat de llibertat
18|Desistiment educatiu|En determinats casos lleus o menys greus sense violència ni intimidació, Fiscalia pot desistir d’incoar expedient per correcció familiar o educativa
19|Conciliació o reparació|La solució restaurativa amb la víctima pot conduir al sobreseïment si es compleixen els requisits legals
`)
group(19,'Seguretat ciutadana','LO 4/2015',`
9|Obligacions sobre el DNI|L’obtenció del document nacional d’identitat és obligatòria per als espanyols a partir dels catorze anys en els supòsits legals
13|Documentació d’estrangers|Els estrangers han de conservar i portar la documentació d’identitat i la que acrediti la situació regular en els termes legals
15|Entrada domiciliària per emergència|Evitar danys imminents i greus per una catàstrofe pot justificar l’entrada en un domicili per necessitat extrema
16.1|Pressupòsits de la identificació policial|Calen indicis de participació en una infracció o necessitat raonable d’acreditar la identitat per prevenir un delicte
16.2|Trasllat per identificar|Si no és possible identificar per altres mitjans o hi ha negativa, es pot requerir acompanyament a dependències adequades per les finalitats legals, només el temps imprescindible i fins a sis hores
16.3|Llibre registre|Les diligències d’identificació a dependències es documenten amb motius, circumstàncies i durada
16.4|Volant de sortida|En sortir de les dependències després de la identificació cal lliurar un justificant amb temps de permanència, causa i identitat dels agents
17|Restriccions del trànsit|Les forces i cossos de seguretat poden limitar la circulació davant alteracions o indicis racionals de perill durant el temps indispensable
18|Comprovacions en llocs públics|Davant indicis de presència d’armes o altres objectes perillosos es poden fer comprovacions preventives en persones, béns i vehicles en els termes legals
19|Acta d’intervenció|L’ocupació de drogues o armes durant les diligències ha de constar en acta signada per l’interessat o amb constància de la negativa
20|Registre corporal extern|L’escorcoll superficial exigeix indicis racionals i s’ha de fer amb la mínima ingerència i respecte a la dignitat
21|Mesures extraordinàries|Davant una emergència es pot ordenar el desallotjament de locals o el confinament durant el temps imprescindible
22|Videocàmeres|La captació policial d’imatges en espais públics s’ha d’ajustar a la normativa específica
23|Manifestacions|Les mesures policials per mantenir la seguretat en reunions públiques han de ser graduals i proporcionades i la dissolució és l’últim recurs
30|Subjectes responsables|Els menors de catorze anys queden exempts de responsabilitat administrativa sota aquesta llei
35|Infraccions molt greus|Projectar llum sobre pilots o conductors de transport amb risc d’accident per enlluernament es tipifica en el grau més alt en els termes legals
36|Infraccions greus|La negativa a identificar-se davant l’autoritat o els seus agents en exercici legítim es tipifica en aquest grau quan no és delicte
37|Infraccions lleus|La falta de respecte a un membre de les forces i cossos de seguretat en funcions de protecció de la seguretat es tipifica en el grau inferior si no és delicte
38|Prescripció de les infraccions|Els terminis per al fet lleu, greu i molt greu són sis mesos, un any i dos anys respectivament
39|Imports de les multes|La franja greu va de 601 a 30.000 euros i la molt greu de 30.001 a 600.000 euros
40|Prescripció de les sancions|Els terminis per a sancions fermes lleus, greus i molt greus són un, dos i tres anys respectivament
45|Preferència penal|Davant indicis de delicte cal remetre les actuacions a l’autoritat judicial o fiscal i suspendre el procediment administratiu en els termes legals
50|Caducitat del procediment|El termini general és d’un any des de la incoació sense notificació de la resolució, tenint en compte les paralitzacions legals
52|Valor de la denúncia|Els fets presenciats pels agents i ratificats quan es neguen poden fonamentar la resolució, sens perjudici de la prova en contra
54|Procediment abreujat|Per infraccions lleus i greus es pot pagar en quinze dies després de la notificació de la incoació amb reducció del cinquanta per cent i renúncia a formular al·legacions
`)
group(22,'Ribes de Freser','Ajuntament de Ribes · veïnats i història',`
Bruguera|Vessant occidental del Taga|El nucli de masies al voltant de Sant Feliu es troba a uns 1.200 m
Batet|Capella de la Mare de Déu del Carme|El veïnat situat per sobre de la carretera de Queralbs és conegut també per la producció de làctics
Ribesaltes|Vessant meridional de Puig Cornador|Les cases de pagès d’aquest veïnat se situen a 1.100 m amb panoràmiques de Pardines
Ventolà|Vessant meridional de la serra Estremera|Des de 1.385 m s’hi domina la vall del Rigat i històricament s’hi van explotar mines de coure, níquel i ferro
Ribes de Freser|Castell de Sant Pere i església de Santa Maria|La vila documentada al segle X és el centre administratiu i econòmic de la vall
`,true)
group(22,'Ribes de Freser','Ajuntament de Ribes · patrimoni arquitectònic',`
Ermita de Sant Antoni|Punt de contacte amb Campelles|A ponent de Ribes, a 1.272 metres, hi ha un edifici de culte del segle XVII amb una antiga casa d’ermitans
Capella de Sant Cristòfol|Final del carrer de Cerdanya|Cal indicar a una persona visitant on trobar la capella situada al capdavall del carrer que porta el nom de l’antic comtat de Ribes
Capella dels Desemparats|Carrer de Núria|La guia local assenyala una capella mariana al carrer que porta el nom de la vall del santuari
Xalet Sau|Passeig de Guimerà i projecte de ciutat jardí|És una obra modernista de Josep Riera i Regué datada el 1934
Xalet de Can Recolons|Residència dels empresaris tèxtils|Aquest edifici modernista també va servir d’escola i guarderia durant la postguerra
Torre dels Alemanys|Carretera de Puigcerdà|Les glorietes del passeig exterior fan de mirador sobre la carretera i la muntanya
`,true)
group(22,'Ribes de Freser','Ribes · directoris municipals, bibliotecari i turístic',`
Ajuntament|Plaça de l’Ajuntament, 3|Una persona vol acudir a la seu central del consistori, al número 3 de la plaça homònima
Biblioteca Terra Baixa|Carrer del Puigmal, 20|Cal derivar un veí al servei públic de lectura i préstec de llibres
Oficina de Turisme de la Vall de Ribes|Carretera de Bruguera, 2|Una excursionista demana on trobar el punt oficial d’informació turística de la vall
Pavelló esportiu|Carrer de Girona, 2|Es busca una pista coberta de 40 × 20 m en un edifici que també acull el gimnàs municipal
Camp de futbol|Passeig del Taga, 4|L’equipament de gespa natural de 92 × 57 m comparteix l’entorn amb la piscina d’estiu
Pista de tennis|Pujada del Pavelló a la cruïlla del passeig de Santa Caterina|La instal·lació de 35 × 17 m té paviment Green Clay segons la fitxa municipal
`,true)
group(22,'Ribes de Freser','Ajuntament de Ribes · organització municipal 2023-2027',`
Junts per Ribes|Cinc representants|El grup de Natàlia Cabós, Laura Rigat, David Sadurní i Berta Yuste inclou també l’alcaldessa
CUP-Amunt|Tres representants|Àlex Medrano, Núria Rodríguez i Ferriol Tugues figuren al mateix grup municipal
ERC-Tots fem Ribes|Un representant|Joaquim Roqué i Paret ocupa l’únic escó de la seva candidatura
Ple ordinari|Darrer dilluns cada dos mesos a les 19 h|La sessió ordinària de l’òrgan de màxima representació municipal és bimestral
Comissions informatives|Dilluns anterior a la sessió plenària|Tots els regidors participen en aquests òrgans de deliberació sense caràcter resolutiu
`,true)
group(22,'Ribes de Freser','Ajuntament de Ribes · història i festes',`
Can Saus|Producció paperera|La industrialització de finals del segle XIX va portar a la vila una fàbrica de paper
Can Recolons|Colònia tèxtil|Aquest conjunt industrial està relacionat amb la fabricació de teixits
Comtat de la Cerdanya|Pertinença medieval de Ribes|La vila reial constituí una sotsvegueria dins aquesta demarcació medieval
Sant Valentí|Celebració de febrer|El dia 14 del segon mes de l’any se celebra aquesta diada local
Festa Major d’estiu|Celebració d’agost|La vila concentra la gran festa estiuenca al voltant del dia 15 del vuitè mes
Crisi dels anys setanta|Reconversió turística de la vall|La dificultat econòmica d’aquesta dècada del segle XX va afavorir la reorientació cap al turisme
`,true)
})();
