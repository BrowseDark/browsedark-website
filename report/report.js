// Set to the report Worker's address when it is deployed.
const reportUrl = 'https://browsedark-report.browsedark.workers.dev/v1/site'

const form = document.querySelector('#report')
const button = form.querySelector('button[type="submit"]')
const status = document.querySelector('#report-status')

form.addEventListener('submit', async event => {
  event.preventDefault()
  let page
  try {
    page = new URL(form.site.value.trim())
  } catch {
    status.textContent = 'Enter the full page address, starting with https://'
    return
  }
  if (!['http:', 'https:'].includes(page.protocol)) {
    status.textContent = 'Enter the address of a website, starting with https://'
    return
  }
  button.disabled = true
  status.textContent = 'Sending…'
  try {
    const response = await fetch(reportUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      // Only the origin and path leave this page: no query string, fragment or sign-in details.
      body: JSON.stringify({ site: page.origin + page.pathname, note: form.note.value.trim(), website: form.website.value }),
    })
    if (!response.ok) throw new Error(String(response.status))
    form.reset()
    status.textContent = 'Thanks! We check reports every day, and fixes arrive in BrowseDark updates.'
  } catch {
    status.textContent = 'Couldn’t send the report. Check your connection and try again, or email support@browsedark.com.'
  }
  button.disabled = false
})

button.disabled = false
