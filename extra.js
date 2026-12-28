// Exercicis complementaris. Els identificadors de família eviten repetir la mateixa regla en un simulacre.
(()=>{
function add(unit,family,q,options,why,source){
 BANK.push({unit,family:'plus-'+family,q,options,correct:0,why,source,form:'Cas',topic:source})
}
function local(unit,raw){
 for(const l of raw.trim().split('\n')){
 let [ref,q,a,b,c,d,why]=l.split('|');
 add(unit,q,'Ribes · Recull 2025 · '+q,[a,b,c,d],why,'Normativa municipal 2025 · '+(unit===20?'Estacionament · ':'Reglament GM · ')+ref)
 }}
local(20,`
2|Un conductor arriba sense disc horari. Quina alternativa preveu el text?|Hora d’entrada en paper al costat esquerre del vidre|Hora de sortida al tauler|Tiquet de compra al vidre posterior|Anotació verbal a l’OAC|El control necessita l’hora d’arribada visible.
2|On s’ofereix el disc horari?|OAC i Oficina de Turisme|Biblioteca i CAP|Pavelló i jutjat|Estació i mercat|Els dos punts de distribució són el municipal d’atenció ciutadana i el turístic de la vall.
2|Quina dada s’indica al disc?|Hora d’arribada|Hora límit de retirada|Temps que falta|Hora de compra|La referència és l’inici de l’estacionament.
3|Quina franja s’aplica el diumenge a Aparca i Compra?|10–14 h|8–20 h|10–14 i 17–20 h|Cap franja|El diumenge només es manté el tram del matí.
3|Dissabte a les 16 h, en quina situació es troba la regulació comercial?|Entre dues franges|Dins de la primera franja|Dins de la segona franja|El dissabte queda exclòs|Al matí acaba a les 14 h i es reprèn a les 17 h.
4|Per ordre, quins colors tenen les línies d’Aparca i Compra i de residents?|Taronja i verd|Verd i taronja|Blau i verd|Taronja i blau|El primer color correspon a la rotació comercial i el segon als residents.
4|Quines dimensions indica per a una plaça en bateria?|5 × 2,30 m|5 × 2 m|4,50 × 2 m|5,50 × 2,50 m|La plaça en bateria té 30 cm més d’amplada que la plaça en línia.
5|En quin lloc del vehicle es fixa la targeta de resident?|Interior del parabrisa, quadrant inferior dret|Quadrant superior esquerre per fora|Vidre posterior dret|Centre del sostre|La ubicació indicada correspon al costat del copilot.
5|Quina identificació consta al distintiu de resident?|Matrícula i anys de validesa|DNI i domicili|Marca i color del vehicle|Només el número del padró|El distintiu associa el vehicle amb els anys autoritzats.
5|Quin és el règim horari de residents?|Cada dia, de 8 a 20 h|Només laborables de 8 a 20 h|Tots els dies les 24 h|Només de dilluns a dissabte de 10 a 14 h|S’aplica tot l’any, inclosos els diumenges.
5|Una persona té dos vehicles que compleixen els requisits. Què pot obtenir?|Un distintiu per a cadascun|Una targeta transferible|Només una targeta pel domicili|Dues targetes amb la mateixa matrícula|El distintiu s’expedeix per a cada vehicle que compleix els requisits.
6|Quin límit de places i longitud figura als requisits de resident?|9 places i 5 m|7 places i 5 m|9 places i 6 m|5 places i 4,5 m|A més cal respectar el pes, el cens del vehicle, el nombre de rodes i els requisits del titular.
6|Quina alternativa a l’empadronament del titular preveu el recull?|Activitat econòmica d’alta al padró municipal de l’IAE|Tenir una segona residència sense més tràmits|Treballar a la comarca|Ser soci d’una entitat local|La inscripció de l’activitat és una alternativa per al titular. Cal complir igualment la resta de condicions.
7|Quina àrea lliure té més places al recompte del recull?|Poliesportiu municipal|Biblioteca Terra Baixa|Oficina de Turisme|Les tres en tenen les mateixes|Se n’indiquen 90 al poliesportiu, 61 a la biblioteca i 31 a turisme.
7|Quin document exigeix el recull a les àrees lliures per al control horari?|Cap disc ni targeta de resident|Disc o tiquet|Targeta de resident|Disc i targeta|Les àrees lliures queden fora d’aquest control.
10|Quin import ordinari i bonificat recull la taula per incomplir els requisits de residents?|40 i 20 €|30 i 15 €|50 i 25 €|60 i 30 €|El quadre diferencia les dues àrees. A residents fixa 40 € abans de la reducció.
10|Quin import ordinari consta per incomplir els requisits d’Aparca i Compra?|30 €|15 €|40 €|20 €|La taula indica 30 € i una quantia bonificada de 15 €.
`)
local(21,`
2.2|En quina matèria el text remet a les atribucions dels agents de la circulació?|Trànsit|Estrangeria|Duana|Execució penal|La remissió específica es fa a la legislació viària.
3|Quin personal queda inclòs en l’àmbit d’aplicació del reglament?|Tot el personal del servei de guàrdia municipal|Tota la plantilla de l’Ajuntament|Només els comandaments|Només el personal en pràctiques|L’àmbit personal es defineix per la integració en el servei.
4.1|Què pot ampliar l’àmbit territorial ordinari més enllà del terme?|Instruments de cooperació aprovats|Un acord verbal entre particulars|Una trucada d’un comerciant|Una decisió individual del vigilant|El reglament contempla territoris coberts per instruments de cooperació.
4.2|Fora del marc ordinari, una autoritat competent requereix suport exterior en una emergència. Què cal abans d’actuar?|Autorització prèvia de l’alcaldia corresponent|Ratificació posterior del Ple com a únic requisit|Permís del particular afectat|Acord de la comissió informativa|El requeriment i l’emergència s’han de combinar amb autorització prèvia.
4.2|A qui es notifica l’actuació excepcional fora del terme?|Departament d’Interior de la Generalitat|Diputació exclusivament|Junta Electoral|Consell de Ministres|La notificació a Interior és diferent de l’autorització prèvia de l’alcaldia.
5.1.a|Detectes una avaria de l’enllumenat. Quin seguiment correspon?|Avisar amb celeritat i comprovar periòdicament la resolució|Esperar una segona denúncia veïnal|Tancar el cas sense comunicar-lo|Comunicar només les avaries dins d’edificis|El circuit inclou comunicació i seguiment posterior.
5.1.b|Quina tasca de mobilitat consta expressament?|Control de zones de càrrega i descàrrega|Expedició del permís de conduir|Matriculació de vehicles|Homologació de senyals|El control de les reserves forma part de la regulació del trànsit urbà.
5.1.d|En observar obres en una finca, quina funció es recull?|Comprovar llicències i comunicacions prèvies|Atorgar la llicència al mateix lloc|Modificar el planejament|Redactar el projecte tècnic|La comprovació serveix per contrastar els treballs amb el títol habilitant.
5.1.d|Quin límit s’aplica a altres tasques encomanades?|Han de ser compatibles amb la normativa vigent|Només cal una petició verbal del veí|Tota ordre permet prescindir de la llei|Han de ser exclusivament nocturnes|L’encàrrec no pot contradir la normativa.
5.2|Quina condició reconeix el reglament en l’exercici de les funcions?|Agent de l’autoritat|Autoritat judicial|Instructor penal|Fedatari públic|Aquesta condició es vincula a les funcions atribuïdes.
5.3|Quan i com s’envia l’informe ordinari de servei?|Diàriament en acabar, per via electrònica|Setmanalment en paper|Cada mes per telèfon|Només si hi ha denúncies|El tancament diari del servei comporta una tramesa electrònica.
5.3|Qui és el destinatari previst de l’informe diari?|L’alcalde o alcaldessa|El jutge de pau|El president del consell comarcal|El cap del parc de bombers|La destinació expressa de l’informe és l’alcaldia.
5.3|Quina parella figura al contingut mínim de l’informe?|Recorregut i trucades rebudes|Pressupost anual i nòmines|Inventari cadastral i padró complet|Titulacions i antiguitat|També s’hi fan constar horari, torn, visites, incidències i seguiment, entre altres dades.
6.1|Quina intervenció exemplifica la proximitat?|Contactar amb entitats i veïns durant actes públics|Limitar el contacte als expedients sancionadors|Evitar les concentracions de públic per sistema|Atendre només peticions per escrit|La presència i l’interès pels problemes locals defineixen la proximitat.
7.3|En absència del responsable, qui determina l’efectiu substitut?|L’alcalde o alcaldessa|El Ple per majoria absoluta|El jutjat|L’efectiu més antic automàticament|El reglament encarrega aquesta decisió a l’alcaldia.
8.6|Quins principis regeixen la utilització dels mitjans disponibles?|Congruència, oportunitat i proporcionalitat|Jerarquia, antiguitat i publicitat|Rapidesa, uniformitat i economia|Reserva, publicitat i temporalitat|L’ús dels mitjans s’ha d’ajustar a la necessitat i les circumstàncies.
8.7|Quina obligació regeix la informació coneguda per raó del servei?|Secret professional rigorós|Difusió a qualsevol veí que la demani|Reserva limitada al torn|Publicació després de cada servei|La informació obtinguda durant les funcions està subjecta a reserva professional.
10|Quines actituds s’exigeixen en la pràctica del servei?|Puntualitat, diligència, serenitat i fermesa|Passivitat i distància sistemàtica|Improvisació i demora|Preferència pel tracte informal sense normes|El servei requereix diligència i tracte urbà, amb serenitat i fermesa.
`)
const pad=n=>String(n).padStart(2,'0'),hour=m=>pad(Math.floor(m/60))+':'+pad(m%60);
for(let t=600;t<=760;t+=5)for(let elapsed of [48,67,82]){
 let answer=elapsed>60?'Excés de '+(elapsed-60)+' min':'Queden '+(60-elapsed)+' min';
 add(20,'disc','Recull de 2025. Dissabte, Aparca i Compra. El disc marca les '+hour(t)+' i són les '+hour(t+elapsed)+'. Sense interrupcions, quin és el balanç del temps?', [answer,'Temps exacte, sense marge',elapsed>60?'Queden '+(elapsed-60)+' min':'Excés de '+(60-elapsed)+' min','Queden '+(90-elapsed)+' min'],'Límit de 60 minuts. Han passat '+elapsed+' minuts. L’hora límit és '+hour(t+60)+'.','Ribes · Recull 2025 · Estacionament, ap. 2 i 3')
}
const day=d=>pad(d.getUTCDate())+'/'+pad(d.getUTCMonth()+1)+'/'+d.getUTCFullYear();
for(let month of [1,2,5,8,9,10])for(let n of [3,5,10,15])for(let date of [2,6,9,13,16,20,23,27]){
 const from=new Date(Date.UTC(2027,month,date));if([0,6].includes(from.getUTCDay()))continue;
 let d=new Date(+from),list=[];
 while(list.length<n){d.setUTCDate(d.getUTCDate()+1);if(![0,6].includes(d.getUTCDay()))list.push(day(d))}
 add(5,'terminis','Calendari hipotètic sense festius. Notificació el '+day(from)+'. Quin dia venç el termini de '+n+' dies hàbils?', [0,-1,1,2].map(x=>day(new Date(+d+x*86400000))),'Es compta des de l’endemà, saltant dissabtes i diumenges. Primer dia hàbil del termini, '+list[0]+'. Últim dia, '+list[n-1]+'.','Llei 39/2015, art. 30.2 i 30.3')
}
const ca=`
A les 17 h ___ tres persones al lloc.|hi havia|hi havien|havien|hi habien|En el registre formal de l’informe mantenim haver-hi en singular.
La patrulla ___ al carrer Major.|s’ha desplaçat|s’ha desplaçada|se ha desplaçat|s’a desplaçat|S’apostrofa el pronom davant l’auxiliar haver.
S’ha avisat ___ competent.|l’autoritat|la autoritat|l’autoridat|el autoritat|L’article femení s’apostrofa davant la a inicial.
La denúncia es tramet ___ ajuntament de la comarca.|a un|aun|ha un|a’n un|La preposició a i l’article indefinit s’escriuen separats.
L’agent informa ___ incidència observada.|de la|de l’|d’la|del|Incidència comença per i àtona. L’article femení es manté sencer.
No és un avís, ___ un requeriment.|sinó|si no|sino|sí no|La conjunció adversativa s’escriu junta i amb accent.
___ arriba el reforç, regularem el pas.|Mentre|Mentres|Mentres que hi|Durant|Mentre introdueix una oració amb verb.
L’informe recull els fets ___ s’ha referit la testimoni.|a què|a que|als que es|a quin|Referir-se regeix a. Amb antecedent de cosa es pot usar a què.
El vehicle està ___ davant del gual.|estacionat|estacionada|estacionats|estacionades|L’atribut concorda amb vehicle, masculí singular.
Les vies han quedat ___ al trànsit.|tancades|tancats|tancat|tancada|Vies és femení plural.
Els agents ___ l’acta abans de marxar.|han signat|an signat|ha signat|han signats|El subjecte plural demana han i el participi aquí es manté invariable.
Cal ___ la identitat abans del lliurament.|comprovar|comprobar|conprovar|comprobà|Comprovar i comprovació s’escriuen amb v.
L’agent va ___ les persones afectades.|atendre|atendrer|atendré|atès|El passat perifràstic es construeix amb va i infinitiu.
La persona manifesta que ___ ha patit cap lesió.|no|ni|tampoc no mai|ningú|En aquesta construcció cap necessita la negació preverbal.
S’ha restablert la ___ de vehicles.|circulació|circulaciò|circulacio|circullació|El mot agut acabat en vocal porta accent tancat a la o.
La persona interessada ___ presentat una instància.|ha|a|à|han|Ha és la tercera persona singular de l’auxiliar haver.
___ els fets, s’ha obert una incidència.|Arran de|Arrel de|A ran d’|Arràn de|La locució causal normativa és arran de.
L’informe especifica ___ s’ha tallat el carrer.|per què|perqué|per que|perque|La interrogativa indirecta demana per què, amb accent obert.
No sabem ___ pertany la bicicleta.|a qui|a quí|a que|ha qui|El pronom interrogatiu qui no porta accent.
El servei es presta ___ dilluns a divendres.|de|des|desde|d’|La correlació temporal és de… a…
`;
for(let row of ca.trim().split('\n')){let [q,a,b,c,d,why]=row.split('|');add(23,q,'Completa l’informe. '+q,[a,b,c,d],why,'Català administratiu · Pràctica lingüística')}
})();

