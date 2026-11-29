const form = document.querySelector('#feedback')

form.addEventListener('formdata', ({ formData }) => {
  const reason = formData.get('reason')
  const details = document.querySelector('#details').value.trim()
  formData.delete('reason')
  formData.set('body', details ? `Reason: ${reason}\n\n${details}` : `Reason: ${reason}`)
})

form.querySelector('button[type="submit"]').disabled = false
