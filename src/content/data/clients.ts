export interface Client {
  name: string;
  /** file in /public/clients */
  file: string;
  /** Logo has white parts: give it a dark plate in the light theme. */
  darkPlate?: boolean;
}

/** Real client logos (white-normalized on the dark theme). */
export const clients: Client[] = [
  { name: "Etasa Residence", file: "/clients/etasaresidence-kz.webp", darkPlate: true },
  { name: "Dveriline", file: "/clients/dveriline-kz.webp" },
  { name: "Meta University", file: "/clients/logo-meta-university.webp" },
  { name: "Loan23", file: "/clients/loan23-com.webp" },
  { name: "DSF", file: "/clients/dsf-kz.webp" },
  { name: "Инком Актобе", file: "/clients/logo-inkom-aktobe.webp" },
  { name: "BBC", file: "/clients/bbc-com-kz.webp", darkPlate: true },
  { name: "2GIS", file: "/clients/business-2gis-ru.webp" },
  { name: "PayDala", file: "/clients/logo-paydala.webp" },
  { name: "ABICOR BINZEL Central Asia", file: "/clients/logo-abicor-binzel.webp", darkPlate: true },
  { name: "MikroTik", file: "/clients/mikrotik-com.webp" },
  { name: "Eurasia Motors", file: "/clients/logo-eurasia-motors.webp", darkPlate: true },
  { name: "ioka", file: "/clients/logo-ioka.webp" },
  { name: "PROFEXSPERT", file: "/clients/logo-profexspert.webp" },
  { name: "OTIS", file: "/clients/otis-kz.webp", darkPlate: true },
  { name: "Агротоп", file: "/clients/logo-agrotop.svg", darkPlate: true },
  { name: "AKM Almaty Floor", file: "/clients/logo-akm-almaty-floor.webp" },
  { name: "SMEC", file: "/clients/smec-com.webp", darkPlate: true },
  { name: "Rabbit Canteen", file: "/clients/logo-rabbit-canteen.webp" },
  { name: "NextMBA", file: "/clients/nextmba-com.webp" },
  { name: "Top Coffee", file: "/clients/topcoffee-kz.webp" },
  { name: "OXUS Global Student Mobility", file: "/clients/logo-oxus.webp" },
  { name: "Sapadent", file: "/clients/sapadent-kz.webp" },
  { name: "MY DENT", file: "/clients/logo-my-dent.webp" },
  { name: "Erbek Construction", file: "/clients/logo-erbek.webp", darkPlate: true },
  { name: "Prealux", file: "/clients/prealux-kz.webp" },
  { name: "DamDym", file: "/clients/logo-damdym.webp" },
  { name: "GeoPlatinum", file: "/clients/geoplatinum-kz.webp" },
  { name: "ALMA comp", file: "/clients/logo-almacomp.webp" },
  { name: "Estet Floral", file: "/clients/logo-estet-floral.webp" },
  { name: "Connected Home", file: "/clients/connectedhome-kz.webp", darkPlate: true },
  { name: "Ornek Decor", file: "/clients/ornekdecor-kz.webp", darkPlate: true },
  { name: "Canteen Group", file: "/clients/logo-canteen-group.webp" },
  { name: "MB Group KZ", file: "/clients/logo-mb-group.webp", darkPlate: true },
  { name: "Comportal", file: "/clients/comportal-kz.webp" },
  { name: "Tiho Acoustic", file: "/clients/logo-tiho.svg" },
  { name: "Granasco", file: "/clients/granasco-kz.webp" },
  { name: "Deonix", file: "/clients/deonix-kz.webp", darkPlate: true },
  { name: "FishDream", file: "/clients/fishdream-kz.webp", darkPlate: true },
  { name: "sapa education", file: "/clients/logo-sapa-education.webp" },
  { name: "KazPCO", file: "/clients/kazpco-kz.webp" },
  { name: "DIAS Tigin Fabrikasy", file: "/clients/logo-dias.webp" },
  { name: "DLG", file: "/clients/dlg-kz.webp" },
  { name: "DMUK", file: "/clients/dmuk-edu-kz.webp", darkPlate: true },
  { name: "FAQ GROUP", file: "/clients/logo-faq-group.webp" },
  { name: "ANNC", file: "/clients/annc-kz.webp" },
  { name: "TKS Law", file: "/clients/tks-law.webp", darkPlate: true },
  { name: "BDA Lawyer", file: "/clients/logo-bda-lawyer.webp" },
  { name: "i-like", file: "/clients/i-like-blog.webp" },
  { name: "Тинель", file: "/clients/xn--e1afkgx8d-xn--p1ai.webp" },
];

/** Total number of clients. Not every client has a logo in the strip above. */
export const clientsCount = 90;
export const clientsCountSuffix = "+";
export const clientsCountLabel = `${clientsCount}${clientsCountSuffix}`;
