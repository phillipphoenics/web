import { profile } from './profile.ts'
import { strings } from './strings.ts'
import type { Language } from './languages.ts'

export function cvSections(language: Language) {
  return [
    { title: strings.education[language], body: [profile.bioinformatics[language], profile.neuroscience[language], profile.economics[language]] },
    { title: strings.work[language], body: [profile.role[language], profile.industry[language]] },
    { title: strings.interests[language], body: profile.interests.map((interest) => interest[language]) },
    { title: strings.hobbies[language], body: [profile.hobbies[language]] },
    { title: strings.contact[language], body: profile.contacts.length
      ? profile.contacts.map(({ label, href }) => `${label[language]} · ${href.replace(/^mailto:/, '')}`)
      : [strings.noContact[language]] },
  ]
}
