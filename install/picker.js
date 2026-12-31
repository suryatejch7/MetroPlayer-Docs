const counter = 'https://vzwyqaswqnumqjkoflvr.supabase.co/functions/v1/metro'
const direct = document.querySelector('#direct')
const watch = document.querySelector('#watch')
const panel = document.querySelector('#code')
const image = panel.querySelector('img')
const caption = panel.querySelector('figcaption')
const save = panel.querySelector('a')

function showCode() {
  if (Date.now() >= 1798922605000) {
    watch.disabled = true
    save.hidden = true
    image.hidden = true
    caption.textContent = 'Preview closed. Check the Zepp App Store for MetroPlayer.'
    return
  }
  const name = watch.selectedOptions[0].text
  const option = watch.selectedOptions[0]
  const key = direct.checked && option.dataset.direct ? option.dataset.direct : watch.value
  save.hidden = true
  image.hidden = true
  image.alt = key ? 'Zepp installation QR for ' + name : ''
  caption.textContent = key ? 'Loading QR…' : 'Select a model to see its install QR.'
  image.onload = () => {
    image.hidden = false
    if (!key) return
    caption.textContent = name + ' · Scan in Zepp'
    save.href = image.src
    save.download = 'MetroPlayer-0.7.3-' + name + '.png'
    save.hidden = false
  }
  image.onerror = () => { caption.textContent = 'QR unavailable. Reload this page and try again.' }
  image.src = key ? 'install/073/' + key + '.png' : 'assets/player.png'
}
direct.addEventListener('change', showCode)
watch.addEventListener('change', () => {
  showCode()
  if (counter && watch.value && !direct.checked && !watch.disabled) {
    fetch(counter + '/pick/' + watch.value + '.zip', {
      method: 'POST', credentials: 'omit', mode: 'no-cors', referrerPolicy: 'strict-origin'
    }).catch(() => {})
  }
})
showCode()
