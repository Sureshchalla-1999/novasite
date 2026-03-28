export function validateContactForm(fields) {
  const errors = {}

  if (!fields.name || fields.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }
  if (fields.name && fields.name.length > 50) {
    errors.name = 'Name must be under 50 characters.'
  }

  if (!fields.phone || !/^[+\d\s\-()\d]{7,15}$/.test(fields.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!fields.service) {
    errors.service = 'Please select a service.'
  }

  if (!fields.message || fields.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }
  if (fields.message && fields.message.length > 500) {
    errors.message = 'Message must be under 500 characters.'
  }

  return errors
}
