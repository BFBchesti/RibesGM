/* Supòsits ficticis. Les pautes són orientatives i no substitueixen protocols vigents.
   Cada línia de la rúbrica conté un indicador, un consell i grups de patrons.
   Dins un grup s'accepten alternatives. Els diferents grups són acumulatius. */
(() => {
"use strict";
const cases = [];
const clean = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/’/g,"'").replace(/\s+/g," ").trim();
function fitxa(topic, source, title, scenario, task, model, oral, rubric) {
  const criteria = rubric.trim().split("\n").map(row => {
    const [label,tip,...terms] = row.trim().split(";");
    const tests = terms.map(s => new RegExp(s, "u"));
    return {label,tip,check(text) {
      const t=clean(text);
      return t.split(" ").length >= 6 && tests.every(re=>re.test(t));
    }};
  });
  cases.push({title,topic,scenario,task,model,oral,source,criteria});
}
const via="Mobilitat", pc="Protecció civil", medi="Entorn i convivència", aj="Ajuntament", persones="Atenció a les persones", servei="Funció pública", penal="Garanties i seguretat";
const gm="Llei 16/1991, art. 13", transit="RDL 6/2015, arts. 7, 87 i 89", lp="Llei 39/2015", menor="LO 5/2000, arts. 1, 3 i 17", seg="LO 4/2015, art. 16";
fitxa(via,gm+" · Reglament general de circulació, art. 94",
"Un pas escolar sense visibilitat",
"A les 8.47 h, un turisme ocupa part del pas de vianants davant l’escola de Ribes. Darrere del vehicle hi ha dos infants a punt de travessar. La conductora diu que només hi serà un minut.",
"Explica les tres primeres decisions i redacta una anotació breu per al registre de servei.",
"Primer protegeixo els infants i aturo el pas de vehicles mentre travessen. Indico a la conductora que retiri el turisme a un lloc segur. La prohibició al pas de vianants també afecta la parada breu. A les 8.47 h, davant l’escola, observo l’ocupació parcial del pas. Registro la matrícula, la visibilitat i el resultat del requeriment. Documento la infracció segons les funcions assignades i reprenc la regulació de l’entrada.",
"Canviaria res si la conductora mantingués el motor en marxa?",`
Protecció immediata;Explica com impediries l’atropellament abans de parlar amb la conductora.;proteg|segur|atur|tall;infant|nen|alumn|escolar
Regulació;Indica quin flux aturaries i quan es pot reprendre.;regul|atur|tall|orden;vehicle|transit|circul|cotxe
Retirada del vehicle;Formula una indicació clara a la conductora.;retir|mogui|moure|desplac|alliber
Abast de la prohibició;Distingeix entre parada i estacionament al pas.;parada|aturada|un minut;prohib|tampoc|infraccio|no es pot
Constància;Consigna hora, lloc i matrícula sense inventar dades.;8[.:]47|hora;matricul;escola|lloc|ubicaci`);
fitxa(via,transit+" · Ordenança local d’estacionament, supòsit amb dades simulades",
"El tiquet i els dos rellotges",
"En una zona de compra, el comprovant diu que venç a les 12.30 h. El terminal de servei marca les 12.34 h i el parquímetre, les 12.28 h. No tens confirmació de l’hora correcta.",
"Motiva si denunciaries immediatament i com deixaries constància de la discrepància.",
"Ajornaria la denúncia perquè encara no puc acreditar que s’hagi exhaurit el temps. Compararia els dos rellotges amb una font horària fiable. Verificaria la matrícula, el tiquet, el senyal i les condicions de l’ordenança vigent. Documentaria les dues lectures i l’hora de venciment amb fotografies de servei. Avisaria manteniment de la incidència i només denunciaria si queda acreditada la infracció.",
"Què faria si el rellotge que falla fos el del terminal municipal?",`
Prudència probatòria;No donis per provat un excés abans de verificar l’hora.;ajorn|no denunci|nomes denunci|esperar|suspen|abans de denunci
Verificació independent;Compara els rellotges amb una font fiable.;oficial|fiable|sincron|contrast|referencia;hora|rellot
Títol habilitant;Relaciona el comprovant amb el vehicle concret.;matricul;tiquet|comprovant|titol
Condicions locals;Revisa el senyal i l’ordenança sense inventar toleràncies.;senyal;ordenanc|normativa
Traça i avaria;Conserva les lectures i comunica la incidència tècnica.;documen|registre|anot|foto;incidenc|manteniment|avari`);
fitxa(via,transit+" · Ordenança local d’estacionament, supòsit amb dades simulades",
"Una acreditació de resident",
"Una veïna mostra al mòbil una autorització de resident per a un turisme que acaba de vendre. Avui ocupa una plaça regulada amb un vehicle de substitució. La consulta del registre municipal està fora de servei.",
"Explica què cal comprovar, com atendries la veïna i qui ha de resoldre el canvi.",
"Comparo les matrícules i la vigència del permís. Reviso l’ordenança i el senyal per saber si admeten vehicles de substitució i quina prova cal. No presumeixo que el permís sigui transferible. Faig constar l’avaria i ajorno la conclusió fins a consultar el registre. Explico a la veïna com sol·licitar el canvi a l’Ajuntament i quines alternatives d’estacionament pot utilitzar mentrestant.",
"Com respondries a la petició de modificar tu mateix el distintiu?",`
Vinculació;Contrasta matrícula i vigència.;matricul;vigenc|valid|caduc
Excepcions;Consulta les regles sobre substitucions.;substitu|transfer|provision;ordenanc|normativa
Incidència;Recull l’avaria i preveu una nova consulta.;avari|incidenc|fora de servei;registre|consult
Canvi administratiu;Orienta sobre com demanar el canvi a l’òrgan municipal.;ajuntament|oac|oficina|organ;canvi|tramita|sol.licit
Alternativa;Evita deixar la persona sense una opció clara mentre espera.;alternativ|mentrestant|altra placa|un altre lloc`);
fitxa(via,transit,
"Expedient incomplet",
"Et passen una nota que diu «Furgoneta blanca mal aparcada al carrer del Puigmal ahir». Ningú de la patrulla actual no va observar els fets i es desconeix qui va escriure la nota.",
"Redacta el requeriment intern per poder valorar una denúncia i diferencia la font dels fets de la persona instructora.",
"No signo com a testimoni directe perquè no vaig observar els fets. Demano que s’identifiqui l’autor de la nota i que precisi la matrícula, el punt exacte del carrer, la data i l’hora. Cal descriure la conducta concreta i la senyalització, i adjuntar les proves disponibles. Si escau, s’ha de fer constar per què no es va notificar a l’acte. Trasllado el material a la unitat instructora sense donar la responsabilitat per provada.",
"Quin valor donaries a una fotografia sense cap referència temporal?",`
Font;No presentis una comunicació aliena com a observació pròpia.;autor|testimoni|font;no vaig|no he|no sign|indirect|aliena
Identificació;El color per si sol no identifica el vehicle.;matricul|identificacio del vehicle
Coordenades;Demana lloc, data i hora.;punt|lloc|ubicacio|carrer;data|dia;hora
Fet observable;Concreta què feia la furgoneta i quin senyal hi havia.;conducta|fet|infraccio;senyal|prova
Tramitació;Diferencia notificació i instrucció.;notific;instruct|expedient|tramit`);
fitxa(via,gm+" · Protocol PAS",
"Caiguda a la carretera de Bruguera",
"Una ciclista ha caigut en un revolt del tram urbà. Està estesa a terra i els vehicles que s’apropen la veuen tard. Un testimoni vol aixecar-la.",
"Ordena la resposta segons el principi PAS i formula el missatge inicial als serveis d’emergència.",
"Em situo en un lloc segur, senyalitzo el perill i aturo el trànsit abans del revolt. Truco al 112 i indico el punt de la carretera de Bruguera, el sentit d’accés, una ciclista ferida i el risc d’atropellament. Comprovo si respon i si respira amb normalitat. Segueixo les instruccions del 112 i evito moure-la llevat de perill imminent o necessitat vital. Mantinc lliure l’accés i traspasso la informació al SEM.",
"Què comunicaries immediatament si la ciclista deixés de respondre?",`
Zona segura;Evita un segon sinistre i marca el perill.;senyal|proteg|segur;transit|circul|vehicle
Avís;Concreta l’emplaçament en trucar al 112.;112;bruguera|ubicacio|localitza|punt exacte
Valoració inicial;Comprova la resposta i la respiració.;respon|conscien;respir
Assistència prudent;Actua seguint instruccions i evita moviments innecessaris.;instrucc|indicaci;evit|no mou|no la mou|sense mou|no mobil
Relleu;Facilita l’arribada i el traspàs al SEM.;acces|arrib;sem|sanitari|ambulancia`);
fitxa(via,gm+" · RDL 6/2015, art. 7",
"Dos talls i una ambulància",
"Durant una cursa autoritzada, l’organització vol ampliar el tall a la N-260 sense mostrar cap permís addicional. Una ambulància necessita travessar el tram urbà controlat pel municipi.",
"Resol les dues peticions, identifica els interlocutors i descriu el retorn a la normalitat.",
"Prioritzo l’ambulància i coordino amb l’organització una pausa segura del pas dels corredors. Obro un corredor protegit i confirmo que l’assistència ha passat. Consulto el pla i l’autorització de la cursa. No amplio pel meu compte el tall a la N-260. Ho coordino amb els Mossos de trànsit i el titular de la via. Un cop segur el recorregut, reposo la senyalització prevista i anoto els horaris.",
"Qui pot confirmar que ja és segur reprendre la cursa?",`
Prioritat;Facilita el pas efectiu de l’ambulància.;ambulancia|emergenc;priorit|pas|facilit
Esportistes;Preveu com protegir i retenir els corredors.;corredor|participant|esportist;atur|pausa|interromp|reten
Límit;Contrasta el tall amb el pla i el permís.;pla |autoritz|permis;n.?260|carretera
Coordinació;Distingeix trànsit i titularitat de la via.;mossos|servei catala de transit;titular|carreteres
Restabliment;Restitueix la senyalització i deixa constància de l’horari.;senyal|reobr|restabl;anot|registr|informe`);
fitxa(pc,gm+" · Protecció Civil, consells davant d’aiguats",
"El Freser en creixement",
"Un xàfec fa créixer el Freser. Dues persones s’acosten a una passera on l’aigua ja cobreix part del paviment. Hi ha curiosos a la riba.",
"Redacta un avís al públic i la seqüència d’actuació fins al relleu.",
"Atenció, no travesseu la passera. Allunyeu-vos de la riba i aneu cap a una zona elevada. Des d’un punt segur delimito els accessos sense entrar a l’aigua. Aviso el 112 i concreto la ubicació al Freser, les persones exposades i l’evolució del nivell. Informo el responsable municipal i segueixo el pla de protecció civil. Mantinc el tall fins que el servei competent confirmi que és segur reobrir.",
"Quina informació actualitzaries si algú quedés aïllat a l’altra riba?",`
Advertiment;Evita que la gent travessi l’aigua.;no travess|no creu|imped|prohib|evit;passera|aigua|riu
Punt de refugi;Indica cap on s’ha d’anar.;elevad|alt[ae]|cota superior
Accessos;Delimita el perill sense exposar-te.;delimit|tall|barr|tanc|restring;segur|sense entrar
Alerta;Dona ubicació i afectats al 112.;112;freser|ubicacio|localitza;person|afectat
Seguiment;Indica com es decideix la reobertura.;municip|proteccio civil;reobr|aixec|autoritz|confirm`);
fitxa(pc,gm+" · Protecció Civil, risc de nevades",
"Gel a l’accés de Bruguera",
"A primera hora hi ha plaques de gel a l’accés a Bruguera. Un minibús aturat no pot avançar. Una passatgera amb mobilitat reduïda comença a tenir molt de fred.",
"Explica com protegeixes les persones, gestiones el vial i decideixes quan normalitzar el pas.",
"Senyalitzo el gel des d’un lloc segur i demano suport al titular de la via. Aviso el 112 de la situació de la passatgera, del nombre d’ocupants i del punt d’accés. Facilito que es mantinguin a recer i segueixo les indicacions sanitàries. Coordino amb la brigada o el servei de carreteres el tractament del ferm. Mantinc informat el responsable municipal i només reobro quan s’ha verificat l’adherència i ho autoritza qui correspon.",
"Què faries si el vial fos de titularitat supramunicipal?",`
Prevenció;Fes visible el perill i avisa qui gestiona la via.;gel|placa;senyal|perimet|proteg|abalis
Vulnerabilitat;No oblidis la persona exposada al fred.;112;passatger|mobilitat|fred|vulnerable
Refugi;Protegeix els ocupants del fred.;recer|refugi|abric|escalf|resguard
Manteniment;Identifica el servei responsable de tractar el ferm.;brigada|carreteres|manteniment;ferm|tractament|sal |neteja
Retorn;Condiciona la reobertura a una comprovació.;reobr|repren|normalitz;verifi|autoritz|comprov`);
fitxa(pc,gm+" · Protocol PAS",
"Fum al Casal de Cultura",
"Durant un acte se sent l’alarma i surt fum d’una porta interior. Hi ha una persona que utilitza cadira de rodes. A fora, una família diu que hi falta un infant.",
"Detalla les prioritats i redacta la informació que lliuraries als Bombers.",
"Aviso el 112 i situo l’emergència al Casal de Cultura. Activo l’avís intern i col·laboro amb els responsables del pla d’emergència en l’evacuació per recorreguts segurs, amb suport específic a la persona amb mobilitat reduïda. Evito que la gent torni a entrar. Al punt de reunió contrasto el recompte. Comunico de seguida als Bombers la possible absència de l’infant, l’última ubicació coneguda i l’origen aparent del fum. Deixo lliure l’accés als equips.",
"Com distingiries una absència comunicada d’una desaparició confirmada?",`
Alerta precisa;Dona l’adreça o identifica l’equipament i el risc.;112;casal|cultura;fum|incendi
Evacuació;Preveu suport per a mobilitat reduïda.;evacu|sortid;cadira|mobilitat|accessib
Control;Evita el retorn a l’interior.;evit|imped|prohib|no permet;entrar|reentr|torn|retorn
Recompte;Contrasta les absències al punt de reunió.;recomp|compt|llista;reunio|trobada|concentracio
Informació urgent;Trasllada la darrera ubicació coneguda de l’infant als Bombers.;bomber;infant|menor|nen;ubicaci|vist|localitz`);
fitxa(pc,gm,
"Una teulada inestable",
"Després d’una ventada, han caigut dues teules al costat de la Biblioteca Terra Baixa, al carrer del Puigmal. Una tercera es mou. El portal veí és l’únic accés a un habitatge.",
"Proposa una intervenció que tingui en compte el perill immediat i les necessitats del veïnat.",
"Delimito una zona de seguretat prou àmplia davant la façana i desvio els vianants per un recorregut segur. Aviso el 112 pel risc de despreniment i indico el carrer del Puigmal. Contacto amb el veïnat perquè no surti pel portal exposat i comunico als Bombers que és l’únic accés. Demano la valoració dels serveis tècnics municipals. Registro les actuacions i mantinc el perímetre fins a la confirmació tècnica de seguretat.",
"Com gestionaràs l’accés si un veí necessita assistència urgent?",`
Perímetre;Acota la zona de caiguda.;delimit|perimet|acot|abalis
Vianants;Ofereix un recorregut alternatiu protegit.;vianant|peaton;desvi|alternati|recorregut
Localització;Concreta on hi ha risc al 112.;112;puigmal|biblioteca
Portal;Explica als equips que només hi ha un accés.;portal|acces;unic|sol |nomes
Validació;No aixequis les mesures sense una valoració tècnica.;tecnic;mantinc|manten|confirm|valid|autoritz`);
fitxa(medi,gm+" · Codi penal, art. 325",
"Escuma al Segadell",
"A prop de la confluència amb el Freser hi ha escuma i una olor forta al Segadell. Un veí n’atribueix l’origen a un taller, però no ha vist cap abocament.",
"Redacta una nota ambiental que diferenciï observacions, hipòtesis i diligències pendents.",
"Observo escuma i percebo una olor intensa al Segadell, prop de la confluència. El veí assenyala un taller, però l’origen no està comprovat. Evito el contacte amb l’aigua i allunyo els vianants. Comunico el risc al 112 i aviso l’Agència Catalana de l’Aigua pel canal establert. Anoto hora i punt exacte, faig fotografies des d’un lloc segur i deixo la presa de mostres als tècnics. No qualifico els fets com a delicte sense més dades.",
"Quina importància té identificar l’hora de la primera observació?",`
Observació;Descriu el que detectes amb els sentits.;escuma;olor
Atribució;Presenta la versió del veí com a informació sense verificar.;vei|testimoni;no esta|no s.ha|pendent|sense verifica|hipotesi
Prevenció;Evita el contacte amb l’aigua.;evit|alluny|imped|proteg;aigua|vianants|gent
Avís ambiental;Avisa emergències i l’autoritat de l’aigua.;112;agencia catalana|\\baca\\b
Proves;Situa en el temps les imatges i reserva les mostres als tècnics.;hora;foto|imatge;mostr|tecnic`);
fitxa(medi,gm+" · Llei 7/2022, residus",
"Mobles fora del punt de recollida",
"A Ventolà trobes un sofà i un armari al voral. En un sobre al costat hi ha el nom d’una persona del poble. Un veí vol que publiquis el nom al grup del barri.",
"Justifica com gestionaries els residus, l’autoria i la petició del veí.",
"Comprovo si els mobles envaeixen el pas i senyalitzo el risc. Fotografio la ubicació i descric el sofà i l’armari. El sobre és un indici insuficient per atribuir l’abandonament. No publico dades personals i les limito al canal municipal autoritzat. Demano la retirada al servei de residus i comprovo si hi havia una recollida concertada abans de trametre l’informe.",
"Què canviaria si hi hagués una recollida pactada per aquell mateix dia?",`
Pas;Valora l’obstacle abans d’investigar.;pas|voral|circul;risc|senyal|obstacl
Descripció;Identifica el material i el punt.;sofa|armari|mobles;ubicaci|lloc|foto
Autoria;L’etiqueta no acredita per si sola qui ho ha deixat.;sobre|nom|indici;insuficient|no prova|no acredit|no permet
Privacitat;Protegeix les dades davant del grup veïnal.;no public|no difon|no comparte|confidenc|privaci
Retirada;Verifica els encàrrecs de recollida i avisa el servei.;recollida;residu|brigada|retir`);
fitxa(medi,gm+" · Codi penal, art. 319",
"Obres prop de Batet",
"En una finca tancada veus una excavació des del camí públic. Un propietari veí assegura que no hi ha llicència i et demana que precintis l’obra.",
"Escriu què pots comprovar sense entrar-hi i quina decisió demanes a Urbanisme.",
"Des del camí públic descric l’excavació i la maquinària, sense entrar a la finca. Diferencio el relat del veí dels fets observats. Demano a Urbanisme que comprovi la llicència i el règim del sòl, i que valori una inspecció. No ordeno el precinte per iniciativa pròpia ni presumeixo delicte. Registro el lloc, l’hora i qualsevol risc per al camí perquè l’òrgan competent decideixi les mesures.",
"Una obra sense cartell visible és necessàriament una obra il·legal?",`
Límit físic;Observa des de la via pública.;cami|via publica;sense entrar|no entro|no acced
Font;Diferencia informació veïnal i percepció directa.;vei|testimoni;observ|direct
Legalitat;Comprova títol i classificació del sòl.;urbanisme|tecnic;llicenc|autoritz;sol|planejament
Mesures;No anticipis un precinte sense cobertura.;precint|suspens;competent|no orden|no puc|no decret
Informe;Situa temporalment el risc observat.;lloc|ubicaci|punt;hora|data;risc|perill`);
fitxa(medi,gm,
"Una festa amb queixes de soroll",
"A les 23.40 h, veïns del centre avisen per música d’una festa. L’organitzadora diu que disposa d’autorització fins més tard. No tens sonòmetre.",
"Redacta un informe prudent i una resposta breu a qui ha presentat la queixa.",
"Anoto les 23.40 h, el lloc i la procedència aparent de la música. Comprovo l’autorització i les condicions d’horari i so. Sense sonòmetre no afirmo que s’hagi superat cap límit de decibels. Demano a l’organitzadora que abaixi el volum i sol·licito mesurament tècnic si escau. Comunico al veïnat que s’ha recollit la queixa i que es farà seguiment, sense prometre una sanció.",
"Quina diferència hi ha entre un incompliment d’horari i un de nivell acústic?",`
Temps i lloc;Ubica la font sonora i el moment.;23[.:]40|hora;lloc|ubicaci|carrer
Permís;Contrasta l’abast de l’autorització.;autoritz|permis|llicenc;horari
Objectivitat;Evita donar valors acústics sense instrument.;sonometre|mesurament;no afirm|sense|no puc|no acredit
Correcció;Proposa reducció del volum i suport tècnic.;volum|abaix|redui;tecnic|mesurament
Retorn;Respon al veïnat i concreta el seguiment.;vein|vei |queixa;seguiment|inform|comunic`);
fitxa(medi,gm+" · Llei 11/2009, espectacles públics",
"Aforament en dubte",
"En un festival a Ribes la cua ocupa la calçada. El personal de control ha perdut el recompte i hi ha una sortida d’emergència parcialment ocupada per material.",
"Ordena les mesures urgents i explica què necessites per valorar un possible excés d’aforament.",
"Demano a l’organització que alliberi immediatament la sortida i aturi temporalment els accessos mentre es recupera el control. Desvio la cua fora de la calçada per un itinerari segur. Comparo l’aforament autoritzat amb un recompte fiable d’entrades i sortides. Demano suport als Mossos si hi ha conflicte i al 112 si hi ha perill imminent. Documento les mesures sense atribuir un excés encara no provat.",
"Què demanaries si només disposessis del nombre d’entrades venudes?",`
Evacuació;Primer cal deixar expedita la sortida.;sortida;alliber|lliure|desbloq|buid
Flux;Coordina una pausa d’accessos amb l’organització.;organitza|responsable;atur|pausa|suspend|interromp
Cua;Protegeix els assistents de la circulació.;cua|filera;calcada|transit|vorera
Aforament;Contrasta màxim autoritzat i recompte efectiu.;autoritz|permes;recomp|compt
Suport;Indica com escalar el risc i deixar-ne constància.;mossos|112;document|anot|registr|informe`);
fitxa(persones,gm,
"La clau del pati comunitari",
"Dos veïns et demanen ajuda. Tots dos afirmen que tenen dret a utilitzar el pati comunitari. Un ha canviat el pany. Discuteixen però no hi ha amenaces ni lesions.",
"Descriu una intervenció assistencial que respecti les competències i ofereixi una sortida al conflicte.",
"Comprovo que no hi ha risc immediat i escolto les dues versions per separat. Explico que no em correspon decidir els drets de propietat ni forçar el pany. Amb el consentiment de tots dos proposo un acord provisional i el contacte amb l’administrador de la comunitat. Si no hi ha acord, els oriento cap a la mediació o la via civil. Registro el requeriment i el resultat.",
"En quin moment deixaria de ser adequat intentar una mediació?",`
Diagnosi;Valora si hi ha amenaces o risc.;risc|amenac|violenc
Escolta;Dona veu a totes dues parts.;escolt|recull|sento;dues|dos|separat|parts
Competència;No resolguis drets privats.;no em correspon|no puc|no decide|sense impos;propietat|pany|dret
Voluntarietat;Demana conformitat abans de mediar.;consent|voluntar|accept|conform;acord|mediaci
Derivació;Orienta sobre les vies disponibles i documenta el resultat.;civil|administrador|comunitat;registr|informe|anot|constar`);
fitxa(persones,gm+" · Protocol PAS",
"Una persona gran desorientada",
"Una senyora gran és a l’estació de Ribes. Està desorientada i no sap com tornar a casa. Un desconegut s’ofereix a endur-se-la.",
"Explica com garantiries l’atenció, la intimitat i un relleu segur.",
"L’acompanyo a un espai segur i li parlo amb calma. Davant la desorientació aviso el 112 i segueixo les indicacions sanitàries. Li demano si vol que contactem amb una persona de confiança. No la deixo amb un desconegut i verifico la identitat i el vincle de qui es presenta. Limito les dades compartides i registro el relleu al servei assistencial.",
"Per què no és prudent donar per fet que es tracta d’una demència?",`
Acollida;Cerca un entorn tranquil i protegit.;segur|protegit;calma|tranquil|pausa
Valoració;Demana valoració sanitària sense diagnosticar.;112;sanitari|sem|salut|medic
Autonomia;Pregunta a qui vol avisar.;si vol|consent|demano|pregunt;confianca|famili|contact
Relleu;Verifica qui se’n fa càrrec.;verifi|comprov|contrast;identitat|vincle
Reserva;Minimitza la informació i registra la derivació.;dades|intimitat|privaci;registr|anot|informe|constar`);
fitxa(persones,"Generalitat de Catalunya · Atenció a les violències masclistes",
"Amenaça a la sortida d’un comerç",
"Una dona entra en un comerç i diu que l’exparella l’amenaça des de fora. Du un infant i et demana que no els facis sortir.",
"Defineix la resposta urgent i redacta dues frases que diries a la dona, sense interrogar-la.",
"Protegeixo la dona i l’infant en un espai segur i separat de l’exparella. Truco immediatament al 112, demano els Mossos i comunico la ubicació i el risc. Valoro si cal assistència sanitària. No promovo cap mediació ni confrontació. «Et crec i em quedo aquí amb vosaltres. Ja he demanat ajuda i t’explicaré què passarà ara.» Preservo la intimitat i faig constar les seves paraules literals. Quan sigui segur, informo del servei 900 900 120.",
"Com protegiries la ubicació de la dona si algú afirmés que és un familiar?",`
Seguretat;Inclou explícitament l’infant en la protecció.;infant|menor|nen;segur|proteg|resguard
Activació;Comunica el risc als serveis d’emergència i a la policia.;112;mossos|policia
Separació;Descarta la confrontació o mediació amb l’agressor.;no prom|evit|no medi|sense medi|descart|no faig;mediaci|confront|acaram
Suport;Inclou una frase d’acompanyament i valora l’estat físic.;sanitari|medic|lesio;et crec|ajuda|amb tu|amb vosaltres|acompany
Intimitat;Evita la difusió del relat i recull les paraules de la víctima.;intimitat|confidenc|privaci;literal|paraules|relat`);
fitxa(persones,"Estatut d’autonomia, art. 33 · CE, art. 14",
"Atenció en llengua oficial",
"Un ciutadà s’adreça al servei en castellà per informar d’una barrera a la vorera. Una altra persona exigeix que només l’atenguis en català i fa un comentari sobre el seu origen.",
"Respon a la situació, fonamenta el dret aplicable i explica què fas amb l’avís.",
"Atenc el ciutadà en castellà perquè pot escollir la llengua oficial en la relació amb l’Administració, d’acord amb l’article 33 de l’Estatut. Rebutjo el comentari discriminatori amb respecte i garanteixo un tracte igualitari. Demano el punt exacte de la barrera, comprovo si impedeix el pas accessible i aviso la brigada. Registro la incidència i explico com consultar-ne l’estat.",
"Com actuaries si la persona no entengués cap de les dues llengües oficials?",`
Opció lingüística;Identifica l’elecció de llengua oficial.;castella;escoll|tria|opcio|dret
Fonament;Cita el precepte de l’Estatut.;33;estatut|eac
Igualtat;Respon sense discriminar per l’origen.;discrimina|igualitari|igualtat
Accessibilitat;Concreta l’obstacle i avalua el pas.;barrera|obstacle|vorera;pas|accessib
Seguiment;Activa el servei municipal i registra l’avís.;brigada|manteniment|tecnic;registr|anot|constar|informe`);
fitxa(persones,gm+" · Principi de minimització de dades",
"Infant perdut durant la Festa Major",
"Una nena sola plora a la plaça de l’Ajuntament. Diu que ha perdut el pare. Un assistent vol difondre’n una fotografia per xarxes socials. Un home s’apropa dient que és un tiet.",
"Descriu la recerca, el criteri de lliurament i les precaucions de privacitat.",
"Acompanyo la nena en un punt segur, la tranquil·litzo i aviso els Mossos a través del 112. Coordino la recerca amb l’organització amb les dades mínimes. Demano que no es difongui la fotografia a les xarxes. Abans del lliurament verifico amb la policia la identitat, el vincle i l’autorització de la persona adulta. Registro l’hora i qui assumeix la custòdia.",
"Què faries si la nena no reconegués la persona que reclama la custòdia?",`
Protecció;Mantén la menor acompanyada.;acompany|quedo|no deix;segur|tranquil
Recerca;Coordina la recerca amb policia i organització.;112|mossos|policia;organitza|recerca
Imatge;Evita difondre fotos de la menor.;no |evit|imped;foto|imatge;xarx|difon|public
Verificació;La declaració del parent no és suficient.;verifi|comprov;identit;vincle|parentiu|autoritz
Lliurament;Deixa traça de l’hora i del responsable.;hora;custodia|lliur|entrega;registr|anot|constar`);
fitxa(aj,lp+", arts. 30 i 68",
"Una sol·licitud incompleta",
"Una persona física presenta al registre municipal una sol·licitud ordinària sense signatura. No hi ha cap norma especial ni és un procés selectiu. Et demana si ha de tornar a començar.",
"Orienta la persona sobre l’esmena, el còmput ordinari i l’eventual conseqüència de no fer-la.",
"L’oriento a l’oficina de registre perquè pugui aportar la signatura. L’òrgan competent ha de requerir l’esmena en deu dies hàbils, comptats des de l’endemà de la notificació. Se n’exclouen dissabtes, diumenges i festius. Si no esmena la sol·licitud, se la tindrà per desistida amb resolució prèvia. No cal presentar automàticament una nova sol·licitud.",
"Qui dicta la resolució si la persona no esmena la petició?",`
Defecte;Identifica la manca de signatura.;signatura|signar
Requeriment;Explica la necessitat de requerir l’esmena.;requer;esmen
Termini;Indica durada i tipus de dies.;deu dies|10 dies;habil
Inici;Situa el primer dia respecte a la notificació.;endema|dia seguent;notific
Efecte;El desistiment exigeix resolució.;desisti;resoluci`);
fitxa(aj,lp+", art. 40",
"Una carta sense peu de recursos",
"Un veí ha rebut el text complet d’una resolució municipal, però la carta no diu si exhaureix la via administrativa ni quins recursos hi pot presentar.",
"Enumera què falta, explica el possible efecte del defecte i indica com canalitzaries la consulta.",
"Hi falta indicar si posa fi a la via administrativa, quins recursos escauen, davant de quin òrgan s’interposen i dins de quin termini. Amb el text íntegre, la notificació defectuosa pot tenir efecte quan l’interessat fa actuacions que revelen coneixement del contingut i l’abast de l’acte o interposa un recurs procedent. Remeto el cas a la unitat gestora perquè el revisi. No declaro nul·la la resolució.",
"Quina diferència hi ha entre un defecte del document notificat i un de la notificació?",`
Via;Indica si l’acte esgota la via administrativa.;via administrativa
Recursos;Identifica el recurs i l’òrgan receptor.;recurs;organ
Termini;Cal que consti el termini d’interposició.;termini
Eficàcia;Valora text íntegre i coneixement de l’abast.;integre|complet;coneixement|coneix;abast
Derivació;Evita declarar nul·litats i remet el cas a revisió.;gestor|secretaria|competent|ajuntament;revisi|revisar|remet|trasllad`);
fitxa(aj,"Llei 7/1985, arts. 46 i 70 · Ajuntament de Ribes, el Ple",
"Accés al Ple i quòrum",
"A la sala hi ha l’alcaldessa, dos regidors i la secretària. La corporació té nou membres. Una veïna vol assistir al Ple ordinari. Al cap d’una estona marxa un dels dos regidors.",
"Explica l’accés públic, el còmput inicial i què comuniques quan marxa el regidor.",
"Com a regla general el Ple és públic i facilito l’accés dins l’aforament. El quòrum és un terç de nou, és a dir, tres membres electes. L’alcaldessa compta entre els tres i la secretària hi ha de ser però no suma com a electa. Quan marxa un regidor només en queden dos i es perd el quòrum, que s’ha de mantenir tota la sessió. Ho comunico a la presidència i a Secretaria perquè actuïn.",
"Canviaria la regla general de publicitat si fos una Junta de Govern Local?",`
Publicitat;Indica la regla general d’accés al Ple.;public|obert
Càlcul;Calcula un terç de nou.;terc|1.3;tres|3 membres
Presidència;Inclou l’alcaldessa entre els electes.;alcaldessa;compta|comput|inclos|forma part
Secretaria;Distingeix presència obligatòria i vot.;secretari;no suma|no compt|no comput|no es elect
Pèrdua;Cal mantenir el quòrum i avisar de la pèrdua.;dos|2 membres;quorum;comunic|avis|inform`);
fitxa(aj,"Llei 7/1985, arts. 21, 22 i 23",
"Qui decideix l’ordenança?",
"Una plataforma vol canviar una ordenança i demana que la Junta de Govern Local l’aprovi directament. També proposa una reunió amb l’alcaldessa.",
"Explica el repartiment de funcions dels tres òrgans municipals i el canal per presentar l’escrit.",
"Indico a la plataforma que pot presentar la proposta per registre municipal. L’aprovació de les ordenances correspon al Ple i és una atribució no delegable. L’alcaldessa dirigeix el govern municipal i pot escoltar la proposta, però la reunió no substitueix el procediment. La Junta de Govern Local assisteix l’alcaldessa i exerceix les funcions atribuïdes o delegades vàlidament. Facilito el contacte amb l’oficina d’atenció ciutadana.",
"Una reunió amb l’alcaldessa equival a l’entrada formal d’un escrit?",`
Entrada;Identifica el canal formal.;registr
Ple;Relaciona aprovació d’ordenances i Ple.;ple;ordenanc;aprov
Reserva;Explicita que és indelegable.;no deleg|indeleg|no es pot deleg
Alcaldia;Descriu la direcció del govern.;alcald;dirig|direccio
Junta;Explica assistència i delegacions vàlides.;junta;assist|suport;deleg`);
fitxa(servei,"Codi penal, arts. 419 i 424 · TREBEP, arts. 53 i 54",
"Un sobre a canvi d’un favor",
"Després d’observar una infracció, el conductor t’ofereix diners perquè eliminis la denúncia. Un company és a pocs metres.",
"Redacta el relat objectiu, protegeix la prova i justifica la resposta professional.",
"Rebutjo els diners i mantinc la tramitació ordinària de la denúncia sense cap tracte de favor. Comunico immediatament l’oferiment als Mossos i al comandament. Anoto el lloc, l’hora, les paraules literals i la identitat dels possibles testimonis, sense afirmar què ha sentit el company. Preservo les proves disponibles i en documento el lliurament. Informo d’un possible suborn sense anticipar una condemna.",
"Com canviaria l’informe si el company només hagués vist el sobre?",`
Integritat;Expressa el rebuig inequívoc de l’oferta.;rebutj|no accept|refus;diners|oferta|sobre
Continuïtat;No alteris el tràmit original.;denuncia;ordinari|mantic|mantinc|continu|tramit
Comunicació;Avisa la policia i la cadena de comandament.;mossos|policia;comand|superior|responsable
Prova;Separa frases literals de percepcions de tercers.;literal|paraules;testimoni|company
Traça;Conserva i documenta el traspàs.;preserv|conserv|custod;lliur|entrega|traspas`);
fitxa(servei,"RGPD, art. 5 · TREBEP, art. 53",
"Matrícules al grup privat",
"Un company proposa enviar al seu grup personal de missatgeria les fotografies de diverses denúncies perquè l’ordinador municipal falla. S’hi veuen adreces i matrícules.",
"Proposa una alternativa operativa i indica què faries si les imatges ja haguessin sortit.",
"Descarto l’enviament pel grup privat. Utilitzo només el canal corporatiu autoritzat i limito les dades a les imprescindibles. Si falla, custodio el material segons el protocol de contingència i aviso el responsable tècnic. Si ja s’ha enviat, comunico immediatament la possible bretxa al responsable municipal i al delegat de protecció de dades. Documento l’abast i segueixo les instruccions de contenció sense tornar a difondre les imatges.",
"Qui ha d’avaluar si escau notificar la bretxa a l’autoritat de control?",`
Canal;Descarta la missatgeria personal.;descart|no envi|rebutj|evit;privat|personal
Alternativa;Empra mitjans autoritzats.;corporatiu|autoritzat|oficial
Minimització;Tracta només les dades que necessites.;imprescind|minim|necessari;dades
Contingència;Preveu custòdia segura davant l’avaria.;custod|resguard|conserv;protocol|contingenc|segur
Bretxa;Notifica internament una possible exposició de dades.;bretxa|incident|filtraci;delegat|dpd|responsable;avis|comunic|inform`);
fitxa(servei,gm+" · Reglament municipal aplicable i instruccions de servei",
"Un relleu que no arriba",
"Acaba el torn mentre controles un accés a un edifici municipal amb un pany trencat. El relleu encara no hi és i esperes el servei de manteniment.",
"Redacta el missatge al comandament, un pla de continuïtat i les dades del traspàs, sense inventar articles disciplinaris.",
"Comunico al comandament l’hora de finalització, la manca de relleu i el risc d’accés no autoritzat. Demano instruccions i una cobertura alternativa. Mantinc la custòdia de l’edifici en condicions segures mentre es resol la incidència i confirmo l’arribada prevista de manteniment. Registro les hores dels avisos i les instruccions rebudes. En el traspàs identifico qui rep les claus i quines comprovacions resten pendents.",
"Com acreditaries el moment en què la custòdia canvia de responsable?",`
Comandament;Comunica immediatament l’absència del relleu.;comand|superior|responsable;relleu
Continuïtat;Demana cobertura o instruccions abans de marxar.;instrucc|cobertura|substitu
Custòdia;Concreta què cal protegir.;custod|proteg|vigilo;edifici|acces
Reparació;Confirma l’estat de l’avís tècnic.;manteniment|reparaci|manya
Traspàs;Identifica responsable, hora i pendents.;hora;traspas|rep |lliur;pendent`);
fitxa(penal,gm+" · "+seg+" · CE, art. 14",
"Una identificació sense indicis",
"Un comerciant et demana que retinguis tres joves per la seva aparença i que en comprovis la documentació. No descriu cap fet concret. Els joves esperen l’autobús.",
"Justifica els límits de l’actuació del vigilant i què canviaria si apareguessin indicis objectius.",
"Demano al comerciant si ha observat algun fet concret. L’aparença no és un indici i cal evitar la discriminació. No retinc els joves ni els exigeixo la documentació. L’article 16 de la LO 4/2015 atribueix la identificació coercitiva als agents de les forces i cossos de seguretat en els supòsits legals. Les funcions del vigilant de l’article 13 de la Llei 16/1991 no li confereixen aquesta potestat general. Si apareixen indicis objectius aviso els Mossos i documento els fets.",
"És el mateix demanar informació voluntàriament que exigir la identificació?",`
Fets;Concreta què ha vist el comerciant.;fet concret|observat|conducta
Igualtat;Descarta perfils discriminatoris.;discrimin|igualtat;aparenc|aspecte|origen
Llibertat;No retinguis ningú només per sospites genèriques.;no ret|sense reten|no puc reten|no immobil
Competència;Diferencia vigilant i forces de seguretat amb base legal.;16|4.2015;13|16.1991;vigilant|guardia
Escalada;Comunica indicis objectius a la policia.;mossos|policia;indici|objectiu`);
fitxa(penal,menor,
"Detenció d’un adolescent de setze anys",
"Els Mossos han detingut un noi de 16 anys dimarts a les 18 h. Et demanen suport per preservar la intimitat al lloc. Un testimoni diu que la policia disposa de 72 hores.",
"Corregeix el càlcul, situa els dos màxims legals i exposa garanties i límits de la teva col·laboració.",
"Preservo la intimitat del menor i evito l’exposició pública. La detenció ha de durar el temps estrictament necessari. El màxim policial de 24 hores venç dimecres a les 18 h per deixar-lo lliure o a disposició de la Fiscalia de Menors. Les 48 hores de Fiscalia es compten des de la detenció inicial i vencen dijous a les 18 h per adoptar la decisió legal. Cal informació comprensible dels drets, assistència lletrada i avís immediat als representants legals i a Fiscalia. No faig cap interrogatori.",
"Què passa amb el còmput de 48 hores si Fiscalia rep el menor al cap de sis hores?",`
Necessitat;El màxim no és una durada automàtica.;estrictament necessari|minim indispensable|temps imprescindible
Fase policial;Calcula el primer venciment des de dimarts.;24|vint.i.quatre;dimecres;18|sis de la tarda
Fiscalia;Les 48 hores no s’afegeixen a les 24 inicials.;48|quaranta.vuit;dijous;des de la detencio|des del moment|inicial
Garanties;Inclou defensa, representants i Ministeri Fiscal.;lletra|advocat;representant|tutor|progenitor|pares;fiscali|ministeri fiscal
Reserva;Protegeix la imatge i evita interrogar-lo.;intimitat|imatge|privac;no interrog|no faig|sense interrog|no prenc`);
fitxa(penal,menor,
"Danys atribuïts a un menor de tretze anys",
"El responsable d’un equipament municipal diu que un noi de 13 anys ha trencat un vidre. Hi ha fragments al terra i una gravació de seguretat. Ningú de la patrulla ha vist com s’ha trencat.",
"Prioritza les actuacions, determina el règim d’edat i diferencia dany, autoria i protecció.",
"Aïllo els fragments de vidre i comprovo si hi ha ferits. El relat del responsable no acredita per si sol l’autoria. Amb 13 anys és menor de 14 i no se li exigeix responsabilitat penal d’acord amb la LO 5/2000. Aviso els Mossos i coordino l’atenció amb els representants legals i, si escau, els serveis de protecció. Demano la preservació de la gravació pel canal autoritzat. Documento els danys per valorar altres vies de responsabilitat.",
"Per què la manca de responsabilitat penal no tanca totes les actuacions?",`
Seguretat;Retira el risc i comprova possibles lesions.;vidre|fragment;ferit|lesio
Autoria;Diferencia atribució i constatació.;relat|testimoni|versio;autoria|no acredit
Edat;Identifica el llindar penal juvenil.;14|catorze;no se li|no es|no te|exclos|inimputable|no respon;penal
Protecció;Coordina serveis i responsables legals.;mossos|policia;representants|tutors|progenitors|familia
Gravació;Preserva la gravació amb accés restringit.;gravaci|imatge|video;preserv|conserv|custod`);
fitxa(penal,"LECrim, arts. 490 i 491 · CE, art. 17",
"Una acusació de fa dos dies",
"Un botiguer reconeix al carrer una persona que, segons diu, li va sostreure mercaderia fa dos dies. Et demana que la tanquis al magatzem fins que arribi una patrulla. No hi ha cap fet actual ni cap altra dada.",
"Valora si hi ha flagrància i proposa una resposta respectuosa amb la llibertat personal.",
"No hi ha flagrància pel sol reconeixement d’uns fets de fa dos dies. Amb aquestes dades no tinc base per privar la persona de llibertat i rebutjo tancar-la al magatzem. L’article 490 de la LECrim preveu supòsits concrets de detenció per qualsevol persona, no una potestat general. Aviso els Mossos i facilito que el botiguer denunciï els fets. Li demano que preservi les possibles imatges i registro la seva versió com a manifestació.",
"Què distingeix aquest relat d’un delicte que s’està cometent davant teu?",`
Temps;Raona per què la notícia és retrospectiva.;flagr;dos dies|48 hores|passat|anterior
Llibertat;No acceptis el confinament proposat.;rebutj|no puc|no tinc|no tanc|no ret;magatzem|llibertat|retenir
Base legal;Delimita la detenció per particulars.;490;particular|qualsevol persona
Derivació;Facilita una denúncia formal.;mossos|policia;denunc
Fonts;Preserva indicis i identifica l’origen del relat.;imatge|prova|video;versio|manifest|relat`);
fitxa(penal,gm+" · CE, art. 18.2",
"Una porta tancada i una queixa",
"Un veí denuncia música alta en un domicili. Des del replà sents música, però no hi ha crits d’auxili ni cap indici de perill imminent. Ningú no obre. El veí ofereix una clau.",
"Raona si pots utilitzar la clau i proposa una via de comprovació que respecti la intimitat.",
"No utilitzo la clau del veí. El domicili és inviolable d’acord amb l’article 18.2 de la Constitució. No consta consentiment del titular ni resolució judicial, i la música per si sola no acredita delicte flagrant. Intento contactar amb els ocupants des de fora. Documento l’hora i allò perceptible des del replà. Trasllado la queixa al servei municipal competent perquè valori una comprovació acústica.",
"Què canviaria en la prioritat de l’avís si se sentissin crits d’auxili?",`
Garantia;Identifica la protecció constitucional del domicili.;18|inviolab;domicili|habitatge
Consentiment;La clau d’un veí no equival a permís del titular.;consentiment|permis;titular|ocupant
Límits;Examina autorització judicial i flagrància.;judicial;flagrant|flagrancia
Resposta;Rebutja l’ús de la clau i intenta el contacte.;no utilit|no faig servir|rebutj|no entr;contact|truc
Comprovació;Descriu què es percep des de fora i deriva la queixa.;repla|exterior|fora;acustic|soroll|municipal`);
window.CASES = cases;
/* Revisió local, sense connexió. No és un analitzador sintàctic.
   Les posicions són índexs UTF-16, com a String.slice i selectionStart.
   Per aplicar-ne diverses, feu-ho del final al principi i torneu a revisar. */
const rules=[];
function preserve(sample,value) {
  if(sample.toUpperCase()===sample && /\p{Lu}/u.test(sample) && sample.length>1) return value.toLocaleUpperCase("ca");
  if(/^\p{Lu}/u.test(sample)) return value[0].toLocaleUpperCase("ca")+value.slice(1);
  return value;
}
function phrase(pattern, replacement, message) {
  rules.push([new RegExp("(?<![\\p{L}\\p{N}·])(?:"+pattern+")(?![\\p{L}\\p{N}·])","giu"), replacement,message]);
}
function pairs(list,message) {
  for(const item of list.split("|")){
    const [a,b]=item.split(">");
    phrase(a,b,message);
  }
}
pairs("tinc que>he de|tens que>has de|tenim que>hem de|teniu que>heu de|tenen que>han de|tindré que>hauré de|tindrem que>haurem de|haig que>haig de|hi ha que>cal|hi han hagut>hi ha hagut|hi han de haver>hi ha d’haver|hi hauran>hi haurà|vaig tindre que>vaig haver de|vaig tenir que>vaig haver de","Per expressar obligació, fes servir «haver de» o «cal». En registres formals, «haver-hi» es manté en singular.");
phrase("te que|té que","ha de","Si expresses obligació, escriu «ha de» i l’infinitiu.");
phrase("hi han(?= (?:un|una|dos|dues|tres|quatre|cinc|sis|set|vuit|nou|deu|molts|moltes|diversos|diverses|persones|vehicles|\\d+)(?!\\p{L}))","hi ha","En un informe formal, mantén «haver-hi» en singular.");
phrase("hi havien(?= (?:un|una|dos|dues|tres|quatre|cinc|sis|set|vuit|nou|deu|molts|moltes|diversos|diverses|persones|vehicles|\\d+)(?!\\p{L}))","hi havia","En el registre formal és preferible l’impersonal en singular.");
pairs("en quant a>quant a|en relació a>en relació amb|en relació al>en relació amb el|en relació als>en relació amb els|d['’]acord a>d’acord amb|d['’]acord al>d’acord amb el|d['’]acord als>d’acord amb els|amb motiu a>amb motiu de|a mida que>a mesura que|en base a>sobre la base de|en base al>sobre la base del|en base als>sobre la base dels|sempre i quan>sempre que|per lo tant>per tant|de no ser així>si no és així|en el cas de que>en el cas que|en cas de que>en cas que|a fi de que>a fi que|abans de que>abans que|després de que>després que|tot i de que>tot i que|donar-se compte>adonar-se|em vaig donar compte>em vaig adonar|m['’]he donat compte>m’he adonat|a continuacio>a continuació|portar a cap>dur a terme|lo abans possible>tan aviat com sigui possible|als efectes de que>perquè|a no ser que>tret que|al respecte de>respecte de","Revisa la locució i el règim de preposicions en llengua formal.");
pairs("de el>del|de els>dels|a el>al|a els>als|per el>pel|per els>pels|per a el>per al|per a els>per als","Quan l’article masculí no s’apostrofa, contreu-lo amb la preposició.");
pairs("a la hora>a l’hora|la hora>l’hora|la actuació>l’actuació|la actuacio>l’actuació|la autoritat>l’autoritat|la ambulància>l’ambulància|la ambulancia>l’ambulància|la oficina>l’oficina|la ordre>l’ordre|la ordenança>l’ordenança|la ordenanca>l’ordenança|la entrada>l’entrada|la esmena>l’esmena|la ocupació>l’ocupació|la escola>l’escola|la emergència>l’emergència|la alarma>l’alarma|la altra>l’altra|la adreça>l’adreça|el agent>l’agent|el home>l’home|el ajuntament>l’ajuntament|el informe>l’informe|el accident>l’accident|el infant>l’infant|el article>l’article|el interessat>l’interessat|el edifici>l’edifici|de ofici>d’ofici|de acord>d’acord|de emergència>d’emergència|de un>d’un|de una>d’una|de aquest>d’aquest|de aquesta>d’aquesta|de actuació>d’actuació|de atenció>d’atenció|de haver>d’haver|de escriure>d’escriure|de escoltar>d’escoltar|de auxiliar>d’auxiliar|de ajudar>d’ajudar|de aturar>d’aturar|de evitar>d’evitar|de anar>d’anar|de entrar>d’entrar|de enviar>d’enviar|de avisar>d’avisar|de informar>d’informar|de identificar>d’identificar|de actuar>d’actuar|de ordenar>d’ordenar|de accés>d’accés","Revisa l’apòstrof davant de vocal o hac muda.");
pairs("l['’]informació>la informació|l['’]identificació>la identificació|l['’]infracció>la infracció|l['’]intervenció>la intervenció|l['’]investigació>la investigació|l['’]incidència>la incidència|l['’]urgència>la urgència|l['’]ubicació>la ubicació|l['’]unitat>la unitat|l['’]inspecció>la inspecció|l['’]instrucció>la instrucció|l['’]immobilització>la immobilització","L’article femení «la» es manté davant de i o u àtones.");
pairs("els persona>les persones|les agent>les agents|les persones afectat>les persones afectades|les persones afectats>les persones afectades|persones ferits>persones ferides|persones atesos>persones ateses|els vehicles estacionat>els vehicles estacionats|els vehicle>els vehicles|la vehicles>els vehicles|la persona ferit>la persona ferida|la persona afectat>la persona afectada|la via públic>la via pública|la via publica>la via pública|la senyal>el senyal|les senyals>els senyals|una senyal>un senyal|la trànsit>el trànsit|el vorera>la vorera|una informe>un informe|el acta>l’acta|un acta>una acta|els actas>les actes|els fets ocorregut>els fets ocorreguts|una avís>un avís|les dades personals protegits>les dades personals protegides","Comprova la concordança de gènere i nombre.");
pairs("guardia>guàrdia|guardies>guàrdies|policía>policia|ajuntamen>ajuntament|alcaldesa>alcaldessa|direccio>direcció|actuacio>actuació|actuacios>actuacions|situacio>situació|detencio>detenció|proteccio>protecció|intervencio>intervenció|identificacio>identificació|circulacio>circulació|documentacio>documentació|infraccio>infracció|informacio>informació|senyalitzacio>senyalització|comunicacio>comunicació|administracio>administració|sancio>sanció|atencio>atenció|comprovacio>comprovació|declaracio>declaració|prevencio>prevenció|mediacio>mediació|notificacio>notificació|resolucio>resolució|valoracio>valoració|localitzacio>localització|ubicacio>ubicació|evacuacio>evacuació|desviacio>desviació|formacio>formació|colaboracio>col·laboració|col·laboracio>col·laboració|solucio>solució|determinacio>determinació|assistencia>assistència|presencia>presència|urgencia>urgència|emergencia>emergència|emergencies>emergències|incidencia>incidència|incidencies>incidències|diligencia>diligència|diligencies>diligències|competencia>competència|competencies>competències|violencia>violència|victima>víctima|victimes>víctimes|ambulancia>ambulància|matricula del vehicle>matrícula del vehicle|la matricula>la matrícula|numero de servei>número de servei|transit>trànsit|publica municipal>pública municipal|public>públic|tambe>també|despres>després|aixo>això|aixi>així|pero>però|mesures de seguritat>mesures de seguretat|telèfon mobil>telèfon mòbil|telefon>telèfon|telefonic>telefònic|acces>accés|perimetre>perímetre|tecnic>tècnic|tecnics>tècnics|maxim>màxim|minim>mínim|maxima>màxima|minima>mínima|sera>serà|haura>haurà|fara>farà|podra>podrà|caldra>caldrà|s['’]haura>s’haurà|es necessari>és necessari|es obligatori>és obligatori|es una>és una|es un>és un|es el>és el|es la>és la|es important>és important|son els>són els|son les>són les","Revisa l’accentuació i la grafia del mot.");
pairs("senal>senyal|señal>senyal|señalització>senyalització|senyalizació>senyalització|ajuntament de ribas>Ajuntament de Ribes|ribes del freser>Ribes de Freser|ribes de fresser>Ribes de Freser|mossos de esquadra>Mossos d’Esquadra|mossos d['’]escuadra>Mossos d’Esquadra|vehícle>vehicle|vehícul>vehicle|vehícles>vehicles|acera>vorera|peatons>vianants|peató>vianant|atropell>atropellament|calzada>calçada|cruce>encreuament|pas de peatons>pas de vianants|bomberos>bombers|testigos>testimonis|testigo>testimoni|herido>ferit|herida>ferida|heridos>ferits|seguridad>seguretat|seguritat>seguretat|informe policials>informes policials|ayuntamiento>ajuntament|ordenanza>ordenança|ordenanca>ordenança|plazo>termini|plaç>termini|plaços>terminis|expediente>expedient|juzgado>jutjat|denunciaré a la persona>denunciaré la persona|desalotjar>desallotjar|entregaré el parte>lliuraré l’informe|identificaré al conductor>identificaré el conductor|avisaré als mossos>avisaré els Mossos|aviso als mossos>aviso els Mossos|vaig avisar als mossos>vaig avisar els Mossos|avisar als mossos>avisar els Mossos|truco el 112>truco al 112|trucar el 112>trucar al 112|trucaré el 112>trucaré al 112|vaig trucar el 112>vaig trucar al 112","En un informe en català, comprova el terme i la construcció del verb.");
pairs("solicitud>sol·licitud|solicitut>sol·licitud|sol·licitut>sol·licitud|solicitant>sol·licitant|solicitar>sol·licitar|solicito>sol·licito|solicitaré>sol·licitaré|solicita>sol·licita|solicitada>sol·licitada|colaborar>col·laborar|colaboració>col·laboració|colabora>col·labora|colaboro>col·laboro|colocar>col·locar|coloco>col·loco|colocaré>col·locaré|ilegal>il·legal|ilegalitat>il·legalitat|anular>anul·lar|anulació>anul·lació|nulitat>nul·litat|instalació>instal·lació|instalacions>instal·lacions|instalar>instal·lar|tranquilitat>tranquil·litat|tranquilitzar>tranquil·litzar|tranquilitzo>tranquil·litzo|paralel>paral·lel|colectiu>col·lectiu|colectiva>col·lectiva|alegacions>al·legacions|alegació>al·legació|alegar>al·legar|sol[.]licitud>sol·licitud","Comprova si aquest mot porta ela geminada (l·l).");
function scan(text){
  const found=[];
  const add=(start,end,replacement,message,rank)=>{
    if (text.slice(start,end)!==replacement) found.push({start,end,replacement,message,rank});
  };
  for (const [pattern,repl,note] of rules) {
    for(const m of text.matchAll(pattern)) {
      let end=m.index+m[0].length, value=preserve(m[0],repl);
      if (/ de$/iu.test(value) && /^ (?=h?[aeiouàèéíòóú])/iu.test(text.slice(end,end+3))) {
        value=value.slice(0,-1)+"’";
        end++;
      }
      add(m.index,end,value,note,3);
    }
  }
  for(const m of text.matchAll(/(?<![\p{L}·])(?:ribes de freser|mossos d[’']esquadra|generalitat de catalunya)(?!\p{L})/giu)) {
    const name=({r:"Ribes de Freser",m:"Mossos d’Esquadra",g:"Generalitat de Catalunya"})[m[0][0].toLowerCase()];
    if(m[0]!==m[0].toUpperCase() && m[0].replace("'","’")!==name) add(m.index,m.index+m[0].length,name,"Revisa les majúscules del nom propi.",3);
  }
  for(const m of text.matchAll(/(?<![\p{L}·])(el|la|els|les|un|una|de|amb|a|que|per|i|del|al|en|he|ha|vaig|va|es|són|hi|dels|als|algun|aquest|aquesta)[ \t]+\1(?!\p{L})/giu)) add(m.index,m.index+m[0].length,m[1],"Pot haver-hi una paraula repetida.",4);
  for(const m of text.matchAll(/\b([ldmsnt])['’][ \t]+(?=[aeiouàèéíòóúh])/giu)) add(m.index,m.index+m[0].length,m[1]+"’","No deixis espai després de l’apòstrof.",4);
  for(const m of text.matchAll(/[ \t]+([.,:!?;])/gu)) add(m.index,m.index+m[0].length,m[1],"Treu l’espai que precedeix el signe de puntuació.",2);
  for(const m of text.matchAll(/[ \t]{2,}/g)) add(m.index,m.index+m[0].length," ","Deixa un sol espai entre mots.",1);
  for(const m of text.matchAll(/[,;:!?](?=\p{L})/gu)) add(m.index,m.index+1,m[0]+" ","Separa el signe del mot següent.",1);
  for(const m of text.matchAll(/(?:^|[.!?][ \t]+|\n+)[ \t]*([a-zàèéíïòóúüç])/gu)) {
    const start=m.index+m[0].length-1;
    const containing=found.find(x=>x.start===start && x.rank>=3);
    if(containing) containing.replacement=containing.replacement[0].toLocaleUpperCase("ca")+containing.replacement.slice(1);
    else add(start,start+1,m[1].toLocaleUpperCase("ca"),"Comença la frase amb majúscula.",0);
  }
  const picked=[];
  for(const suggestion of found.sort((a,b)=>a.start-b.start||b.rank-a.rank||b.end-a.end)) {
    if(picked.length && picked[picked.length-1].end>suggestion.start) continue;
    const {rank,...issue}=suggestion;
    picked.push(issue);
  }
  return picked;
}
window.grammar=text=>scan(String(text??""));
})();
