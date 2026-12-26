const data = {
  girl: {
    title:"GIRL", label:"女の子専用",
    fields:[
      ["hair","髪型",["ロングウェーブ","ストレートロング","ゆるふわツインテール","ポニーテール","ボブヘア","姫カット","ハーフアップ","お団子ヘア"]],
      ["hairColor","髪色",["艶のある黒髪","ミルクティーベージュ","パステルピンク","ラベンダーグラデーション","シルバーアッシュ","ピンク×ブルーのグラデーション","ブラウン×インナーカラー"]],
      ["face","顔立ち",["透明感のある可愛い顔立ち","ドーリーで華やかな顔立ち","清楚で優しい顔立ち","韓国風の洗練された顔立ち","小悪魔っぽい愛らしい顔立ち"]],
      ["eyes","目元・メイク",["大きく潤んだ瞳、オーバーアイライン、ぷっくり涙袋","垂れ目、繊細な長いまつ毛、ピンクメイク","猫目、跳ね上げアイライン、ラメメイク","宝石のような瞳、繊細なアイメイク","ナチュラルな目元、透明感メイク"]],
      ["fashion","ファッション",["量産型・ガーリー","地雷系・ダークフェミニン","韓国風カジュアル","Y2K・平成ギャル","清楚・フェミニン","ロリータ・ドーリー","ストリート・カジュアル"]],
      ["accessory","アクセサリー",["リボン・パール・ハートアクセサリー","華奢なシルバージュエリー","大きめリボンとビジュー","星・月モチーフのアクセサリー","チョーカー・ピアス・リング","アクセサリー控えめ"]],
      ["item","持ち物",["スマートフォン","小さなハンドバッグ","ぬいぐるみ","ドリンクカップ","花束","持ち物なし"]],
      ["mood","雰囲気",["ふんわり優しく癒やし系","甘くロマンティック","キラキラ華やか","ミステリアスで幻想的","元気でポップ","クールで都会的"]],
      ["background","背景・光",["淡いピンクのパステル背景、柔らかな光","おしゃれなカフェ、自然光","幻想的な光ときらめく粒子","シンプルなオフホワイト背景","夜景とネオンライト","花に囲まれた空間"]]
    ],
    negative:"low quality, blurry, bad anatomy, deformed hands, extra fingers, missing fingers, poorly drawn face, asymmetrical eyes, distorted body, duplicate, text, logo, watermark"
  },
  neutral: {
    title:"NEUTRAL", label:"中性的専用",
    fields:[
      ["hair","髪型",["ミディアムレイヤー","ウルフカット","センターパート","長めの前髪で目元にかかる髪","ショートレイヤー","肩までのストレートヘア","アシンメトリーヘア"]],
      ["hairColor","髪色",["シルバーアッシュ","ホワイトブロンド","黒髪×シルバーインナー","くすみラベンダー","アッシュグレー","ミルクティーグレージュ","ブルーグレー"]],
      ["face","顔立ち",["中性的で整った繊細な顔立ち","美少年のような透明感のある顔立ち","性別を限定しないジェンダーレスな顔立ち","柔らかさとシャープさを併せ持つ顔立ち","涼しげでミステリアスな顔立ち"]],
      ["eyes","目元・メイク",["切れ長で透明感のある瞳、自然なまつ毛","大きめの宝石のような瞳、控えめなアイメイク","涼しげな目元、繊細なアイライン","柔らかな垂れ目、自然な涙袋","虹彩に星屑のような輝き"]],
      ["fashion","ファッション",["ジェンダーレスストリート","韓国モード系","サイバーY2K","オーバーサイズカジュアル","ミニマル・モノトーン","ゴシック・モード"]],
      ["accessory","アクセサリー",["シルバーのイヤーカフ・ピアス","細いチェーンネックレス","小ぶりなリングとブレスレット","個性的なメタルアクセサリー","アクセサリー控えめ"]],
      ["item","持ち物",["スマートフォン","ヘッドホン","カメラ","ドリンクカップ","持ち物なし"]],
      ["mood","雰囲気",["透明感と儚さ","クールで知的","アンニュイでミステリアス","柔らかく穏やか","近未来的でスタイリッシュ"]],
      ["background","背景・光",["淡いブルーグレーの背景、柔らかな光","都会の夜景とネオン","シンプルな無彩色背景","幻想的な光と粒子","近未来的な空間"]]
    ],
    negative:"low quality, blurry, bad anatomy, deformed hands, extra fingers, missing fingers, poorly drawn face, distorted body, exaggerated gender traits, overly sexualized features, duplicate, text, logo, watermark"
  },
  boy: {
    title:"BOY", label:"男の子専用",
    fields:[
      ["hair","髪型",["無造作なショートヘア","アップバング","センターパート","束感のあるマッシュショート","ツーブロック","ウルフカット","ラフなミディアムレイヤー"]],
      ["hairColor","髪色",["艶のある黒髪","アッシュグレー","ダークブラウン","シルバーアッシュ","ダークネイビー","ミルクティーベージュ","黒髪×明るいインナーカラー"]],
      ["face","顔立ち",["骨格の自然な立体感がある男性的な顔立ち","シャープな輪郭と整った男性的な顔立ち","精悍で端正な顔立ち","爽やかで健康的な青年の顔立ち","大人びたスマートな男性の顔立ち"]],
      ["eyes","目元・眉・口元",["切れ長の鋭い目、自然でしっかりした眉、短く控えめな下まつ毛、薄めで自然な唇","涼しげな目元、凛々しい眉、自然な上まつ毛、控えめな口元","鋭い眼差し、太すぎない直線的な眉、薄い唇","爽やかな目元、自然な眉、健康的で自然な口元","自信のある目つき、男性的な眉とシャープな目元"]],
      ["fashion","ファッション",["韓国ストリート・メンズ","モード系・テーラード","オラオラ系・強めストリート","スポーティー・アスレジャー","Y2Kメンズカジュアル","シンプルな大人カジュアル","レザージャケット・ロック系"]],
      ["accessory","アクセサリー",["シルバーチェーンと存在感のあるリング","小ぶりなピアスと腕時計","クロスモチーフのネックレス","メンズブレスレットとリング","アクセサリー控えめ"]],
      ["item","持ち物",["スマートフォン","ヘッドホン","キャップ・サングラス","ドリンクカップ","バイク用ヘルメット（小物として）","持ち物なし"]],
      ["mood","雰囲気",["クールでスマート、紳士的","ワイルドで自信に満ちた存在感","爽やかで親しみやすい","落ち着いた大人の余裕","強気でオラオラ系","知的で都会的"]],
      ["background","背景・光",["都会的なグレー背景、映画のような光","夜の街とネオンライト","シンプルなダーク背景","青空と自然光","ストリートの壁面、コントラストのある光","高級感のある室内"]]
    ],
    negative:"low quality, blurry, bad anatomy, deformed hands, extra fingers, missing fingers, poorly drawn face, feminine face, overly androgynous appearance, overly delicate facial features, exaggerated long eyelashes, heavy eye makeup, glossy full lips, doll-like face, duplicate, text, logo, watermark"
  }
};

