'use strict';
// Preguntes directes. Cada fila conté enunciat, clau, tres distractors, raó i font.
// Les posicions en pantalla se sortegen a l'inici de cada sessió.
(()=>{
const rows=`
1|Una associació vol reunir-se pacíficament i sense armes en un local privat. Què necessita pel que fa al dret de reunió?|Cap autorització prèvia|Permís de l’alcaldia|Comunicació prèvia a la policia en tot cas|Autorització judicial|La comunicació prèvia es preveu per a manifestacions i reunions en llocs de trànsit públic.|CE 21
1|Una patrulla vol entrar en un domicili per una comprovació rutinària. No hi ha urgència ni delicte flagrant i el titular s’hi oposa. Què li falta?|Una resolució judicial que ho permeti|El permís del president de l’escala|Una trucada del propietari que el té llogat|Una ordre verbal del regidor|En aquest supòsit manca el consentiment de qui exerceix el dret i no hi ha flagrància.|CE 18.2
1|Una periodista critica la gestió del trànsit. Quin límit impedeix exigir-li que presenti el text perquè l’aprovi el consistori abans de publicar-lo?|La prohibició de censura prèvia|El secret de les comunicacions|La llibertat de circulació|El dret de petició|La llibertat d’expressió i d’informació no se sotmet a censura prèvia.|CE 20.2
1|Dos veïns demanen el mateix servei en les mateixes condicions. Se’n rebutja un únicament per les seves creences. Què es vulnera directament?|La igualtat i la no-discriminació|La inviolabilitat del domicili|La llibertat de residència|La tutela judicial efectiva|La religió no pot justificar per si sola aquest tracte desigual.|CE 14
2|Un visitant et pregunta on s’aproven les lleis catalanes en el procediment legislatiu ordinari. On el situaries?|Al Parlament de Catalunya|Al Consell Executiu|A la Diputació de Girona|Al Consell de Garanties Estatutàries|El Parlament és qui exerceix la potestat legislativa de Catalunya.|EAC 55
2|Qui dirigeix l’acció del Govern de la Generalitat i n’exerceix la representació institucional més alta?|La presidència de la Generalitat|La presidència del Parlament|La delegació del Govern de l’Estat|La presidència de la Diputació|Cal distingir dirigir el Govern de presidir la cambra legislativa.|EAC 67
2|Una persona demana fer un tràmit municipal a Ribes en castellà. Què li expliques?|Pot escollir aquesta llengua oficial|Només pot fer-ho per escrit|Ha d’aportar una traducció al català|Només pot fer-ho si no entén el català|L’opció lingüística no depèn de demostrar desconeixement de l’altra llengua.|EAC 33
2|Qui exerceix habitualment la funció executiva i la potestat reglamentària de la Generalitat?|El Govern|El Parlament|El Síndic de Greuges|La Sindicatura de Comptes|El Govern dirigeix l’acció política i l’Administració de la Generalitat.|EAC 68
3|Una família viu vuit mesos l’any a Ribes i quatre en un altre municipi. On s’ha d’empadronar?|A Ribes|Als dos municipis|On tingui l’habitatge més gran|On treballi la persona titular del lloguer|Quan es viu en diversos municipis es té en compte on es passa més temps l’any.|Llei 7/1985, 15
3|Una veïna necessita acreditar la residència habitual. Quin registre municipal correspon consultar?|El padró d’habitants|El cadastre immobiliari|El registre de vehicles|El cens d’activitats econòmiques|El padró acredita residència i domicili habitual. La propietat d’un immoble no els acredita per si sola.|Llei 7/1985, 16
3|Quin servei ha de prestar fins i tot un municipi petit, amb independència de la població?|Enllumenat públic|Transport col·lectiu urbà|Biblioteca pública pròpia|Instal·lacions esportives d’ús públic|L’enllumenat forma part dels serveis mínims de tots els municipis.|Llei 7/1985, 26
3|En parlar del municipi, un company esmenta el territori i la població. Quin tercer element falta?|L’organització|El pressupost anual|La província|La junta de govern|L’organització és un element essencial, encara que els òrgans concrets puguin variar.|Llei 7/1985, 11
4|A Ribes es vol aprovar una nova ordenança sobre convivència. A quin òrgan correspon aprovar-la?|Al Ple|A l’alcaldia per decret|A la Junta de Govern Local|A la comissió informativa|La comissió pot estudiar el text. L’aprovació de l’ordenança correspon al Ple.|Llei 7/1985, 22
4|Una entitat pregunta qui representa ordinàriament l’Ajuntament en un acte institucional. Quin càrrec té atribuïda aquesta funció?|L’alcaldessa|La secretària|La interventora|La portaveu del grup més nombrós|La representació de l’Ajuntament és una atribució de l’alcaldia.|Llei 7/1985, 21
4|Una veïna vol assistir com a públic a una sessió municipal ordinària. A quina pot entrar com a regla general?|Al Ple|A la Junta de Govern Local|A una reunió de caps de servei|A una reunió interna dels portaveus|Les sessions plenàries són públiques amb les excepcions legals previstes.|Llei 7/1985, 70
4|Un regidor diu que la Junta de Govern pot assumir qualsevol assumpte municipal per iniciativa pròpia. Quin criteri és correcte?|Assisteix l’alcaldia i exerceix atribucions delegades o legals|Pot substituir el Ple per majoria simple|Només pot emetre informes sense decidir|Només actua quan l’alcaldessa és absent|Per decidir un assumpte cal comprovar que la Junta hi té atribuïda la competència.|Llei 7/1985, 23
5|Una persona presenta una sol·licitud i s’oblida d’un document exigible. Quin és el pas ordinari abans de donar-la per desistida?|Requerir que l’esmeni en deu dies|Arxivar-la aquell mateix dia|Obrir un expedient sancionador|Exigir que torni a iniciar tot el tràmit|El requeriment dona una oportunitat de completar la petició i adverteix de les conseqüències.|Llei 39/2015, 68
5|Un veí rep una notificació un divendres. El termini és de tres dies hàbils i dilluns és festiu. Si no hi ha més festius, quan acaba?|Dijous|Dimecres|Dimarts|Divendres|Dimarts és el primer dia hàbil, dimecres el segon i dijous el tercer.|Llei 39/2015, 30
5|Una societat limitada vol presentar una sol·licitud en paper. Quin canal li correspon com a persona jurídica?|L’electrònic|Pot triar sempre entre paper i via electrònica|Només el presencial si signa el gerent|El telefònic si l’import és petit|Les persones jurídiques estan obligades a relacionar-se electrònicament amb les administracions.|Llei 39/2015, 14
5|Una resolució limita un dret d’un veí. Com s’ha de justificar la decisió?|Indicant breument fets i fonaments de dret|Amb la signatura i prou|Amb el número de registre i la data|Explicant les raons només si es recorre|La motivació permet conèixer per què s’ha pres la decisió i discutir-la si escau.|Llei 39/2015, 35
5|L’Ajuntament envia un correu d’avís que hi ha una notificació electrònica disponible. Què és aquest correu?|Un avís per accedir a la notificació|Una prova que ja s’ha llegit la resolució|Un recurs administratiu|La conformitat del destinatari|L’avís i l’accés al contingut de la notificació són moments diferents.|Llei 39/2015, 41 i 43
6|En una intervenció coincideixen dos cossos de seguretat. Quin criteri ha de guiar la relació entre ells?|Cooperació recíproca i coordinació|Preferència automàtica del primer que arriba|Exclusió del cos amb menys efectius|Separació completa de la informació operativa|La coordinació permet repartir tasques i evitar omissions o duplicitats.|LO 2/1986, 3
6|Un superior ordena a un policia cometre un fet que constitueix manifestament un delicte. L’obediència jeràrquica l’empara?|No, l’ordre queda fora de l’obediència deguda|Sí, si consta per escrit|Sí, si es comunica per ràdio|Només si hi ha dos testimonis|La jerarquia té límits davant ordres manifestament delictives.|LO 2/1986, 5
6|Un policia pot evitar un dany greu, immediat i irreparable. Com ha de triar els mitjans?|Segons la necessitat i la proporció amb el risc|Utilitzant sempre el mitjà més contundent|Esperant en tot cas una denúncia escrita|Aplicant el mateix mitjà en tots els serveis|La decisió ha de ser oportuna, congruent i proporcional a la situació.|LO 2/1986, 5
6|Quin cos depèn de la Generalitat i exerceix funcions de policia autonòmica a Ribes?|Mossos d’Esquadra|Guàrdia Civil|Policia Nacional|Guàrdia Municipal de Ribes|La dependència administrativa ajuda a diferenciar els cossos que poden coincidir al territori.|EAC 164
7|En sortir de l’escola hi ha una retenció al nucli urbà. Quina tasca encaixa en les funcions del vigilant municipal?|Ordenar el pas de vehicles i vianants|Modificar el sentit permanent del carrer per iniciativa pròpia|Expedir una autorització de conducció|Canviar els punts del permís del conductor|El vigilant pot ordenar i regular el trànsit dins del nucli urbà segons les normes de circulació.|Llei 16/1991, 13
7|Un company et demana si un vigilant municipal pot portar una arma de foc durant el servei ordinari. Què li dius?|No ho permet la llei que regula aquests vigilants|Sí, si és de nit|Sí, si patrulla sol|Sí, amb una ordre verbal de l’alcaldia|La prohibició d’armes de foc s’aplica als vigilants municipals de l’article 1.2.|Llei 16/1991, 8.3
7|T’avisen que la porta d’un equipament municipal ha quedat oberta després del tancament. Quina funció justifica la comprovació?|La custòdia de dependències municipals|La inspecció tributària|La instrucció de diligències judicials|La supervisió d’empreses de seguretat privada|Vigilar les instal·lacions pròpies del municipi forma part de les funcions específiques.|Llei 16/1991, 13
7|Què cal valorar abans d’atribuir a un vigilant la condició d’agent de l’autoritat?|Identificació, funció exercida i existència de policia local|Només si vesteix uniforme|Només si ha pres possessió|Antiguitat i torn assignat|Cal actuar identificat, dins les funcions i límits previstos i en un municipi sense policia local.|Llei 16/1991, 7.2
8|Un funcionari demana diners a un conductor a canvi de no tramitar una denúncia que té el deure de cursar. Quin delicte suggereix el pacte?|Suborn|Desobediència|Malversació|Abandonament de destinació|La petició d’un benefici privat per ometre un acte degut és l’element clau.|CP 419
8|Una autoritat dicta sabent-ho una resolució administrativa arbitrària per perjudicar un veí. Quina figura encaixa millor?|Prevaricació administrativa|Tràfic d’influències|Suborn passiu|Usurpació de funcions|El cas descriu una resolució arbitrària dictada conscientment. No cal que hi hagi pagament.|CP 404
8|Un funcionari altera de manera essencial un document oficial en l’exercici del càrrec per canviar el que acredita. Quin risc penal hi ha?|Falsedat documental|Denegació d’auxili|Prevaricació judicial|Omissió del deure de socors|Alterar elements essencials del document pot comportar responsabilitat penal.|CP 390
8|Un funcionari explica a tercers informació reservada coneguda pel càrrec que no s’ha de divulgar. Quin deure està en joc?|La reserva sobre informació del servei|La puntualitat en el torn|L’abstenció per parentiu|L’obediència a les instruccions de trànsit|La revelació de secrets o informacions reservades pot tenir conseqüències penals.|CP 417
9|Una persona detinguda vol saber de què se l’acusa i per què no pot marxar. Quan se li ha d’explicar?|Immediatament i de manera comprensible|Quan declari al jutjat|Quan ho demani la família|En acabar totes les diligències|Cal informar dels fets, les raons de la privació de llibertat i els drets.|LECrim 520
9|Un adult està detingut i ja s’han acabat les diligències necessàries. Encara falten hores per arribar al màxim ordinari. Què correspon?|Alliberar-lo o posar-lo a disposició judicial sense esperar el màxim|Esgotar sempre les 72 hores|Esperar el relleu del torn|Esperar que ho demani per escrit|El termini màxim és un límit exterior. La detenció només pot durar el temps estrictament necessari.|LECrim 520.1
9|Un turista detingut no comprèn cap de les llengües utilitzades en la diligència. Quina garantia li correspon?|Assistència gratuïta d’intèrpret|Traducció només si paga abans|Traducció exclusivament en el judici oral|Esperar fins que un familiar pugui traduir|La comprensió efectiva és necessària per exercir els drets durant la detenció.|LECrim 520.2
9|Una persona detinguda decideix no respondre a determinades preguntes. Què pot fer?|Guardar silenci totalment o en part|Callar només si l’instructor ho autoritza|Negar-se només a signar|Callar únicament després de declarar una vegada|El dret a no declarar inclou no contestar algunes de les preguntes.|LECrim 520.2
10|Un vigilant de seguretat privada demana el DNI a l’entrada del recinte protegit. Pot retenir-lo com a dipòsit fins a la sortida?|No, el control no autoritza retenir el document|Sí, si només és una hora|Sí, si lliura una fitxa|Sí, sempre que en faci un registre|La comprovació d’identitat a l’accés no permet quedar-se la documentació personal.|Llei 5/2014, 32
10|En una festa el recompte falla i es forma una cua a la calçada. Quina combinació és més adequada per al servei municipal?|Protegir el pas i coordinar la comprovació de l’aforament amb l’organització|Fer entrar la cua per alliberar la calçada|Donar per bo l’aforament de l’any anterior|Traslladar tota la cua a la sortida d’emergència|Cal gestionar el risc viari sense crear-ne un altre dins del recinte.|Cas formatiu · Mobilitat i espectacles
10|Un local exhibeix un cartell que exclou persones només pel seu origen. Quin criteri s’aplica?|El dret d’admissió té límits de no-discriminació|El cartell ho legitima automàticament|Depèn només del preu de l’entrada|És vàlid si l’accés és nocturn|Fer pública una condició discriminatòria no la converteix en legítima.|Llei 11/2009, 10
10|En una comprovació d’una terrassa, què permet valorar si ocupa més espai de l’autoritzat?|Contrastar la superfície ocupada amb el permís i el plànol|Comptar només les persones assegudes|Comparar-la amb la terrassa més propera|Preguntar quants anys fa que obre|El permís concreta l’espai emparat i cal deixar constància de la situació observada.|Cas formatiu · Ocupació de via pública
11|Un torrent desborda i hi ha persones a punt d’entrar al pas inundat. Què prioritzes des d’un lloc segur?|Advertir del perill, evitar l’accés i activar emergències|Mesurar primer el cabal des del centre del pas|Esperar a conèixer el cost dels danys|Travessar per comprovar si el vehicle hi passa|La prioritat és evitar noves exposicions i comunicar el punt exacte als serveis d’emergència.|Protecció civil · Cas formatiu
11|Després d’una esllavissada, quina informació és més útil en el primer avís?|Punt exacte, risc actiu, accessos i possibles afectats|Només la titularitat del terreny|Relació completa de danys materials|Identitat de tots els testimonis abans de trucar|La ubicació i els riscos permeten mobilitzar recursos sense esperar un inventari complet.|Protecció civil · Comunicació
11|Un cop superat el perill immediat, es restableixen accessos i serveis bàsics. En quina fase ens trobem?|Recuperació|Anticipació|Previsió pressupostària|Detecció inicial|L’objectiu és recuperar la normalitat després de la resposta immediata.|Llei 17/2015, 20
11|Durant una emergència corre per les xarxes un rumor sobre una evacuació. Què trasllades al veïnat?|Les instruccions verificades pel servei responsable|La publicació amb més comparticions|La versió del primer missatge rebut|Una ruta inventada per evitar trucades|Els missatges coordinats redueixen el risc de donar ordres contradictòries.|Protecció civil · Cas formatiu
12|Un agent de circulació et dona pas mentre el semàfor és vermell. Què fas?|Segueixo la indicació de l’agent amb precaució|Espero sempre el verd|Segueixo el vehicle del costat|Aplico primer la marca viària|Les indicacions dels agents de circulació prevalen sobre els semàfors.|RDL 6/2015, 54
12|Un conductor s’atura damunt d’un pas de vianants per deixar un paquet. Diu que només serà un minut. És admissible?|No, també hi està prohibida la parada|Sí, si deixa el motor en marxa|Sí, amb els quatre intermitents|Sí, si no baixa del vehicle|La durada no elimina la prohibició de parar sobre el pas.|RDL 6/2015, 40
12|Un turisme queda estacionat davant d’un gual correctament senyalitzat. El conductor és a la cafeteria. Què valores?|L’estacionament està prohibit encara que ningú intenti sortir|Només hi ha infracció si arriba el titular|Es permet si deixa un telèfon visible|Cal esperar trenta minuts en tots els casos|La prohibició deriva del gual senyalitzat. La retirada és una decisió diferenciada.|RDL 6/2015, 40
12|Una multa de trànsit de 200 € admet pagament reduït del 50 %. Quin import es paga si es compleixen els requisits?|100 €|50 €|150 €|175 €|La reducció s’aplica sobre els 200 € inicials i comporta els efectes del procediment abreujat.|RDL 6/2015, 94
12|Un conductor estaciona en pendent. Què ha d’assegurar abans de deixar el vehicle?|Que no es desplaci tot sol ni generi risc|Que quedi amb els llums d’emergència sempre encesos|Que el motor continuï funcionant|Que un veí el pugui vigilar|Cal adoptar mesures per impedir moviments involuntaris i situacions de perill.|RDL 6/2015, 39
13|Veus una taca d’origen desconegut al Freser i diversos peixos morts. Quin primer avís és més útil?|Localització, extensió visible i risc observat, sense atribuir-ne l’autoria|Nom de la fàbrica més propera com a responsable|Una estimació del cost de la sanció|Una conclusió sobre la composició química pel color|Comunica els indicis ràpidament als serveis competents i evita el contacte amb el producte.|Medi ambient · Cas formatiu
13|Un veí denuncia runa en una finca i afirma que sap qui l’ha abocada. Com ho fas constar?|Separo el que veig del que manifesta el veí|Presento l’autoria com a comprovada|Ometo la ubicació si hi ha fotografia|Dono per acreditat que és un delicte|L’observació directa i la declaració d’un tercer tenen una procedència diferent.|Medi ambient · Informe
13|En una obra es construeix un volum que podria excedir el projecte. Què comproves per aclarir-ho?|El títol habilitant i el projecte en relació amb l’obra real|La data de compra del terreny|El pressupost que diu haver pagat el propietari|L’altura de la finca veïna com a únic criteri|Cal documentar la discrepància i traslladar-la al servei competent en urbanisme.|Ribes · Reglament GM, 5.1.d · Recull 2025
13|En detectar un possible abocament, què diferencia una sospita d’infracció d’una qualificació penal fonamentada?|Cal valorar els requisits legals i la capacitat de causar el dany previst|Qualsevol residu visible ja acredita delicte|Només compta qui és el titular de la finca|L’absència de denúncia veïnal exclou delicte|La rellevància penal depèn dels elements del tipus i de les circumstàncies acreditades.|CP 325
14|Dos veïns demanen ajuda per un conflicte de sorolls. No hi ha amenaces. Com comences?|Escolto les versions i comprovo si hi ha una molèstia observable|Decideixo a favor del primer que ha trucat|Imposo un pacte sense escoltar-los|Dono per provada la infracció pel nombre de trucades|Primer cal distingir fets comprovables, pretensions i possibles incompliments.|Assistència · Cas formatiu
14|Una discussió entre particulars passa a incloure amenaces i risc físic. Què canvia?|La seguretat i la petició de suport passen al davant|S’ha d’acabar la mediació abans d’avisar|Cal mantenir els dos implicats cara a cara|S’espera que signin una queixa conjunta|La mediació deixa de ser prioritària quan hi ha risc per a les persones.|Assistència · Cas formatiu
14|Dos propietaris et demanen que decideixis de qui és una franja de terreny. Quina resposta respecta el teu paper?|Facilito la convivència i els oriento cap a la via competent|Atribueixo la propietat al primer ocupant|Decideixo segons l’antiguitat al padró|Modifico el límit cadastral al moment|La intervenció assistencial no resol la titularitat civil d’una finca.|Assistència · Cas formatiu
14|Un comerciant relata una baralla que ja havia acabat quan arribes. Quina frase és més precisa?|«El comerciant manifesta que hi ha hagut una baralla.»|«Presencio una baralla a l’establiment.»|«Queda provada l’agressió descrita.»|«Els dos implicats són culpables.»|Identificar la font evita donar a una manifestació el valor d’una observació directa.|Assistència · Redacció
15|Una persona gran desorientada és a l’estació i un desconegut s’ofereix a endur-se-la. Què convé fer?|Acompanyar-la, valorar necessitats i verificar un contacte segur|Confiar en qui es presenti primer|Publicar una foto amb totes les seves dades|Demanar-li que continuï sola fins a casa|La prioritat és una atenció segura, respectuosa i adaptada a la situació.|Assistència · Gent gran
15|Una família acabada d’arribar no entén les instruccions d’un servei. Què facilita la comprensió?|Llenguatge planer, suport lingüístic i comprovació del que han entès|Repetir literalment el mateix més fort|Fer signar abans d’explicar|Pressuposar que entenen per haver assentit|Demanar que expliquin amb paraules pròpies el pas següent permet detectar malentesos.|Assistència · Diversitat
15|Un infant s’ha perdut durant la Festa Major. Quina actuació protegeix millor la seva privacitat?|Acompanyar-lo i coordinar la recerca per canals de servei|Difondre’n la fotografia a tots els grups oberts|Anunciar el domicili complet per megafonia|Deixar-lo marxar amb qui en sàpiga el nom|Cal evitar difusions innecessàries i comprovar la identitat i el vincle abans del lliurament.|Assistència · Infància
15|Un noi de 13 anys està implicat en uns fets amb aparença de delicte. Quin marc cal tenir present?|És menor de l’edat mínima de responsabilitat penal juvenil|Se li aplica la mateixa responsabilitat que als de 16 anys|Se’l tracta com un adult si hi ha danys|L’edat es calcula el dia del judici|Per sota dels catorze anys s’activa la resposta de protecció que correspongui.|LO 5/2000, 1 i 3
16|Una dona et diu que la seva exparella l’espera fora i té por de sortir. Quina és la primera prioritat?|Buscar un espai segur i activar suport segons el risc|Fer-los parlar plegats a la sortida|Demanar-li que vagi sola a comprovar-ho|Esperar una denúncia escrita abans d’atendre-la|La seguretat immediata i l’atenció sense pressions passen davant dels tràmits.|Violència de gènere · Cas formatiu
16|En una primera atenció sensible hi ha curiosos escoltant. Quina opció afavoreix una entrevista respectuosa?|Buscar privacitat i escoltar sense culpabilitzar|Demanar que repeteixi els fets davant els veïns|Fer que el presumpte agressor respongui per ella|Exigir una cronologia perfecta abans d’ajudar|La privacitat i una escolta adaptada redueixen l’exposició i la revictimització.|LO 1/2004, 18 i 19
16|La víctima diu que l’agressor és un antic company sentimental amb qui mai no va conviure. Aquest fet exclou per si sol la protecció de la llei de violència de gènere?|No, pot incloure relacions anàlogues sense convivència|Sí, sempre cal convivència|Sí, llevat que hi hagi fills comuns|Sí, si no hi ha matrimoni inscrit|La relació afectiva actual o passada pot estar inclosa encara que no hi hagués convivència.|LO 1/2004, 1
16|En arribar a un domicili per un episodi violent, una dona explica que els fills també hi eren. Què cal incorporar a la valoració?|La seguretat i les necessitats dels infants|Només els danys al mobiliari|Únicament si els infants han denunciat|Només si ja hi ha una sentència|Els menors exposats a aquesta violència també necessiten protecció i atenció.|LO 1/2004, 1 i 19
17|Una conducta es converteix en delicte després dels fets. Es pot aplicar la nova incriminació a aquell fet anterior?|No, la conducta havia d’estar prevista com a delicte quan es va fer|Sí, si encara no hi ha judici|Sí, quan la pena sigui de multa|Sí, si ho demana la víctima|La legalitat penal exigeix una norma penal prèvia als fets.|CP 1 i 2
17|Una llei penal posterior beneficia una persona condemnada que encara compleix pena. Quina regla general s’aplica?|La llei més favorable pot tenir efecte retroactiu|La sentència ferma ho impedeix sempre|Només s’aplica si la pena és econòmica|Cal que encara no s’hagi iniciat el judici|La retroactivitat favorable pot operar fins i tot amb sentència ferma i pena en compliment.|CP 2.2
17|Algú inicia directament l’execució d’un delicte i no l’acaba perquè intervé un tercer. Quina figura cal valorar?|La temptativa|El desistiment voluntari|La consumació necessària|Una simple idea sense execució|L’execució ha començat i el resultat no arriba per una causa aliena a la voluntat de l’autor.|CP 16
17|Una persona realitza el fet delictiu directament i tota sola. Quin paper hi té?|Autora directa|Còmplice|Inductora d’una altra persona|Cooperadora necessària d’un tercer|L’autor directe executa el fet per si mateix.|CP 28
18|Un jove tenia 17 anys quan van passar els fets i en té 18 el dia de la vista. Quina edat es pren com a referència?|La del moment dels fets|La del dia de la vista|La de la primera citació|La del dia de la denúncia|L’edat rellevant per al règim de responsabilitat és la de la comissió dels fets.|LO 5/2000, 5.3
18|Un menor de 16 anys és detingut dilluns a les 9 h. En el règim ordinari, quin és el límit policial màxim si no se l’ha alliberat abans?|Dimarts a les 9 h|Dimecres a les 9 h|Dijous a les 9 h|Dilluns a mitjanit|El límit policial ordinari és de 24 hores i la detenció ha de durar només el temps imprescindible.|LO 5/2000, 17.4
18|Un menor detingut no entén la lectura formal dels drets. Quin criteri s’ha de seguir?|Explicar-los de manera clara i adequada a la seva edat|Esperar fins a la vista oral|Lliurar-li un full sense aclariments|Informar només els progenitors|La informació ha de ser immediata i comprensible també per al menor.|LO 5/2000, 17.1
18|On ha de romandre un menor mentre està sota custòdia policial?|En dependències adequades i separades de les dels adults detinguts|Sempre amb els adults si és major de 16 anys|En qualsevol sala oberta al públic|Amb els adults si coincideix el delicte|La separació i l’atenció adaptada protegeixen les necessitats específiques del menor.|LO 5/2000, 17.3
19|En una identificació policial en dependències, la identitat es confirma al cap de vint minuts. Què passa amb el límit de sis hores?|No justifica prolongar la diligència si ja ha acabat|És el temps mínim obligatori|S’ha d’esperar sempre una hora|Es pot continuar fins al canvi de torn per rutina|La permanència només pot durar el temps estrictament necessari per identificar.|LO 4/2015, 16
19|Una persona surt de dependències després d’una identificació policial. Quin justificant li correspon?|Un volant amb temps, motiu i identitat dels agents actuants|Només el número de la porta d’accés|Una còpia de tot el llibre de registre|Un rebut de multa en qualsevol cas|La identificació en dependències comporta un justificant de la diligència.|LO 4/2015, 16.4
19|Una persona pregunta si pagar amb reducció una multa greu de seguretat ciutadana és compatible amb formular al·legacions en la mateixa via abreujada. Què li expliques?|El pagament reduït comporta la renúncia a formular-les|Pot fer totes dues coses sense cap efecte|Només renuncia si la multa era lleu|El pagament obre un nou termini d’al·legacions|La reducció del 50 % en el procediment abreujat té efectes sobre les al·legacions.|LO 4/2015, 54
19|Un agent policial requereix la identificació d’una persona. Què li ha d’explicar de manera immediata i comprensible?|Les raons de la sol·licitud|Només la durada del torn|La identitat de tots els testimonis|El contingut complet dels arxius policials|La persona ha de conèixer els motius del requeriment d’identificació.|LO 4/2015, 16
20|Una clienta arriba a Aparca i Compra a les 11.20 h de dimarts i pregunta si pot deixar el cotxe fins a les 12.35 h. Què li diries segons el recull de 2025?|Superaria el límit en quinze minuts|Encara li quedarien quinze minuts|Seria just el límit|Al matí no es controla el temps|Entre les 11.20 i les 12.35 hi ha 75 minuts. El límit del recull és de 60.|Ribes · Recull 2025, estacionament, 2 i 3
20|Diumenge a les 18 h, quina de les dues àrees manté la regulació horària segons el recull de 2025?|Només residents|Només Aparca i Compra|Totes dues|Cap de les dues|Diumenge el tram comercial acaba a les 14 h, però el de residents continua fins a les 20 h.|Ribes · Recull 2025, estacionament, 3 i 5
20|Un veí canvia de vehicle i et pregunta si pot aprofitar el distintiu de resident de l’antic cotxe. Quina dada obliga a revisar-lo segons el recull de 2025?|La matrícula que hi figura|El color de la carrosseria|La marca del cotxe|El nom de l’asseguradora|La identificació es vincula a la matrícula. Cal consultar l’Ajuntament perquè comprovi els requisits del nou vehicle.|Ribes · Recull 2025, estacionament, 5
21|Ahir vas comunicar un senyal trencat i avui passes pel mateix carrer. Què completa la feina segons el reglament recollit el 2025?|Comprovar si s’ha resolt i anotar-ne l’estat|Donar-lo per reparat perquè ja se n’ha donat avís|Esperar una altra queixa abans de comprovar-lo|Esborrar l’avís si no hi ha hagut cap accident|El seguiment permet distingir una incidència comunicada d’una incidència resolta.|Ribes · Reglament 2025, 5.1 i 5.3
21|Acabes el torn sense denúncies, però has fet rondes i has atès dues consultes. Què fas segons el reglament recollit el 2025?|Envio l’informe diari amb les actuacions fetes|Només informo si hi ha sancions|Acumulo els torns sense denúncies fins a final de mes|Deixo una nota verbal sense registrar el recorregut|L’informe de final de servei també recull prevenció, proximitat i recorregut.|Ribes · Reglament 2025, 5.3
21|Una entitat prepara una cursa al poble. Quina iniciativa encaixa millor amb la guàrdia de proximitat del recull de 2025?|Contactar amb l’entitat i detectar problemes de pas abans de l’acte|Atendre únicament les denúncies que arribin després|Decidir unilateralment el pressupost de la cursa|Assumir la direcció esportiva de la prova|La proximitat implica contacte amb entitats i interès preventiu pels problemes de la via pública.|Ribes · Reglament 2025, 6
22|Un excursionista busca el poble de la vall que queda al vessant occidental del Taga. Cap a on l’orientes?|Bruguera|Ventolà|Batet|Ribesaltes|Bruguera s’assenta a uns 1.200 metres al vessant occidental del Taga.|Ajuntament · Veïnats
22|Una família busca la capella de la Mare de Déu del Carme, damunt d’un penyal. Quin veïnat ha de buscar?|Batet|Ribesaltes|Bruguera|Ventolà|La petita capella és al veïnat situat per sobre de la carretera de Queralbs.|Ajuntament · Veïnats
22|Una parella vol veure la vall del Rigat des del nucli situat a 1.385 metres. Quin nom ha de buscar al mapa?|Ventolà|Pardines|Batet|Bruguera|Ventolà és al vessant meridional de la serra Estremera.|Ajuntament · Veïnats
22|Reps un avís al veïnat del vessant meridional del Puig Cornador amb vistes a Pardines. De quin nucli parlen?|Ribesaltes|Bruguera|Batet|Ventolà|La descripció correspon a les cases de pagès de Ribesaltes.|Ajuntament · Veïnats
22|Quin d’aquests llocs té ajuntament propi i no és un veïnat de Ribes?|Campelles|Ventolà|Bruguera|Batet|Campelles és un municipi diferent de Ribes de Freser.|Municipis del Ripollès
22|Una visitant vol explicar com va néixer la vila. Quins dos elements històrics hauria de relacionar?|Castell de Sant Pere i església de Santa Maria|Castell de Sant Pere i ermita de Sant Antoni|Sant Feliu i capella del Carme|Santa Maria i capella dels Desemparats|L’origen de la vila es vincula a la protecció del castell i a l’entorn de la parròquia.|Ajuntament · Història
22|En una ruta industrial, quin establiment relacionaries amb la fabricació de paper?|Can Saus|Can Recolons|Xalet Sau|Torre dels Alemanys|Can Saus era paperera. La colònia de Can Recolons era tèxtil.|Ajuntament · Història
22|Una persona ha de registrar una instància presencialment a la seu de l’Ajuntament. Quina adreça li dones?|Plaça de l’Ajuntament, 3|Plaça de l’Ajuntament, 1|Carrer del Puigmal, 20|Carretera de Bruguera, 2|La seu consistorial és al número 3 de la plaça de l’Ajuntament.|Ajuntament · Contacte
22|Un grup escolar vol anar a la Biblioteca Terra Baixa. Quin carrer ha de trobar?|Carrer del Puigmal|Carrer de Girona|Carrer de Núria|Carrer de Cerdanya|La biblioteca és al número 20 del carrer del Puigmal.|Directori de biblioteques de Catalunya
22|Un visitant vol informació de rutes de la vall a l’oficina de turisme. Cap a quina carretera l’envies?|Carretera de Bruguera|Carretera de Queralbs|Carretera de Puigcerdà|Carretera de Pardines|L’oficina de la Vall de Ribes és al número 2 de la carretera de Bruguera.|Vall de Ribes · Oficina de Turisme
22|Un equip visitant té partit al pavelló cobert. Quina destinació li indiques?|Carrer de Girona, 2|Carrer del Puigmal, 20|Passeig del Taga, 4|Plaça de l’Ajuntament, 3|Al carrer de Girona hi ha el pavelló. El passeig del Taga és la referència del camp de futbol.|Ajuntament · Equipaments esportius
22|Una veïna pregunta quan sol reunir-se el Ple ordinari de Ribes. Quin patró ha de recordar?|El darrer dilluns cada dos mesos a les 19 h|El primer dilluns de cada mes a les 19 h|Cada divendres a les 18 h|El darrer dilluns de cada trimestre a les 20 h|És la periodicitat ordinària municipal. Cal comprovar cada convocatòria concreta.|Ajuntament · Ple 2023–2027
22|Si demà dilluns hi ha comissió informativa de Ribes segons el calendari habitual, quan esperaries el Ple corresponent?|El dilluns següent|Aquell mateix vespre|El divendres anterior|Al cap de dos mesos exactes|Les comissions es reuneixen el dilluns previ a la sessió plenària.|Ajuntament · Comissions informatives
22|Quin grup va obtenir majoria absoluta amb cinc dels nou escons a les municipals de Ribes de 2023?|Junts per Ribes|CUP-Amunt|ERC-Tots fem Ribes|Cap grup|Cinc escons superen la meitat de nou. Els altres grups van obtenir tres i un.|Ajuntament · Composició 2023
22|Un veí vol adreçar una consulta al representant d’ERC del mandat 2023–2027. Quin nom figura a la composició municipal consultada?|Joaquim Roqué i Paret|Àlex Medrano i Foz|David Sadurní i López|Ferriol Tugues Andrés|Roqué ocupa l’escó d’ERC. Medrano i Tugues figuren a la CUP, i Sadurní a Junts.|Ajuntament · Composició
22|Una família vol coincidir amb la Festa Major d’estiu de Ribes. Quines dates ha de tenir com a referència?|A mitjan agost|A mitjan febrer|A finals de maig|A principis d’octubre|La celebració d’estiu gira al voltant del 15 d’agost.|Ajuntament · Festes
`.trim().split('\n');
for(const row of rows){
 const [unit,q,a,b,c,d,why,source]=row.split('|');
 BANK.push({unit:+unit,topic:source,q,options:[a,b,c,d],why,source,form:'Situació',family:'directa/'+q,correct:0})
}
})();

