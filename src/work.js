export const jobs = [
  {
    company: 'INSIGNION Management Consulting GmbH', role: 'Senior SAP Developer', dates: 'Mar 2025 – Present',
    details: ['Designed an app that generates transport documentation directly from backend data.', 'Helped define a greenfield architecture, integrated external systems, and extended HR portal applications.'],
    tools: ['SAP CAP', 'Build Work Zone', 'Integration Suite', 'SAPUI5']
  },
  {
    company: 'HRMNY GmbH', role: 'Senior SAP Developer', dates: 'Oct 2024 – Feb 2025',
    details: ['Assessed existing HCM processes and helped plan a new S/4HANA implementation.', 'Adapted custom code, extended SAPUI5 apps, and resolved time management issues.'],
    tools: ['S/4HANA', 'HCM', 'SAPUI5']
  },
  {
    company: 'Accenture Technology Solutions GmbH', role: 'SAP Developer', dates: 'Mar 2019 – Sep 2024',
    details: ['Rebuilt interfaces for cloud and on-premise migrations and developed custom reports.', 'Trained junior developers and supported a development team in India.'],
    tools: ['REST APIs', 'SAP AIF', 'SAPUI5', 'SD/MM', 'PM/CS']
  }
];

export const projects = [
  {
    client: 'Helaba', title: 'Documentation at the push of a button',
    text: 'I built a CAP application that reads SAP transport data and generates documentation on demand. The team can review the result in the same app without copying data out of the backend.',
    steps: ['SAP transport', 'Generate documentation', 'Review in the app'], tools: ['SAP CAP', 'Build Work Zone']
  },
  {
    client: 'Apleona', title: 'Connecting external systems to S/4HANA',
    text: 'I mapped the existing landscape and helped define the target architecture for a greenfield implementation. I connected external systems through Integration Suite and adapted custom code and UI5 applications.',
    steps: ['External systems', 'Integration Suite', 'S/4HANA'], tools: ['Integration Suite', 'S/4HANA', 'SAPUI5']
  },
  {
    client: 'DZ Bank', title: 'A new foundation for HR applications',
    text: 'At HRMNY, I assessed the existing HR landscape and adapted custom code for a greenfield HCM implementation. Later, at INSIGNION, I extended SAPUI5 applications in the bank’s HR portal.',
    steps: ['HR processes', 'HCM implementation', 'HR portal'], tools: ['HCM', 'SAPUI5', 'S/4HANA']
  },
  {
    client: 'Deutsche Telekom', title: 'Moving interfaces to REST APIs',
    text: 'During a brownfield migration to S/4HANA Cloud, I rebuilt existing interfaces as REST APIs on a new middleware platform. I also extended maintenance and service applications and trained junior developers.',
    steps: ['Existing interfaces', 'REST APIs', 'New middleware'], tools: ['REST APIs', 'PM/CS', 'SAPUI5']
  },
  {
    client: 'Lanxess', title: 'Redesigning sales and materials interfaces',
    text: 'I redesigned and implemented interfaces in SAP Application Interface Framework for an on-premise greenfield rollout. I also built reports and extensions for sales and materials management.',
    steps: ['Sales & materials', 'SAP AIF', 'S/4HANA on-premise'], tools: ['SAP AIF', 'SD/MM', 'S/4HANA']
  }
];
