const works = [
  {
    title: "幸せな家族",
    artwork: "assets/shiawase-na-kazoku.jpg",
    artworkAlt: "家や木々の間に家族が描かれた作品",
    note: "assets/note-shiawase-na-kazoku.png",
    noteAlt: "戦争が終わって、家をすぐに直して住めるようになった。",
  },
  {
    title: "青空",
    artwork: "assets/heiwa-na-aozora.jpg",
    artworkAlt: "青空の下に人、木、荷物が描かれた作品",
    note: "assets/note-aozora.png",
    noteAlt: "松葉杖をほうきに変えて青空を描いた。青空を描けば平和そうに見えるから。",
  },
  {
    title: "明るい日常",
    artwork: "assets/akarui-hibi.jpg",
    artworkAlt: "明るい部屋で人々が過ごす様子を描いた作品",
    note: "assets/note-akarui-nichijo.png",
    noteAlt: "いらない服を送る。いろいろなものを分け合う。",
  },
  {
    title: "大空をとぶ",
    artwork: "assets/ozora-no-tenshi.jpg",
    artworkAlt: "大空を飛ぶ天使が描かれた作品",
    note: "assets/note-ozora-no-tenshi.png",
    noteAlt: "天使が大空を飛んでいる。",
  },
  {
    title: "なにげない日常",
    artwork: "assets/nanigenai-nichijo.jpg",
    artworkAlt: "テントへ向かう子どもたちを描いた作品",
    note: "assets/note-nanigenai-nichijo.png",
    noteAlt: "戦争中には行けない学校へ、日常の中で行く。",
  },
  {
    title: "日常、公園",
    artwork: "assets/heiwa-na-nichijo-koen.jpg",
    artworkAlt: "公園のぶらんこと休む人々が描かれた作品",
    note: "assets/note-heiwa-na-nichijo-koen.png",
    noteAlt: "平和な公園で子どもがぶらんこをして、お母さんがハンモックで休んでいる。",
  },
  {
    title: "家で過ごす",
    artwork: "assets/heiwa-na-ie.jpg",
    artworkAlt: "家で親子が穏やかに過ごす様子を描いた作品",
    note: "assets/note-heiwa-na-ie.png",
    noteAlt: "みんなが健康に過ごしていて、戦争とは関係のない暮らしを送れることが平和につながると思いました。",
  },
  {
    title: "楽しい世界へ",
    artwork: "assets/ensoku-ni-iko.jpg",
    artworkAlt: "青空と木のそばで子どもが楽しむ様子を描いた作品",
    note: "assets/note-tanoshii-sekai.png",
    noteAlt: "残酷な世界から楽しい世界になった。",
  },
  {
    title: "新しい家",
    artwork: "assets/atarashii-ie.jpg",
    artworkAlt: "新しい家と扉、木が描かれた作品",
    note: "assets/note-atarashii-ie.png",
    noteAlt: "うれしいことも、かなしいこともない。",
  },
  ...[
    ["幸せな家ぞく", "11-28-51.0.jpg", "家族が食卓を囲み、幸せに暮らす世界。"],
    ["楽しい時間", "11-30-32.0.jpg", "戦争のない、楽しい時間を過ごせる世界。"],
    ["あるべき日常", "11-32-41.0.png", "子どもが好きな服を着て、安心して暮らせる日常。"],
    ["幸せな家ぞく", "11-35-12.0.jpg", "家族が一緒に暮らし、家で楽しく過ごせること。"],
    ["いつもの時間", "11-37-44.0.jpg", "公園で子どもが元気よく遊べる、いつもの時間。"],
    ["良い環境で学ぶ", "11-39-36.0.jpg", "子どもたちが安全な学校で学び、楽しく通えること。"],
    ["にじいろ学校", "11-42-40.0.jpg", "みんながつながり、あたたかい学校で学べること。"],
    ["カラフルな学校", "11-44-47.0.png", "一人ひとりが安心して学べる、カラフルな学校。"],
    ["赤ちゃん生まれた！", "14-33-30.0.png", "新しい命が生まれ、家族と暮らせるよろこび。"],
    ["GWに発見", "14-35-42.0.jpg", "家族と過ごし、笑顔で発見を分かち合う時間。"],
    ["みんなでお見舞い", "14-39-02.0.jpg", "病院にいる家族を、みんなでお見舞いに行けること。"],
    ["はたらきに行く大人", "14-40-55.0.jpg", "大人が安心して働き、家族を支えられる暮らし。"],
    ["すてきな学校にする", "14-43-10.0.jpg", "みんなで協力して、すてきな学校をつくること。"],
  ].map(([title, file, noteAlt]) => ({
    title,
    artwork: `assets/day2-art-v2/${file.replace(/\.(jpg|png)$/i, ".jpg")}?v=3`,
    artworkAlt: `${title}を描いた作品`,
    note: `assets/day2-notes-v2/${file.replace(/\.(jpg|png)$/i, ".png")}?v=4`,
    noteAlt,
  })),
  ...[
    ["りょこう", "pm-01", "家族で飛行機に乗ってりょこうする。"],
    ["楽しい日", "pm-03", "この家族が平和について、楽しいと思っている場面。"],
    ["明るい大きな学校", "pm-04", "木の学校をドーム形にして、子どもたちが楽しく学校に行っている様子。"],
    ["うさぎのひみつきち", "pm-05", "うさぎのひみつきちに子どもたちが向かっている様子。"],
    ["キャンプに行く子どもたち", "pm-06", "子どもたちが平和にキャンプに行っています。晴れていて、きれいなキャンプ場です。"],
    ["家", "pm-07", "平和な世界に住んでいる動物の家の中。"],
    ["しあわせな親子", "pm-09", "家で楽しくのんびりしている親子の様子。"],
    ["きれいな世界", "pm-10", "天気がとてもきれいで、子どもが遊んでいる世界。"],
  ].map(([title, stem, noteAlt]) => ({
    title,
    artwork: `assets/pm-art/${stem}.jpg?v=1`,
    artworkAlt: `${title}を描いた作品`,
    note: `assets/pm-notes/${stem}.png?v=${stem === "pm-04" ? 3 : 1}`,
    noteAlt,
  })),
  ...[
    ["人も動物も自由に", "animal-01", "忠犬ハチ公のような場面。飼い主と犬がじゃれあうような場面。"],
    ["赤い実", "animal-02", "さるも人もゆたかな森で同じ物を食べているところ。"],
    ["どうぶつえん", "animal-03", "ぞうの体をきれいにしたり、人間に世話をしてもらってよろこんでいる。"],
    ["あたらしいいのち", "animal-04", "人間のなかまたちへ、命の誕生。"],
  ].map(([title, stem, noteAlt]) => ({
    title,
    artwork: `assets/animal-art/${stem}.jpg?v=2`,
    artworkAlt: `${title}を描いた作品`,
    note: `assets/animal-notes/${stem}.png?v=2`,
    noteAlt,
  })),
];

