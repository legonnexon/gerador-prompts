// ══════════════════════════════════════════════════════════════════
// LISTAS DE TAGS DO SORTEIO
// Usadas pelo gerador (gerador-comfyui.html) e pelo Garimpo de tags (garimpo.html).
// Para mudar uma lista na mão, mude aqui. Regras: texto entre aspas, separado
// por vírgula; parênteses levam duas barras: "star \\(symbol\\)".
// As tags que você adiciona pelo Garimpo NÃO ficam aqui: ficam na pasta do
// ComfyUI (output/gerador/tags.json) e entram por cima destas listas.
//
// Cada lista é um saco de tags: o app sorteia algumas de cada uma.
// Para acrescentar uma tag: coloque "nova tag", dentro do [ ].
// Repetir uma tag na lista aumenta a chance dela sair.
// 
// cams   enquadramento        views  ângulo da câmera
// looks  para onde olha       poses  pose
// exps   expressão            hairs  tipo de cabelo
// hairx  franja e detalhes    hcol   cor do cabelo
// ecol   cor dos olhos        faces  detalhes do rosto
// depth  profundidade/fundo   lights luz
// comp   composição
// ══════════════════════════════════════════════════════════════════
const cams=["cowboy shot","cowboy shot","cowboy shot","portrait", "upper body", "upper body portrait", "full body", "medium shot", "face focus", "wide angle shot", "candid portrait", "dutch angle"];
const views=["front view", "side view", "three-quarter view", "profile", "from above", "from below", "from side", "from behind", "high angle", "diagonal angle", "facing away", "dynamic view", "dynamic angle"];
const looks=["looking at viewer","looking at viewer","looking away", "looking back", "looking down", "looking afar"];
const poses=["legs apart","standing", "sitting", "walking", "squatting", "crouching", "crossed legs", "leaning forward", "bent over", "arms up", "hands up", "hand up", "raised hand", "arm up", "arms behind head", "arm behind back", "hand on own face", "hand on own chest", "outstretched arm", "adjusting clothes", "holding hair", "midair", "pointing", "pointing at viewer", "claw pose", "v", "double v", "w", "double w", "floating hair", "head tilt"];
const exps=["smile", "smiling", "grin", "gentle smile", "close mouth", "closed mouth", "open mouth", "parted lips", "angry", "blush", "embarrassed", "crying", "tears", "furrowed brow", "v-shaped eyebrows", "glaring", "calm expression", "sleepy", "winking", "one eye closed", "closed eyes", ":o", ":p", ":q", "teeth", "fangs", "upper teeth only", "tongue out", "confident smile"];
const hairs=["long hair", "very long hair", "medium hair", "short hair", "twintails", "twin braids", "two side up", "ponytail", "high ponytail", "folded ponytail", "braid", "single braid", "braided ponytail", "crown braid", "hair bun", "half updo", "messy hair", "spiked hair", "wavy hair", "wet hair"];
const hairx=["bangs", "blunt bangs", "parted bangs", "wispy bangs", "sidelocks", "long sidelocks", "loose strands", "hair flaps", "ahoge", "huge ahoge", "hair over one eye", "hair between eyes", "multicolored hair", "two-tone hair", "gradient hair", "split-color hair", "colored inner hair", "hair ornament", "single hair bun"];
const hcol=["black hair", "brown hair", "blonde hair", "white hair", "grey hair", "silver hair", "pink hair", "purple hair", "blue hair", "aqua hair", "red hair"];
const ecol=["blue eyes", "red eyes", "green eyes", "purple eyes", "pink eyes", "yellow eyes", "orange eyes", "brown eyes", "cyan eyes", "golden eyes"];
const faces=["freckles", "thick eyebrows", "bags under eyes", "slit pupils", "gradient eyes", "very long eyelashes", "eyelashes", "grey eyelashes", "eyeliner", "makeup", "red lips", "mole", "mole under eye", "mole under mouth", "scar", "scar on cheek", "elf ears", "pointy ears"];
const depth=["depth of field", "shallow depth of field", "blurry background", "foreground", "blurred periphery", "foreshortening"];
const lights=["rim light", "soft backlight", "dappled sunlight", "cinematic light", "dramatic lighting", "light particles", "glowing motes", "lens flare", "steam haze", "warm glow", "magical aura", "soft lighting", "moonlight", "golden sunlight", "sparkles", "glowing", "glint", "motion blur", "motion lines", "afterimage"];
const comp=["dynamic composition", "serene composition", "limited palette", "dynamic pose", "dynamic angle", "dark theme", "dark background"];
// 
// T = os cenários (aparecem no seletor "Cenário").
//   n  nome que aparece na tela
//   o  roupas (garota)        ob roupas (garoto)
//   k  roupa obrigatória (garota)   kb roupa obrigatória (garoto)
//   s  tags do cenário
//   ban tags proibidas nesse cenário (tira toda tag que CONTÉM a palavra;
//       com = na frente, só a tag exatamente igual: "=bra" não tira "braid")
// Para criar um cenário novo: copie uma linha inteira { ... }, e mude.
const T=[
{n:"Cidade à noite",o:["business attire","white dress shirt","tailored blazer","pencil skirt","leather shoes","wristwatch","shoulder bag","small earrings"],s:["city street at night","glowing street lamps","shop windows","warm interior lighting","dry pavement","blurred pedestrians","bokeh lights","cinematic atmosphere"]},
{n:"Café",o:["oversized cardigan","white blouse","ribbon","long skirt","knit scarf","wristwatch","glasses","small earrings"],s:["cozy cafe","window seat","wooden table","coffee cup","cake slice","potted plants","warm pendant lights","rainy window","quiet atmosphere"]},
{n:"Medieval",k:["medieval dress"],kb:["tunic"],o:["corset","long sleeves","cape","leather belt","boots","pendant","hair ribbon", "corset dress", "bodice", "peasant blouse", "puffy sleeves", "bell sleeves", "surcoat", "tabard", "layered skirt", "lace-up", "hooded cloak", "gambeson", "chainmail", "leather armor", "bracers", "gauntlets", "greaves", "circlet", "tiara", "crown", "veil", "brooch", "amulet", "gold trim", "embroidery", "purse", "satchel", "thigh boots"],ob:["leather vest","cape","leather belt","gloves","boots","sword sheath","pauldron", "breastplate", "plate armor", "chainmail", "gambeson", "surcoat", "tabard", "hooded cloak", "bracers", "gauntlets", "greaves", "sword", "scabbard", "shield", "dagger"],s:["medieval castle courtyard","stone walls","wooden gates","banners","distant towers","cobblestone street","market stalls","torches","cloudy sky","atmospheric fog", "sword", "shield", "dagger", "scabbard"]},
{n:"Fantasia",o:["fantasy outfit","cape","detached sleeves","thigh boots","fingerless gloves","belt","pauldron","ornate sword","alternate costume"],s:["ancient ruins","enchanted forest","glowing crystals","magical particles","mist","moonlight","fantasy atmosphere"]},
{n:"Inverno",o:["winter coat","fur trim","knit scarf","earmuffs","gloves","long skirt","boots","pom pom \\(clothes\\)"],s:["snowy street","falling snow","christmas lights","bare trees","overcast sky","cold atmosphere","breath mist"]},
{n:"Gótico",ban:["sunglasses","tinted eyewear","blue-tinted eyewear"],o:["gothic style","black lace dress","detached sleeves","choker","fingerless gloves","spiked bracelet","platform boots","chain"],s:["abandoned gothic church","cracked stone floor","black candles","moonlight through windows","floating dust particles","dark atmosphere","dramatic shadows"]},
{n:"Campo de flores",o:["sundress","straw hat","ribbon","sandals","small earrings","bare shoulders","collarbone","wristwatch"],s:["blooming flower field","white flowers","tall grass","bright blue sky","fluffy clouds","golden sunlight","floating petals","serene atmosphere"]},
{n:"Estilo japonês",o:["kimono","obi","hakama","ornate sash","wooden sandals","hair ornament","katana","ceremonial accessories"],s:["ancient japanese village","torii gate","cherry blossom trees","falling petals","paper lanterns","evening sky","light mist","warm lighting"]},
{n:"Escola",ban:["=bra","nudity","nipples","panties","panty shot","underwear","sports bra","red bra","covering breasts","breast hold","skindentation","bikini","revealing clothes","taut dress","microskirt","spread legs","licking lips","handcuffs","sideboob","underbust","cleavage","babydoll","chemise","nightgown","see-through","garter","huge breasts","bent over"],k:["school uniform"],kb:["school uniform"],o:["sailor collar","pleated skirt","neck ribbon","knee socks","loafers","school bag", "blazer", "cardigan", "sweater vest", "plaid skirt", "necktie", "collared shirt", "black thighhighs", "white socks", "hairclip"],s:["classroom","sunset through window","wooden desks","chalkboard","falling petals","nostalgic atmosphere", "hallway", "rooftop", "locker", "window", "curtains", "chair", "desk", "cherry blossoms", "afternoon", "school"]},
{n:"Praia",o:["bikini", "sarong", "sun hat", "sunglasses", "bare shoulders", "collarbone", "anklet", "bracelet", "sandals", "blue bikini", "strapless bikini", "side-tie bikini bottom", "bandeau", "black one-piece swimsuit", "highleg swimsuit", "competition swimsuit", "cutout swimsuit"],ob:["swim trunks", "hawaiian shirt", "open shirt", "sunglasses", "sandals", "sun hat", "wristband"],s:["beach", "ocean", "sand", "palm trees", "waves", "seashell", "horizon", "blue sky", "sunny", "golden sunlight", "summer", "water", "water drops", "reflection"]}
];
// 
// bT      roupas de garoto quando o cenário não tem as dele
// traits  orelhas, chifres etc. sorteados (null = nada)
// FAV     a favorita de exemplo (Kitagawa Marin)
// RACE    tags de cada raça do seletor "Raça"
// Mais roupas (só garota): nestes cenários sai UM conjunto de v inteiro e 3 acessórios de va.
// Para um conjunto novo: ["peça","peça"], dentro do v.
const LOOKS={
"Cidade à noite":{v:[["business attire","tailored blazer","pencil skirt"],["leather jacket","black shirt","jeans"],["trench coat","turtleneck","skirt"],["cocktail dress"],["blazer","shorts","pantyhose"],["coat","sweater dress","thigh boots"],["collared shirt","vest","pants"],["evening gown"]],va:["leather shoes","wristwatch","shoulder bag","small earrings","high heels","necklace","handbag","choker"]},
"Café":{v:[["oversized cardigan","blouse","long skirt"],["sweater","plaid skirt"],["turtleneck","pinafore dress"],["hoodie","shorts"],["denim jacket","t-shirt","jeans"],["shirt","overalls"],["off-shoulder sweater","pleated skirt"],["shirt dress"]],va:["ribbon","knit scarf","wristwatch","glasses","small earrings","beret","hairclip","handbag"]},
"Campo de flores":{v:[["sundress"],["floral print","dress"],["blouse","long skirt"],["shirt","overalls"],["frilled dress","apron"],["off-shoulder dress"],["sleeveless dress"],["camisole","cardigan","skirt"]],va:["straw hat","ribbon","sandals","small earrings","wristwatch","hair flower","sun hat","basket","boots"]},
"Estilo japonês":{v:[["kimono","obi"],["floral print","kimono","obi"],["yukata","obi"],["kimono","hakama"],["haori","kimono","obi"],["short kimono","obi","thighhighs"],["furisode","wide sleeves","obi"]],va:["ornate sash","wooden sandals","hair ornament","katana","ceremonial accessories","hair stick","tabi","folding fan","paper umbrella"]}};
T.forEach(t=>{if(LOOKS[t.n])Object.assign(t,LOOKS[t.n]);});
// CORES   cores sorteadas para as peças que vêm sem cor (senão o modelo pinta de branco).
//         Repetir uma cor aumenta a chance dela.
const CORES=["black","black","red","red","red","purple","purple","purple","green","green","green","yellow","yellow","yellow","orange","orange","orange","white","grey","pink","blue","blue","brown","aqua"];
// Segunda cor da roupa: em 35% das vezes é uma destas, para não virar carnaval.
const CORES_NEUTRAS=["black","black","brown","grey"],NEUTRA_P=.35;
// ══════════════════════════════════════════════════════════════════
// CONJUNTOS DE ROUPA (só garota): as peças saem sempre JUNTAS, nunca soltas.
//   id, n   código e nome na tela        ico  ícone (lucide)
//   tags    as peças. {c} = cor sorteada (ou a escolhida no painel)
//   cor     "livre", ou a cor fixa do conjunto (as que só funcionam em uma cor)
//   cores   no "livre", de onde sortear (sem isto, usa CORES)
//   ous     só com o modo ousado ligado
//   cen     cenários em que pode sair sozinho ("Livre" = cenário Livre)
//   gat     palavra de um LoRA: só entra se um LoRA ligado tiver essa tag de ativação
//   sem     o que entra no lugar de gat quando esse LoRA não está ligado
//   frente / tras  peças que só aparecem de frente / de costas   ptras  chance de costas
// CONJ_P  chance de sair um conjunto no lugar da roupa do cenário
// ══════════════════════════════════════════════════════════════════
const CONJ_P=.25,CONJ_P_LIVRE=.4;
const CONJ=[
 {id:"knit",n:"Tricô",ico:"snowflake",cor:"livre",cen:["Livre","Inverno","Café"],tags:["knit sweater","{c} sweater","knit skirt","{c} skirt","long sleeves","long skirt"]},
 {id:"maid",n:"Maid",ico:"concierge-bell",cor:"black",cen:["Livre","Café","Gótico"],tags:["maid","maid apron","white apron","black dress","long sleeves","maid headdress"]},
 {id:"cross",n:"Maiô cruzado",ico:"waves",cor:"livre",cen:["Livre","Praia","Piscina"],tags:["one-piece swimsuit","{c} one-piece swimsuit"],gat:"cross swimsuit",sem:["criss-cross halter"]},
 {id:"corset",n:"Corset branco",ico:"gem",cor:"white",ous:true,cen:["Livre","Medieval"],tags:["corset","white corset","white dress","see-through"]},
 {id:"harness",n:"Body com harness",ico:"grid-3x3",cor:"livre",ous:true,cen:["Livre","Gótico","Cidade à noite"],tags:["leotard","{c} leotard","body harness"]},
 {id:"nlcob",n:"Vestido de renda",ico:"flower-2",cor:"livre",cores:["black","black","black","red","purple","white","blue"],ous:true,cen:["Livre","Gótico","Cidade à noite"],tags:["{c} dress","cleavage cutout","see-through","lace"],gat:"nlcob dress",sem:["lace dress"]},
 {id:"gothl",n:"Lingerie gótica",ico:"skull",cor:"black",ous:true,cen:["Livre","Gótico"],tags:["lingerie","black lingerie","gothic","skirt","black skirt","sleeveless","jewelry"],gat:"gothic lingerie",sem:[]},
 {id:"leol",n:"Body lingerie",ico:"sparkles",cor:"livre",ous:true,cen:["Livre"],tags:["leotard","{c} leotard","lingerie","see-through","cleavage"]},
 {id:"bc",n:"Top e correntes",ico:"link",cor:"livre",ous:true,cen:["Livre","Cidade à noite","Fantasia"],tags:["tube top","{c} tube top","long skirt","{c} skirt","midriff","jewelry","underboob","body chain"],gat:"bc dress",sem:[]},
 {id:"sling",n:"Biquíni slingshot",ico:"sun",cor:"livre",ous:true,cen:["Livre","Praia","Piscina"],tags:["slingshot swimsuit","micro bikini","{c} bikini"]},
 {id:"latex",n:"Vestido de látex",ico:"zap",cor:"livre",cores:["red","red","red","black","black","purple","blue","pink"],ous:true,cen:["Livre","Cidade à noite"],tags:["cross-laced clothes","latex","latex dress","{c} dress","short dress"],frente:["cleavage"],tras:["ass","no panties"],ptras:.3}];