let currentType="girl";
const fieldsEl=document.getElementById("fields");
const positiveEl=document.getElementById("positive");
const negativeEl=document.getElementById("negative");
const outputEl=document.getElementById("output");
const proportionEl=document.getElementById("proportion");

function renderFields(){
  const config=data[currentType];
  document.getElementById("form-title").innerHTML=`${config.title} <span>${config.label}</span>`;
  fieldsEl.innerHTML="";
  config.fields.forEach(([id,label,options])=>{
    const wrap=document.createElement("label");
    wrap.className="field";
    const title=document.createElement("span"); title.textContent=label;
    const select=document.createElement("select"); select.id="f-"+id;
    options.forEach((option,i)=>{const o=document.createElement("option");o.value=option;o.textContent=option;select.appendChild(o);});
    select.addEventListener("change",generate);
    wrap.append(title,select);fieldsEl.appendChild(wrap);
  });
  negativeEl.value=config.negative;
  generate();
}
function values(){
  const result={};
  data[currentType].fields.forEach(([id])=>{const el=document.getElementById("f-"+id);result[id]=el?el.value:"";});
  return result;
}
function generate(){
  const v=values(), config=data[currentType];
  const isMJ=outputEl.value==="nijimj";
  const base=currentType==="girl"?"1girl":currentType==="boy"?"1boy":"1person, androgynous appearance, gender-neutral look";
  const common=["masterpiece","best quality","highly detailed anime illustration","beautiful detailed eyes","clean lineart","soft detailed shading"];
  const prompt=[base,proportionEl.value,v.hair,v.hairColor,v.face,v.eyes,v.fashion,v.accessory,v.item,v.mood,v.background,...common].filter(Boolean);
  if(isMJ){
    positiveEl.value=prompt.join(", ")+", cinematic lighting, intricate details, beautiful composition --ar 2:3";
  }else{
    positiveEl.value=[
      `【キャラクター】${base}`,
      `【頭身・構図】${proportionEl.value}`,
      `【髪型】${v.hair}／【髪色】${v.hairColor}`,
      `【顔立ち】${v.face}`,
      `【目元・メイク】${v.eyes}`,
      `【ファッション】${v.fashion}`,
      `【アクセサリー】${v.accessory}／【持ち物】${v.item}`,
      `【雰囲気】${v.mood}`,
      `【背景・光】${v.background}`,
      `【画風】${common.join(", ")}`,
      "高品質で丁寧に描写。キャラクターの性別表現と選択した特徴を一貫させる。"
    ].join("\n");
  }
}
function setType(type){
  currentType=type;
  document.querySelectorAll(".type-card").forEach(b=>b.classList.toggle("active",b.dataset.type===type));
  document.body.dataset.type=type;
  renderFields();
}
function randomize(){
  data[currentType].fields.forEach(([id,,options])=>{
    const el=document.getElementById("f-"+id);
    if(el)el.selectedIndex=Math.floor(Math.random()*options.length);
  });
  generate();
}
function reset(){
  renderFields();
  proportionEl.selectedIndex=0;
  outputEl.selectedIndex=0;
  generate();
}
async function copyText(text){
  try{await navigator.clipboard.writeText(text);document.getElementById("notice").textContent="コピーしました！";}
  catch(e){document.getElementById("notice").textContent="コピーできませんでした。テキストを選択してコピーしてください。";}
}
document.querySelectorAll(".type-card").forEach(b=>b.addEventListener("click",()=>setType(b.dataset.type)));
document.getElementById("randomBtn").addEventListener("click",randomize);
document.getElementById("resetBtn").addEventListener("click",reset);
outputEl.addEventListener("change",generate);
proportionEl.addEventListener("change",generate);
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",()=>copyText(b.dataset.copy==="positive"?positiveEl.value:negativeEl.value)));
document.getElementById("copyAllBtn").addEventListener("click",()=>copyText("POSITIVE PROMPT\n"+positiveEl.value+"\n\nNEGATIVE PROMPT\n"+negativeEl.value));
setType("girl");
