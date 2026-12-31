const counter = 'https://vzwyqaswqnumqjkoflvr.supabase.co/functions/v1/metro'
const watch = document.querySelector('#watch')
const panel = document.querySelector('#code')
const image = panel.querySelector('img')
const caption = panel.querySelector('figcaption')
const save = panel.querySelector('a')

function showCode() {
  if (Date.now() >= 1798923756000) {
    watch.disabled = true
    save.hidden = true
    image.hidden = true
    caption.textContent = 'Preview closed. Check the Zepp App Store for MetroPlayer.'
    return
  }
  const name = watch.selectedOptions[0].text
  const key = watch.value
  save.hidden = true
  image.hidden = true
  image.alt = key ? 'Zepp installation QR for ' + name : ''
  caption.textContent = key ? 'Loading QR…' : 'Select a model to see its install QR.'
  image.onload = () => {
    image.hidden = false
    if (!key) return
    caption.textContent = name + ' · Scan in Zepp'
    save.href = image.src
    save.download = 'MetroPlayer-0.7.4-' + name + '.png'
    save.hidden = false
  }
  image.onerror = () => { caption.textContent = 'QR unavailable. Reload this page and try again.' }
  image.src = key ? 'install/074/' + key + '.png' : 'assets/player.png'
}
watch.addEventListener('change', () => {
  showCode()
  if (counter && watch.value && !watch.disabled) {
    fetch(counter + '/pick/' + watch.value + '.zip', {
      method: 'POST', credentials: 'omit', mode: 'no-cors', referrerPolicy: 'strict-origin'
    }).catch(() => {})
  }
})
showCode()