const bT=["jacket","hooded jacket","open jacket","white shirt","scarf","belt","cargo pants","combat boots","fingerless gloves","wristband"];
const traits=[null,null,null,["wolf girl","wolf ears","animal ear fluff","wolf tail"],["horns","demon horns","demon girl"],["animal ears","tail"]];
const FAV={id:["kitagawa marin","red hair","long hair","two side up","blunt bangs","green eyes","pointy ears"],tr:["demon girl","demon horns","black horns","demon tail","demon wings","fangs"],det:["black nails","nail polish"],cl:["cosplay","long sleeves","frills"],ex:["smile","open mouth","blush","teeth"]};
const RACE={fox:["fox girl","fox ears","fox tail","animal ear fluff"],angel:["angel wings","white wings","large wings","head wings","halo","feathers"],dragon:["dragon girl","dragon tail","slit pupils","scales"],elf:["elf","elf ears","pointy ears"],demon:["demon girl","demon tail"],wolf:["wolf girl","wolf ears","wolf tail","animal ear fluff"],horse:["horse girl","horse ears","horse tail"],oni:["oni","oni horns"],fairy:["fairy", "fairy wings", "butterfly wings", "translucent wings", "pointy ears"],tiger:["tiger girl", "tiger ears", "tiger tail", "animal ear fluff"]}
// RACEV   o que diferencia demônio, dragão e oni. Cada linha [ ] é um detalhe
//         (chifre, pele, olhos...) e o app sorteia UMA opção de cada linha.
//         [] = nada. Para uma opção nova: ["tag","tag"], dentro da linha.
const RACEV={
 // Demônio: pele vermelha na metade das vezes (ou pálida, roxa, cinza), chifre curvo, olho escuro, asa de morcego.
 demon:[
  [["curled horns","black horns"],["goat horns"],["demon horns","large horns"]],
  [["colored skin","red skin"],["colored skin","red skin"],["colored skin","red skin"],["pale skin"],["colored skin","purple skin"],["colored skin","grey skin"]],
  [["red eyes","glowing eyes"],["yellow eyes","black sclera"],["purple eyes","slit pupils"]],
  [["demon wings"],["bat wings"],["head wings"],[]],
  [["spade tail"],["arrow tail"],[]],
  [["black nails","fangs"],["pointy ears"],["black lips"]]],
 // Dragão: escamas coloridas, chifre longo ou galhada, garras, sem asa de demônio.
 dragon:[
  [["dragon horns"],["dragon horns","white horns"],["antlers"]],
  [["red scales"],["blue scales"],["green scales"],["white scales"],["black scales","gold trim"]],
  [["yellow eyes"],["orange eyes"],["aqua eyes"]],
  [["dragon wings"],[],[]],
  [["claws"],["pointy ears"],["fangs"],[]]],
 // Oni: pele quente (vermelha, bronzeada) ou azul, presas, marcas no rosto; sem asa nem cauda.
 oni:[
  [["single horn"],["skin-covered horns"],["red horns"],["long horns"]],
  [["colored skin","red skin"],["colored skin","blue skin"],["tan"],["dark skin"]],
  [["yellow eyes"],["orange eyes"],["red eyes"]],
  [["tusks"],["fang"],["thick eyebrows"]],
  [["facial mark"],["red eyeliner"],["body markings"]],
  [["holding kanabou"],["oni mask"],["gourd"],["beads"],[],[]]]};
