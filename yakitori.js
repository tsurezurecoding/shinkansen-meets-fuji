(() => {
  const sets = [
    [[0,2,1],[0,0,1]], [[6,0,4],[0,0,0]], [[2,3,5],[0,1,0]],
    [[4,7,3],[0,0,1]], [[4,8,1],[0,1,1]]
  ];
  const choices = document.querySelectorAll('.choices button');
  const cards = document.querySelectorAll('#catalog > div');
  const result = document.querySelector('#result');
  const phrase = document.querySelector('#phrase');
  const credit = document.querySelector('#pick .credit');
  function choose(index) {
    const [ids, tastes] = sets[index];
    choices.forEach((button,i) => button.setAttribute('aria-pressed', i === index));
    result.replaceChildren();
    phrase.replaceChildren();
    credit.textContent = ids.includes(1) ? credit.dataset.mixed : credit.dataset.ai;
    ids.forEach((id,i) => {
      const card = cards[id];
      const tile = document.createElement('div');
      const copy = document.createElement('div');
      const title = document.createElement('b');
      title.textContent = card.querySelector('h3 span').textContent;
      const taste = document.createElement('em');
      taste.textContent = tastes[i] ? result.dataset.sauce : result.dataset.salt;
      const note = document.createElement('p');
      note.textContent = card.dataset.note;
      copy.append(title,taste,note);
      tile.append(card.querySelector('.dish').cloneNode(true),copy);
      result.append(tile);
      const chunk = document.createElement('span');
      chunk.className = 'copy-chunk';
      chunk.textContent = card.dataset.name + (tastes[i] ? '（たれ）' : '（塩）') + (i === 2 ? 'を' : '、');
      phrase.append(chunk);
    });
    phrase.append('一本ずつお願いします。');
  }
  choices.forEach((button,i) => button.addEventListener('click', () => choose(i)));
  choose(0);
})();
