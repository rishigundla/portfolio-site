import { LOGO } from '../site/logos'

// issuerLabel and shortName split each official title over two lines (v3 review).
export const certifications = [
  {
    title: 'Databricks Certified Data Engineer Associate',
    issuer: 'Databricks',
    issuerLabel: 'Databricks Certified',
    shortName: 'Data Engineer Associate',
    brand: 'databricks',
    featured: true,
    badgeImage: LOGO.databricks,
    verifyLink: 'https://credentials.databricks.com/cc641ea8-2b64-4b66-9e99-50107d00dbe6#acc.xbzjXOWS',
  },
  {
    title: 'Databricks Certified Data Analyst Associate',
    issuer: 'Databricks',
    issuerLabel: 'Databricks Certified',
    shortName: 'Data Analyst Associate',
    brand: 'databricks',
    featured: true,
    badgeImage: LOGO.databricks,
    verifyLink: 'https://credentials.databricks.com/d361a4cb-4b7b-43b8-ba77-1049f25369b8#acc.KQYi47d9',
  },
  {
    title: 'Tableau Desktop Specialist',
    issuer: 'Tableau',
    issuerLabel: 'Tableau',
    shortName: 'Desktop Specialist',
    brand: 'tableau',
    featured: false,
    badgeImage: '/badges/tableau-desktop-specialist-badge.png',
    verifyLink: 'https://www.credly.com/badges/137c8743-d119-4b9d-9eb5-a04a8810221f/public_url',
  },
  {
    title: 'Power BI Data Analyst Associate',
    issuer: 'Microsoft',
    issuerLabel: 'Microsoft Certified',
    shortName: 'Power BI Data Analyst Associate',
    brand: 'power-bi',
    featured: false,
    badgeImage: '/badges/microsoft-certified-associate-badge.svg',
    verifyLink:
      'https://learn.microsoft.com/api/credentials/share/en-us/RishikeshGundla/BF2A40096A5439D?sharingId=111EB2EB6A833489',
  },
  {
    title: 'Azure Data Fundamentals',
    issuer: 'Microsoft',
    issuerLabel: 'Microsoft Certified',
    shortName: 'Azure Data Fundamentals',
    brand: 'azure',
    featured: false,
    badgeImage: '/badges/microsoft-certified-fundamentals-badge.svg',
    verifyLink:
      'https://learn.microsoft.com/api/credentials/share/en-us/RishikeshGundla/C2679E5CF2676082?sharingId=111EB2EB6A833489',
  },
]
