'use strict';
(() => {
  const script=document.currentScript;
  const names=document.querySelector('#tsubasa .switch');
  if(names){
    const versions=[
      ['キャプテン翼','大空 翼','若林 源三','岬 太郎','日向 小次郎','ja'],
      ['Campeones: Oliver y Benji','Oliver Atom','Benji Price','Tom Baker','Mark Lenders','es'],
      ['Olive et Tom','Olivier Atton','Thomas Price','Ben Becker','Mark Landers','fr'],
      ['Holly e Benji','Oliver Hutton (Holly)','Benji Price','Tom Becker','Mark Lenders','it']
    ];
    const buttons=names.querySelectorAll('button');
    function selectEdition(i){
      buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
      document.querySelectorAll('#tsubasa #series,#tsubasa dd').forEach((el,j)=>{
        el.textContent=versions[i][j];
        el.lang=versions[i][5];
      });
    }
    buttons.forEach((button,i)=>button.addEventListener('click',()=>selectEdition(i)));
    selectEdition(({fr:2,it:3})[document.documentElement.lang]??1);
  }
  const photoLabel=script?.dataset.photoLabel||'';
  const trailerLabel=script?.dataset.trailerLabel||'';
  const dialog=document.querySelector('#photo-dialog');
  if(dialog){
    for(const link of document.querySelectorAll('.photo-open'))link.addEventListener('click',event=>{
      if(!dialog.showModal||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();const holder=dialog.querySelector('.photo-dialog-content');holder.replaceChildren();
      const map=link.querySelector('.story-map-visual');
      if(map){holder.append(map.cloneNode(true));dialog.classList.add('is-map');}
      else{const image=document.createElement('img');image.src=link.href;image.alt=link.querySelector('img')?.alt||photoLabel;holder.append(image);dialog.classList.remove('is-map');}
      dialog.querySelector('p').textContent=link.closest('figure')?.querySelector('figcaption')?.textContent||photoLabel;dialog.showModal();
    });
    dialog.querySelector('button').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  }
  for(const player of document.querySelectorAll('.trailer-player'))player.querySelector('button')?.addEventListener('click',()=>{
    const frame=document.createElement('iframe');frame.src=`https://www.youtube-nocookie.com/embed/${player.dataset.videoId}?autoplay=1&rel=0`;
    frame.title=player.dataset.videoTitle||player.querySelector('button').getAttribute('aria-label')||trailerLabel;
    frame.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';frame.referrerPolicy='strict-origin-when-cross-origin';frame.allowFullscreen=true;player.replaceChildren(frame);
  });
  for(const link of document.querySelectorAll('a[href^="#source-"]'))link.addEventListener('click',()=>{const sources=document.getElementById(link.hash.slice(1))?.closest('details');if(sources)sources.open=true;});
})();

(() => {
  const sort=document.querySelector('.journal .sort');
  if(sort){
    const shelf=document.querySelector('.index-story-grid');
    const original=[...shelf.children];
    const route=['godzilla','captain-tsubasa','yurucamp','shinkalion','dragonball','shogun'].map(id=>document.getElementById(id));
    const buttons=sort.querySelectorAll('button');
    buttons.forEach((button,index)=>button.addEventListener('click',()=>{
      buttons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
      shelf.append(...(index?route:original));
    }));
    sort.hidden=false;
  }
  for(const bar of document.querySelectorAll('.switcher')){
    const pair=bar.nextElementSibling;
    const buttons=bar.querySelectorAll('button');
    buttons.forEach((button,index)=>{
      button.setAttribute('aria-pressed',String(index===0));
      button.addEventListener('click',()=>{
        buttons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
        pair.classList.toggle('single',index>0);
        pair.querySelectorAll('figure').forEach((figure,i)=>figure.hidden=index>0&&i+1!==index);
      });
    });
    bar.hidden=false;
  }
})();
