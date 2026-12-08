export interface Client {
  name: string;
  /** file in /public/clients */
  file: string;
}

/** Real client logos (white-normalized on the dark theme). */
export const clients: Client[] = [
  { name: "Etasa Residence", file: "/clients/etasaresidence-kz.webp" },
  { name: "Dveriline", file: "/clients/dveriline-kz.webp" },
  { name: "Loan23", file: "/clients/loan23-com.webp" },
  { name: "DSF", file: "/clients/dsf-kz.webp" },
  { name: "BBC", file: "/clients/bbc-com-kz.webp" },
  { name: "2GIS", file: "/clients/business-2gis-ru.webp" },
  { name: "MikroTik", file: "/clients/mikrotik-com.webp" },
  { name: "OTIS", file: "/clients/otis-kz.webp" },
  { name: "SMEC", file: "/clients/smec-com.webp" },
  { name: "NextMBA", file: "/clients/nextmba-com.webp" },
  { name: "Top Coffee", file: "/clients/topcoffee-kz.webp" },
  { name: "Sapadent", file: "/clients/sapadent-kz.webp" },
  { name: "Prealux", file: "/clients/prealux-kz.webp" },
  { name: "GeoPlatinum", file: "/clients/geoplatinum-kz.webp" },
  { name: "Connected Home", file: "/clients/connectedhome-kz.webp" },
  { name: "Ornek Decor", file: "/clients/ornekdecor-kz.webp" },
  { name: "Comportal", file: "/clients/comportal-kz.webp" },
  { name: "Granasco", file: "/clients/granasco-kz.webp" },
  { name: "Deonix", file: "/clients/deonix-kz.webp" },
  { name: "FishDream", file: "/clients/fishdream-kz.webp" },
  { name: "KazPCO", file: "/clients/kazpco-kz.webp" },
  { name: "DLG", file: "/clients/dlg-kz.webp" },
  { name: "DMUK", file: "/clients/dmuk-edu-kz.webp" },
  { name: "ANNC", file: "/clients/annc-kz.webp" },
  { name: "TKS Law", file: "/clients/tks-law.webp" },
  { name: "i-like", file: "/clients/i-like-blog.webp" },
  { name: "Тинель", file: "/clients/xn--e1afkgx8d-xn--p1ai.webp" },
];

export const clientsCount = clients.length;