const $=id=>document.getElementById(id),root=$('root'),rail=$('rail'),modal=$('modal');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const topics=['Tot el temari','Constitució i drets','Territori i Estatut','Municipi i competències','Alcaldia, Ple i Junta','Procediment administratiu','Forces i cossos de seguretat','Vigilants municipals','Delictes en el càrrec','Detenció','Policia administrativa','Protecció civil','Circulació i sancions','Medi ambient i urbanisme','Assistència i conflictes','Joventut, gent gran i diversitat','Violència de gènere','Dret penal','Detenció de menors','Seguretat ciutadana','Estacionament a Ribes','Reglament de la Guàrdia','Ribes de Freser','Català administratiu'];
const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M8 5H4V22H20V5H16M8 3H16V7H8ZM8 14L11 17L16 11','M14 5L18 9M3 20L4 15L17 2L22 7L9 20L3 21ZM13 21H22','M6 3H18V22L12 17L6 22Z','M4 20V12M12 20V4M20 20V8','M4 12H20M14 6L20 12L14 18','M12 3A9 9 0 1 0 12.01 3M12 7V12L16 14','M5 4V21M5 5Q9 2 13 5T21 5V15Q17 18 13 15T5 15','M3 10H7L12 5V19L7 14H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18','M5 12L10 17L20 6','M12 3A9 9 0 1 0 12.01 3M12 11V16M12 7V8'];
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
const btn=(label,action,cl='',attrs='')=>`<button class="${cl}" onclick="${action}" ${attrs}>${label}</button>`;
const head=(label,title,right='')=>`<header><div><small>${label}</small><h1>${title}</h1></div>${right}</header>`;
const fmt=n=>Number(n).toLocaleString('ca-ES',{maximumFractionDigits:2}), count=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const bar=(n,total)=>`<div class="bar"><i style="width:${total?100*n/total:0}%"></i></div>`;
const section=t=>`<h2 class="section">${t}</h2>`;
const tile=(n,t,s,a)=>btn(`<span class="badge ${n===2?'sand':''}">${icon(n)}</span><span><strong>${esc(t)}</strong><small>${esc(s)}</small></span>${icon(5)}`,a,'tile');
const shuffle=items=>{let a=items.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const storage='ribes-gm-trainer-v1',blank=()=>({seen:{},stars:[],miss:[],history:[],quiz:null,work:null});
let state=blank(),persistent=true,screen=0,toastId;
try{state=JSON.parse(localStorage.getItem(storage))||state;localStorage.setItem(storage,JSON.stringify(state))}catch{persistent=false}
const playable=b=>!!b&&['Cas','Situació','Criteri','Aplicació'].includes(b.form);
const byFamily=new Map();
const activeIds=BANK.map((_,i)=>i).filter(i=>playable(BANK[i]));
for(const i of activeIds){
 const b=BANK[i];
 if(b.form==='Criteri')byFamily.set(b.family,i);
}
function revise(unit,name,q,options,why,source){
 const old=BANK.find(b=>b.unit===unit&&b.form==='Criteri'&&b.q.includes('«'+name+'»'));
 const i=BANK.length;
 BANK.push({...old,form:'Situació',q,options,correct:0,why,source});
 activeIds.push(i);byFamily.set(old.family,i)
}
revise(3,'Padró municipal','Una veïna viu de lloguer a Ribes. Necessita acreditar on viu habitualment. Quin document ha de demanar?',['Un certificat d’empadronament','Una nota simple del Registre de la Propietat','Un certificat cadastral de l’habitatge','Un rebut de l’IBI del propietari'],'El padró acredita la residència i el domicili habitual. La titularitat del pis és una qüestió diferent.','Llei 7/1985, art. 16');
revise(18,'Límit policial ordinari','Un jove de 16 anys és detingut divendres a les 18 h. Dissabte a les 10 h passa a disposició de la Fiscalia. En el règim ordinari, quant temps li queda com a màxim a la Fiscalia per decidir?',['32 hores','24 hores','48 hores','16 hores'],'Han passat 16 hores. Les 48 hores compten des de la detenció, així que en queden 32, fins diumenge a les 18 h.','LO 5/2000, art. 17.4 i 17.5');
function revised(id){return playable(BANK[id])?id:byFamily.get(BANK[id]?.family)}
function revisedList(ids){return [...new Set(ids.map(revised).filter(i=>i!=null))]}
function adaptSession(q){
 if(!q||q.ids.every(i=>playable(BANK[i])))return;
 const used=new Set(q.ids.filter(i=>playable(BANK[i])));
 q.ids=q.ids.map((old,j)=>{
  if(playable(BANK[old]))return old;
  let id=revised(old);
  if(id==null||used.has(id))id=activeIds.find(k=>!used.has(k)&&BANK[k].unit===BANK[old]?.unit&&direct(BANK[k]))??activeIds.find(k=>!used.has(k)&&BANK[k].unit===BANK[old]?.unit)??activeIds.find(k=>!used.has(k));
  used.add(id);
  if(q.answers[j]!=null){(q.previousAnswers||(q.previousAnswers=[])).push({old,j,answer:q.answers[j]});delete q.answers[j]}
  q.orders[j]=shuffle([0,1,2,3]);q.adapted=true;return id
 })
}
state.stars=revisedList(state.stars);
state.miss=revisedList(state.miss);
adaptSession(state.quiz);
save();
function save(){try{localStorage.setItem(storage,JSON.stringify(state))}catch{persistent=false;toast('No es pot desar en aquest navegador. Mantén la sessió oberta.')}}
function toast(s){$('toast').textContent=s;clearTimeout(toastId);toastId=setTimeout(()=>$('toast').textContent='',3500)}
function ask(title,body,label,action){
 modal.innerHTML=`<h2>${title}</h2><p>${body}</p><div class="row">${btn('Cancel·la','modal.close()')}${btn(label,'modal.close();'+action,'primary')}</div>`;
 if(modal.showModal)modal.showModal();else if(confirm(title+'\n'+body)){modal.close=()=>{};modal.querySelector('.primary').click()}
}
function mount(n,html,top=true){
 screen=n;window.speechSynthesis?.cancel();
 rail.innerHTML=`<div class="brand"><img src="icon.svg" alt=""><span>Ribes <em>GM</em></span></div><nav>${['Inici','Test','Pràctica','Repàs','Progrés'].map((t,i)=>btn(icon(i)+t,'go('+i+')',i===n?'active':'',i===n?'aria-current="page"':'')).join('')}</nav><footer>Guàrdia Municipal<br>Ribes de Freser · 2026<br><br>Aula no oficial</footer>`;
 root.innerHTML=(!persistent?'<p class="alert">Mode temporal. Les dades es perdran quan tanquis la pàgina.</p>':'')+html;
 if(top)scrollTo(0,0);updateClock()
}
function go(n){[home,()=>state.quiz?quiz():setup(),()=>state.work?editor():cases(),review,progress][n]()}
function landscape(){
 let trees='',seed=1;
 for(let i=0;i<86;i++){seed=seed*16807%2147483647;let x=i*9,h=12+seed%42,y=298-0.18*Math.max(0,x-420)+7*Math.cos(x/31);trees+=`<path transform="translate(${x} ${y}) scale(${h/40})" d="M0 -40L-7 -22H-4L-11 -9H-7L-14 3H14L7 -9H11L4 -22H7Z"/>`}
 return `<svg class="land" preserveAspectRatio="xMaxYMax slice" viewBox="0 0 750 320" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#427776"/><stop offset="1" stop-color="#edd18e"/></linearGradient></defs><path fill="url(#sky)" d="M0 0H750V320H0Z"/><circle fill="#ffdb7d" cx="597" cy="94" r="52"/><path fill="#94ada1" d="M0 200L330 98 359 118 417 65 490 138 539 101 603 152 733 63 750 88V320H0"/><path fill="#568482" d="M0 111L267 199 368 137 420 150 509 63 553 115 573 120 612 162 666 131 750 168V320H0"/><path fill="#e1e9d8" d="M456 115L509 63 553 115 532 101 537 115 509 88 488 118 490 100 472 115Z"/><path fill="#27595e" d="M0 168L279 131 392 199 512 151 558 183 672 103 750 156V320H0"/><path fill="#123d43" d="M0 200L310 152 515 249 661 198 750 152V320H0"/><g fill="#0d3036">${trees}<path d="M0 270L420 289 750 232V320H0Z"/></g><path fill="#5b9892" d="M506 245Q613 252 536 269T680 320H571Q450 290 514 272T506 245"/></svg>`
}
const stats=()=>`<div class="stats">${[[count(activeIds.filter(i=>state.seen[i]).length),'Preguntes fetes'],[state.miss.length,'Per repassar'],[state.history.filter(r=>r.caseId!=null).length,'Casos resolts']].map(([n,s])=>`<div class="stat card"><small>${s}</small><b>${n}</b></div>`).join('')}</div>`;
function home(){
 let q=state.quiz,w=state.work;
 mount(0,head('Guàrdia Municipal · Convocatòria 2026 · v3','Ribes de Freser',btn(icon(10)+' Bases','info()'))+
 `<div class="hero">${landscape()}<div class="eyebrow">${q?'Sessió en curs':'Simulacre · Situacions i criteri'}</div><h2>${q?'Continua el test':'Simulacre<br>d’examen'}</h2><p>${q?answered(q)+' de '+q.ids.length+' respostes':'40 preguntes · 60 minuts · Mínim 20/40'}</p>${btn((q?'Reprèn el test':'Comença el simulacre')+icon(5),q?'quiz()':'startExam()','gold')}</div>`+
 section('Entrenament')+ `<div class="grid" style="margin-bottom:16px">${tile(1,'Què faries?','10 situacions de servei · Correcció immediata','quick(false)')}${tile(3,'Coneixes Ribes?','10 preguntes del poble i l’Ajuntament','quick(true)')}</div>`+`<div class="grid">${tile(1,'Test a mida',count(activeIds.length)+' preguntes · 22 temes i català','setup()')}${tile(2,w?'Continua el supòsit':'Supòsits pràctics',w?CASES[w.id].title:CASES.length+' casos · Redacció en català','go(2)')}${tile(3,'Repàs personal',state.miss.length+' pendents · '+state.stars.length+' desades','review()')}${tile(8,'Entrenament oral','Escolta les preguntes i les opcions','setup(true)')}</div>`+
 section('El teu progrés')+stats()+`<p class="sub">${persistent?'Progrés desat en aquest navegador.':'Sessió temporal.'} Simulador independent de l’Ajuntament.</p>`)
}
function info(){
 mount(0,head('Guia de l’aula','Bases i fonts',btn('Torna','home()'))+`<div class="stack"><article class="card"><h2>Dos exercicis de la convocatòria</h2><p>Test de 40 preguntes en una hora. Cada encert suma 1 punt, cada error resta 0,25 i deixar en blanc val 0. Mínim de 20 sobre 40.</p><p>Un o més casos dins d’una hora, amb possible lectura i aclariments. Mínim de 5 sobre 10. Aquí es practica un cas per sessió.</p><a href="https://ssl4.ddgi.cat/bopV1/pdf/2026/199/202619908789.pdf#page=11" target="_blank" rel="noopener">BOP de Girona · 15/10/2026 · Pàgines 11 i 18–19 ↗</a></article>
 <article class="card"><h2>Com s’ha construït el banc</h2><p>${count(activeIds.length)} enunciats agrupats en ${count(new Set(activeIds.map(i=>BANK[i].family)).size)} famílies. Hi ha situacions de servei, conceptes i càlculs amb dades variables. El simulacre inclou els 22 temes, amb sis preguntes del tema 22 i sense demanar números d’article. Les referències legals es poden consultar a la correcció. El repartiment és didàctic.</p><p>Les preguntes són de pràctica. Contrasta sempre la normativa vigent. Quan s’indica el recull municipal de 2025, el contingut es refereix a aquella edició.</p>
 <p><a href="https://ajribesdefreser.cat/seu-electronica/ordenances/">Normativa municipal per anys</a> · <a href="https://ajribesdefreser.cat/media/sites/96/NORMATIVA-MUNICIPAL-2025-versio-1-3_C.pdf#page=208">Recull 2025</a> · <a href="https://ajribesdefreser.cat/municipi/veinats/">Veïnats</a> · <a href="https://www.boe.es/buscar/legislacion.php">BOE</a> · <a href="https://portaljuridic.gencat.cat/">Portal Jurídic</a></p></article>
 <article class="card"><h2>Correcció i privacitat</h2><p>La rúbrica cerca indicis textuals. Pot passar per alt sinònims, negacions i contradiccions. Revisa cada criteri amb el model abans de donar la nota per bona. El corrector local suggereix canvis concrets de llengua i estil, sense garantir una revisió completa.</p><p>Fes servir dades fictícies. El text es desa al navegador. La lectura en veu alta utilitza la veu disponible al dispositiu, que pot requerir connexió.</p></article></div>`)
}
function setup(audio=false,unit=0){
 mount(1,head('Entrenament','Test a mida')+`<div class="stack card">${state.quiz?'<p class="note">Tens un test en curs. '+btn('Continua','quiz()')+'</p>':''}
 <label>Matèria<select id="unit" onchange="poolSize()">${topics.map((t,i)=>`<option value="${i}" ${unit===i?'selected':''}>${i?i===23?'Extra · ':i+' · ':''}${t}</option>`).join('')}</select></label>
 <div class="grid"><label>Nombre de preguntes<select id="length">${[5,10,20,40,60,100,150].map(n=>`<option ${n===20?'selected':''}>${n}</option>`).join('')}</select></label>
 <label>Correcció<select id="mode"><option value="learn">Pregunta a pregunta</option><option value="end">Al final</option></select></label>
 <label>Temps<select id="limit"><option value="0">Sense límit</option><option value="15">15 minuts</option><option value="30">30 minuts</option><option value="60">60 minuts</option><option value="90">90 minuts</option></select></label>
 <label>Selecció<select id="order" onchange="poolSize()"><option value="direct">Situacions i preguntes directes</option><option value="new">Directes sense fer</option><option value="use">Situacions i conceptes</option></select></label></div>
 <label class="row"><input type="checkbox" id="sound" style="width:auto;margin:0" ${audio?'checked':''}> Lectura automàtica en català</label>
 <p id="pool" class="sub"></p>${btn('Inicia el test '+icon(5),'custom()','primary','id="launch"')}</div>`);poolSize()
}
function direct(b){
 return b.form==='Situació'||b.form==='Cas'
}
function pool(){
 let u=+$('unit').value,o=$('order').value;
 return activeIds.filter(i=>{
   let b=BANK[i];
   if(u?b.unit!==u:b.unit===23)return false;

   if(o==='use'&&['Aplicació','Criteri'].includes(b.form))return true;
   return direct(b)&&(o!=='new'||!state.seen[i])
 })
}
function poolSize(){
 let ids=pool(),l=ids.length,m=new Set(ids.map(i=>BANK[i].family)).size;
 $('pool').textContent=l?(m+' preguntes disponibles per tanda, sense repetir el mateix exercici. Si en demanes més, faràs les disponibles. +1 per encert, −0,25 per error.'):'Has completat aquesta selecció. Canvia el filtre per tornar a practicar.';
 $('launch').disabled=!l
}
function ordered(ids){
 let last=state.history.find(r=>r.ids),recent=new Set(last?last.ids:[]);
 const score=i=>!state.seen[i]?0:recent.has(i)?3:state.seen[i]===-1?1:2;
 return shuffle(ids).sort((a,b)=>score(a)-score(b))
}
function selectIds(list,n){
 let a=ordered(list),used=new Set(),ids=[];
 for(let i of a){
  if(ids.length===n)break;
  if(used.has(BANK[i].family))continue;
  used.add(BANK[i].family);ids.push(i)
 }
 
 return shuffle(ids)
}
function quick(local){
 let ids=BANK.map((_,i)=>i).filter(i=>BANK[i].form==='Situació'&&(local?BANK[i].unit===22:BANK[i].unit!==22));
 begin(selectIds(ids,10))
}
function startExam(){
 const ids=[],used=new Set();
 const all=BANK.map((_,i)=>i).filter(i=>direct(BANK[i])&&BANK[i].unit!==23);
 const order=ordered(all);
 function take(u,num){
   const choices=order.filter(i=>BANK[i].unit===u&&!used.has(BANK[i].family));
   const fresh=choices.filter(i=>!state.seen[i]);
   const preferred=choices.filter(i=>BANK[i].form==='Situació');
   const sorted=[...fresh.filter(i=>BANK[i].form==='Situació'),...fresh,...preferred,...choices];
   for(const i of sorted){
    if(!num)break;
    const f=BANK[i].family;if(used.has(f))continue;
    ids.push(i);used.add(f);num--
   }
 }
 for(let u=1;u<=21;u++)take(u,1);
 take(22,6);
 for(let u of shuffle(Array.from({length:21},(_,i)=>i+1)).slice(0,13))take(u,1);
 begin(shuffle(ids),60,false,false,true)
}
function custom(){begin(selectIds(pool(),+$('length').value),+$('limit').value,$('mode').value==='learn',$('sound').checked)}
let pending;
function begin(ids,minutes=0,learn=true,audio=false,exam=false){
 ids=revisedList(ids);
 if(!ids.length)return toast('No hi ha preguntes disponibles.');
 pending=()=>{state.quiz={ids,minutes,learn,audio,exam,at:0,answers:{},marks:[],start:Date.now(),orders:ids.map(()=>shuffle([0,1,2,3]))};save();quiz()};
 if(state.quiz)ask('Vols substituir el test?','Perdràs les respostes de la sessió oberta.','Substitueix','pending()');else pending()
}
const answered=q=>Object.keys(q.answers).length;
const clock=()=>'<time id="clock">'+icon(6)+'</time>';
function updateClock(){
 let t=$('clock'),q=screen===1?state.quiz:screen===2?state.work:null;
 if(!t||!q||!q.minutes||q.done)return;
 let s=Math.max(0,Math.ceil((q.start+q.minutes*60000-Date.now())/1000));
 t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');t.classList.toggle('wrong',s<300);
 if(!s){if(modal.open)modal.close();if(screen===1)finish();else grade();toast('Temps exhaurit. S’ha corregit la sessió.')}
}
setInterval(updateClock,1000);
function toggle(a,i){if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i);save()}
function speak(text){
 const syn=window.speechSynthesis;if(!syn)return toast('Aquest navegador no ofereix lectura de veu.');
 syn.cancel();let u=new SpeechSynthesisUtterance(text);u.lang='ca-ES';u.rate=.95;
 let v=syn.getVoices().find(v=>v.lang.startsWith('ca'));if(v)u.voice=v;
 u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('Comprova la veu catalana del dispositiu.')};syn.speak(u)
}
function readQuestion(){let q=state.quiz,k=q.at,b=BANK[q.ids[k]];speak(b.q+' . '+q.orders[k].map((j,i)=>'Opció '+(i+1)+'. '+b.options[j]).join('. '))}
function feedback(b){return `<div class="note">${esc(b.why)}<p class="sub">${esc(b.source)}</p></div>`}
function quiz(top=true){
 adaptSession(state.quiz);
 let q=state.quiz,k=q.at,id=q.ids[k],b=BANK[id],ans=q.answers[k],locked=q.learn&&ans!=null,n=q.ids.length;
 mount(1,head(q.exam?'Simulacre · 03':'Entrenament','Pregunta '+(k+1)+' de '+n,q.minutes?clock():btn('Configura','setup()'))+
 `<div class="split"><div class="card"><div class="between"><span class="pill">${b.unit} · ${topics[b.unit]}</span><div class="row">
 ${btn(icon(8),'readQuestion()','','aria-label="Escolta"')}${btn(icon(3),'toggle(state.stars,'+id+');quiz(false)',state.stars.includes(id)?'flag':'','aria-label="Desa la pregunta" aria-pressed="'+state.stars.includes(id)+'"')}</div></div>
 ${q.adapted&&k===0?'<p class="note">Hem canviat les preguntes d’articles per preguntes de comprensió. Respon les noves per completar el test.</p>':''}${bar(answered(q),n)}<h2>${esc(b.q)}</h2>
 ${q.orders[k].map((j,i)=>btn(`<b>${'ABCD'[i]}</b><span>${esc(b.options[j])} ${locked&&j===b.correct?'✓':locked&&ans===j?'✕':''}</span>`,'answer('+j+')','choice '+(locked&&j===b.correct?'good':ans===j?locked?'wrong':'chosen':''),'aria-pressed="'+(ans===j)+'" '+(locked?'disabled':''))).join('')}
 ${locked?`<strong>${ans===b.correct?'Correcte · +1':'Incorrecte · −0,25'}</strong>`+feedback(b):''}
 <div class="between">${btn(icon(7)+(q.marks.includes(k)?'Marcada':'Marca'),'toggle(state.quiz.marks,'+k+');quiz(false)',q.marks.includes(k)?'flag':'ghost')}${!locked&&ans!=null?btn('Deixa en blanc','answer(null)','ghost'):''}</div>
 <div class="between">${btn('Anterior','jump('+(k-1)+')','',!k?'disabled':'')}${k<n-1?btn('Següent '+icon(5),'jump('+(k+1)+')','primary'):btn('Finalitza','confirmEnd()','primary')}</div></div>
 <div class="card stack side"><div class="between"><strong>${answered(q)}/${n} fetes</strong><small>${q.marks.length} marcades</small></div>
 <div class="nums">${q.ids.map((i,j)=>btn(j+1,'jump('+j+')',(j===k?'current ':'')+(q.marks.includes(j)?'mark ':'')+(q.answers[j]!=null?q.learn?q.answers[j]===BANK[i].correct?'good':'wrong':'selected':''))).join('')}</div>
 ${btn('Acaba i corregeix','confirmEnd()')}<small>${q.minutes?'El temps continua si surts del test.':'Sense límit de temps.'}</small></div></div>`,top);
 if(top&&q.audio&&state.quiz)readQuestion()
}
function answer(j){let q=state.quiz;if(q.minutes&&Date.now()>=q.start+q.minutes*60000)return finish();if(j==null)delete q.answers[q.at];else q.answers[q.at]=j;save();quiz(false)}
function jump(i){state.quiz.at=i;save();quiz()}
function confirmEnd(){let q=state.quiz;ask('Vols acabar el test?',(q.ids.length-answered(q))+' en blanc i '+q.marks.length+' marcades. Les respostes en blanc no resten.','Corregeix','finish()')}
function remember(r){state.history.unshift(r);state.history.length=Math.min(100,state.history.length);save()}
function finish(){
 let q=state.quiz,h=0,f=0;
 q.ids.forEach((id,j)=>{let a=q.answers[j],ok=a===BANK[id].correct;
 if(ok)h++;else if(a!=null)f++;
 state.seen[id]=ok?1:-1;if(ok)state.miss=state.miss.filter(i=>i!==id);else if(!state.miss.includes(id))state.miss.push(id)});
 state.quiz=null;remember({...q,date:Date.now(),h,f,score:Math.max(0,h-f*.25)});result(0)
}
function result(idx,filter=false){
 const r=state.history[idx],n=r.ids.length,failed=r.ids.filter((id,j)=>r.answers[j]!==BANK[id].correct);
 mount(4,head(r.exam?'Simulacre · '+(r.score>=20?'Apte':'No apte'):'Test · Resultat',fmt(r.score)+' / '+n,btn('Progrés','progress()'))+
 `<div class="card"><h2>${r.h} encerts · ${r.f} errors · ${n-r.h-r.f} en blanc</h2>${bar(r.score,n)}
 <p>${r.h} − ${r.f} × 0,25 = ${fmt(r.h-r.f*.25)} punts · Nota ${fmt(r.score*10/n)}/10</p><div class="row">${failed.length?btn('Practica els pendents','retry('+idx+')','primary'):''}${btn('Nou test','setup()')}</div></div>
 <div class="section between"><h2>Correcció</h2>${failed.length?btn(filter?'Mostra-ho tot':'Només pendents','result('+idx+','+!filter+')'):''}</div><div class="stack">${r.ids.map((id,j)=>{
 let b=BANK[id],a=r.answers[j],ok=a===b.correct;if(filter&&ok)return '';
 return `<article class="card"><small>${j+1} · ${ok?'✓ Encert':a==null?'En blanc':'✕ Error'}</small><h3>${esc(b.q)}</h3>${!ok&&a!=null?'<p class="alert">'+esc(b.options[a])+'</p>':''}<p><b>✓ ${esc(b.options[b.correct])}</b></p>${feedback(b)}${btn(state.stars.includes(revised(id))?'Treu de desades':'Desa','toggle(state.stars,'+revised(id)+');this.textContent=state.stars.includes('+revised(id)+')?\'Treu de desades\':\'Desa\'','ghost')}</article>`
 }).join('')}</div>`)
}
function retry(idx){let r=state.history[idx];begin(r.ids.filter((id,j)=>r.answers[j]!==BANK[id].correct))}

