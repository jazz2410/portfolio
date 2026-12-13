export const certifications = [
  {"title": "SAP Certified - Solution Architect - SAP Business AI Platform", "issuer": "SAP", "issued": "2026-10", "expires": "2027-10"},
  {"title": "SAP Certified - Positioning AI in the Autonomous Enterprise", "issuer": "SAP", "issued": "2026-08", "expires": "2027-08"},
  {"title": "SAP Certified - Database Administrator - SAP HANA", "issuer": "SAP", "issued": "2026-05", "expires": "2027-05"},
  {"title": "SAP Certified - SAP BTP Administrator", "issuer": "SAP", "issued": "2026-04", "expires": "2027-04"},
  {"title": "SAP Certified Associate - Implementation Consultant - SAP SuccessFactors Employee Central Core", "issuer": "SAP", "issued": "2025-11", "expires": "2026-11"},
  {"title": "SAP Certified Associate - Integration Developer", "issuer": "SAP", "issued": "2025-11", "expires": "2026-11"},
  {"title": "SAP Certified Professional - Solution Architect - SAP BTP", "issuer": "SAP", "issued": "2025-07", "expires": "2026-07"},
  {"title": "SAP (TERP10 on S/4HANA)", "issuer": "Universität Duisburg-Essen", "issued": null, "expires": null},
];

export function month(value, language) {
  return new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${value}-01T00:00:00Z`));
}
