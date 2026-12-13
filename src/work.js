import insignionDE from '../insignion.de.md?raw';
import hrmnyDE from '../hrmny.de.md?raw';
import accentureDE from '../accenture.de.md?raw';
import insignion from '../insignion.md?raw';
import hrmny from '../hrmny.md?raw';
import accenture from '../accenture.md?raw';

// Each employer file contains one plain-text bullet per line.
function bullets(markdown) {
  return markdown.split(/\r?\n/).filter(line => line.startsWith('- ')).map(line => line.slice(2).trim());
}

export const jobs = [
  {
    company: 'INSIGNION Management Consulting GmbH', role: 'Senior SAP Developer', dates: 'Mar 2025 – Present',
    details: bullets(insignion),
    de: { role: 'Senior SAP-Entwickler', dates: 'März 2025 – heute', details: bullets(insignionDE) },
    tools: ['SAP CAP', 'SAP Build Work Zone', 'SAP Integration Suite', 'SAPUI5', 'SAP HCM']
  },
  {
    company: 'HRMNY GmbH', role: 'Senior SAP Developer', dates: 'Oct 2024 – Feb 2025',
    details: bullets(hrmny),
    de: { role: 'Senior SAP-Entwickler', dates: 'Okt. 2024 – Feb. 2025', details: bullets(hrmnyDE) },
    tools: ['SAP S/4HANA', 'SAP HCM', 'SAPUI5']
  },
  {
    company: 'Accenture Technology Solutions GmbH', role: 'SAP Developer', dates: 'Mar 2019 – Sep 2024',
    details: bullets(accenture),
    de: { role: 'SAP-Entwickler', dates: 'März 2019 – Sept. 2024', details: bullets(accentureDE) },
    tools: ['REST APIs', 'SAP AIF', 'SAPUI5', 'SAP SD', 'SAP MM', 'SAP PM', 'SAP CS']
  }
];
