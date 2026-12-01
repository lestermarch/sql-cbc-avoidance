export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

export function renderActions(scene, { inGuide = false } = {}) {
  const heading = inGuide ? 'h5' : 'h3';
  return `<p class="action-owner"><strong>Who:</strong> ${escapeHtml(scene.owner)}</p>
    <${heading} class="action-title">Do this</${heading}>
    <ol class="action-list">${scene.actions.map(action => `<li>${escapeHtml(action)}</li>`).join('')}</ol>
    ${scene.sample ? `<details class="sql-check" ${inGuide ? 'open' : ''}><summary>${escapeHtml(scene.sample.title)}</summary><pre><code>${escapeHtml(scene.sample.code)}</code></pre><p>${escapeHtml(scene.sample.note)}</p></details>` : ''}
    <p class="result-check"><strong>Check the result</strong><span>${escapeHtml(scene.verify)}</span></p>`;
}
