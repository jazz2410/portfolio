export const copy = {
  en: {
    title: 'Developer & Tech Enthusiast',
    description: 'Senior SAP developer and tech enthusiast exploring AI agents and practical workflow automation.',
    nav: 'Main navigation', menu: 'Menu', skip: 'Skip to content', language: 'Language',
    certifications: 'Certifications', issued: 'Issued', expiry: 'Expiry',
    home: 'Home', experience: 'Experience', contact: 'Contact',
    open: 'Open CV', shortCV: 'Open CV', close: 'Close CV', print: 'Print / Save PDF',
    role: 'Senior SAP Developer', location: 'Hanau, Germany', portrait: 'Portrait of Tajinder Dhaliwal',
    intro: 'I build apps and connect business systems. I’m a tech enthusiast exploring how',
    agents: 'AI agents', outcome: 'can automate everyday tasks, from gathering data to drafting documentation.',
    linkedin: 'LinkedIn profile', email: 'Email Tajinder', stack: 'Tech Stack',
    history: 'Work experience', since: 'Since March 2019',
    form: {
      email: 'Email', message: 'Message', prompt: 'What’s on your mind?', send: 'Send message',
      note: 'This form isn’t active yet. Please use the email link to contact me.'
    },
    talk: 'Let’s talk.', question: 'What’s one task you’d like to stop doing by hand?',
    mailto: 'Email me at', top: 'Back to top', skills: 'Technical skills', protocols: 'proxies and OData',
    education: 'Education', degrees: 'M.Sc. (2019) and B.Sc. (2015) in Mechanical Engineering, TU Darmstadt'
  },
  de: {
    title: 'Senior SAP-Entwickler',
    description: 'Senior SAP-Entwickler mit Interesse an KI-Agenten und der Automatisierung von Arbeitsabläufen.',
    nav: 'Hauptnavigation', menu: 'Menü', skip: 'Zum Inhalt', language: 'Sprache',
    certifications: 'Zertifizierungen', issued: 'Ausgestellt', expiry: 'Ablaufdatum',
    home: 'Start', experience: 'Erfahrung', contact: 'Kontakt',
    open: 'Lebenslauf öffnen', shortCV: 'Lebenslauf', close: 'Lebenslauf schließen', print: 'Drucken / Als PDF speichern',
    role: 'Senior SAP-Entwickler', location: 'Hanau, Deutschland', portrait: 'Porträt von Tajinder Dhaliwal',
    intro: 'Ich entwickle Anwendungen und verbinde Unternehmenssysteme. Mich begeistert, wie',
    agents: 'KI-Agenten', outcome: 'alltägliche Aufgaben automatisieren können – vom Sammeln von Daten bis zum ersten Entwurf einer Dokumentation.',
    linkedin: 'LinkedIn-Profil', email: 'E-Mail an Tajinder', stack: 'Technologien',
    history: 'Berufserfahrung', since: 'Seit März 2019',
    form: {
      email: 'E-Mail-Adresse', message: 'Nachricht', prompt: 'Worum geht es?', send: 'Nachricht senden',
      note: 'Das Formular ist noch nicht aktiv. Bitte nutze den E-Mail-Link, um mich zu kontaktieren.'
    },
    talk: 'Lass uns ins Gespräch kommen.', question: 'Welche Aufgabe würdest du gerne automatisieren?',
    mailto: 'E-Mail an', top: 'Nach oben', skills: 'Technische Kenntnisse', protocols: 'Proxys und OData',
    education: 'Studium', degrees: 'Maschinenbau an der TU Darmstadt, M.Sc. (2019) und B.Sc. (2015)'
  }
};

const preference = 'portfolio.language';

export function initialLanguage() {
  try {
    return localStorage.getItem(preference) === 'de' ? 'de' : 'en';
  } catch {
    return 'en';
  }
}

export function rememberLanguage(language) {
  try {
    localStorage.setItem(preference, language);
  } catch {
    // The switch still works when browser storage is disabled.
  }
}