const importedSpecs = [
  ["china-01", "家でテレビを見る"], ["china-02", "公園で遊ぶ"],
  ["china-03", "テレビでつながる"], ["china-04", "友だちと学校へ"],
  ["china-05", "家族と暮らす"], ["china-06", "学校で笑う"],
  ["china-07", "何気ない生活"], ["china-08", "家族と遊ぶ"],
  ["china-09", "家族と一緒に"], ["china-10", "公園で遊ぶ子ども"],
  ["china-11", "家に帰る子ども"], ["china-12", "みんなの笑顔"],
  ["china-13", "楽しく遊ぶ"],
  ["china-15", "安心してテレビを見る"],
  ["japan-01", "みんなで遊ぶ"], ["japan-02", "お花畑"],
  ["japan-03", "キャンプ"], ["japan-04", "友だちと食事"],
  ["japan-05", "公園で過ごす"], ["japan-06", "ネコカフェ"],
  ["japan-07", "木を見ながらお話"], ["japan-08", "家族で食事"],
  ["japan-09", "家族の家"], ["japan-10", "親子でキャンプ"],
  ["japan-12", "友だちと遊ぶ"],
  ["japan-13", "学校で学ぶ"], ["japan-14", "小学校の子どもたち"],
  ["ukraine-01", "家族と木"], ["ukraine-02", "旅行へ"],
  ["ukraine-03", "笑顔で話す"], ["ukraine-04", "世界をめぐる"],
  ["ukraine-05", "家族の暮らし"], ["ukraine-06", "海辺の家族"],
  ["ukraine-09", "日本へ旅行"],
  ["ukraine-10", "幸せを運ぶ"], ["ukraine-11", "家族の安心"],
  ["ukraine-14", "楽しい休日"],
];

