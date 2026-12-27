// Shared editorial layout for the ten language editions.
const labels = {
 ja:['作品順','東京からの沿線順','並べて見る','映画','車窓','名古屋と京都の鉄道博物館へ','2026年11月17日に大丸東京店での展示は終了しました。','13年間','担当編集者と毎日電話','週15ページ','『Dr.スランプ』の原稿'],
 en:['Series order','From Tokyo','Compare','Film','Train window','Railway museums in Nagoya and Kyoto','The exhibition at Daimaru Tokyo ended on November 17, 2026.','13 years','Daily calls with his editor','15 pages a week','Dr. Slump manuscripts'],
 de:['Reihenfolge','Ab Tokio','Vergleich','Film','Zugfenster','Eisenbahnmuseen in Nagoya und Kyoto','Die Ausstellung im Kaufhaus Daimaru in Tokio endete am 17. November 2026.','13 Jahre','Täglich mit dem Redakteur telefoniert','15 Seiten pro Woche','Manuskript für Dr. Slump'],
 es:['Por obra','Desde Tokio','Comparar','Película','Ventanilla','Museos ferroviarios en Nagoya y Kioto','La exposición de Daimaru Tokio terminó el 17 de noviembre de 2026.','13 años','Llamadas diarias a su editor','15 páginas semanales','Manuscrito de Dr. Slump'],
 fr:['Par œuvre','Depuis Tokyo','Comparer','Film','Depuis le train','Musées ferroviaires à Nagoya et Kyoto','L’exposition au Daimaru de Tokyo a pris fin le 17 novembre 2026.','13 ans','Un appel quotidien avec son éditeur','15 pages par semaine','Planches de Dr Slump'],
 it:['Per opera','Da Tokyo','Confronta','Film','Dal treno','Musei ferroviari a Nagoya e Kyoto','La mostra al Daimaru di Tokyo si è conclusa il 17 novembre 2026.','13 anni','Telefonate quotidiane con il suo editor','15 pagine a settimana','Tavole di Dr. Slump'],
 ko:['작품순','도쿄 출발순','비교하기','영화','차창','나고야와 교토의 철도 박물관','다이마루 도쿄점 전시는 2026년 11월 17일에 종료되었습니다.','13년','담당 편집자와 매일 통화','매주 15쪽','닥터 슬럼프 원고'],
 th:['ตามผลงาน','จากโตเกียว','เปรียบเทียบ','ภาพยนตร์','วิวจากรถไฟ','พิพิธภัณฑ์รถไฟในนาโกย่าและเกียวโต','นิทรรศการที่ไดมารู โตเกียว สิ้นสุดเมื่อวันที่ 17 พฤศจิกายน 2026','13 ปี','คุยโทรศัพท์กับบรรณาธิการทุกวัน','15 หน้าต่อสัปดาห์','ต้นฉบับ Dr. Slump'],
 'zh-Hant':['作品順序','從東京出發','並排比較','電影','車窗','名古屋與京都的鐵道博物館','大丸東京店的展覽已於2026年11月17日結束。','13年','每天與責任編輯通電話','每週15頁','《怪博士與機器娃娃》原稿'],
 'zh-Hans':['作品顺序','从东京出发','并排比较','电影','车窗','名古屋和京都的铁道博物馆','大丸东京店的展览已于2026年11月17日结束。','13年','每天与责任编辑通电话','每周15页','《阿拉蕾》原稿']
};
export function sortControls(lang){
 const [series,route]=labels[lang];
 return `<div class="sort" hidden><button aria-pressed="true">${series}</button><button aria-pressed="false">${route}</button></div>`;
}

