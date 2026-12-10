// Single source of truth for public contact details.
// Keep every displayed value and its link in sync from here.
const phone = '+977-9769400892';
const email = 'info@tharlamschool.org';
const admissionsEmail = 'admissions@tharlamschool.org';

export const contactInfo = {
  phone,
  phoneHref: `tel:${phone.replace(/[^\d+]/g, '')}`,
  email,
  emailHref: `mailto:${email}`,
  admissionsEmail,
  admissionsEmailHref: `mailto:${admissionsEmail}`,
  emails: `${email}\n${admissionsEmail}`,
  whatsappHref: 'https://wa.me/9779769400892',
  address: 'Boudha-6, Kathmandu\nNepal',
} as const;