works.push(...importedSpecs.map(([id, title]) => ({
  title,
  artwork: `assets/imported-batch-3/${id}/artwork.png?v=1`,
  artworkAlt: `${title}を描いた作品`,
  note: `assets/imported-batch-3/${id}/description.png?v=1`,
  noteAlt: `${title}についての手書きの説明`,
})));

const warStoryConfigs = {
  9:  { warStoryId: "japan-working-girl", peaceHotspot: [45, 59, 18, 22], warHotspot: [43, 47, 39, 49], pieceType: "物品", pieceName: "缶詰" },
  10: { warStoryId: "japan-working-girl", peaceHotspot: [42, 62, 20, 22], warHotspot: [43, 47, 39, 49], pieceType: "物品", pieceName: "缶詰" },
  11: { warStoryId: "gaza-child", peaceHotspot: [42, 28, 18, 36], warHotspot: [53, 46, 21, 35], pieceType: "物品", pieceName: "服" },
  12: { warStoryId: "ukraine-family", peaceHotspot: [4, 43, 20, 44], warHotspot: [76, 31, 16, 60], pieceType: "物品", pieceName: "松葉杖" },
  13: { warStoryId: "china-child", peaceHotspot: [36, 22, 21, 57], warHotspot: [43, 34, 22, 51], pieceType: "物品", pieceName: "背負いかご" },
  14: { warStoryId: "syria-school", peaceHotspot: [66, 46, 30, 43], warHotspot: [37, 39, 31, 49], pieceType: "環境", pieceName: "テント" },
  15: { warStoryId: "syria-school", peaceHotspot: [15, 19, 17, 38], warHotspot: [41, 49, 24, 39], pieceType: "物品", pieceName: "ランドセル" },
  16: { warStoryId: "syria-school", peaceHotspot: [67, 14, 16, 39], warHotspot: [41, 49, 24, 39], pieceType: "物品", pieceName: "ランドセル" },
  17: { warStoryId: "gaza-child", peaceHotspot: [71, 36, 18, 42], warHotspot: [53, 46, 21, 35], pieceType: "物品", pieceName: "服" },
  18: { warStoryId: "gaza-child", peaceHotspot: [76, 38, 17, 39], warHotspot: [53, 46, 21, 35], pieceType: "物品", pieceName: "服" },
  19: { warStoryId: "ukraine-family", peaceHotspot: [88, 35, 10, 43], warHotspot: [76, 31, 16, 60], pieceType: "物品", pieceName: "松葉杖" },
  20: { warStoryId: "china-child", peaceHotspot: [55, 24, 20, 55], warHotspot: [43, 34, 22, 51], pieceType: "物品", pieceName: "背負いかご" },
  21: { warStoryId: "syria-school", peaceHotspot: [61, 30, 15, 42], warHotspot: [41, 49, 24, 39], pieceType: "物品", pieceName: "ランドセル" },
  30: { warStoryId: "animal-dog", peaceHotspot: [48, 23, 39, 52], warHotspot: [18, 13, 63, 39], pieceType: "動物", pieceName: "犬" },
  31: { warStoryId: "animal-monkey", peaceHotspot: [42, 15, 30, 38], warHotspot: [28, 7, 38, 42], pieceType: "動物", pieceName: "猿" },
  32: { warStoryId: "animal-elephant", peaceHotspot: [48, 18, 31, 55], warHotspot: [41, 42, 23, 48], pieceType: "動物", pieceName: "象" },
  33: { warStoryId: "animal-cow", peaceHotspot: [54, 31, 38, 53], warHotspot: [50, 41, 42, 53], pieceType: "動物", pieceName: "牛" },
};