// 
// SCADD = tags a mais somadas a alguns cenários.
const SCADD={
Fantasia:{o:["armor", "leather armor", "gauntlets", "bracers", "hooded cloak", "flowing cloak", "gold trim", "gem", "pendant", "amulet", "circlet", "tiara", "wide sleeves", "corset", "feathers", "hair flower", "staff"],s:["fireflies", "magic circle", "waterfall", "floating island", "glowing mushrooms", "crystals", "castle", "floating lights", "sparkles", "giant tree", "moonlit lake"]},
Inverno:{o:["scarf", "coat", "long coat", "winter clothes", "mittens", "beanie", "sweater", "turtleneck", "hair ribbon", "pantyhose", "fur-trimmed coat"],s:["snowflakes", "frozen lake", "icicles", "snowy forest", "pine tree", "ice", "snowman", "footprints", "bokeh", "night", "street lamp", "log cabin"]},
Gótico:{o:["gothic lolita", "corset", "lace trim", "lace-up boots", "black gloves", "veil", "cross necklace", "black nails", "black lipstick", "frills", "black cape", "layered skirt"],s:["stained glass", "gargoyle", "graveyard", "iron fence", "gothic architecture", "fog", "bats", "full moon", "candelabra", "chandelier", "crow", "rose petals", "tombstone", "cobweb"]}};
T.forEach(t=>{const a=SCADD[t.n];if(a){["o","s"].forEach(k=>a[k].forEach(x=>{if(!t[k].includes(x))t[k].push(x);}));}});
// 
// Cenário Piscina.
T.push({n:"Piscina",o:["blue bikini", "strapless bikini", "side-tie bikini bottom", "black bikini", "one-piece swimsuit", "highleg swimsuit", "see-through sleeves", "off shoulder", "bare shoulders", "collarbone", "hair ornament", "pearl earrings", "choker", "pendant", "jewelry", "sarong"],ob:["swim trunks", "open shirt", "towel around neck", "wristband", "necklace", "wet hair", "bare shoulders"],s:["swimming pool", "poolside", "pool ladder", "tile floor", "water", "water drops", "ripples", "reflection", "wet", "partially submerged", "night", "bokeh", "light particles", "blue theme", "glowing"]});
// 
// Roupa livre (quando o cenário é sorteio ou "livre"):
//   ONE peça única (vestido)  TOP parte de cima  BOT parte de baixo
//   FOOT calçados  HAND mãos  DET detalhes  ACC acessórios
//   LOC lugares  ENV detalhes do lugar
const ONE=["dress", "short dress", "sleeveless dress", "black dress", "red dress", "white dress", "blue dress", "kimono", "yukata", "silk robe", "black bodysuit", "one-piece swimsuit", "swimsuit", "bikini", "santa dress", "santa costume", "halloween costume", "office lady", "cosplay", "corset", "nudity"],TOP=["shirt", "white shirt", "collared shirt", "sleeveless shirt", "tank top", "crop top", "turtleneck", "jacket", "coat", "blazer", "cardigan", "hoodie", "shrug \\(clothing\\)", "long sleeves", "short sleeves", "sleeveless", "puffy sleeves", "juliet sleeves", "bare shoulders", "collarbone", "asymmetrical clothes", "clothing cutout"],BOT=["skirt", "miniskirt", "black skirt", "pencil skirt", "pleated skirt", "shorts", "pants", "black pants"],FOOT=["boots", "thigh boots", "black footwear", "white footwear", "thighhighs", "striped thighhighs", "fishnet thighhighs", "fishnets", "pantyhose", "black pantyhose"],HAND=["gloves", "black gloves", "brown gloves", "elbow gloves", "fingerless gloves", "fur-trimmed gloves", "detached sleeves", "jacket around waist", "clothes around waist", "tattered clothes", "loosely tied"],DET=["fur trim", "fur collar", "lace", "lace trim", "frills", "striped clothes", "vertical-striped clothes", "animal print", "pom pom \\(clothes\\)", "o-ring", "chest belt", "arm strap", "belt", "black belt", "thigh strap", "bracer", "vambraces", "sash", "scarf", "white scarf", "ribbon", "hair ribbon", "neck ribbon", "red ribbon", "brooch", "bow", "pink bow", "purple bow", "green bow", "ear bow", "bowtie", "fur-trimmed legwear", "lace-trimmed legwear"],ACC=["choker", "black choker", "necklace", "star necklace", "jewelry", "earrings", "stud earrings", "hairband", "hairpin", "hair stick", "glasses", "round glasses", "sunglasses", "aviator sunglasses", "eyewear on head", "tinted eyewear", "hat", "santa hat", "pillbox hat", "garrison cap", "nurse cap", "earmuffs", "chain", "nail polish", "black nails", "basket", "katana", "sword", "ornate sword", "heart", "star \\(symbol\\)"],LOC=["indoors", "outdoors", "bedroom", "cafe", "rooftop", "city street", "hot spring", "flower field", "mountain view", "space", "nebula", "cherry blossom trees", "fruit tree", "simple background", "white background", "purple background", "blue background", "window"],ENV=["night", "day", "sunny", "autumn", "christmas", "halloween", "blue sky", "starry sky", "falling petals", "pink petals", "leaf", "steam rising", "sparkles", "mist", "clouds", "wind", "stone pathway", "wooden table", "potted plants"];
// 
// POSESETS  poses prontas em grupo (ex.: deitada + de costas)
// BODY      tipo de corpo
// DARING    toque de decote/pele que entra mesmo com o modo ousado desligado
//           (as que estão em OUS_SO, logo abaixo, saem quando ele está desligado)
const POSESETS=[["lying", "on back", "looking at viewer"], ["lying", "on side", "head rest", "looking at viewer"], ["lying", "on stomach", "looking at viewer"], ["lying", "on back", "arms up", "closed eyes"], ["sleeping", "closed eyes", "lying", "on side"], ["dozing", "closed eyes", "sitting", "head rest"], ["reclining", "looking at viewer"], ["stretching", "arms up", "yawning", "covered nipples"]];
// SKIN      tom de pele: sai em 70% das imagens, uma opção sorteada. Repetir uma
//           opção aumenta a chance dela. (Raça com pele própria ganha desta.)
const SKIN=[["pale skin"],["fair skin"],["tan"],["dark skin","dark-skinned female"]],SKIN_P=.7;
const BODY=["toned", "tall female", "mature female", "wide hips", "thick thighs", "muscular female", "small breasts", "medium breasts", "large breasts", "huge breasts"],DARING=["cleavage", "midriff", "navel", "bare back", "off-shoulder", "strapless", "halterneck", "side slit", "thighs", "high heels", "highleg"];
//
// MODO OUSADO (caixinha na engrenagem)
//   OUS_SO       só aparecem com o modo ligado. Desligado, saem do prompt mesmo
//                que estejam em outra lista.
//   OUS_POSE_G   poses e expressões a mais no modo ligado (garota)   OUS_POSE_B (garoto)
//   OUS_ROUPA_G  roupas a mais no modo ligado (garota)               OUS_ROUPA_B (garoto)
//   No modo ligado entram 2 de cada lista de pose e 2 de cada lista de roupa.
//   Tag nova ousada: coloque na lista de pose ou roupa E também em OUS_SO.
const OUS_SO=["sideboob","babydoll","chemise","nightgown","underbust","red bra","cleavage","cleavage cutout","midriff","navel","crop top","short shorts","halterneck","see-through",
 "nudity","covered nipples","wet clothes","huge breasts","bent over","thighs","highleg",
 "fisheye","panties","frilled panties","black panties","underwear","bra","sports bra","covering breasts","breast hold","skindentation","untied bikini","string bikini","eyepatch bikini","revealing clothes","taut dress","microskirt","covered navel","panty shot","spread legs","licking lips","handcuffs",
 "lingerie","black lingerie","gothic lingerie","micro bikini","slingshot swimsuit","body harness","underboob","no panties","ass"];