;(()=>{
for(const row of [
[4,'Al Ple de Ribes hi assisteixen l’alcaldessa, dos regidors i la secretària. Si s’hi mantenen, s’assoleix el quòrum?','Sí, hi ha tres electes i hi són presidència i secretaria','Sí, perquè la secretària és la quarta electa','No, calen cinc electes','No, calen tres regidors a més de l’alcaldessa','Un terç de nou són tres. L’alcaldessa compta entre els electes i la secretària no.','Llei 7/1985, art. 46.2.c'],
[4,'Dos dels nou electes de Ribes demanen per escrit un ple extraordinari. Quantes signatures més necessiten per arribar al mínim?','Una','Cap','Dues','Tres','Cal arribar a una quarta part de nou. Com que 2,25 supera dos, el mínim és tres.','Llei 7/1985, art. 46.2.a'],
[4,'A Ribes es proposen quatre regidors per formar la Junta de Govern, a més de l’alcaldessa. És admissible?','No, només hi pot haver tres regidors a més de l’alcaldessa','Sí, quatre és menys que cinc','Sí, si tots són del govern','No, només hi pot haver dos regidors a més de l’alcaldessa','Un terç de nou són tres regidors. Amb l’alcaldessa, quatre persones en total.','Llei 7/1985, art. 23.1'],
[18,'Un menor de 16 anys és detingut dilluns a les 18 h. La Fiscalia el rep dimarts a les 10 h. En el règim ordinari, quin és el límit exterior per a la decisió fiscal?','Dimecres a les 18 h','Dijous a les 10 h','Dimecres a les 10 h','Dimarts a les 18 h','Les 48 hores comencen en el moment inicial de la detenció. Les 16 hores prèvies ja compten.','LO 5/2000, art. 17.5'],
[7,'Un ajuntament amb policia local pròpia contracta auxiliars per donar-li suport. El simple suport els atorga la condició d’agent de l’autoritat per l’article 7.2?','No, la norma exclou aquest supòsit','Sí, si vesteixen uniforme','Sí, si ho disposa un ban','Sí, només els caps de setmana','La llei exigeix, entre altres requisits, que el municipi no disposi de policia local.','Llei 16/1991, art. 7.2.b'],
[22,'Una persona surt de la Biblioteca Terra Baixa i vol anar a l’Oficina de Turisme. Quin itinerari indica correctament les dues adreces?','Puigmal, 20 → carretera de Bruguera, 2','Puigmal, 12 → carretera de Bruguera, 2','Puigmal, 20 → carretera de Queralbs, 2','Plaça de l’Ajuntament, 3 → Puigmal, 20','La biblioteca és al carrer del Puigmal i el punt turístic és al número 2 de la carretera de Bruguera.','Generalitat · Directori de biblioteques i Vall de Ribes · Oficina de Turisme']
]){
const [unit,q,a,b,c,d,why,source]=row;
BANK.push({unit,q,options:[a,b,c,d],why,source,topic:source,correct:0,family:q,form:'Cas'})
}
})();
