'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

const MESA_PARTES_EMAIL = 'solgasmesadepartesproveedores@solgas.com.pe';

export default function Home() {
  // Active quadrant modal: 'nuevo' | 'pago' | 'seguridad' | 'contacto' | null
  const [activeModal, setActiveModal] = useState(null);
  const [copiedText, setCopiedText] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(''), 2500);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* 1. NAVBAR CORPORATIVA */}
      <header className={styles.navbar}>
        <div className={styles.navContainer}>
          <a href="#inicio" className={styles.logoArea}>
            <img
              src="/logos/solgas-logo-color.png"
              alt="Solgas"
              className={styles.solgasLogo}
            />
            <span className={styles.brandDivider} />
            <span className={styles.portalLabel}>Portal de Proveedores</span>
          </a>

          <nav className={styles.navLinks}>
            <a href="#servicios" className={styles.navLink}>Servicios al Proveedor</a>
            <a href="#aliados" className={styles.navLink}>Nuestros Aliados</a>
            <a href="#documentos" className={styles.navLink}>Documentos</a>
            <button
              type="button"
              className={styles.navLink}
              onClick={() => setActiveModal('contacto')}
            >
              Contacto
            </button>
          </nav>

          <button
            type="button"
            className={styles.navCtaBtn}
            onClick={() => setActiveModal('nuevo')}
          >
            Quiero ser proveedor
          </button>
        </div>
      </header>

      {/* 2. HERO CORPORATIVO */}
      <section id="inicio" className={styles.heroSection}>
        <svg className={styles.heroDecorSvg} viewBox="0 0 500 500" fill="none" aria-hidden="true">
          <circle cx="260" cy="240" r="215" stroke="#FF7900" strokeWidth="18" />
          <circle cx="290" cy="210" r="180" stroke="#FFFFFF" strokeWidth="12" />
        </svg>

        <div className={styles.heroContainer}>
          <span className={styles.heroEyebrow}>Solgas · Grupo Abastible</span>
          <h1 className={styles.heroTitle}>
            Portal de <span className={styles.heroHighlight}>Proveedores</span> Solgas
          </h1>
          <p className={styles.heroSubtitle}>
            Trabajamos con proveedores comprometidos con la calidad, la seguridad, la ética y la excelencia operativa. Encuentra aquí la información necesaria para incorporarte a nuestra red y gestionar tus procesos con claridad.
          </p>

          <div className={styles.heroActions}>
            <button
              type="button"
              className={styles.heroBtnPrimary}
              onClick={() => setActiveModal('nuevo')}
            >
              ¿Quieres ser proveedor Solgas?
              <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className={styles.heroBtnSecondary}
              onClick={() => setActiveModal('pago')}
            >
              Ya eres proveedor · Proceso de pago
            </button>
          </div>
        </div>
      </section>

      {/* 3. MÓDULOS EN CUADRANTES (REFERENCIA CORPORATIVA ALICORP) */}
      <section id="servicios" className={styles.quadrantsSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Servicios e Información</span>
            <h2 className={styles.sectionTitle}>¿Cómo podemos ayudarte?</h2>
            <p className={styles.sectionDesc}>
              Selecciona el módulo que necesitas consultar para acceder al detalle del proceso y descargar las guías oficiales de Solgas.
            </p>
          </div>

          <div className={styles.quadrantsGrid}>
            {/* CUADRANTE 1: ¿QUIERES SER PROVEEDOR SOLGAS? */}
            <button
              type="button"
              className={`${styles.quadrantCard} ${styles.accentOrange}`}
              onClick={() => setActiveModal('nuevo')}
            >
              <div>
                <div className={styles.quadrantTopRow}>
                  <div className={styles.quadrantIconBox}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <line x1="19" y1="8" x2="19" y2="14" />
                      <line x1="22" y1="11" x2="16" y2="11" />
                    </svg>
                  </div>
                  <span className={styles.quadrantNumber}>01 · Nuevos Proveedores</span>
                </div>

                <h3 className={styles.quadrantTitle}>¿Quieres ser proveedor Solgas?</h3>
                <p className={styles.quadrantSummary}>
                  Conoce los pasos para certificarte mediante homologación Achilles, registrarte en nuestra plataforma Se Negocia y cumplir las normas de ingreso a nuestras plantas.
                </p>

                <div className={styles.quadrantHighlights}>
                  <span className={styles.quadrantChip}>Homologación Achilles</span>
                  <span className={styles.quadrantChip}>Plataforma Se Negocia</span>
                  <span className={styles.quadrantChip}>Manual de Plantas</span>
                </div>
              </div>

              <div className={styles.quadrantFooter}>
                <span className={styles.quadrantCtaText}>
                  Ver requisitos y guías <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>

            {/* CUADRANTE 2: YA ERES PROVEEDOR, CONOCE EL PROCESO DE PAGO */}
            <button
              type="button"
              className={styles.quadrantCard}
              onClick={() => setActiveModal('pago')}
            >
              <div>
                <div className={styles.quadrantTopRow}>
                  <div className={styles.quadrantIconBox}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <line x1="2" y1="10" x2="22" y2="10" />
                    </svg>
                  </div>
                  <span className={styles.quadrantNumber}>02 · Proveedores Activos</span>
                </div>

                <h3 className={styles.quadrantTitle}>Ya eres proveedor, conoce el proceso de pago</h3>
                <p className={styles.quadrantSummary}>
                  Presenta tus documentos de pago (OC, HE y factura) a través de nuestro buzón oficial de mesa de partes y descarga el calendario de fechas de pago.
                </p>

                <div className={styles.quadrantHighlights}>
                  <span className={styles.quadrantChip}>Envío de OC, HE y Factura</span>
                  <span className={styles.quadrantChip}>Mesa de Partes</span>
                  <span className={styles.quadrantChip}>Calendario de Pagos</span>
                </div>
              </div>

              <div className={styles.quadrantFooter}>
                <span className={styles.quadrantCtaText}>
                  Ver proceso de pago <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>

            {/* CUADRANTE 3: INGRESO SEGURO A PLANTAS */}
            <button
              type="button"
              className={styles.quadrantCard}
              onClick={() => setActiveModal('seguridad')}
            >
              <div>
                <div className={styles.quadrantTopRow}>
                  <div className={styles.quadrantIconBox}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                  </div>
                  <span className={styles.quadrantNumber}>03 · Seguridad Operacional</span>
                </div>

                <h3 className={styles.quadrantTitle}>Ingreso a nuestras Plantas</h3>
                <p className={styles.quadrantSummary}>
                  Revisa la matriz de controles de acceso, requisitos previos (SCTR, EMO, inducción y Pasaporte de Seguridad) y normas obligatorias para contratistas.
                </p>

                <div className={styles.quadrantHighlights}>
                  <span className={styles.quadrantChip}>Matriz de Acceso</span>
                  <span className={styles.quadrantChip}>EPP y Normas HSE</span>
                  <span className={styles.quadrantChip}>Control Vehicular</span>
                </div>
              </div>

              <div className={styles.quadrantFooter}>
                <span className={styles.quadrantCtaText}>
                  Consultar lineamientos <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>

            {/* CUADRANTE 4: CANALES OFICIALES DE ATENCIÓN */}
            <button
              type="button"
              className={`${styles.quadrantCard} ${styles.accentOrange}`}
              onClick={() => setActiveModal('contacto')}
            >
              <div>
                <div className={styles.quadrantTopRow}>
                  <div className={styles.quadrantIconBox}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <span className={styles.quadrantNumber}>04 · Atención y Soporte</span>
                </div>

                <h3 className={styles.quadrantTitle}>Canales oficiales de contacto</h3>
                <p className={styles.quadrantSummary}>
                  Accede a los canales oficiales para envío de facturas, soporte de accesos en la plataforma Se Negocia y asistencia durante tu homologación en Achilles.
                </p>

                <div className={styles.quadrantHighlights}>
                  <span className={styles.quadrantChip}>Mesa de Partes Pagos</span>
                  <span className={styles.quadrantChip}>Soporte Se Negocia</span>
                  <span className={styles.quadrantChip}>Soporte Achilles</span>
                </div>
              </div>

              <div className={styles.quadrantFooter}>
                <span className={styles.quadrantCtaText}>
                  Ver canales de atención <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN TESTIMONIAL CORPORATIVA */}
      <section id="aliados" className={styles.videoSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.videoGrid}>
            <div className={styles.videoWrapper}>
              <video
                controls
                preload="metadata"
                className={styles.videoPlayer}
                poster="/videos/testimoniales_poster.jpg"
              >
                <source src="/videos/testimoniales.mp4" type="video/mp4" />
                Tu navegador no soporta la reproducción de video HTML5.
              </video>
            </div>

            <div>
              <span className={styles.sectionTag}>Nuestros Aliados</span>
              <h2 className={styles.sectionTitle}>Construimos relaciones de largo plazo</h2>
              <p className={styles.sectionDesc}>
                En Solgas valoramos el trabajo conjunto con nuestros proveedores y contratistas en todo el Perú, promoviendo operaciones seguras, procesos transparentes y estándares de excelencia.
              </p>

              <div className={styles.pillarsList}>
                <div className={styles.pillarRow}>
                  <span className={styles.pillarDot} />
                  <div>
                    <h4 className={styles.pillarTitle}>Seguridad Operacional y Medio Ambiente</h4>
                    <p className={styles.pillarText}>
                      Priorizamos el cuidado de las personas, nuestras instalaciones y el entorno en cada operación.
                    </p>
                  </div>
                </div>

                <div className={styles.pillarRow}>
                  <span className={styles.pillarDot} />
                  <div>
                    <h4 className={styles.pillarTitle}>Transparencia e Igualdad de Oportunidades</h4>
                    <p className={styles.pillarText}>
                      Gestionamos licitaciones y cotizaciones de forma digital y trazable a través de Se Negocia.
                    </p>
                  </div>
                </div>

                <div className={styles.pillarRow}>
                  <span className={styles.pillarDot} />
                  <div>
                    <h4 className={styles.pillarTitle}>Calidad y Cumplimiento Normativo</h4>
                    <p className={styles.pillarText}>
                      Respaldamos la solidez de nuestra cadena de suministro mediante la certificación con Achilles.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CENTRO DOCUMENTAL CONCISO */}
      <section id="documentos" className={styles.docsSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Documentación Oficial</span>
            <h2 className={styles.sectionTitle}>Guías y formatos descargables</h2>
            <p className={styles.sectionDesc}>
              Descarga directamente las guías oficiales para nuevos proveedores, ingreso a plantas y gestión de pagos.
            </p>
          </div>

          <div className={styles.docsGrid}>
            <div className={styles.docCard}>
              <div>
                <span className={styles.docBadge}>PDF · Homologación</span>
                <h3 className={styles.docName}>Requisitos de Homologación Achilles</h3>
                <p className={styles.docDesc}>
                  Flujo de registro, tipos de membresía (Member+ y Silver) y matriz de documentos exigidos.
                </p>
              </div>
              <a
                href="/downloads/Requisitos_Homologacion_Achilles_Solgas.pdf"
                download
                className={styles.docDownloadLink}
              >
                Descargar PDF ↓
              </a>
            </div>

            <div className={styles.docCard}>
              <div>
                <span className={styles.docBadge}>PDF · Adjudicación</span>
                <h3 className={styles.docName}>Guía Plataforma Se Negocia</h3>
                <p className={styles.docDesc}>
                  Pasos detallados para participar en procesos de licitación y solicitudes de cotización.
                </p>
              </div>
              <a
                href="/downloads/Guia_Plataforma_Se_Negocia_Solgas.pdf"
                download
                className={styles.docDownloadLink}
              >
                Descargar PDF ↓
              </a>
            </div>

            <div className={styles.docCard}>
              <div>
                <span className={styles.docBadge}>PDF · Seguridad</span>
                <h3 className={styles.docName}>Manual Amigable de Ingreso a Plantas</h3>
                <p className={styles.docDesc}>
                  Resumen ejecutivo de requisitos de acceso, SCTR, EPP, vehículos y seguridad operacional.
                </p>
              </div>
              <a
                href="/downloads/Guia_Amigable_Ingreso_Plantas_Solgas.pdf"
                download
                className={styles.docDownloadLink}
              >
                Descargar PDF ↓
              </a>
            </div>

            <div className={styles.docCard}>
              <div>
                <span className={styles.docBadge}>PDF · Tesorería</span>
                <h3 className={styles.docName}>Calendario de Pagos a Proveedores</h3>
                <p className={styles.docDesc}>
                  Buzón oficial de presentación de OC, HE y factura, cortes mensuales y programación de pagos.
                </p>
              </div>
              <a
                href="/downloads/Calendario_Pagos_Proveedores_Solgas.pdf"
                download
                className={styles.docDownloadLink}
              >
                Descargar PDF ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER CORPORATIVO */}
      <footer className={styles.footer}>
        <div className={styles.footerGrid}>
          <div>
            <img
              src="/logos/solgas-logo-white.png"
              alt="Solgas"
              className={styles.footerLogo}
            />
            <p className={styles.footerText}>
              Solgas S.A., empresa del Grupo Abastible. Líderes en soluciones energéticas confiables, seguras y eficientes en todo el Perú.
            </p>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Accesos Directos</h4>
            <ul className={styles.footerList}>
              <li>
                <button type="button" onClick={() => setActiveModal('nuevo')} style={{ color: 'inherit' }}>
                  ¿Quieres ser proveedor Solgas?
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveModal('pago')} style={{ color: 'inherit' }}>
                  Proceso y calendario de pagos
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveModal('seguridad')} style={{ color: 'inherit' }}>
                  Ingreso seguro a nuestras Plantas
                </button>
              </li>
              <li>
                <a href="https://www.solgas.com.pe" target="_blank" rel="noreferrer">
                  Sitio web oficial Solgas
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Contacto Institucional</h4>
            <ul className={styles.footerList}>
              <li>Av. República de Panamá 3505, Piso 11, San Isidro, Lima</li>
              <li>Central Telefónica: (01) 613-3333</li>
              <li>
                Mesa de Partes Proveedores:{' '}
                <a href={`mailto:${MESA_PARTES_EMAIL}`} style={{ color: '#FFA726', fontWeight: 600 }}>
                  {MESA_PARTES_EMAIL}
                </a>
              </li>
              <li>Soporte Se Negocia: +51 1 709 6357</li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>© 2026 SOLGAS S.A. · RUC 20100176450. Todos los derechos reservados.</span>
          <span>Portal Informativo de Proveedores</span>
        </div>
      </footer>

      {/* ====================================================================
          POP-UP 1: ¿QUIERES SER PROVEEDOR SOLGAS?
          ==================================================================== */}
      {activeModal === 'nuevo' && (
        <div className={styles.modalBackdrop} onClick={() => setActiveModal(null)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="modal-nuevo-title">
            <div className={styles.modalHeader}>
              <button type="button" className={styles.modalCloseBtn} onClick={() => setActiveModal(null)} aria-label="Cerrar">✕</button>
              <span className={styles.modalTag}>Nuevos Proveedores</span>
              <h3 id="modal-nuevo-title" className={styles.modalTitle}>¿Quieres ser proveedor Solgas?</h3>
              <p className={styles.modalSubtitle}>
                Revisa los requisitos de certificación, adjudicación digital e ingreso seguro a nuestras instalaciones.
              </p>
            </div>

            <div className={styles.modalBody}>
              {/* 1. HOMOLOGACIÓN SOLGAS */}
              <div className={styles.modalStepCard}>
                <div className={styles.modalStepHeader}>
                  <span className={`${styles.modalStepBadge} ${styles.modalStepBadgeOrange}`}>1</span>
                  <h4 className={styles.modalStepTitle}>Homologación Solgas</h4>
                </div>
                <p className={styles.modalStepText}>
                  Comprende la certificación de la empresa en los siguientes aspectos: <strong>situación financiera y obligaciones legales, capacidad operativa y gestión de la calidad y del medio ambiente</strong>. La evaluación se realiza a través de nuestro proveedor <strong>Achilles</strong>.
                </p>
                <div className={styles.modalActionRow}>
                  <a
                    href="/downloads/Requisitos_Homologacion_Achilles_Solgas.pdf"
                    download
                    className={styles.modalDownloadBtn}
                  >
                    Descargar los requisitos (PDF) ↓
                  </a>
                </div>
                <p className={styles.modalMetaNote}>
                  Soporte Achilles Perú: <strong>help.peru@achilles.com</strong> · Teléfono: <strong>(51) 01 640-0651</strong>
                </p>
              </div>

              {/* 2. REGISTRO EN PLATAFORMA SE NEGOCIA */}
              <div className={styles.modalStepCard}>
                <div className={styles.modalStepHeader}>
                  <span className={styles.modalStepBadge}>2</span>
                  <h4 className={styles.modalStepTitle}>Registro en Plataforma Se Negocia</h4>
                </div>
                <p className={styles.modalStepText}>
                  En Solgas contamos con una plataforma digital para llevar el proceso de <strong>adjudicación, licitación y cotización de proveedores</strong> de forma transparente y eficiente.
                </p>
                <div className={styles.modalActionRow}>
                  <a
                    href="/downloads/Guia_Plataforma_Se_Negocia_Solgas.pdf"
                    download
                    className={styles.modalDownloadBtn}
                  >
                    Descárgate los pasos a seguir (PDF) ↓
                  </a>
                </div>
                <p className={styles.modalMetaNote}>
                  ¿Necesitas ayuda con tus accesos? Soporte Se Negocia: <strong>+51 1 709 6357</strong>
                </p>
              </div>

              {/* 3. MANUAL DE PROVEEDORES PARA INGRESO A PLANTAS */}
              <div className={styles.modalStepCard}>
                <div className={styles.modalStepHeader}>
                  <span className={styles.modalStepBadge}>3</span>
                  <h4 className={styles.modalStepTitle}>Manual de proveedores Solgas para ingreso a nuestras Plantas</h4>
                </div>
                <p className={styles.modalStepText}>
                  Conoce de forma clara los controles de acceso, requisitos documentarios (SCTR, EMO, Pasaporte de Seguridad), equipos de protección personal y normas de seguridad operacional para trabajar en nuestras instalaciones.
                </p>
                <div className={styles.modalActionRow}>
                  <a
                    href="/downloads/Guia_Amigable_Ingreso_Plantas_Solgas.pdf"
                    download
                    className={styles.modalDownloadBtn}
                  >
                    Descargar manual amigable (PDF) ↓
                  </a>
                  <a
                    href="/downloads/Manual_Contratistas_Solgas_Completo.pdf"
                    download
                    className={styles.modalSecondaryBtn}
                  >
                    Manual técnico completo (SOL-AYG-GRO-0023)
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button type="button" className={styles.modalCloseTextBtn} onClick={() => setActiveModal(null)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          POP-UP 2: YA ERES PROVEEDOR, CONOCE EL PROCESO DE PAGO
          ==================================================================== */}
      {activeModal === 'pago' && (
        <div className={styles.modalBackdrop} onClick={() => setActiveModal(null)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="modal-pago-title">
            <div className={styles.modalHeader}>
              <button type="button" className={styles.modalCloseBtn} onClick={() => setActiveModal(null)} aria-label="Cerrar">✕</button>
              <span className={styles.modalTag}>Proveedores Activos</span>
              <h3 id="modal-pago-title" className={styles.modalTitle}>Ya eres proveedor, conoce el proceso de pago</h3>
              <p className={styles.modalSubtitle}>
                Presenta tus comprobantes correctamente y revisa las fechas de programación de pagos.
              </p>
            </div>

            <div className={styles.modalBody}>
              {/* 1. PRESENTACIÓN DE DOCUMENTOS DE PAGO */}
              <div className={styles.modalStepCard}>
                <div className={styles.modalStepHeader}>
                  <span className={`${styles.modalStepBadge} ${styles.modalStepBadgeOrange}`}>1</span>
                  <h4 className={styles.modalStepTitle}>Presentación de documentos de pago</h4>
                </div>
                <p className={styles.modalStepText}>
                  Luego de brindar tu servicio, presenta tus documentos de pago obligatorios (<strong>OC, HE y factura electrónica en PDF y XML</strong>) al siguiente buzón oficial:
                </p>

                <div className={styles.emailHighlightBox}>
                  <span className={styles.emailAddress}>{MESA_PARTES_EMAIL}</span>
                  <div className={styles.emailActions}>
                    <button
                      type="button"
                      className={styles.copyBtn}
                      onClick={() => handleCopy(MESA_PARTES_EMAIL)}
                    >
                      {copiedText === MESA_PARTES_EMAIL ? 'Copiado ✓' : 'Copiar correo'}
                    </button>
                    <a
                      href={`mailto:${MESA_PARTES_EMAIL}?subject=Env%C3%ADo%20de%20Documentos%20de%20Pago%20(OC%2C%20HE%20y%20Factura)`}
                      className={styles.mailtoBtn}
                    >
                      Enviar correo
                    </a>
                  </div>
                </div>
              </div>

              {/* 2. CONOCE LAS FECHAS DE PAGO */}
              <div className={styles.modalStepCard}>
                <div className={styles.modalStepHeader}>
                  <span className={styles.modalStepBadge}>2</span>
                  <h4 className={styles.modalStepTitle}>Conoce las fechas de pago</h4>
                </div>
                <p className={styles.modalStepText}>
                  Consulta el cronograma de recepción de documentos, cierre contable mensual y programación de pagos a proveedores mediante transferencia CCI.
                </p>
                <div className={styles.modalActionRow}>
                  <a
                    href="/downloads/Calendario_Pagos_Proveedores_Solgas.pdf"
                    download
                    className={styles.modalDownloadBtn}
                  >
                    Descargar calendario de pagos (PDF) ↓
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button type="button" className={styles.modalCloseTextBtn} onClick={() => setActiveModal(null)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          POP-UP 3: SEGURIDAD PARA INGRESO A PLANTAS
          ==================================================================== */}
      {activeModal === 'seguridad' && (
        <div className={styles.modalBackdrop} onClick={() => setActiveModal(null)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="modal-seguridad-title">
            <div className={styles.modalHeader}>
              <button type="button" className={styles.modalCloseBtn} onClick={() => setActiveModal(null)} aria-label="Cerrar">✕</button>
              <span className={styles.modalTag}>Seguridad Operacional · HSE</span>
              <h3 id="modal-seguridad-title" className={styles.modalTitle}>Ingreso seguro a nuestras Plantas</h3>
              <p className={styles.modalSubtitle}>
                Resumen ejecutivo del Manual de Riesgo Operacional para Servicios Contratados (SOL-AYG-GRO-0023).
              </p>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.miniInfoGrid}>
                <div className={styles.miniInfoBox}>
                  <h4>Controles Previos (48h antes)</h4>
                  <ul>
                    <li>SCTR Salud, SCTR Pensión y Seguro Vida Ley vigentes.</li>
                    <li>Examen Médico Ocupacional (EMO / CAMO) validado.</li>
                    <li>Inducción de Riesgo Operacional y Pasaporte de Seguridad.</li>
                    <li>Procedimiento de Trabajo, Matriz IPERC y Plan de Emergencias.</li>
                  </ul>
                </div>

                <div className={styles.miniInfoBox}>
                  <h4>EPP y Prohibiciones en Planta</h4>
                  <ul>
                    <li>Casco ANSI (sin colores blanco, rojo ni naranja), lentes, calzado de seguridad y ropa 100% algodón / ignífuga.</li>
                    <li>Cero alcohol, drogas, joyas, anillos o relojes.</li>
                    <li>Prohibido ingresar celulares no intrínsecos a zona operativa.</li>
                    <li>Permiso de Trabajo (PDT) y charla diaria obligatorios.</li>
                  </ul>
                </div>

                <div className={styles.miniInfoBox}>
                  <h4>Vehículos y Conductores</h4>
                  <ul>
                    <li>Velocidad máxima interna: <strong>10 km/h</strong>.</li>
                    <li>Unidades con antigüedad máxima de 5 años (Diésel en zona operativa).</li>
                    <li>SOAT, Seguro de responsabilidad civil de la unidad, Revisión Técnica, <strong>extintor UL</strong> y bitácora de pre-uso.</li>
                    <li>Conductor: Licencia vigente (mín. 2 años), Manejo Defensivo, <strong>Inducción de Riesgo Operacional (Curso EIN)</strong> y récord MTC.</li>
                  </ul>
                </div>

                <div className={styles.miniInfoBox}>
                  <h4>Medio Ambiente y Emergencias</h4>
                  <ul>
                    <li>Segregación de residuos según código de colores de tachos.</li>
                    <li>Bandeja y Kit Antiderrame para equipos o productos químicos.</li>
                    <li>Ante alarma: detener labores y evacuar al Punto de Reunión.</li>
                    <li>Reporte inmediato de incidentes (preliminar máx. 24 horas).</li>
                  </ul>
                </div>
              </div>

              <div className={styles.modalActionRow} style={{ marginTop: '4px' }}>
                <a
                  href="/downloads/Guia_Amigable_Ingreso_Plantas_Solgas.pdf"
                  download
                  className={styles.modalDownloadBtn}
                >
                  Descargar guía amigable (PDF) ↓
                </a>
                <a
                  href="/downloads/Manual_Contratistas_Solgas_Completo.pdf"
                  download
                  className={styles.modalSecondaryBtn}
                >
                  Descargar manual técnico completo (243 págs.)
                </a>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button type="button" className={styles.modalCloseTextBtn} onClick={() => setActiveModal(null)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          POP-UP 4: CANALES OFICIALES DE CONTACTO
          ==================================================================== */}
      {activeModal === 'contacto' && (
        <div className={styles.modalBackdrop} onClick={() => setActiveModal(null)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="modal-contacto-title">
            <div className={styles.modalHeader}>
              <button type="button" className={styles.modalCloseBtn} onClick={() => setActiveModal(null)} aria-label="Cerrar">✕</button>
              <span className={styles.modalTag}>Atención al Proveedor</span>
              <h3 id="modal-contacto-title" className={styles.modalTitle}>Canales oficiales de contacto</h3>
              <p className={styles.modalSubtitle}>
                Comunícate directamente con el canal correspondiente según el trámite que necesitas gestionar.
              </p>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.modalStepCard}>
                <h4 className={styles.modalStepTitle} style={{ marginBottom: '6px' }}>Mesa de Partes Proveedores (Documentos de Pago)</h4>
                <p className={styles.modalStepText} style={{ marginBottom: '12px' }}>
                  Recepción oficial de Orden de Compra (OC), Hoja de Entrada (HE) y Factura electrónica (.PDF y .XML).
                </p>
                <div className={styles.emailHighlightBox}>
                  <span className={styles.emailAddress}>{MESA_PARTES_EMAIL}</span>
                  <div className={styles.emailActions}>
                    <button
                      type="button"
                      className={styles.copyBtn}
                      onClick={() => handleCopy(MESA_PARTES_EMAIL)}
                    >
                      {copiedText === MESA_PARTES_EMAIL ? 'Copiado ✓' : 'Copiar'}
                    </button>
                    <a href={`mailto:${MESA_PARTES_EMAIL}`} className={styles.mailtoBtn}>
                      Escribir
                    </a>
                  </div>
                </div>
              </div>

              <div className={styles.miniInfoGrid}>
                <div className={styles.miniInfoBox}>
                  <h4>Soporte Plataforma Se Negocia</h4>
                  <p style={{ marginBottom: '8px' }}>Asistencia con usuarios, accesos, cotizaciones y licitaciones.</p>
                  <p style={{ fontWeight: 800, color: '#0B2265', fontSize: '14.5px' }}>+51 1 709 6357</p>
                </div>

                <div className={styles.miniInfoBox}>
                  <h4>Soporte Homologación Achilles</h4>
                  <p style={{ marginBottom: '6px' }}>Consultas sobre cuestionario, validación documental y membresías.</p>
                  <p style={{ fontWeight: 700, color: '#0B2265' }}>help.peru@achilles.com</p>
                  <p style={{ fontWeight: 700, color: '#FF7900' }}>(51) 01 640-0651</p>
                </div>
              </div>

              <div className={styles.miniInfoBox}>
                <h4>Sede Central Solgas S.A.</h4>
                <p>Av. República de Panamá 3505, Piso 11, San Isidro, Lima - Perú · Central Telefónica: <strong>(01) 613-3333</strong></p>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button type="button" className={styles.modalCloseTextBtn} onClick={() => setActiveModal(null)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
