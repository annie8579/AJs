function renderSection(list, gridId, emptyMessage) {
  const grid = document.getElementById(gridId);
  if (!list || list.length === 0) {
    grid.innerHTML = `<p class="card-empty">${emptyMessage}</p>`;
    return;
  }
  grid.innerHTML = list.map(project => `
    <div class="card">
      <span class="status ${project.status || 'idea'}">${project.status || 'idea'}</span>
      <h4>${escapeHTML(project.title)}</h4>
      <p>${escapeHTML(project.description || '')}</p>
      ${project.link ? `<a class="card-link" href="${project.link}" target="_blank" rel="noopener">View it →</a>` : ''}
    </div>
  `).join('');
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', () => {
  renderSection(PROJECTS.tools, 'tools-grid', 'No tools yet — add one in projects.js.');
  renderSection(PROJECTS.games, 'games-grid', 'No games yet — add one in projects.js.');
  renderSection(PROJECTS.music, 'music-grid', 'No music yet — add one in projects.js.');

  document.getElementById('stat-tools').textContent = PROJECTS.tools.length;
  document.getElementById('stat-games').textContent = PROJECTS.games.length;
  document.getElementById('stat-music').textContent = PROJECTS.music.length;
});
