(() => {
  const grid = document.getElementById('game-grid');
  const template = document.getElementById('game-card-template');
  const cards = activities.map((activity, index) => {
    const card = template.content.cloneNode(true);
    const heading = card.querySelector('.game-title');
    card.querySelector('article').dataset.world = activity.id;
    heading.id = 'game-' + activity.id;
    heading.textContent = activity.title;
    card.querySelector('article').setAttribute('aria-labelledby', heading.id);
    card.querySelector('.game-description').textContent = activity.description;
    const image = card.querySelector('img');
    image.src = activity.illustration.src;
    image.alt = activity.illustration.alt;
    card.querySelector('.game-type-label').textContent = activity.type;
    card.querySelector('.cover-caption').textContent = activity.caption || 'Adventure awaits';
    card.querySelector('.exhibit-number').textContent = String(index + 1).padStart(2, '0');
    const subjects = activity.subjects.map(subject => {
      const tag = document.createElement('li');
      tag.textContent = subject;
      return tag;
    });
    card.querySelector('.subject-tags').replaceChildren(...subjects);
    card.querySelector('.game-duration').textContent = activity.duration;
    card.querySelector('.game-format').textContent = activity.format;
    const link = card.querySelector('a');
    link.href = activity.href;
    link.setAttribute('aria-describedby', heading.id);
    return card;
  });
  grid.replaceChildren(...cards);

  const builder = document.querySelector('#game-builder');
  const draft = document.querySelector('#game-draft');
  const output = document.querySelector('#game-entry');
  const status = document.querySelector('#teacher-status');
  builder.addEventListener('input', () => {
    draft.hidden = true;
    output.value = '';
    status.textContent = '';
  });
  builder.addEventListener('submit', event => {
    event.preventDefault();
    draft.hidden = true;
    output.value = '';
    const values = new FormData(builder);
    const get = name => String(values.get(name) || '').trim();
    const id = get('folder');
    if (!get('title') || !get('description') || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
      status.textContent = 'Enter a title, a description and a valid game folder.';
      return;
    }
    if (activities.some(activity => activity.id === id)) {
      status.textContent = 'That game folder is already in the collection.';
      return;
    }
    const card = {
      id,
      title: get('title'),
      description: get('description'),
      href: 'games/' + id + '/index.html',
      illustration: { src: 'assets/adventure-map.svg', alt: 'A rolled treasure map with a trail of stars' },
      type: 'Classroom adventure',
      subjects: get('subjects').split(',').map(subject => subject.trim()).filter(Boolean).slice(0, 5),
      duration: get('duration') || 'At your own pace',
      format: 'Team activity',
    };
    output.value = JSON.stringify(card, null, 2).split('\n').map(line => '  ' + line).join('\n') + ',';
    draft.hidden = false;
    status.textContent = 'Card prepared. Nothing has been published.';
    output.focus();
    output.select();
  });
  document.querySelector('#copy-game').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = 'Entry copied. Open GitHub to publish it.';
    } catch {
      output.focus();
      output.select();
      status.textContent = 'Entry selected. Copy it using your browser or device.';
    }
  });
  document.querySelector('#teacher').hidden = false;
})();
