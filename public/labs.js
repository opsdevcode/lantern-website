const out = document.getElementById('out')
const copy = {
  delivery:
    '<p class="tag">Fixture · delivery only</p><p><strong>Sample fact.</strong> The repository record says the service is ready to archive.</p><p><strong>Sample next step.</strong> Do not retire yet. Infrastructure dependencies and ongoing charges are not in this fixture.</p>',
  cross:
    '<p class="tag">Fixture · three evidence types</p><p><strong>Sample facts.</strong> Repository ready to archive. An active service still depends on shared infrastructure. Attributed spend is still present.</p><p><strong>Sample next step.</strong> Hold the retirement. Coordinate with the dependent owner, then confirm which charges would stop.</p>',
}
function render() {
  const selected = document.querySelector('input[name="profile"]:checked')
  if (!out || !selected) return
  out.innerHTML = copy[selected.value]
}
document.querySelectorAll('input[name="profile"]').forEach((el) => {
  el.addEventListener('change', render)
})
render()