Object.entries(warStoryConfigs).forEach(([index, config]) => Object.assign(works[index], config));

const warStoryText = {
  "japan-working-girl": ["働く少女", "日本・千葉県 −1938年 缶詰の出来るまで\n撮影者：不詳　所蔵：日本写真保存センター\nURL：https://jpsearch.go.jp/item/photo-00045_00013_0018"],
  "china-child": ["ゴミ拾い子供", "中国・重慶市 −1930年代 廃墟でゴミ拾いの子ども\n撮影者：Harrison Forman\nURL：https://ww2db.com/image.php?image_id=30327"],
  "ukraine-family": ["家族の避難", "ウクライナ・リヴィウ市 −2022年3月 鉄道駅付近での避難民\n撮影：Bumble-Dee\nURL：Depositphotos.com"],
  "syria-school": ["テントの教室に行く", "シリア・イドリブ−2021年9月 テントの学校へ行く子供たち\nカメラマン：Ahmed akacha\nデーターソース：https://pixabay.com"],
  "gaza-child": ["服をひろう子ども", "パレスチナ.ガザ−2023年8月 子どもががれきの中で服をひろっている\nカメラマン：hosnysalah\nデーターソース：https://pixabay.com"],
  "animal-dog": ["訓練を受ける犬", "1940年10月、中国・北京にて、爆弾を探知する訓練を受ける軍用犬。"],
  "animal-monkey": ["軍人と猿", "1943年6月、南部インド・ミャンマー戦線で、猿と遊ぶ軍人。"],
  "animal-elephant": ["象の部隊", "1942年9月、日本軍の建設部隊の補助として集められた象の部隊。"],
  "animal-cow": ["軍隊と乳牛", "1939年10月、中国・南京の郊外において、教練する軍隊と乳牛のようす。"],
};

const warHotspots = {
  "japan-working-girl": [43, 47, 39, 49], "china-child": [43, 34, 22, 51],
  "ukraine-family": [62, 54, 34, 39], "syria-school": [37, 39, 31, 49],
  "gaza-child": [53, 46, 21, 35], "animal-dog": [18, 13, 63, 39],
  "animal-monkey": [28, 7, 38, 42], "animal-elephant": [41, 42, 23, 48],
  "animal-cow": [50, 41, 42, 53],
};

const fallbackStories = [
  ["ukraine-family", "家族", [31, 22, 38, 58]], ["ukraine-family", "荷物", [53, 42, 31, 42]],
  ["gaza-child", "服", [35, 22, 30, 55]], ["gaza-child", "人物", [36, 18, 28, 62]],
  ["syria-school", "ランドセル", [29, 20, 39, 57]], ["china-child", "人物", [34, 20, 31, 60]],
  ["ukraine-family", "家族", [30, 20, 40, 60]], ["china-child", "人物", [33, 21, 34, 58]],
  ["china-child", "家", [28, 19, 44, 61]],
  ["ukraine-family", "荷物", [32, 22, 36, 56]], ["ukraine-family", "家族", [27, 18, 46, 64]],
  ["syria-school", "ランドセル", [30, 19, 40, 61]], ["china-child", "人物", [32, 18, 36, 64]],
  ["syria-school", "テント", [25, 22, 50, 54]], ["ukraine-family", "家", [28, 18, 44, 64]],
  ["japan-working-girl", "食事", [27, 24, 46, 52]], ["china-child", "人物", [31, 18, 38, 64]],
];

fallbackStories.forEach(([warStoryId, pieceName, peaceHotspot], index) => {
  const workIndex = index < 9 ? index : index + 13;
  if (!works[workIndex]?.warStoryId) Object.assign(works[workIndex], {
    warStoryId, peaceHotspot, warHotspot: warHotspots[warStoryId], pieceType: "作品の要素", pieceName,
  });
});