const OUS_POSE_G=["hand on own hip","looking back","arched back","hand in own hair","leaning forward","half-closed eyes","seductive smile","parted lips","bare shoulders",
 "fisheye","covered nipples","covering breasts","breast hold","skindentation","panty shot","spread legs","licking lips"];
const OUS_POSE_B=["hand in own hair","looking back","half-closed eyes","smirk","collarbone","fisheye","licking lips"];
const OUS_ROUPA_G=["sideboob","underbust","red bra","cleavage","off shoulder","midriff","crop top","short shorts","miniskirt","halterneck","backless dress","lace trim","thighhighs","garter straps",
 "nudity","panties","frilled panties","black panties","underwear","bra","sports bra","untied bikini","string bikini","eyepatch bikini","revealing clothes","taut dress","microskirt","covered navel","handcuffs"];
// Camisola: só no cenário Livre com o modo ligado, e com esta chance.
const OUS_CAMISOLA=["babydoll","chemise","nightgown"],OUS_CAMISOLA_P=.08;
const OUS_ROUPA_B=["open shirt","unbuttoned shirt","rolled-up sleeves","loose tie"];
// 
// EXTRA3 a EXTRA7: tags que entraram em versões novas.
// Cada linha diz [lista, [tags novas]]: as novas vão para aquela lista.
const EXTRA3=[[looks,["looking to the side"]],[exps,["expressionless", "half-closed eyes", ":p", ";p"]],[faces,["heterochromia", "diamond-shaped pupils", "symbol-shaped pupils", "forehead tattoo"]],[hcol,["orange hair"]],[hairs,["one side up"]],[hairx,["antenna hair", "hair intakes"]],[depth,["blurry foreground", "blurry"]],[ONE,["frilled dress", "nun", "magical girl", "red dress", "white dress"]],[TOP,["camisole", "capelet", "black capelet", "frilled capelet", "black jacket", "sleeveless shirt"]],[BOT,["denim shorts", "black skirt"]],[FOOT,["white thighhighs", "black pantyhose", "pantyhose"]],[HAND,["wrist cuffs", "purple wrist cuffs", "single detached sleeve", "pink gloves"]],[DET,["blue neckerchief", "neckerchief", "heart brooch", "gem", "cross", "diamond \\(shape\\)", "heart", "frills"]],[ACC,["beret", "nun headdress", "veil", "purple veil", "white veil", "heart earrings", "diamond hairband", "blue-tinted eyewear", "round eyewear", "denim", "staff", "holding staff", "chalice", "holding cup"]],[ENV,["cherry blossoms", "sky", "butterfly", "blue butterfly", "bug"]]];
EXTRA3.forEach(([a,x])=>x.forEach(t=>{if(!a.includes(t))a.push(t);}));
const EXTRA4=[[hcol,["green hair"]],[hairs,["bob cut", "side ponytail", "low twintails"]],[exps,["light smile"]],[poses,["hand on headphones", "adjusting headphones", "arm at side", "contrapposto", "hand on own hip"]],[comp,["pink theme"]],[TOP,["pink shirt", "t-shirt", "print shirt"]],[BOT,["red shorts", "pink shorts", "short shorts", "dolphin shorts", "cuffed shorts"]],[FOOT,["sneakers", "pink sneakers", "white sneakers", "red sneakers", "shoes", "red footwear", "pink footwear", "grey footwear"]],[DET,["clothes writing", "belt pouch", "pouch", "strap", "drawstring", "bare legs", "lipstick", "ear piercing"]],[ACC,["headphones", "pink headphones", "animal ear headphones", "headphones around neck", "bag", "handbag", "duffel bag", "suitcase", "holding bag", "holding suitcase"]],[ENV,["beige background", "grey background", "floating leaves", "leaves"]]];
EXTRA4.forEach(([a,x])=>x.forEach(t=>{if(!a.includes(t))a.push(t);}));
const EXTRA5=[[exps,["tired", "light blush", "wink"]],[TOP,["white jacket", "collared jacket", "cropped jacket", "oversized clothes", "red turtleneck", "see-through", "see-through sleeves", "black shirt", "off shoulder", "off-shoulder shirt", "pink cardigan", "cropped cardigan", "pink jacket"]],[DET,["high collar", "cleavage cutout", "wide belt", "belt buckle", "coral", "pearl \\(gemstone\\)", "wet", "wet clothes", "gold trim", "sideboob", "green nails", "hexagon pattern", "body markings", "iridescent", "sleeves past wrists", "spaghetti strap"]],[FOOT,["grey pantyhose", "pink thighhighs"]],[ACC,["bell", "neck bell", "jingle bell", "red earrings", "hairclip", "crown", "hair feathers", "pearl earrings", "hair flower", "blue flower", "maid headdress", "frilled hairband", "visor cap", "drop earrings", "star earrings", "dangle earrings", "bangle", "flower", "pink flower", "blue ribbon"]],[hcol,["streaked hair"]],[poses,["kneeling", "partially submerged", "head down", "reaching", "finger to mouth", "index finger raised"]],[depth,["bokeh"]],[comp,["blue theme", "pastel colors"]],[cams,["close-up"]],[faces,["facial mark", "shiny skin", "shiny hair", "eyeshadow"]],[hairx,["hair over shoulder"]],[lights,["backlighting", "light rays", "sunlight", "sunbeam"]],[ENV,["tree", "branch", "abstract background", "gradient background", "splashing"]],[ONE,["black one-piece swimsuit", "highleg swimsuit", "competition swimsuit", "cutout swimsuit", "light blue dress"]],[BOT,["pink skirt"]]];
EXTRA5.forEach(([a,x])=>x.forEach(t=>{if(!a.includes(t))a.push(t);}));
const EXTRA6=[[DET,["red bra", "underbust", "sideboob"]]];
EXTRA6.forEach(([a,x])=>x.forEach(t=>{if(!a.includes(t))a.push(t);}));
// EXTRA7: peças coletadas de LoRAs de roupa do Civitai. As do modo ousado estão também em OUS_SO.
// As de uniforme escolar ficam só no cenário Escola, onde o modo ousado é sempre desligado.
const EXTRA7=[
 [ONE,["police uniform", "nurse dress", "nurse", "bodysuit", "wedding dress", "employee uniform", "white bodysuit", "flight attendant", "tennis uniform", "torn dress", "white saiyan armor", "black saiyan armor", "red bodysuit", "dirndl dress", "maid dress", "blue jumpsuit", "prison clothes", "jumpsuit", "orange jumpsuit", "purple dress", "backless outfit", "cheerleader", "black robe", "basketball uniform", "suit", "velvet dress", "asymmetrical dress", "white kimono", "red kimono", "blue bodysuit", "zero suit", "lace-trimmed collared plaid dress", "light blue short dress", "lace frills short dress", "animal costume", "black kimono", "hanfu", "glowing gown", "purple bodysuit", "cow onesie", "pilot suit", "long dress", "orange bodysuit", "pencil dress", "military combat uniform", "gown", "cheongsam", "china dress", "plunge overalls", "cross-laced dress", "leather dress", "purple kimono", "strapless dress", "miko", "office lady suit", "military uniform", "team rocket uniform", "nun dress", "pajamas", "onesie", "satin maid outfit", "pink dress", "high-low dress", "lace dress", "off shoulder mini dress", "bodycon dress", "cheerleader uniform", "short white cheongsam", "long red cheongsam", "cycling uniform", "strappy dress", "puffed sleeves dress", "highleg leotard", "latex bodysuit", "bodystocking", "blue leotard", "latex maid", "bunny onesie", "strapless white leotard", "chest cutout lace wedding dress", "latex bodycon dress", "ribbed leotard", "leotard sweater", "sleeved leotard", "turtleneck leotard", "tight dress", "white leotard", "purple leotard", "highleg miko", "virgin killer outfit", "white nightgown", "black nightgown", "pink nightgown", "frilled nightgown", "blue nightgown", "purple nightgown", "see-through nightgown", "pink mini dress negligee"]],
 [TOP,["polo shirt", "red shirt", "blue shirt", "white tank top", "torn sweater", "two-tone sweater", "striped sweater", "red sweater", "black sweater", "black tube top", "band shirt", "cropped shirt", "blue tied shirt", "white vest", "black cropped jacket", "white cropped jacket", "red cropped jacket", "blue cropped jacket", "grey sweater", "frilled blouse", "ruffled blouse", "high-neck blouse", "black velvet coat", "ribbed sweater", "grey shirt", "oversized shirt", "down jacket", "blue jacket", "frilled shirt", "open cardigan", "black coat", "open coat", "camouflage jacket", "bulletproof vest", "striped shirt", "chinese shirt", "aran sweater", "dark blue pinstripe jacket", "white collared shirt", "blue sweater", "knitted sweater", "white sweater", "pink crop top", "orange crop top", "knit crop top", "satin blouse", "orange shirt", "bike jersey", "white cloak", "open-chest sweater", "black corset", "see-through capelet"]],
 [BOT,["leggings", "suspender skirt", "black shorts", "white shorts", "blue skirt", "black miniskirt", "white miniskirt", "red miniskirt", "yoga pants", "petticoat", "layered lace skirt", "black pencil skirt", "white pencil skirt", "dark blue pencil skirt", "dark blue jeans", "high-waist skirt", "frilled skirt", "bow skirt", "high-waist pants", "camouflage pants", "baggy pants", "purple skirt", "red skirt", "pink pants", "white skirt", "yellow skirt", "orange skirt", "orange pleated skirt", "bike shorts", "white panties", "purple panties"]],
 [FOOT,["leg warmers", "white boots", "purple footwear", "black boots", "spiked boots", "belt boots", "knee boots", "black armored boots", "white armored boots", "red armored boots", "blue armored boots", "blue thighhighs", "socks", "lace stockings", "ankle boots", "mary janes", "heeled boots", "white platform footwear", "white pantyhose", "white high heels", "stiletto heels", "black stiletto heels", "white stiletto heels", "platform footwear", "asymmetrical legwear", "black shoes", "black socks", "kneehighs", "white kneehighs", "mismatched thighhighs", "loose socks", "high heel boots", "cutoff pantyhose", "lace-trimmed pantyhose", "brown pantyhose", "strappy heels", "gold footwear", "platform heels", "fishnet pantyhose", "see-through pantyhose"]],
 [HAND,["elbow pads", "armband", "green armband", "leather bracers", "ankle cuffs", "cuffs", "white gloves", "puffy short sleeves", "puffy long sleeves", "frilled puffy short sleeves", "ring", "striped arm warmers", "arm warmers", "striped gloves", "armlet", "spiked armlet", "sleeves past fingers", "multicolored gloves", "red gloves", "two-tone gloves", "asymmetrical gloves", "feather-trimmed sleeves", "lace gloves", "fingerless lace gloves", "velvet gloves", "leather gloves", "long gloves", "lace cuffs", "white elbow gloves", "sleeve bow", "cross-laced sleeves", "pink sleeves", "lace sleeves", "arm ribbon", "bridal gauntlets", "black armored gloves", "white armored gloves", "blue armored gloves"]],
 [DET,["knee pads", "shiny clothes", "zipper", "shoulder strap", "hip armor", "suspenders", "belt chain", "open clothes", "plaid clothes", "plaid", "studded belt", "rhinestone belt", "white belt", "corset belt", "black ribbon", "velvet ribbon", "pom pom \\(cheerleading\\)", "back bow", "red bow", "black bow", "blue bow", "striped bow", "satin bow", "black necktie", "striped necktie", "black bowtie", "pink bowtie", "blue bowtie", "red bowtie", "white bowtie", "red neckerchief", "black neckerchief", "red waist cape", "blue tabard", "green apron", "lace apron", "ribbon sash", "red sash", "lace collar", "white lace collar", "ruffled collar", "frilled shirt collar", "lace overlay", "japanese clothes", "chinese clothes", "biker clothes", "baggy clothes", "double-breasted", "buttons", "front buttons", "golden button", "cow print", "pink cow print", "vertical striped print", "hood", "hood up", "pelvic curtain", "thigh cutout", "center frills", "scalloped trim", "o-ring thigh strap", "heart o-ring", "shirt tucked in", "shirt partially tucked in", "sweater tucked in", "sweater partially tucked in", "sweater under shirt", "garter belt", "gold garter straps", "garter ring", "corset lacing", "sheer shoulder cutout", "navel cutout", "thong", "taut clothes", "tight clothes", "chest harness", "chest strap", "harness", "crop top overhang"]],
 [ACC,["headband", "rabbit ears", "police hat", "bridal veil", "hair bow", "bow headband", "hair band", "ribbon choker", "lace-trimmed choker", "lace choker", "heart choker", "pendant choker", "spiked choker", "frilled choker", "red choker", "brown choker", "green choker", "choker collar", "detached collar", "collar", "metal collar", "belt collar", "black collar", "spiked collar", "animal collar", "pink collar", "o-ring collar", "crescent earrings", "multiple earrings", "single earring", "gold earrings", "gold hoop earrings", "chain necklace", "cameo necklace", "hat ornament", "cross hair ornament", "tassel hair ornament", "black hat", "witch hat", "mini hat", "mini hat fascinator", "newsboy cap", "peaked cap", "shako cap", "bonnet", "black bonnet", "black headwear", "blue headwear", "black hairband", "gold hairband", "white hair ribbon", "blue hair ribbon", "forehead circlet", "silver forehead circlet", "combat helmet", "mouth mask"]],
 [OUS_SO,["highleg leotard", "latex bodysuit", "bodystocking", "blue leotard", "latex maid", "bunny onesie", "strapless white leotard", "chest cutout lace wedding dress", "latex bodycon dress", "ribbed leotard", "leotard sweater", "sleeved leotard", "turtleneck leotard", "tight dress", "white leotard", "purple leotard", "highleg miko", "virgin killer outfit", "white nightgown", "black nightgown", "pink nightgown", "frilled nightgown", "blue nightgown", "purple nightgown", "see-through nightgown", "pink mini dress negligee", "open-chest sweater", "black corset", "see-through capelet", "white panties", "purple panties", "fishnet pantyhose", "see-through pantyhose", "garter belt", "gold garter straps", "garter ring", "corset lacing", "sheer shoulder cutout", "navel cutout", "thong", "taut clothes", "tight clothes", "chest harness", "chest strap", "harness", "crop top overhang"]],
 [T.find(t=>t.n==="Escola").o,["volleyball uniform", "hogwarts uniform", "sailor senshi uniform", "blue sailor collar", "classic uniform", "brown uniform", "red uniform", "black uniform", "pink uniform"]]];
EXTRA7.forEach(([a,x])=>x.forEach(t=>{if(!a.includes(t))a.push(t);}));