export function composeStory(doc,lang,slug,crop){
 const q=s=>doc.querySelector(s), all=s=>[...doc.querySelectorAll(s)];
 const node=(tag,cls,text)=>{
  const el=doc.createElement(tag);
  if(cls)el.className=cls;
  if(text)el.textContent=text;
  return el;
 };
 const t=labels[lang], ja=lang==='ja', copy=q('.stage-copy');
 const kicker=q('.stage-kicker');
 q('.story-context').replaceWith(q('.story-back'),kicker);
 kicker.className='folio';
 const jump=q('.stage-jump');
 if(jump)jump.className='read-on';
 const intro=q('.article-intro');
 if(intro && slug!=='dragonball') (intro.matches('div')?intro:intro.parentElement).remove();
 if(ja){
  const decks={
   dragonball:'名古屋を出て、車窓に清洲城が見えたら。<br>ここは鳥山明が、悟空の冒険を描いた町です。',
   godzilla:'新宿で見上げたゴジラを、今度は新幹線の窓から追いかけます。目印は、多摩川に架かる青い橋。',
   shogun:'虎永のモデルとなった徳川家康。<br>その勝負の地を、新幹線の窓から眺めます。',
   yurucamp:'夕日を待つリンと、湖の駅に着くなでしこ。<br>二人の旅を、浜名湖の地図に重ねます。',
   shinkalion:'白い車体に、青い帯。いつもの新幹線が、<br>巨大なロボットに変形したら？',
   'captain-tsubasa':'オリバー？　ホーリー？　それとも、翼？<br>世界の子どもたちが憧れた少年の町へ。'
  };
  q('.stage-deck').innerHTML=decks[slug];
 }
 const grid=copy.parentElement;
 grid.className='feature-shell stage-grid';
 const video=q('.story-stage figure.stage-video');
 if(video){
  video.className='video-cover stage-video';
  video.querySelector('iframe').loading='eager';
 }
 if(slug==='dragonball'){
  const note=node('details','work-note');
  note.append(node('summary','',jump.textContent.replace('↗','').trim()),intro.firstElementChild,jump);
  intro.parentElement.remove();
  const logo=q('.manga-logo');
  logo.className='print-logo';
  q('#chapter-3 h2').after(logo,note);
  grid.append(q('#chapter-5 figure'));
  const link=q('#chapter-5 p:last-child a').cloneNode(true);
  link.className='read-on';
  copy.append(link);
  const numbers=node('div','numbers');
  for(const i of [7,9]){
   const line=node('div');
   line.append(node('b','',t[i]),node('span','',t[i+1]));
   numbers.append(line);
  }
  q('#chapter-2 h2').after(numbers);
 }
 if(slug==='yurucamp'){
  const credit=q('.story-stage figcaption small');
  credit.lastChild.textContent=' · '+crop;
  all('.map-stop-list a').forEach((a,i)=>{
   a.dataset.num='0'+(i+1);
   const bold=a.querySelector('b');
   if(bold)bold.textContent=bold.textContent.replace(/^[①②③]\s*/,'');
  });
 }
 if(!video){
  const photo=q('.story-stage figure');
  photo.className='cover-shot';
  const img=photo.querySelector('img');
  img.loading='eager';img.fetchPriority='high';img.sizes='(max-width:760px) 100vw, 52vw';
 }
 if(slug==='shinkalion'){
  const link=node('a','read-on',t[5]+' ↓');
  link.href='#chapter-nagoya';
  copy.append(link);
  const models=node('div','models');
  for(const [name,show] of [['N700A','Shinkalion'],['N700S','Shinkalion Change the World']]){
   const item=node('div');
   item.append(node('strong','',name),ja?(name==='N700A'?'『新幹線変形ロボ シンカリオン』':'『シンカリオン チェンジ ザ ワールド』'):show);
   models.append(item);
  }
  q('.mecha-car').before(models);
 }
 if(slug==='captain-tsubasa'){
  all('#tsubasa > p').forEach(p=>p.remove());
  q('#chapter-01 .question')?.before(q('#chapter-01 .names'));
 }
 if(slug==='godzilla'){
  for(const pair of all('.bridge-pair')){
   const controls=node('div','switcher');
   controls.hidden=true;
   for(const label of t.slice(2,5)) controls.append(node('button','',label));
   pair.before(controls);
  }
  const old=q('#new-film'),film=node('section'),head=node('div','film-head'),pics=node('div','film-pics');
  film.id='new-film';
  const title=old.querySelector('h3').textContent;
  head.append(old.querySelector('.feature-prose p'),node('h2','',title),old.querySelector('.feature-links a'));
  pics.append(old.querySelector('.new-film-trailer'),old.querySelector('.feature-photo'));
  const past=node('p','past',t[6]+' ');
  past.append(old.querySelector('.feature-prose a'));
  film.append(head,pics,past);
  old.replaceWith(film);
  const link=node('a','film-jump',(ja?'『ゴジラ-0.0』公式予告と日比谷の映画館':title)+' ↓');
  link.href='#new-film';
  copy.append(link);
 }
}