importedSpecs.forEach(([id], offset) => {
  const work = works[34 + offset];
  const warStoryId = id.startsWith("china-") ? "china-child" : id.startsWith("japan-") ? "japan-working-girl" : "ukraine-family";
  Object.assign(work, {
    warStoryId,
    peaceHotspot: [32 + (offset % 3) * 3, 21 + (offset % 2) * 4, 34, 54],
    warHotspot: warHotspots[warStoryId],
    pieceType: "作品の要素",
    pieceName: id.startsWith("china-") ? "人物" : id.startsWith("japan-") ? "缶詰や人物" : "家族や荷物",
  });
});

// 作品詳細では、作品画像そのものを静かな探索入口として扱う。
works.forEach((work) => {
  if (work.warStoryId) work.peaceHotspot = [0, 0, 100, 100];
});

const viewport = document.querySelector(".viewport");
const world = document.querySelector(".world");

importedSpecs.forEach(([id, title], offset) => {
  const button = document.createElement("button");
  button.className = "fragment fragment--imported";
  button.type = "button";
  button.dataset.index = String(34 + offset);
  button.setAttribute("aria-label", `${title}を開く`);

  const image = document.createElement("img");
  image.src = `assets/imported-batch-3/${id}/element.png?v=2`;
  image.alt = `${title}の切り抜き`;
  image.draggable = false;

  const prompt = document.createElement("span");
  prompt.className = "fragment__prompt";
  prompt.setAttribute("aria-hidden", "true");
  prompt.textContent = "平和とは＿";

  button.append(image, prompt);
  world.append(button);
});

const fragments = [...document.querySelectorAll(".fragment")];
const detail = document.querySelector(".detail");
const detailAnswer = document.querySelector("#detail-answer");
const detailArt = document.querySelector("#detail-art");
const detailNote = document.querySelector("#detail-note");
const detailPrompt = document.querySelector("#detail-title .detail__prompt");
const detailWarArt = document.querySelector("#detail-war-art");
const detailWarText = document.querySelector("#detail-war-text");
const peaceWorld = document.querySelector(".detail__world--peace");
const warWorld = document.querySelector(".detail__world--war");
const peaceHotspot = document.querySelector("#peace-hotspot");
const warHotspot = document.querySelector("#war-hotspot");
const peaceHotspotLayer = document.querySelector("#peace-hotspot-layer");
const warHotspotLayer = document.querySelector("#war-hotspot-layer");
const musicToggle = document.querySelector(".music-toggle");
const backgroundMusic = document.querySelector(".background-music");

backgroundMusic.volume = 0.42;

