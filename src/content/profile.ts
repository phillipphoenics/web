import { b } from './languages.ts'
import type { Localised } from './languages.ts'

export interface FieldNote {
  paragraphs: readonly Localised[]
  pending?: Localised
  funFact?: Localised
}

export const profile = {
  name: 'Phillip Spancken',
  headline: b('Applied Bioinformatics · Computational Neuroscience', 'Angewandte Bioinformatik · Computational Neuroscience'),
  introduction: b('I’m Phillip Spancken. Follow my journey from puzzles and economics to bioinformatics and computational neuroscience.', 'Ich bin Phillip Spancken. Folge meinem Weg von Rätseln und Wirtschaftswissenschaften zur Bioinformatik und Computational Neuroscience.'),
  contacts: [] as { label: Localised; href: string }[],
  interests: [
    b('Computational neuroscience', 'Computational Neuroscience'),
    b('Dynamical systems', 'Dynamische Systeme'),
    b('Machine learning', 'Maschinelles Lernen'),
    b('Computational modelling of biological processes', 'Computergestützte Modellierung biologischer Prozesse'),
  ],
  role: b('SCHOTT · Student employee, Data Analytics', 'SCHOTT · Werkstudent, Data Analytics'),
  bioinformatics: b('I have a master’s degree in Applied Bioinformatics.', 'Ich habe einen Masterabschluss in Angewandter Bioinformatik.'),
  neuroscience: b('Both of my theses were in computational neuroscience. For my master’s thesis, I modelled associative learning in fruit flies using a rate-based recurrent neural network, backpropagation through time, and spike-timing-dependent plasticity.', 'Meine beiden Abschlussarbeiten entstanden im Bereich Computational Neuroscience. Für meine Masterarbeit modellierte ich assoziatives Lernen bei Fruchtfliegen mit einem ratenbasierten rekurrenten neuronalen Netz, Backpropagation Through Time und Spike-Timing-Dependent Plasticity.'),
  economics: b('Economics was my first academic field. Mathematical puzzles helped draw my attention towards physics and biology, followed by bioinformatics.', 'Wirtschaftswissenschaften waren mein erstes Studienfach. Mathematische Rätsel weckten mein Interesse an Physik und Biologie und schließlich an Bioinformatik.'),
  industry: b('At SCHOTT, I worked in Data Analytics on a machine-learning project for predictive maintenance of industrial waterjet cutting systems.', 'Bei SCHOTT arbeitete ich in Data Analytics an einem Machine-Learning-Projekt zur vorausschauenden Wartung industrieller Wasserstrahlschneideanlagen.'),
  hobbies: b('I enjoy handball, chess, puzzles, and programming.', 'Ich spiele gerne Handball und Schach, löse Rätsel und programmiere.'),
}

export const fieldNotes: Record<string, FieldNote> = {
  'the-beginning': {
    paragraphs: [b('I enjoy taking a complicated puzzle apart and finding the clue that makes it easier to reason about.', 'Ich zerlege gerne komplizierte Rätsel und suche nach dem Hinweis, mit dem sich das Problem leichter durchdenken lässt.')],
    pending: b('[Childhood and school memories to be added.]', '[Erinnerungen an Kindheit und Schulzeit werden ergänzt.]'),
  },
  'team-player': {
    paragraphs: [b('Handball is one of my interests outside research. I enjoy the balance between individual decisions and playing together as a team.', 'Handball ist eines meiner Interessen außerhalb der Forschung. Mich reizt das Zusammenspiel aus individuellen Entscheidungen und Mannschaftsspiel.')],
    funFact: b('10 was my first jersey number in Handball.', '10 war meine erste Rückennummer im Handball.'),
  },
  economics: { paragraphs: [profile.economics] },
  'discovering-mathematics': {
    paragraphs: [b('Mathematical puzzles helped change the direction of my studies. I enjoy problems where a pattern becomes clearer once you choose a better way to represent it.', 'Mathematische Rätsel haben die Richtung meines Studiums verändert. Ich mag Probleme, deren Muster sichtbar wird, sobald man eine bessere Darstellung findet.')],
    pending: b('[Personal experiences with Brilliant.org to be added.]', '[Persönliche Erfahrungen mit Brilliant.org werden ergänzt.]'),
  },
  'physics-and-biology': {
    paragraphs: [b('After economics, physics and biology drew my interest towards the natural sciences and eventually towards modelling living systems.', 'Nach den Wirtschaftswissenschaften lenkten Physik und Biologie mein Interesse zu den Naturwissenschaften und schließlich zur Modellierung lebender Systeme.')],
    pending: b('[Further details about this part of my studies to be added.]', '[Weitere Details zu diesem Studienabschnitt werden ergänzt.]'),
  },
  'discovering-programming': {
    paragraphs: [b('Programming is one of my hobbies and a tool I use to explore scientific questions. It lets me turn a mathematical rule into a model I can run and examine.', 'Programmieren ist eines meiner Hobbys und ein Werkzeug, mit dem ich wissenschaftliche Fragen untersuche. Damit kann ich eine mathematische Regel in ein Modell verwandeln, das ich ausführen und untersuchen kann.')],
    pending: b('[Experiences with 100 Days of Code to be added.]', '[Erfahrungen mit 100 Days of Code werden ergänzt.]'),
  },
  'applied-bioinformatics': {
    paragraphs: [profile.bioinformatics, b('Bioinformatics brings together the biological questions and computational tools that interested me along the way.', 'Bioinformatik verbindet die biologischen Fragen mit den computergestützten Werkzeugen, die mich auf meinem Weg interessiert haben.')],
  },
  'industrial-data-science': { paragraphs: [profile.industry] },
  'computational-neuroscience': { paragraphs: [profile.neuroscience] },
  'the-next-chapter': {
    paragraphs: [b('I enjoy chess and the challenge of thinking a few moves ahead. My research interests include computational neuroscience, dynamical systems, machine learning, and computational modelling of biological processes.', 'Ich spiele gerne Schach und mag die Herausforderung, ein paar Züge vorauszudenken. Meine Forschungsinteressen sind Computational Neuroscience, dynamische Systeme, maschinelles Lernen und die computergestützte Modellierung biologischer Prozesse.')],
    pending: b('[Future projects and next steps to be added.]', '[Künftige Projekte und nächste Schritte werden ergänzt.]'),
  },
}