function cases(topic=''){
 mount(2,head('Prova 04 · 60 minuts','Supòsits pràctics',btn('Cas aleatori','openCase(pickCase())','primary'))+
 `<div class="card stack">${state.work?btn('Torna al cas obert','editor()'):''}<label>Àmbit<select id="cat" onchange="cases(this.value)"><option value="">Tots els àmbits</option>${[...new Set(CASES.map(c=>c.topic))].map(t=>`<option ${t===topic?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
 <div class="row"><label class="row"><input type="checkbox" id="timed" style="width:auto;margin:0"> Simula la prova amb cronòmetre</label></div><p class="sub">Escriu en català. Rebràs una rúbrica amb indicis detectats, correccions lingüístiques, un model i una pregunta oral. Fes servir només dades fictícies.</p></div>
 <div class="section grid">${CASES.map((c,i)=>!topic||c.topic===topic?tile(2,c.title,(state.history.some(r=>r.caseId===i)?'✓ ':'')+(i+1)+' · '+c.topic,'openCase('+i+')'):'').join('')}</div>`)
}
function pickCase(){let l=CASES.map((_,i)=>i).filter(i=>!$('cat').value||CASES[i].topic===$('cat').value);return shuffle(l).sort((a,b)=>+state.history.some(r=>r.caseId===a)-(+state.history.some(r=>r.caseId===b)))[0]}
function openCase(id){
 let m=$('timed').checked?60:0;
 if(state.work&&!state.work.done&&state.work.text.trim())ask('Vols canviar de cas?','Es perdrà l’esborrany actual.','Canvia','newCase('+id+','+m+')');
 else newCase(id,m)
}
function newCase(id,minutes=0,text=''){state.work={id,minutes,start:Date.now(),text};save();editor()}
function words(t){return t.trim()?t.trim().split(/\s+/).length:0}
function inputDraft(){let w=state.work;if(w.minutes&&Date.now()>=w.start+60000*w.minutes)return grade();w.text=$('draft').value;$('words').textContent=words(w.text)+' paraules';$('issues').innerHTML='';save()}
let suggestions=[];
function checkLang(){
 let w=state.work; suggestions=grammar(w.text);
 $('issues').innerHTML=`<div class="note"><b>${suggestions.length} suggeriments</b><p class="sub">Revisió local limitada. Valora cada canvi en context.</p></div>`+
 suggestions.map((s,i)=>`<div class="card"><p>…${esc(w.text.slice(Math.max(0,s.start-26),s.start))}<del>${esc(w.text.slice(s.start,s.end))||'∅'}</del> <ins>${esc(s.replacement)||'∅'}</ins>${esc(w.text.slice(s.end,s.end+26))}…</p><p class="sub">${esc(s.message)}</p>${!w.done?btn('Aplica el canvi','applyFix('+i+')'):''}</div>`).join('')
}
function applyFix(i){
 let s=suggestions[i],w=state.work;if(w.done)return;
 w.undo=w.text;$('draft').value=w.text.slice(0,s.start)+s.replacement+w.text.slice(s.end);inputDraft();checkLang();$('undo').style.display=''
}
function undoFix(){let w=state.work;if(w.undo==null)return;$('draft').value=w.undo;delete w.undo;inputDraft();checkLang();$('undo').style.display='none'}
function editor(top=true){
 let w=state.work,c=CASES[w.id];
 mount(2,head('Cas '+(w.id+1)+' · '+esc(c.topic),esc(c.title),w.minutes&&!w.done?clock():btn('Altres casos','cases()'))+
 `<div class="grid"><article class="card"><h2>Situació</h2><p>${esc(c.scenario)}</p><div class="note">${esc(c.task)}</div>
 ${btn(icon(8)+' Escolta el cas','readCase()','ghost')}${w.done?`<h3>Defensa oral</h3><p>${esc(c.oral)}</p>${btn('Escolta el teu escrit','speak(state.work.text)')}`:'<p class="sub">Ordena els fets, les prioritats, les comunicacions i el seguiment. Evita dades personals reals.</p>'}</article>
 <article class="card"><div class="between"><h2>El teu escrit</h2><small id="words">${words(w.text)} paraules</small></div>
 ${w.done?`<p class="paper">${esc(w.text)||'En blanc'}</p>`:`<textarea id="draft" lang="ca" aria-label="Resposta en català" spellcheck="true" placeholder="A les … h, durant el servei…" oninput="inputDraft()">${esc(w.text)}</textarea><div class="row">${!w.minutes?btn('Revisa el català','checkLang()')+btn('Desfés','undoFix()','ghost','id="undo" style="'+(w.undo==null?'display:none':'')+'"'):''}${btn('Lliura i corregeix','submitCase()','primary')}</div><p class="sub">${w.minutes?'La revisió estarà disponible en lliurar. El temps continua si surts.':'L’esborrany es conserva en aquest navegador.'}</p>`}
 <div id="issues"></div></article></div>${w.done?rubric(w,c):''}`,top);
 if(w.done)checkLang()
}
function readCase(){let c=CASES[state.work.id];speak(c.scenario+'. '+c.task)}
function submitCase(){if(!state.work.text.trim())return toast('Escriu primer la resposta.');ask('Lliures el supòsit?','Podràs revisar-lo i preparar una altra versió.','Corregeix','grade()')}
function grade(){
 let w=state.work,c=CASES[w.id];if(w.done)return;
 w.done=true;w.auto=c.criteria.map(r=>r.check(w.text));w.checks=w.auto.slice();w.date=Date.now();delete w.undo;
 remember({caseId:w.id,text:w.text,checks:w.checks,auto:w.auto,date:w.date,score:mark(w)});editor();$('rubric')?.scrollIntoView()
}
function mark(w){return 10*w.checks.filter(Boolean).length/w.checks.length}
function adjust(i){
 let w=state.work;w.checks[i]=!w.checks[i];let r=state.history.find(r=>r.date===w.date&&r.caseId===w.id);if(r){r.checks=w.checks;r.score=mark(w)}save();$('rubric').outerHTML=rubric(w,CASES[w.id])
}
function rubric(w,c){
 return `<article id="rubric" class="card section"><div class="between"><h2>Rúbrica orientativa</h2><span class="pill">${fmt(mark(w))} / 10</span></div>${bar(mark(w),10)}
 <p>La cerca de patrons ha detectat ${w.auto.filter(Boolean).length} de ${w.auto.length} criteris. Compara’ls amb el model i ajusta’ls. Tots pesen igual en aquest exercici. Els suggeriments de català no resten punts.</p>
 ${c.criteria.map((r,i)=>`<div class="note"><div class="between"><b>${esc(r.label)}</b>${btn(w.checks[i]?'✓ Assolit':'Pendent','adjust('+i+')',w.checks[i]?'good':'flag','aria-pressed="'+w.checks[i]+'"')}</div>${esc(r.tip)}<br><small>${w.auto[i]?'Indici detectat':'Sense indici automàtic'}${w.auto[i]!==w.checks[i]?' · Ajust manual':''}</small></div>`).join('')}
 <h3>Resposta model</h3><p class="paper">${esc(c.model)}</p><p class="sub">${esc(c.source)}</p><div class="row">${btn('Millora l’escrit','newCase(state.work.id,0,state.work.text)','primary')}${btn('Un altre cas','cases()')}${btn('Imprimeix','window.print()')}</div></article>`
}
function review(){
 mount(3,head('Memòria activa','Repàs personal')+`<div class="grid">${tile(1,'Errors i blancs',state.miss.length+' preguntes','reviewList(false)')}${tile(3,'Desades',state.stars.length+' preguntes','reviewList(true)')}</div>`+section('Entrena per tema')+topicList())
}
function reviewList(star){
 const ids=star?state.stars:state.miss;
 mount(3,head('Repàs',star?'Desades':'Errors i blancs',btn('Torna','review()'))+(!ids.length?'<p class="note">Encara no hi ha preguntes en aquest grup.</p>':btn('Practica’n fins a 40','begin(shuffle(state.'+(star?'stars':'miss')+').slice(0,40))','primary')+`<div class="section card">${ids.map(i=>`<details><summary>${esc(BANK[i].q)}</summary><p>${esc(BANK[i].options[BANK[i].correct])}</p>${feedback(BANK[i])}${star?btn('Treu de desades','toggle(state.stars,'+i+');reviewList(true)'):''}</details>`).join('')}</div>`))
}
function topicList(){
 return `<div class="grid">${topics.slice(1).map((t,j)=>{let u=j+1,ids=activeIds.filter(i=>BANK[i].unit===u),total=ids.length,seen=ids.filter(i=>state.seen[i]).length,good=ids.filter(i=>state.seen[i]===1).length;
 return `<article class="card"><small>${u===23?'Extra':'Tema '+u} · ${total} preguntes</small><h3>${t}</h3>${bar(seen,total)}<div class="between"><small>${seen} fetes · ${good} bé</small>${btn('Practica','setup(false,'+u+')','ghost')}</div></article>`}).join('')}</div>`
}
function progress(){
 mount(4,head('Últimes 100 sessions','Progrés',btn('Guia','info()'))+stats()+section('Historial')+
 `<div class="stack">${state.history.map((r,i)=>tile(r.caseId!=null?2:1, (r.caseId!=null?CASES[r.caseId].title:r.exam?'Simulacre':'Test')+' · '+fmt(r.score)+'/'+(r.ids?.length||10),new Date(r.date).toLocaleString('ca-ES'),r.caseId!=null?'loadCase('+i+')':'result('+i+')')).join('')||'<p class="note">Acaba un test o lliura un supòsit per veure’n el resultat aquí.</p>'}</div>
 <div class="section between">${btn('Exporta resultats CSV','exportCSV()')}${btn('Esborra les dades','resetAsk()','ghost')}</div>`+section('Cobertura del temari')+topicList())
}
function loadCase(i){if(state.work&&!state.work.done&&state.work.text)return ask('Obrir la correcció?','Substituiràs l’esborrany actual.','Obre','pastCase('+i+')');pastCase(i)}
function pastCase(i){let r=state.history[i];state.work={...r,id:r.caseId,done:true};save();editor()}
function resetAsk(){ask('Esborra tot el progrés?','Això eliminarà tests, esborranys, favorits i historial d’aquest navegador.','Esborra','resetAll()')}
function resetAll(){state=blank();save();home()}
function exportCSV(){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeffData;Tipus;Punts;Màxim\n'+state.history.map(r=>[new Date(r.date).toISOString(),r.caseId!=null?'Supòsit '+(r.caseId+1):r.exam?'Simulacre':'Test',fmt(r.score),r.ids?.length||10].join(';')).join('\n')],{type:'text/csv'}));a.download='RibesGM.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||modal.open||!$('root').querySelector('.choice'))return;
 let q=state.quiz;if(!q)return;let j='abcd'.indexOf(e.key.toLowerCase());if(j>=0&&!e.repeat&&(!q.learn||q.answers[q.at]==null))answer(q.orders[q.at][j]);
 if(e.key==='ArrowRight'&&q.at<q.ids.length-1)jump(q.at+1);if(e.key==='ArrowLeft'&&q.at>0)jump(q.at-1)
});
home();
if(location.protocol==='https:'&&navigator.serviceWorker?.controller){
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!modal.open)location.reload()},{once:true})
}
if(location.protocol==='https:'&&'serviceWorker' in navigator&&document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register('./sw.js').catch(()=>toast('No s’ha activat el mode fora de línia.'));

