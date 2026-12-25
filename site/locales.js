'use strict';
// Caption equivalents use the same cue IDs as the soundtrack.
const translations={
 "desk": {
  "de": "Zwei Zeichnungen desselben Inverters. Eine ist so klein wie eine Postkarte, die andere füllt den Tisch.",
  "es": "Dos dibujos del mismo inversor. Uno cabe en una postal y el otro ocupa toda la mesa.",
  "fr": "Deux plans du même inverseur. L’un tient sur une carte postale, l’autre couvre la table.",
  "ja": "同じインバータの図が2枚。片方ははがき大、もう片方は机いっぱいです。",
  "ko": "같은 인버터를 그린 두 장의 도면입니다. 하나는 엽서만 하고 다른 하나는 책상을 가득 채웁니다."
 },
 "trace": {
  "de": "Folge dem verzweigten Draht zu zwei Transistoren. Wie viele Netze sind das?",
  "es": "Sigue el cable que se bifurca hacia dos transistores. ¿Cuántas redes has recorrido?",
  "fr": "Suis le fil qui se divise vers deux transistors. Combien de nets as-tu parcourus ?",
  "ja": "入力線は枝分かれして2つのトランジスタに届きます。ネットはいくつですか？",
  "ko": "입력선이 두 트랜지스터로 갈라집니다. 몇 개의 네트를 지났을까요?"
 },
 "same": {
  "de": "Nur eins. Auch gerade gezogen verbindet es dieselben zwei Pins.",
  "es": "Solo una. Al enderezar el cable, los dos pines siguen conectados.",
  "fr": "Un seul. Même en tendant le fil, on rejoint les deux mêmes broches.",
  "ja": "1つです。線を伸ばしてもつながるピンは同じです。",
  "ko": "하나입니다. 선을 펴도 연결된 두 핀은 같습니다."
 },
 "scope": {
  "de": "Für LVS brauchen wir eine Referenz. Wir beginnen mit dem Schaltplan, das Layout folgt später.",
  "es": "LVS necesita una referencia. Partimos del esquema y dejamos el diseño físico para después.",
  "fr": "Pour le LVS, établissons la référence avec le schéma. Le dessin physique viendra ensuite.",
  "ja": "LVSの基準を回路図から作ります。レイアウトは後で調べます。",
  "ko": "LVS의 기준을 회로도에서 만듭니다. 레이아웃은 나중에 살펴봅니다."
 },
 "pair": {
  "de": "Oben liegt der PMOS. Beachte den kleinen Kreis am Gate.",
  "es": "Arriba está el PMOS. Fíjate en el círculo de su puerta.",
  "fr": "Le PMOS est en haut. Repère le petit cercle sur sa grille.",
  "ja": "上はPMOSです。ゲートの小さな丸に注目してください。",
  "ko": "위쪽 PMOS의 게이트에 작은 원이 있습니다."
 },
 "ids": {
  "de": "Oben mp1, unten mn1. Jedes Bauteil braucht einen eigenen Knoten.",
  "es": "Arriba está mp1 y abajo mn1. Cada dispositivo necesita su propio nodo.",
  "fr": "En haut, mp1. En bas, mn1. Chaque composant a son propre sommet.",
  "ja": "上がmp1、下がmn1です。素子ごとに別のノードを用意します。",
  "ko": "위는 mp1, 아래는 mn1입니다. 소자마다 별도 노드가 필요합니다."
 },
 "pins": {
  "de": "Drei Pins pro Transistor. G steht für Gate, D für Drain, S für Source.",
  "es": "Cada transistor tiene tres pines. G es puerta, D drenador y S fuente.",
  "fr": "Trois broches par transistor. G désigne la grille, D le drain, S la source.",
  "ja": "各素子に3端子あります。Gはゲート、Dはドレイン、Sはソースです。",
  "ko": "각 소자에 핀이 세 개입니다. G는 게이트, D는 드레인, S는 소스입니다."
 },
 "model": {
  "de": "Die Source liegt einmal oben und einmal unten. Lies die Pinbezeichnungen.",
  "es": "La fuente está arriba en uno y abajo en el otro. Lee las etiquetas.",
  "fr": "La source est en haut pour l’un, en bas pour l’autre. Lis les étiquettes.",
  "ja": "ソースは一方で上、もう一方で下です。端子名を確認しましょう。",
  "ko": "소스가 한쪽은 위, 다른 쪽은 아래입니다. 핀 이름을 확인하세요."
 },
 "input": {
  "de": "Von Eingang a aus gehören beide Zweige zum selben Draht.",
  "es": "Desde la entrada a, las dos ramas forman un solo conductor.",
  "fr": "Depuis l’entrée a, les deux branches appartiennent au même fil.",
  "ja": "入力aから分かれる2本の枝は同じ導線です。",
  "ko": "입력 a에서 나뉜 두 가지는 하나의 도선입니다."
 },
 "hunt": {
  "de": "Wähle die beiden Pins, die a erreicht. Halte am Gate an.",
  "es": "Selecciona los dos pines a los que llega a. Detente en la puerta.",
  "fr": "Sélectionne les deux broches reliées à a. Arrête-toi à la grille.",
  "ja": "aからたどれる2端子を選びます。ゲートで止まってください。",
  "ko": "a와 이어진 두 핀을 고르세요. 게이트에서 멈추세요."
 },
 "fans": {
  "de": "Beide Gates teilen a. Drei Linien, aber nur ein Netzname.",
  "es": "Las dos puertas comparten a. Tres segmentos y un solo nombre de red.",
  "fr": "Les deux grilles partagent a. Trois segments, un seul nom de net.",
  "ja": "両ゲートがaを共有します。線分は3つでもネット名は1つです。",
  "ko": "두 게이트가 a를 공유합니다. 선분은 셋이어도 네트 이름은 하나입니다."
 },
 "out": {
  "de": "Folge y zurück. Die beiden Drains bilden dort das zweite Netz.",
  "es": "Sigue y hacia atrás. Los drenadores forman la segunda red.",
  "fr": "Remonte depuis y. Les deux drains forment le second net.",
  "ja": "出力yから戻ると、2つのドレインが第2のネットに合流します。",
  "ko": "출력 y에서 거슬러 가면 두 드레인이 두 번째 네트에서 만납니다."
 },
 "rails": {
  "de": "Ohne die Versorgung fehlen zwei wichtige Verbindungen.",
  "es": "Sin alimentación faltarían dos conexiones importantes.",
  "fr": "Sans l’alimentation, il manquerait deux connexions importantes.",
  "ja": "電源を外すと大切な接続が2本抜けます。",
  "ko": "전원을 빼면 중요한 연결 두 개가 빠집니다."
 },
 "supply": {
  "de": "Wähle jede Source und dann ihr Versorgungsnetz. Nutze den Schaltplan links.",
  "es": "Selecciona cada fuente y luego su alimentación. Consulta el esquema de la izquierda.",
  "fr": "Sélectionne chaque source puis son alimentation à l’aide du schéma de gauche.",
  "ja": "左の図を参考に、各ソースと対応する電源ネットを順に選びます。",
  "ko": "왼쪽 회로도를 보고 각 소스와 해당 전원 네트를 차례로 선택하세요."
 },
 "four": {
  "de": "PMOS an VDD, NMOS an VSS. Mit Ein- und Ausgang sind es vier Netze.",
  "es": "PMOS a VDD y NMOS a VSS. Con entrada y salida son cuatro redes.",
  "fr": "PMOS sur VDD et NMOS sur VSS. Avec l’entrée et la sortie, cela donne quatre nets.",
  "ja": "PMOSはVDD、NMOSはVSSです。入出力と合わせて4ネットです。",
  "ko": "PMOS는 VDD, NMOS는 VSS입니다. 입출력을 더하면 네트가 네 개입니다."
 },
 "union": {
  "de": "Sammle Port- und Netznamen in einer Menge. Gleiche Namen kommen nur einmal vor.",
  "es": "Reúne en un conjunto los puertos y las redes de los pines para eliminar duplicados.",
  "fr": "Réunis les noms de ports et de nets dans un ensemble pour éliminer les doublons.",
  "ja": "ポート名とピンのネット名を集合に入れ、重複を除きます。",
  "ko": "포트와 핀의 네트 이름을 집합에 넣어 중복을 없앱니다."
 },
 "lift": {
  "de": "Hebe beide Bauteile heraus. Schiebe die vier Netze nach rechts, die Pins bleiben verbunden.",
  "es": "Separa los dos dispositivos. Desplaza las cuatro redes a la derecha sin perder los pines.",
  "fr": "Détache les deux composants. Déplace les quatre nets à droite en conservant les liaisons.",
  "ja": "2つの素子を取り出し、4ネットを右へ移します。端子の接続は維持します。",
  "ko": "두 소자를 꺼내고 네 네트를 오른쪽으로 옮깁니다. 핀 연결은 유지합니다."
 },
 "bipart": {
  "de": "Ein bipartiter Graph. Jede Kante verbindet ein Bauteil mit einem Netz.",
  "es": "Es un grafo bipartito. Cada arista une un dispositivo con una red.",
  "fr": "C’est un graphe biparti. Chaque arête relie un composant à un net.",
  "ja": "これが二部グラフです。各辺は素子とネットを結びます。",
  "ko": "이분 그래프입니다. 각 간선은 소자와 네트를 잇습니다."
 },
 "edge": {
  "de": "Eine Kante hat drei Angaben. Bauteil mn1, Pin G, Netz a.",
  "es": "Tres campos por arista. Dispositivo mn1, pin G, red a.",
  "fr": "Trois champs par arête. Composant mn1, broche G, net a.",
  "ja": "辺の3項目は素子mn1、端子G、ネットaです。",
  "ko": "간선의 세 항목은 소자 mn1, 핀 G, 네트 a입니다."
 },
 "triple": {
  "de": "Bei mn1 führt D zu y und S zu VSS. Drei Kanten für einen Transistor.",
  "es": "En mn1, D va a y y S a VSS. Un transistor aporta tres aristas.",
  "fr": "Sur mn1, D rejoint y et S rejoint VSS. Un transistor donne trois arêtes.",
  "ja": "mn1のDはy、SはVSSへ。1素子から3本の辺ができます。",
  "ko": "mn1의 D는 y에, S는 VSS에 연결됩니다. 소자 하나에 간선 세 개입니다."
 },
 "wire": {
  "de": "Verbinde beide Drains. Kann derselbe Ausgang zwei Kanten aufnehmen?",
  "es": "Conecta ambos drenadores. ¿Puede una salida recibir dos aristas?",
  "fr": "Relie les deux drains. La même sortie peut-elle recevoir deux arêtes ?",
  "ja": "2つのドレインをつないでください。同じ出力に2本の辺を結べますか？",
  "ko": "두 드레인을 연결하세요. 한 출력에 간선 둘이 모일 수 있을까요?"
 },
 "six": {
  "de": "Ja. Beide führen zu y. Zwei Bauteile mit je drei Pins ergeben sechs Kanten.",
  "es": "Sí, ambos van a y. Dos dispositivos de tres pines dan seis aristas.",
  "fr": "Oui, tous deux rejoignent y. Deux composants à trois broches donnent six arêtes.",
  "ja": "はい。両方ともyにつながります。2素子×3端子で6辺です。",
  "ko": "둘 다 y에 연결됩니다. 소자 둘에 핀이 셋씩이니 간선은 여섯입니다."
 },
 "file": {
  "de": "Öffne den Schaltplanteil der Datei. Das Layout bleibt zunächst ausgeblendet.",
  "es": "Abre la sección del esquema en el archivo. Aparta por ahora el diseño físico.",
  "fr": "Ouvre la partie schéma du fichier. Laisse le dessin physique de côté.",
  "ja": "ファイルの回路図部分を開き、レイアウトは一旦閉じます。",
  "ko": "파일에서 회로도 부분만 열고 레이아웃은 잠시 접어 둡니다."
 },
 "walk": {
  "de": "Lies ID und Typ. Erzeuge für jeden Pin eine beschriftete Kante.",
  "es": "Lee el identificador y el tipo. Crea una arista etiquetada por cada pin.",
  "fr": "Lis l’identifiant et le type. Crée une arête étiquetée par broche.",
  "ja": "素子名と種類を読み、端子ごとにラベル付きの辺を作ります。",
  "ko": "소자 ID와 유형을 읽고 핀마다 이름표가 있는 간선을 만듭니다."
 },
 "dedup": {
  "de": "a existiert schon. Verwende den Knoten erneut und füge die neue Gate-Kante hinzu.",
  "es": "La red a ya existe. Reutiliza su nodo y añade la nueva arista de puerta.",
  "fr": "Le net a existe déjà. Réutilise le sommet et ajoute l’arête de grille.",
  "ja": "aのノードを再利用し、新しいゲートの辺を追加します。",
  "ko": "기존 a 노드는 재사용하고 새 게이트 간선은 추가합니다."
 },
 "count": {
  "de": "Von den Netzen aus gezählt ergeben zwei Gates, zwei Drains und zwei Versorgungspins sechs Kanten.",
  "es": "Cuenta desde las redes. Dos puertas, dos drenadores y dos alimentaciones suman seis aristas.",
  "fr": "Côté nets, deux grilles, deux drains et deux alimentations donnent six arêtes.",
  "ja": "ネット側から数えるとゲート2本、ドレイン2本、電源と接地が各1本で計6辺です。",
  "ko": "네트에서 세어도 게이트 둘, 드레인 둘, 전원과 접지 하나씩으로 여섯입니다."
 },
 "redraw": {
  "de": "Ich verschiebe die Bauteile und leite y um. Beobachte die Liste rechts.",
  "es": "Separo los dispositivos y desvío y. Observa la lista de la derecha.",
  "fr": "J’écarte les composants et dévie la sortie y. Observe la liste à droite.",
  "ja": "素子を離し出力線を迂回させます。右の一覧に注目してください。",
  "ko": "소자를 벌리고 출력을 우회시킵니다. 오른쪽 목록을 보세요."
 },
 "invariant": {
  "de": "Keine Zeile ändert sich. Länge, Biegung und Anordnung erhalten die Pinverbindungen.",
  "es": "Ninguna fila cambia. Las curvas, la longitud y el orden del dibujo conservan las conexiones.",
  "fr": "Aucune ligne ne change. Les coudes, la longueur et la disposition préservent les liaisons.",
  "ja": "曲げても延ばしても配置を変えても、接続表は変わりません。",
  "ko": "선을 구부리거나 늘리고 위치를 바꿔도 연결표는 그대로입니다."
 },
 "degree": {
  "de": "Der Grad zählt die Kanten am Knoten. Beide Signalnetze haben Grad zwei.",
  "es": "El grado cuenta las aristas de un nodo. Las dos señales tienen grado dos.",
  "fr": "Le degré compte les arêtes incidentes. Chaque signal est de degré deux.",
  "ja": "ノードに接する辺の本数が次数です。2つの信号ネットはどちらも次数2です。",
  "ko": "노드에 닿는 간선 수가 차수입니다. 두 신호 네트 모두 차수가 2입니다."
 },
 "swap": {
  "de": "Ich vertausche Gate und Drain unten. Die Summen stimmen. Würdest du freigeben?",
  "es": "Intercambio puerta y drenador abajo. Los totales coinciden. ¿Lo aprobarías?",
  "fr": "J’inverse grille et drain en bas. Les totaux sont justes. Validerais-tu ?",
  "ja": "下のゲートとドレインを入れ替えます。合計は同じです。承認しますか？",
  "ko": "아래쪽 게이트와 드레인을 바꿨습니다. 합계는 같습니다. 승인할까요?"
 },
 "repair": {
  "de": "Prüfe den unteren Transistor anhand der Referenz. Repariere zwei Verbindungen.",
  "es": "Compara el transistor inferior con la referencia y corrige dos conexiones.",
  "fr": "Compare le transistor du bas à la référence et corrige deux liaisons.",
  "ja": "基準と比べて下側の素子の接続を2か所直します。",
  "ko": "기준과 비교하여 아래 소자의 연결 두 곳을 고치세요."
 },
 "diff": {
  "de": "G gehört an a und D an y. Die Pinbezeichnungen entscheiden.",
  "es": "G va a la entrada a y D a la salida y. Las etiquetas distinguen los grafos.",
  "fr": "G rejoint a et D rejoint y. Les étiquettes des broches font la différence.",
  "ja": "Gはa、Dはyへ。違いを見抜く鍵は端子名です。",
  "ko": "G는 a에, D는 y에 연결합니다. 차이는 핀 이름에서 드러납니다."
 },
 "parallel": {
  "de": "Zwei Pins desselben Bauteils können am selben Netz liegen. Beide Einträge bleiben nötig.",
  "es": "Dos pines de un dispositivo pueden compartir red. Conserva los dos registros.",
  "fr": "Deux broches du même composant peuvent partager un net. Garde les deux arêtes.",
  "ja": "同じ素子の2端子が1ネットを共有する場合も、両方の記録が必要です。",
  "ko": "한 소자의 두 핀이 네트를 공유해도 기록은 두 개가 필요합니다."
 },
 "limits": {
  "de": "Das Modell hat drei Pins. Andere Modelle enthalten auch den Bulk. Lies alle vorhandenen Pins.",
  "es": "Aquí hay tres pines. Otros modelos incluyen el cuerpo. Lee todos los pines presentes.",
  "fr": "Ici, on compte trois broches. D’autres modèles incluent le substrat. Lis toutes les broches.",
  "ja": "ここは3端子ですが、基板端子を含むモデルもあります。実データに従います。",
  "ko": "여기서는 핀이 셋이지만 벌크 단자도 있을 수 있습니다. 실제 목록을 따르세요."
 },
 "audit": {
  "de": "Dokumentiere die Typen, vier Netze und alle sechs Pinverbindungen.",
  "es": "Registra los tipos, las cuatro redes y las seis conexiones de pines.",
  "fr": "Note les types, les quatre nets et les six liaisons de broches.",
  "ja": "素子の種類、4ネット、6端子の記録を残します。",
  "ko": "소자 유형과 네 네트, 여섯 핀 연결을 기록합니다."
 },
 "gold": {
  "de": "Zwei Bauteile, vier Netze, sechs Kanten. Folge der oberen Source zurück zum Schaltplan.",
  "es": "Dos dispositivos, cuatro redes y seis aristas. Rastrea la fuente superior en el esquema.",
  "fr": "Deux composants, quatre nets, six arêtes. Retrouve la source du haut sur le schéma.",
  "ja": "2素子、4ネット、6辺。上のソースを回路図までたどります。",
  "ko": "소자 2개, 네트 4개, 간선 6개입니다. 위쪽 소스를 회로도까지 추적합니다."
 },
 "conclude": {
  "de": "Die Referenz steht. Im Labor verbirgt sich ein Fehler in scheinbar gewöhnlichen Pins.",
  "es": "La referencia está lista. En el laboratorio hay un fallo oculto entre pines corrientes.",
  "fr": "La référence est prête. Au labo, une erreur se cache parmi des broches ordinaires.",
  "ja": "基準図ができました。実験室では何気ない端子の中に隠れた誤りを探します。",
  "ko": "기준도가 완성됐습니다. 실험실에서는 평범한 핀 속에 숨은 오류를 찾습니다."
 },
 "qgate": {
  "de": "Folge beiden Eingangszweigen. Markiere die zwei Pins am Ende.",
  "es": "Sigue las dos ramas de entrada y marca los pines de sus extremos.",
  "fr": "Suis les deux branches de l’entrée et touche leurs broches finales.",
  "ja": "入力の分岐をたどり、両端のピンを選んでください。",
  "ko": "입력의 두 갈래를 따라 끝에 있는 핀 두 개를 고르세요."
 },
 "qrail": {
  "de": "Lies die Beschriftung und verbinde jede Source mit ihrer Versorgung.",
  "es": "Lee las etiquetas y conecta cada fuente a su alimentación.",
  "fr": "Lis les étiquettes et relie chaque source à son alimentation.",
  "ja": "ラベルを見て、各ソースを対応する電源に接続します。",
  "ko": "표시를 보고 각 소스를 해당 전원에 연결하세요."
 },
 "qdrain": {
  "de": "Verbinde beide Drains nacheinander mit den Netzen rechts.",
  "es": "Conecta los dos drenadores a las redes de la derecha, uno a uno.",
  "fr": "Relie les deux drains aux réseaux de droite, un par un.",
  "ja": "2つのドレインを順に右のネットに接続します。",
  "ko": "두 드레인을 오른쪽 네트에 하나씩 연결하세요."
 },
 "qfix": {
  "de": "Prüfe am unteren Transistor Gate und Drain anhand der Vorlage.",
  "es": "Corrige la puerta y el drenador del transistor inferior según el plano.",
  "fr": "Corrige la grille et le drain du transistor du bas selon le plan.",
  "ja": "基準図を見て下側のゲートとドレインをつなぎ直します。",
  "ko": "기준도에 맞춰 아래 소자의 게이트와 드레인을 다시 연결하세요."
 },
 "qreport": {
  "de": "Baue alle sechs Kanten auf. Öffne den Bericht und prüfe einen Pin.",
  "es": "Reconstruye las seis aristas y verifica un pin en el informe.",
  "fr": "Rétablis les six arêtes et vérifie une broche dans le rapport.",
  "ja": "6本の辺を復元し、報告書でピンを1本検証してください。",
  "ko": "여섯 간선을 복원하고 보고서에서 핀 하나를 확인하세요."
 },
 "gateok": {
  "de": "Richtig. Ein Eingang, zwei Gates. Die Verzweigung erzeugt kein neues Netz.",
  "es": "Bien. Una entrada y dos puertas. La bifurcación no crea otra red.",
  "fr": "Exact. Une entrée, deux grilles. La branche ne crée aucun réseau.",
  "ja": "正解です。入力は1ネット、ゲートは2つ。分岐でネットは増えません。",
  "ko": "맞아요. 입력 네트 하나에 게이트 둘입니다. 분기해도 네트 수는 같아요."
 },
 "railok": {
  "de": "Gut. Versorgung und Masse stehen beide in der Vorlage.",
  "es": "Bien. La referencia incluye alimentación y tierra.",
  "fr": "Bien. Le plan inclut l’alimentation et la masse.",
  "ja": "電源と接地がそろいました。どちらも基準図に必要です。",
  "ko": "좋아요. 기준도에 필요한 전원과 접지가 모두 연결됐어요."
 },
 "drainok": {
  "de": "Zwei verschiedene Kanten teilen denselben Ausgangsknoten.",
  "es": "Dos aristas distintas comparten el nodo de salida.",
  "fr": "Deux arêtes distinctes partagent le nœud de sortie.",
  "ja": "別々の辺が同じ出力ノードに集まりました。",
  "ko": "서로 다른 두 간선이 출력 노드 하나를 공유합니다."
 },
 "fixok": {
  "de": "Jetzt stimmt jeder Pin. Die Anzahl hat sich nie geändert.",
  "es": "Ahora coincide cada pin. La cuenta nunca cambió.",
  "fr": "Chaque broche correspond. Le total n’a jamais changé.",
  "ja": "合計は変わらず、今度は各ピンも一致しました。",
  "ko": "이제 핀마다 일치합니다. 총수는 그대로였죠."
 },
 "reportok": {
  "de": "Sechs Verbindungen geprüft. Speichere den Graphen und sieh die Eingabe an.",
  "es": "Seis conexiones verificadas. Guarda el grafo y revisa los datos originales.",
  "fr": "Six connexions vérifiées. Enregistre le graphe et consulte les données initiales.",
  "ja": "6本を確認しました。グラフを保存して元の入力を確認できます。",
  "ko": "여섯 연결을 확인했어요. 그래프를 저장하고 원본을 살펴보세요."
 },
 "gatebad": {
  "de": "Halte bei G an. Nochmals tippen hebt die Auswahl auf.",
  "es": "Para en G. Toca otra vez para anular una selección.",
  "fr": "Arrête-toi à G. Retouche une broche pour la désélectionner.",
  "ja": "Gで止まります。もう一度押すと選択を解除できます。",
  "ko": "G에서 멈추세요. 다시 누르면 선택이 취소됩니다."
 },
 "railbad": {
  "de": "Die Source des P-Transistors führt nach oben zum Pluspol.",
  "es": "La fuente del transistor P sube a la alimentación positiva.",
  "fr": "La source du transistor P remonte vers le pôle positif.",
  "ja": "P型のソースを上へたどると正電源です。",
  "ko": "P형 소자의 소스를 따라 위쪽 양전원까지 가 보세요."
 },
 "drainbad": {
  "de": "Folge beiden D-Pins. Sie treffen sich am Ausgang y.",
  "es": "Sigue ambos pines D. Convergen en la salida y.",
  "fr": "Suis les deux broches D. Elles se rejoignent à la sortie y.",
  "ja": "2つのDをたどると出力yで合流します。",
  "ko": "두 D 핀을 따라가면 출력 y에서 만납니다."
 },
 "fixbad": {
  "de": "Folge dem Eingang zum unteren Gate. Der andere Signalpin führt zum Ausgang.",
  "es": "La entrada va a la puerta inferior. El otro pin de señal va a la salida.",
  "fr": "L’entrée mène à la grille du bas. L’autre broche de signal va à la sortie.",
  "ja": "入力は下段のゲートへ。もう一方の信号ピンは出力へ。",
  "ko": "입력은 아래 게이트로, 다른 신호 핀은 출력으로 연결하세요."
 },
 "reportbad": {
  "de": "Prüfe zeilenweise erst Gates, dann Drains und zuletzt Sources.",
  "es": "Revisa por filas las puertas, luego los drenadores y por último las fuentes.",
  "fr": "Vérifie ligne par ligne les grilles, puis les drains et enfin les sources.",
  "ja": "ゲート、ドレイン、ソースの順に各行を照合します。",
  "ko": "게이트, 드레인, 소스 순으로 각 행을 확인하세요."
 },
 "blank": {
  "de": "Ein Pin ist offen. Wähle erst den Pin, dann das Netz.",
  "es": "Queda un pin suelto. Elige el pin y después la red.",
  "fr": "Une broche est libre. Choisis la broche puis le réseau.",
  "ja": "未接続のピンがあります。ピン、ネットの順に選びます。",
  "ko": "연결 안 된 핀이 있어요. 핀을 누른 뒤 네트를 고르세요."
 },
 "gate": {
  "de": "Alle Zahlen stimmen. Finde den Fehler, der ihnen entgeht.",
  "es": "Las cifras coinciden. Busca el fallo que se les escapa.",
  "fr": "Les totaux concordent. Trouve l’erreur qui leur échappe.",
  "ja": "集計は一致しています。数だけでは見えない不具合を探しましょう。",
  "ko": "개수는 일치합니다. 숫자로는 안 보이는 오류를 찾아보세요."
 },
 "first": {
  "de": "Sechs Pins. Baue den Inverter Kante für Kante nach.",
  "es": "Seis pines. Reconstruye el inversor arista por arista.",
  "fr": "Six broches. Reconstruis l’inverseur arête par arête.",
  "ja": "6本のピンから、図を見てインバータを1辺ずつ復元します。",
  "ko": "핀 여섯 개입니다. 도면대로 인버터를 한 간선씩 복원하세요."
 },
 "first1": {
  "de": "Beide Gates führen zum Eingang, beide Drains zum Ausgang.",
  "es": "Las dos puertas van a la entrada y los dos drenadores a la salida.",
  "fr": "Les grilles vont à l’entrée, les drains à la sortie.",
  "ja": "両ゲートは入力へ、両ドレインは出力へ。",
  "ko": "두 게이트는 입력으로, 두 드레인은 출력으로 이어집니다."
 },
 "first2": {
  "de": "Trenne die Sources. P liegt an Plus und N an Masse.",
  "es": "Separa las fuentes. P va al potencial alto y N al bajo.",
  "fr": "Sépare les sources. P va au potentiel haut et N au bas.",
  "ja": "ソースは別々に。Pは高電位、Nは低電位です。",
  "ko": "두 소스는 따로 연결하세요. P는 높은 전위, N은 낮은 전위입니다."
 },
 "firstok": {
  "de": "Die Vorlage steht. Achte als Nächstes auf das Zwischennetz.",
  "es": "Referencia lista. Ahora presta atención a la red intermedia.",
  "fr": "Référence terminée. Surveille ensuite le réseau intermédiaire.",
  "ja": "基準図が完成。次は中間ネットに注目しましょう。",
  "ko": "기준도가 완성됐어요. 다음에는 중간 네트를 주목하세요."
 },
 "both": {
  "de": "Zwei Inverter in Reihe. Korrigiere nur die beiden vertauschten Drains.",
  "es": "Dos inversores en cascada. Corrige solo los dos drenadores intercambiados.",
  "fr": "Deux inverseurs en cascade. Corrige seulement les deux drains inversés.",
  "ja": "インバータ2段です。入れ違ったドレイン2本だけ直します。",
  "ko": "인버터 두 단입니다. 뒤바뀐 드레인 두 개만 바로잡으세요."
 },
 "both1": {
  "de": "Der Ausgang der ersten Stufe speist beide Gates der zweiten.",
  "es": "La salida de la primera etapa alimenta ambas puertas de la segunda.",
  "fr": "La sortie du premier étage rejoint les deux grilles du second.",
  "ja": "初段の出力は次段の両ゲートにつながります。",
  "ko": "첫 단의 출력이 둘째 단 게이트 두 개에 연결됩니다."
 },
 "both2": {
  "de": "Prüfe P der ersten und N der zweiten Stufe. Der erste Drain gehört ins Zwischennetz.",
  "es": "Revisa el drenador P de la primera etapa y el N de la segunda. El primero va a la red intermedia.",
  "fr": "Vérifie les drains P du premier étage et N du second. Le premier va au réseau intermédiaire.",
  "ja": "初段Pと次段Nのドレインを確認。初段Pは中間ネットです。",
  "ko": "첫 단 P와 둘째 단 N의 드레인을 보세요. 첫 단 P는 중간 네트로 갑니다."
 },
 "bothbad": {
  "de": "Beide Drains der ersten Stufe gehören in die Mitte, die der zweiten an den Ausgang.",
  "es": "Los drenadores de la primera etapa van al nodo intermedio y los de la segunda a la salida.",
  "fr": "Les drains du premier étage vont au réseau intermédiaire, ceux du second à la sortie.",
  "ja": "初段の両ドレインは中間ネット、次段の両ドレインは出力です。",
  "ko": "첫 단 두 드레인은 중간 네트, 둘째 단은 출력으로 연결하세요."
 },
 "bothok": {
  "de": "Beide Stufen stimmen. Im nächsten Bericht steckt mehr als ein Tausch.",
  "es": "Ambas etapas coinciden. El próximo informe esconde más de un cruce.",
  "fr": "Les deux étages concordent. Le rapport suivant cache plusieurs inversions.",
  "ja": "両段とも一致。次の報告には複数の入れ違いが潜んでいます。",
  "ko": "두 단 모두 맞아요. 다음 보고서엔 뒤바뀐 쌍이 여럿 있어요."
 },
 "fabopen": {
  "de": "Nachtschicht. Sechs Bauteile, 18 Pins. Sogar die Netzgrade stimmen.",
  "es": "Turno de noche. Seis dispositivos y 18 pines. Hasta los grados coinciden.",
  "fr": "Service de nuit. Six composants et 18 broches. Même les degrés concordent.",
  "ja": "夜勤の作業票です。6素子、18ピン。ネットの次数まで一致します。",
  "ko": "야간 작업입니다. 소자 6개, 핀 18개에 네트 차수까지 맞습니다."
 },
 "bench": {
  "de": "Prüfe beide Gates der Ausgangsstufe. Ordne dann die anonymen Netze zu.",
  "es": "Sondea las puertas del inversor de salida y asigna las dos redes anónimas.",
  "fr": "Sonde les deux grilles de l’inverseur de sortie puis identifie les réseaux anonymes.",
  "ja": "出力段の両ゲートを調べてから、匿名ネットを2つ対応づけます。",
  "ko": "출력단 게이트 두 개를 조사하고 익명 네트 둘을 대응시키세요."
 },
 "bind": {
  "de": "Ein Netz speist die Ausgangsgates, das andere verbindet die N-Transistoren in Reihe.",
  "es": "Una red une las puertas de salida y la otra los transistores N en serie.",
  "fr": "Un réseau relie les grilles de sortie, l’autre les transistors N en série.",
  "ja": "一方は出力段の両ゲート、もう一方は直列のN型2個を結びます。",
  "ko": "한 네트는 출력단 게이트 둘을, 다른 네트는 직렬 N형 둘을 잇습니다."
 },
 "alias": {
  "de": "Prüfe die Zuordnung. Beide Ausgangsgates teilen den Ausgang der ersten Stufe.",
  "es": "Revisa los alias. Las dos puertas de salida comparten la salida de la primera etapa.",
  "fr": "Revois les alias. Les deux grilles finales partagent la sortie du premier étage.",
  "ja": "別名を再確認。出力段のゲートはどちらも初段の出力につながります。",
  "ko": "별칭을 다시 보세요. 출력단 게이트 둘은 첫 단 출력을 공유합니다."
 },
 "look": {
  "de": "Wähle eine Zeile. Stimmen Soll, Ist und Pinrolle überein?",
  "es": "Selecciona una fila. ¿Coinciden la función y las conexiones prevista y real?",
  "fr": "Choisis une ligne. Le rôle et les connexions prévue et réelle concordent-ils ?",
  "ja": "行を選んで基準と実際の接続を追います。ピンの役割は合っていますか。",
  "ko": "행을 골라 기준과 실제 연결을 따라가세요. 핀 역할도 맞나요?"
 },
 "pairhint": {
  "de": "Die Eingänge zählen gleich. Vergleiche die N-Gates mit den P-Gates.",
  "es": "Las cuentas de entrada coinciden. Compara las puertas N con las P.",
  "fr": "Les entrées ont le même total. Compare les grilles N aux grilles P.",
  "ja": "入力の数は同じです。N型のゲートをP型と照合してください。",
  "ko": "입력 개수는 같아요. N형 게이트와 P형 게이트를 대조하세요."
 },
 "stack": {
  "de": "Die oberen P-Drains treffen sich. Prüfe dann den unteren N-Drain im Stapel.",
  "es": "Los drenadores P superiores se unen. Revisa el drenador N inferior de la serie.",
  "fr": "Les drains P du haut se rejoignent. Vérifie le drain N du bas de la série.",
  "ja": "上側の両Pドレインは合流します。次は直列下側のNドレインです。",
  "ko": "위쪽 P 드레인 둘은 만납니다. 다음은 직렬 아래쪽 N 드레인입니다."
 },
 "pinbad": {
  "de": "Die markierte Zeile weicht ab. Wähle das extrahierte Netz passend zur Zuordnung.",
  "es": "La fila marcada difiere. Elige la red extraída según la referencia y los alias.",
  "fr": "La ligne marquée diffère. Choisis le réseau extrait d’après le plan et les alias.",
  "ja": "強調行が不一致です。基準と対応表から抽出ネットを選びます。",
  "ko": "강조된 행이 다릅니다. 기준과 별칭에 맞는 추출 네트를 고르세요."
 },
 "budget": {
  "de": "Mehr als vier Pins geändert. Nimm eine unnötige Änderung zurück.",
  "es": "Has cambiado más de cuatro pines. Deshaz una edición innecesaria.",
  "fr": "Plus de quatre broches modifiées. Annule une modification inutile.",
  "ja": "変更が4本を超えました。不要な変更を戻してください。",
  "ko": "수정 핀이 네 개를 넘었어요. 불필요한 변경을 되돌리세요."
 },
 "ready": {
  "de": "Die Zahlen stimmen. Vergleiche jetzt alle 18 Pins.",
  "es": "Las cifras cuadran. Compara ahora los 18 pines.",
  "fr": "Les chiffres concordent. Compare les 18 broches.",
  "ja": "集計は一致。18本すべてのピンを照合してください。",
  "ko": "개수는 맞아요. 이제 핀 18개를 모두 대조하세요."
 },
 "review": {
  "de": "Alle Kanten stimmen. Prüfe vor der Freigabe die vier Änderungen am Original.",
  "es": "Todas las aristas coinciden. Revisa los cuatro cambios antes de firmar.",
  "fr": "Les arêtes concordent. Vérifie les quatre changements avant de signer.",
  "ja": "すべての辺が一致。署名前に4件を元の記録と照合します。",
  "ko": "모든 간선이 맞아요. 서명 전 변경 네 건을 원본과 대조하세요."
 },
 "sign": {
  "de": "Archiviert. Du hast den Fehler gefunden, den die Zählung übersieht.",
  "es": "Revisión archivada. Hallaste el fallo que el recuento no detectaba.",
  "fr": "Révision archivée. Tu as trouvé la panne invisible au comptage.",
  "ja": "保存しました。集計では見逃す不具合を発見しました。",
  "ko": "보관 완료. 개수만 봐서는 놓칠 오류를 찾았어요."
 },
 "stale": {
  "de": "Verbindungen geändert. Vergleiche erneut, um den Bericht zu aktualisieren.",
  "es": "Cambió la conexión. Repite la comparación para actualizar el informe.",
  "fr": "Les connexions ont changé. Relance la comparaison pour actualiser le rapport.",
  "ja": "接続が変わりました。再照合して報告書を更新します。",
  "ko": "연결이 바뀌었어요. 다시 대조해 보고서를 갱신하세요."
 }
};
for (const [id, text] of Object.entries(translations)) Object.assign(Course.lines[id],text);