function updateMusicControl(isPlaying) {
  musicToggle.dataset.playing = String(isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", isPlaying ? "音楽を一時停止" : "音楽を再生");
}

musicToggle.addEventListener("click", async () => {
  if (!backgroundMusic.paused) {
    backgroundMusic.pause();
    updateMusicControl(false);
    return;
  }

  try {
    await backgroundMusic.play();
    updateMusicControl(true);
  } catch {
    updateMusicControl(false);
  }
});

backgroundMusic.addEventListener("pause", () => updateMusicControl(false));
backgroundMusic.addEventListener("play", () => updateMusicControl(true));

const WORLD_WIDTH = 6800;
const WORLD_HEIGHT = 1460;
const INITIAL_VIEW_WIDTH = 1280;
const HORIZONTAL_MARGIN = 88;
const VERTICAL_MARGIN = 88;
const pointers = new Map();
let panX = 0;
let panY = 0;
let gesture;
let activeFragment;
let activeWork;
let activeWorkIndex = -1;
let detailWorld = "peace";
let suppressNextClick = false;
let transitioning = false;

function setHotspot(button, values, pieceName, destination) {
  if (!values) {
    button.hidden = true;
    return;
  }
  const [left, top, width, height] = values;
  button.hidden = false;
  Object.assign(button.style, { left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` });
  button.setAttribute("aria-label", `${pieceName}から${destination}を見る`);
}

function fitHotspotLayer(image, layer) {
  const frame = image.closest(".detail__art-frame");
  if (!frame || !image.naturalWidth || !image.naturalHeight) return;
  const scale = Math.min(frame.clientWidth / image.naturalWidth, frame.clientHeight / image.naturalHeight);
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  Object.assign(layer.style, {
    width: `${width}px`, height: `${height}px`,
    left: `${(frame.clientWidth - width) / 2}px`, top: `${(frame.clientHeight - height) / 2}px`,
  });
}

function fitHotspots() {
  fitHotspotLayer(detailArt, peaceHotspotLayer);
  fitHotspotLayer(detailWarArt, warHotspotLayer);
}

async function loadWarStory(work) {
  if (!work.warStoryId) return;
  const base = `assets/war-stories/${work.warStoryId}`;
  detailWarArt.src = `${base}/photo.png?v=2`;
  detailWarArt.alt = `${work.pieceName}が写る戦争の記録写真`;
  const [title, description] = warStoryText[work.warStoryId];
  work.warTitle = title;
  detailWarText.textContent = description;
  try { await detailWarArt.decode(); } catch {}
  setHotspot(peaceHotspot, work.peaceHotspot, work.pieceName, "戦争の記憶");
  setHotspot(warHotspot, work.warHotspot, work.pieceName, "平和の作品");
  requestAnimationFrame(fitHotspots);
}

function setDetailWorld(world) {
  if (!activeWork?.warStoryId) return;
  detailWorld = world;
  detail.dataset.world = world;
  const isWar = world === "war";
  detailPrompt.textContent = isWar ? "戦争とは" : "平和とは";
  detailAnswer.textContent = isWar ? activeWork.warTitle : activeWork.title;
  peaceWorld.setAttribute("aria-hidden", String(isWar));
  warWorld.setAttribute("aria-hidden", String(!isWar));
  (isWar ? warHotspot : peaceHotspot).focus({ preventScroll: true });
}

function shuffledIndexes(length) {
  const values = Array.from({ length }, (_, index) => index);
  let seed = 20261129;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let index = values.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [values[index], values[swapIndex]] = [values[swapIndex], values[index]];
  }
  return values;
}

const visualOrder = shuffledIndexes(fragments.length);
const rowSizes = [18, 18, 18, 17];
const rowStarts = rowSizes.reduce((starts, size, index) => {
  starts.push((starts[index - 1] || 0) + (rowSizes[index - 1] || 0));
  return starts;
}, []);

visualOrder.forEach((fragmentIndex, visualIndex) => {
  const row = rowSizes.findIndex((size, index) => visualIndex < rowStarts[index] + size);
  const column = visualIndex - rowStarts[row];
  const fragment = fragments[fragmentIndex];
  const jitterX = ((fragmentIndex * 37) % 35) - 17;
  const jitterY = ((fragmentIndex * 53) % 25) - 12;
  fragment.style.left = `${180 + column * 370 + (row % 2) * 46 + jitterX}px`;
  fragment.style.top = `${130 + row * 330 + jitterY}px`;
});

function clampPanY(value) {
  const maximum = VERTICAL_MARGIN;
  const minimum = Math.min(maximum, window.innerHeight - WORLD_HEIGHT - VERTICAL_MARGIN);
  return Math.min(maximum, Math.max(minimum, value));
}

function clampPanX(value) {
  const maximum = HORIZONTAL_MARGIN;
  const minimum = Math.min(maximum, window.innerWidth - WORLD_WIDTH - HORIZONTAL_MARGIN);
  return Math.min(maximum, Math.max(minimum, value));
}

function renderCanvas() {
  world.style.setProperty("--pan-x", `${panX}px`);
  world.style.setProperty("--pan-y", `${panY}px`);
}

function centerCanvas() {
  panX = clampPanX((window.innerWidth - INITIAL_VIEW_WIDTH) / 2);
  panY = clampPanY(VERTICAL_MARGIN);
  renderCanvas();
}

function setInteracted() {
  viewport.classList.add("has-interacted");
}

async function animateSharedFallback(source, target, update) {
  const sourceRect = source.getBoundingClientRect();
  const clone = source.cloneNode(true);
  clone.className = "shared-transition-clone";
  Object.assign(clone.style, {
    left: `${sourceRect.left}px`,
    top: `${sourceRect.top}px`,
    width: `${sourceRect.width}px`,
    height: `${sourceRect.height}px`,
  });
  document.body.append(clone);
  update();
  target.style.opacity = "0";
  const targetRect = target.getBoundingClientRect();
  const animation = clone.animate([
    {
      left: `${sourceRect.left}px`,
      top: `${sourceRect.top}px`,
      width: `${sourceRect.width}px`,
      height: `${sourceRect.height}px`,
    },
    {
      left: `${targetRect.left}px`,
      top: `${targetRect.top}px`,
      width: `${targetRect.width}px`,
      height: `${targetRect.height}px`,
    },
  ], {
    duration: 520,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    fill: "forwards",
  });
  try {
    await animation.finished;
  } finally {
    target.style.opacity = "";
    clone.remove();
  }
}

function beginGesture() {
  const active = [...pointers.values()];
  if (active.length === 1) {
    gesture = {
      kind: "pan",
      startX: active[0].x,
      startY: active[0].y,
      panX,
      panY,
      moved: false,
      origin: active[0].target,
    };
  }
}

viewport.addEventListener("pointerdown", (event) => {
  if (detail.classList.contains("is-visible")) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, target: event.target });
  beginGesture();
});

viewport.addEventListener("pointermove", (event) => {
  if (!pointers.has(event.pointerId)) return;
  const previous = pointers.get(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, target: previous.target });
  const active = [...pointers.values()];

  if (active.length !== 1) return;

  if (gesture?.kind !== "pan") beginGesture();
  const dx = event.clientX - gesture.startX;
  const dy = event.clientY - gesture.startY;
  if (Math.hypot(dx, dy) > 5) {
    gesture.moved = true;
    viewport.classList.add("is-dragging");
    setInteracted();
  }
  panX = clampPanX(gesture.panX + dx);
  panY = clampPanY(gesture.panY + dy);
  renderCanvas();
});

function endPointer(event) {
  if (!pointers.has(event.pointerId)) return;
  suppressNextClick = Boolean(gesture?.moved);
  pointers.delete(event.pointerId);
  viewport.classList.remove("is-dragging");
  if (pointers.size) beginGesture();
  else gesture = undefined;
}

viewport.addEventListener("pointerup", endPointer);
viewport.addEventListener("pointercancel", endPointer);

viewport.addEventListener("wheel", (event) => {
  if (detail.classList.contains("is-visible")) return;
  event.preventDefault();
  panX = clampPanX(panX - (event.deltaX || event.deltaY * 0.35));
  panY = clampPanY(panY - event.deltaY);
  setInteracted();
  renderCanvas();
}, { passive: false });

viewport.addEventListener("keydown", (event) => {
  if (detail.classList.contains("is-visible")) return;
  const step = event.shiftKey ? 180 : 72;
  let handled = true;
  if (event.key === "ArrowLeft") panX = clampPanX(panX + step);
  else if (event.key === "ArrowRight") panX = clampPanX(panX - step);
  else if (event.key === "ArrowUp") panY = clampPanY(panY + step);
  else if (event.key === "ArrowDown") panY = clampPanY(panY - step);
  else if (event.key === "0") centerCanvas();
  else handled = false;
  if (handled) {
    event.preventDefault();
    setInteracted();
    renderCanvas();
  }
});

async function openWork(index, fragment) {
  if (suppressNextClick) {
    suppressNextClick = false;
    return;
  }
  if (transitioning) return;
  transitioning = true;
  activeFragment = fragment;
  activeWorkIndex = index;
  activeFragment.classList.add("is-selected");
  const work = works[index];
  activeWork = work;
  detailWorld = "peace";
  detail.dataset.world = "peace";
  detailPrompt.textContent = "平和とは";

  detailAnswer.textContent = work.title;
  detailArt.src = work.artwork;
  detailArt.alt = work.artworkAlt;
  detailNote.src = work.note;
  detailNote.alt = work.noteAlt;
  detailNote.closest('.detail__note-frame').hidden = !work.note;
  peaceHotspot.hidden = !work.warStoryId;
  warHotspot.hidden = !work.warStoryId;
  try {
    await detailArt.decode();
  } catch {}
  if (work.warStoryId) await loadWarStory(work);

  const sourceImage = fragment.querySelector("img");
  const reveal = () => {
    sourceImage.style.viewTransitionName = "";
    detailArt.style.viewTransitionName = "selected-work";
    detail.classList.add("is-visible", "is-open");
    detail.setAttribute("aria-hidden", "false");
    document.body.classList.add("detail-open");
  };

  if (document.startViewTransition) {
    sourceImage.style.viewTransitionName = "selected-work";
    const transition = document.startViewTransition(reveal);
    try {
      await transition.finished;
    } finally {
      detailArt.style.viewTransitionName = "";
    }
  } else {
    await animateSharedFallback(sourceImage, detailArt, reveal);
  }

  detail.focus({ preventScroll: true });
  requestAnimationFrame(fitHotspots);
  transitioning = false;
}

async function closeWork() {
  if (!detail.classList.contains("is-visible") || transitioning) return;
  transitioning = true;
  detail.dataset.world = "peace";
  detailWorld = "peace";
  const targetImage = activeFragment?.querySelector("img");
  const conceal = () => {
    detailArt.style.viewTransitionName = "";
    if (targetImage) targetImage.style.viewTransitionName = "selected-work";
    detail.classList.remove("is-open", "is-visible");
    detail.setAttribute("aria-hidden", "true");
  };

  if (document.startViewTransition && targetImage) {
    detailArt.style.viewTransitionName = "selected-work";
    const transition = document.startViewTransition(conceal);
    try {
      await transition.finished;
    } finally {
      targetImage.style.viewTransitionName = "";
    }
  } else {
    await animateSharedFallback(detailArt, targetImage, conceal);
  }

  activeFragment?.classList.remove("is-selected");
  document.body.classList.remove("detail-open");
  activeFragment?.focus({ preventScroll: true });
  activeWork = undefined;
  activeWorkIndex = -1;
  transitioning = false;
}

fragments.forEach((fragment, index) => {
  fragment.addEventListener("click", () => openWork(index, fragment));
});
detail.addEventListener("click", (event) => {
  if (event.target === detail) closeWork();
});
detail.addEventListener("pointermove", (event) => {
  detail.classList.toggle("is-backdrop-hover", event.target === detail);
});
detail.addEventListener("pointerleave", () => detail.classList.remove("is-backdrop-hover"));
peaceHotspot.addEventListener("click", (event) => {
  event.stopPropagation();
  setDetailWorld("war");
});
peaceHotspot.addEventListener("pointermove", (event) => {
  const rect = peaceHotspot.getBoundingClientRect();
  const x = Math.min(Math.max(event.clientX - rect.left + 18, 76), rect.width - 76);
  const y = Math.min(Math.max(event.clientY - rect.top + 22, 28), rect.height - 28);
  peaceHotspot.style.setProperty("--prompt-x", `${x}px`);
  peaceHotspot.style.setProperty("--prompt-y", `${y}px`);
});
warHotspot.addEventListener("click", (event) => {
  event.stopPropagation();
  setDetailWorld("peace");
});
warWorld.addEventListener("click", () => setDetailWorld("peace"));
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeWork();
});
window.addEventListener("resize", () => {
  if (detail.classList.contains("is-visible")) fitHotspots();
  if (!viewport.classList.contains("has-interacted")) centerCanvas();
  else {
    panX = clampPanX(panX);
    panY = clampPanY(panY);
    renderCanvas();
  }
});

centerCanvas();
