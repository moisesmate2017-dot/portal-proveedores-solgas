import './globals.css'

export const metadata = {
  title: 'Portal de Proveedores Solgas | Guía Oficial, Homologación y Facturación',
  description: 'Canal oficial de orientación para proveedores Solgas: procesos de homologación, facturación electrónica, lineamientos corporativos, normas de seguridad y mesa de ayuda.',
  keywords: 'Solgas, proveedores, homologación, facturación electrónica, Abastible, SCTR, portal proveedores, GLP Perú',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/logos/solgas-logo-color.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
