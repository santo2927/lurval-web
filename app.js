/* Lurval.com Clean-URL Single Page Application (zero .html, zero hash clutter, zero exposed email) */

const I18N = {
  es: {
    nav_live: "LIVE",
    nav_beta: "Public Beta",
    nav_legal: "Aviso Legal",
    nav_privacy: "Privacidad",
    nav_terms: "Términos",
    nav_contact: "Contacto",
    home_title: 'Democratizamos el software.<br /><span class="gradient-text">Tú decides qué proyectos nacen.</span>',
    home_lead:
      "Prueba gratis nuestras demos interactivas y apoya con 1 € reembolsable las ideas que quieres ver hechas realidad.",
    home_cta_beta: "Ver proyectos en Public Beta →",
    home_cta_linkedin: "Conectar en LinkedIn ↗",
    how_1_title: "Prueba gratis · Reserva 1 €",
    how_1_desc:
      "Entra en cualquier demo y pruébala sin registro. Si quieres que nazca, reservas con 1 €: si sale, ese euro se descuenta de tu primer mes y mantienes −30 % de por vida; si no sale, vuelve al 100 %.",
    how_2_title: "−50 % acumulable por cada invitado",
    how_2_desc:
      "Todas las apps incluyen tu código de invitación. Por cada amigo que se suscriba con él ahorras un 50 % extra (acumulable sobre tu −30 % u otros descuentos) durante un mes.",
    how_3_title: "−10 % de por vida para tus invitados",
    how_3_desc:
      "Quien entre con tu código consigue un −10 % para siempre (también acumulable) y su propio código para seguir haciendo crecer el árbol.",
    how_terms_link: "Ver detalle técnico y condiciones en Términos →",
    live_eyebrow: "PRODUCCIÓN · CLIENTES REALES",
    live_title: "Productos en LIVE",
    live_sub: "Aquí aparecen únicamente los productos que ya operan en producción con clientes activos.",
    live_empty_title: "Primeros lanzamientos a LIVE en camino",
    live_empty_desc:
      "Todavía estamos preparando los primeros lanzamientos. Mientras tanto, explora las demos interactivas en Public Beta.",
    live_empty_cta: "Ver Public Betas ↓",
    beta_eyebrow: "DEMOS EN VIVO",
    beta_title: "Proyectos en Public Beta",
    beta_sub: "Entra y prueba cada demo interactiva directamente en tu navegador.",
    cta_demo: "Probar Demo →",
    cta_open_live: "Abrir app →",
    cta_try_demo_sm: "Probar Demo",
    net_eyebrow: "NETWORKING",
    net_title: "¿Charlamos sobre producto o tecnología?",
    net_sub: "Si te interesa alguno de los productos, quieres proponer una idea o hacer networking, nos vemos en LinkedIn o escríbenos desde el formulario de contacto.",
    c_linkedin: "Conectar en LinkedIn",
    net_contact: "Enviar mensaje →",
  },
  en: {
    nav_live: "LIVE",
    nav_beta: "Public Beta",
    nav_legal: "Legal Notice",
    nav_privacy: "Privacy",
    nav_terms: "Terms",
    nav_contact: "Contact",
    home_title: 'Democratizing software.<br /><span class="gradient-text">You decide what gets built.</span>',
    home_lead:
      "Try our interactive demos for free and back the ideas you want to see built with a refundable €1.",
    home_cta_beta: "Explore Public Beta projects →",
    home_cta_linkedin: "Connect on LinkedIn ↗",
    how_1_title: "Try free · Reserve €1",
    how_1_desc:
      "Test any interactive demo with zero sign-up. Back it with €1: if it ships, that €1 comes off your first month and you lock in −30% forever; if not, 100% returns automatically.",
    how_2_title: "−50% stacked per invited friend",
    how_2_desc:
      "Every Lurval app includes your personal invite code. Each paying friend unlocks 1 month at an extra −50% stacked on top of any discount you already have.",
    how_3_title: "−10% forever for your invitees",
    how_3_desc:
      "Anyone joining with your code locks in an extra −10% lifetime discount (stackable too) and gets their own code to keep growing the tree.",
    how_terms_link: "Read full technical details in Terms →",
    live_eyebrow: "PRODUCTION · REAL CUSTOMERS",
    live_title: "LIVE Products",
    live_sub: "Only products actively serving paying customers appear here.",
    live_empty_title: "First LIVE launches coming soon",
    live_empty_desc:
      "Our first production launches are on the way. Meanwhile, explore our interactive Public Beta demos below.",
    live_empty_cta: "Explore Public Betas ↓",
    beta_eyebrow: "LIVE DEMOS",
    beta_title: "Public Beta Projects",
    beta_sub: "Jump in and try each interactive demo right in your browser.",
    cta_demo: "Try Demo →",
    cta_open_live: "Open app →",
    cta_try_demo_sm: "Try Demo",
    net_eyebrow: "NETWORKING",
    net_title: "Want to talk product or engineering?",
    net_sub: "Interested in one of our products, have an idea to share, or want to network? Let's connect on LinkedIn or drop us a message via the contact page.",
    c_linkedin: "Connect on LinkedIn",
    net_contact: "Send a message →",
  },
};

let currentLang = sessionStorage.getItem("lurval_lang") || "es";

function normalizeRoute(rawPath) {
  let p = (rawPath || "/").split("?")[0].split("#")[0];
  p = p.replace(/\/index\.html$/i, "/").replace(/\.html$/i, "");
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  if (p === "/aviso-lega") p = "/aviso-legal";
  return p || "/";
}

function formatSprintState(sp, lang) {
  if (!sp || (sp.status === "OPEN" && !sp.deadlineIso)) {
    return {
      cls: "",
      expired: false,
      cancelled: false,
      label: lang === "en" ? "✨ Open Public Beta · €1 refundable reservation" : "✨ Public Beta abierta · Reserva reembolsable de 1 €",
    };
  }
  if (sp.status === "LAUNCHED") {
    return {
      cls: "launched",
      expired: false,
      cancelled: false,
      label: lang === "en" ? "🚀 Project born — moving to LIVE!" : "🚀 ¡Este proyecto nace y pasa a LIVE!",
    };
  }
  if (sp.status === "CANCELLED") {
    return {
      cls: "expired",
      expired: true,
      cancelled: true,
      label: lang === "en" ? "💤 Not launched — €1 reservations returned 100%" : "💤 No se lanzó — Reservas de 1 € devueltas al 100 %",
    };
  }
  const diffMs = new Date(sp.deadlineIso).getTime() - Date.now();
  if (diffMs <= 0) {
    return {
      cls: "expired",
      expired: true,
      cancelled: false,
      label:
        lang === "en"
          ? "⏰ Countdown ended — Deciding launch (100% return if not launched)"
          : "⏰ Cuenta atrás en 0 — Evaluando lanzamiento (si no nace, tu euro vuelve al 100 %)",
    };
  }
  const totalMins = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMins / 1440);
  const hours = Math.floor((totalMins % 1440) / 60);
  const mins = totalMins % 60;
  const timeStr =
    days > 0
      ? lang === "en"
        ? `${days} ${days === 1 ? "day" : "days"} and ${hours} ${hours === 1 ? "hour" : "hours"}`
        : `${days} ${days === 1 ? "día" : "días"} y ${hours} ${hours === 1 ? "hora" : "horas"}`
      : hours > 0
      ? lang === "en"
        ? `${hours} ${hours === 1 ? "hour" : "hours"} and ${mins} min`
        : `${hours} ${hours === 1 ? "hora" : "horas"} y ${mins} min`
      : `${Math.max(1, mins)} min`;
  return {
    cls: "",
    expired: false,
    cancelled: false,
    label: lang === "en" ? `⏳ ${timeStr} left to know if this project is born` : `⏳ Quedan ${timeStr} para saber si este proyecto nace`,
  };
}

function renderHomeView(dict) {
  const projects = window.LURVAL_PROJECTS || [];
  const sprints = window.LURVAL_SPRINTS || {};
  const liveProducts = projects.filter((p) => Boolean(p.isLive && p.prodUrl));
  const betaProducts = projects.filter((p) => Boolean(p.liveUrl) && !p.isLive);
  const reservedOk = new URLSearchParams(window.location.search).get("reserved") === "1";

  const liveHtml =
    liveProducts.length > 0
      ? `<div class="projects-grid">${liveProducts
          .map((p) => {
            const demoPath = p.liveUrl
              ? "/" + p.liveUrl.replace(/^https?:\/\/www\.lurval\.com\//i, "").replace(/\/+$/, "") + "/"
              : "";
            return `
            <article class="proj-card live-prod-card">
              <div>
                <div class="live-card-head">
                  ${p.logoUrl ? `<img class="live-card-logo" src="${p.logoUrl}" alt="${p.title[currentLang]}" width="42" height="42" />` : ""}
                  <div>
                    <h3 style="margin:0;">${p.title[currentLang]}</h3>
                  </div>
                </div>
                <p style="margin-top:12px;">${p.summary[currentLang]}</p>
              </div>
              <div class="proj-actions-row">
                <a class="btn-primary btn-sm" style="flex:1;justify-content:center;" href="${p.prodUrl}" target="_blank" rel="noopener noreferrer">${dict.cta_open_live}</a>
                ${demoPath ? `<a class="btn-ghost btn-sm" href="${demoPath}">${dict.cta_try_demo_sm}</a>` : ""}
              </div>
            </article>`;
          })
          .join("")}</div>`
      : `<div class="live-empty-card">
          <div class="live-empty-icon">🚀</div>
          <div>
            <h3>${dict.live_empty_title}</h3>
            <p>${dict.live_empty_desc}</p>
          </div>
          <button class="btn-primary btn-sm" type="button" onclick="scrollSectionClean('beta')">${dict.live_empty_cta}</button>
        </div>`;

  const cardsHtml = betaProducts
    .map((p) => {
      const sp = sprints[p.id];
      const hasActiveCountdown = Boolean(sp && (sp.deadlineIso || sp.status === "LAUNCHED" || sp.status === "CANCELLED"));
      const info = hasActiveCountdown ? formatSprintState(sp, currentLang) : null;
      const demoPath = "/" + p.liveUrl.replace(/^https?:\/\/www\.lurval\.com\//i, "").replace(/\/+$/, "") + "/";
      return `
      <article class="proj-card beta-card-link" onclick="if(!event.target.closest('a,button')){window.location.href='${demoPath}';}">
        <div>
          <h3>${p.title[currentLang]}</h3>
          <p>${p.summary[currentLang]}</p>
          ${
            info
              ? `<div class="sprint-mini" data-sprint-project="${p.id}"><div class="sprint-countdown ${info.cls}">${info.label}</div></div>`
              : ""
          }
        </div>
        <div class="proj-actions-row">
          <a class="btn-primary btn-sm" style="width:100%;justify-content:center;" href="${demoPath}">${dict.cta_demo}</a>
        </div>
      </article>`;
    })
    .join("");

  return `
    <section class="container hero-suite">
      <div class="hero-suite-top">
        <h1 class="hero-title">${dict.home_title}</h1>
        <p class="hero-lead">${dict.home_lead}</p>
      </div>

      <div class="pillars-grid hero-how-grid">
        <div class="pillar-card">
          <div class="pillar-icon">🚀</div>
          <h3>${dict.how_1_title}</h3>
          <p>${dict.how_1_desc}</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon">⚡</div>
          <h3>${dict.how_2_title}</h3>
          <p>${dict.how_2_desc}</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon">🌱</div>
          <h3>${dict.how_3_title}</h3>
          <p>${dict.how_3_desc}</p>
        </div>
      </div>
      <div class="hero-terms-row">
        <a href="/terminos" data-spa-link="/terminos">${dict.how_terms_link}</a>
      </div>
    </section>

    <section id="live" class="container section">
      <div class="section-head">
        <div>
          <span class="eyebrow">${dict.live_eyebrow}</span>
          <h2>${dict.live_title}</h2>
          <p class="section-sub">${dict.live_sub}</p>
        </div>
      </div>
      ${liveHtml}
    </section>

    <section id="beta" class="container section">
      <div class="section-head">
        <div>
          <span class="eyebrow">${dict.beta_eyebrow}</span>
          <h2>${dict.beta_title}</h2>
          <p class="section-sub">${dict.beta_sub}</p>
        </div>
      </div>
      ${
        reservedOk
          ? `<div class="reserved-banner">${
              currentLang === "en"
                ? "✅ <b>€1 reservation confirmed!</b> See full launch and refund conditions in <a href=\"/terminos\" data-spa-link=\"/terminos\" style=\"color:#86efac;\">Terms</a>."
                : "✅ <b>¡Reserva de 1 € confirmada!</b> Gracias por apoyar este proyecto. Te avisaremos por correo en cuanto termine la ventana de validación."
            }</div>`
          : ""
      }
      <div class="projects-grid">${cardsHtml}</div>
    </section>

    <section class="container section">
      <div class="contact-card">
        <div>
          <span class="eyebrow">${dict.net_eyebrow}</span>
          <h2>${dict.net_title}</h2>
          <p class="section-sub">${dict.net_sub}</p>
        </div>
        <div class="contact-actions">
          <a class="btn-primary" href="https://www.linkedin.com/company/147141195" target="_blank" rel="noopener noreferrer">${dict.c_linkedin} ↗</a>
          <a class="btn-ghost" href="/contacto" data-spa-link="/contacto">${dict.net_contact}</a>
        </div>
      </div>
    </section>
  `;
}

function renderLegalNoticeView() {
  return `
    <section class="container legal-page">
      <span class="eyebrow">INFORMACIÓN LEGAL · LSSI-CE</span>
      <h1>Aviso Legal</h1>
      <p class="legal-meta">Última actualización: diciembre de 2026 · Aplicable a <code>www.lurval.com</code> y todas sus rutas de producto (<code>/nutrisync</code>, <code>/cazarecargos</code>, <code>/obra-entregada</code> y futuras betas públicas).</p>
      <article class="legal-card">
        <h2>1. Datos identificativos del titular</h2>
        <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa que el sitio web <strong>lurval.com</strong> y sus rutas de producto son titularidad de:</p>
        <ul>
          <li><strong>Nombre comercial / Proyecto:</strong> Lurval</li>
          <li><strong>Titular responsable:</strong> Alejandro Fernández San Román</li>
          <li><strong>Ubicación:</strong> Madrid, España</li>
          <li><strong>Canal directo de contacto y soporte:</strong> <a href="/contacto" data-spa-link="/contacto">lurval.com/contacto</a></li>
        </ul>
        <p>Los datos fiscales completos y desglose impositivo se facilitan íntegros en cada comprobante o factura emitida cuando un proyecto pasa a fase comercial activa (LIVE).</p>
        <h2>2. Objeto y ámbito de aplicación</h2>
        <p>Lurval actúa como plataforma de publicación, demostración interactiva y validación previa al lanzamiento de productos de software (SaaS) desarrollados de forma independiente. Las reservas reembolsables de 1,00 € se rigen expresamente por nuestros <a href="/terminos" data-spa-link="/terminos">Términos de Reserva, Suscripción y Política de Reembolsos</a>.</p>
        <h2>3. Propiedad intelectual e industrial</h2>
        <p>Todos los contenidos, diseños, logotipos, código fuente, textos y marcas presentes en <strong>lurval.com</strong> son titularidad de Lurval o cuentan con las licencias oportunas. Queda prohibida su reproducción o explotación comercial sin autorización previa.</p>
        <h2>4. Responsabilidad y enlaces a terceros</h2>
        <p>Las versiones marcadas como <strong>Public Beta</strong> se ofrecen para evaluación y validación. El procesamiento de pagos se realiza exclusivamente a través de <strong>Stripe</strong>. Este sitio puede incluir enlaces a perfiles profesionales como LinkedIn o GitHub.</p>
        <h2>5. Legislación aplicable</h2>
        <p>Este Aviso Legal se rige por la legislación española y normativa europea aplicable, sometiéndose a los Juzgados y Tribunales de Madrid (España) sin perjuicio de los derechos que correspondan a los consumidores.</p>
      </article>
    </section>
  `;
}

function renderPrivacyView() {
  return `
    <section class="container legal-page">
      <span class="eyebrow">PROTECCIÓN DE DATOS · RGPD / LOPDGDD</span>
      <h1>Política de Privacidad</h1>
      <p class="legal-meta">Última actualización: diciembre de 2026 · Cumplimiento del Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).</p>
      <article class="legal-card">
        <h2>1. Responsable del tratamiento</h2>
        <ul>
          <li><strong>Responsable:</strong> Alejandro Fernández San Román (Lurval)</li>
          <li><strong>Ubicación:</strong> Madrid, España</li>
          <li><strong>Canal de privacidad y ejercicio de derechos:</strong> <a href="/contacto" data-spa-link="/contacto">lurval.com/contacto</a></li>
        </ul>
        <h2>2. Qué datos recopilamos y para qué</h2>
        <ul>
          <li><strong>Demos gratuitas:</strong> Cero registro obligatorio y cero cookies publicitarias. Las demos interactivas (<code>/cazarecargos</code>, <code>/nutrisync</code>, <code>/obra-entregada</code> y futuras Public Betas) funcionan 100 % en memoria de tu navegador con datos de ejemplo editables (no subas archivos reales ni datos reales de salud en las demos).</li>
          <li><strong>Reservas reembolsables de 1,00 €:</strong> Al reservar mediante Stripe tratamos tu nombre, email e identificador de reserva de Stripe únicamente para gestionar la retención de 1,00 €, notificarte si el proyecto nace aplicando el descuento <code>X − 1 €</code> o liberar/devolver al 100 % tu euro si el proyecto no se lanza.</li>
          <li><strong>Formulario de contacto:</strong> Tratamos los datos que envíes en <a href="/contacto" data-spa-link="/contacto">/contacto</a> solo para responder a tu consulta.</li>
        </ul>
        <p><strong>Seguridad bancaria:</strong> Lurval <strong>nunca recibe ni almacena</strong> el número de tu tarjeta ni tu CVC; todo ocurre en la infraestructura PCI-DSS Nivel 1 de <strong>Stripe Payments Europe, Ltd.</strong></p>
        <p><strong>NutriSync en uso real:</strong> tratamos los datos de la cuenta del especialista y, por encargo suyo, los de sus clientes: plan de comidas y entrenos, peso, lo que cuentan en su ficha, los mensajes del chat y el resumen de los entrenos que suben. El archivo del reloj se lee en el dispositivo y no guardamos el recorrido. También, si el cliente los envía, sus medidas, sus fotos de progreso y sus respuestas a los formularios.</p>
        <p><strong>Apps que conecta el cliente (opcional):</strong> conectar una app lo decide siempre el cliente desde su móvil.</p>
        <ul>
          <li><strong>Datos de salud del móvil (Health Connect):</strong> la app de Android solo lee entrenos (con su distancia y sus calorías), peso y grasa corporal. Sirven para que su especialista ajuste el plan y para mostrarle su progreso. No se usan para publicidad, no se venden y no se escribe nada en Health Connect. El permiso se retira en NutriSync o en los ajustes del móvil.</li>
          <li><strong>Hevy:</strong> leemos sus entrenos y dejamos en su cuenta las rutinas de su plan. Al desconectarlo se borran de NutriSync el acceso y los entrenos que llegaron de Hevy.</li>
        </ul>
        <p><strong>Fotos de progreso:</strong> se guardan cifradas, solo las ven el cliente y su especialista, y no se envían al asistente de IA. El cliente puede borrarlas cuando quiera.</p>
        <h2>3. Base jurídica y encargados del tratamiento</h2>
        <ul>
          <li><strong>Bases legales:</strong> Ejecución precontractual/contractual (Art. 6.1.b RGPD), obligaciones fiscales (Art. 6.1.c) y consentimiento (Art. 6.1.a).</li>
          <li><strong>Proveedores técnicos (UE / garantías RGPD):</strong> Stripe Payments Europe, Ltd. (pagos), Amazon SES <code>eu-west-1</code> (correos transaccionales) y GitHub Pages (alojamiento estático).</li>
        </ul>
        <h2>4. NutriSync: datos de salud y asistente de IA</h2>
        <p>El responsable de los datos de cada cliente es su especialista. Lurval los trata como encargado, según el acuerdo de tratamiento de datos que el especialista acepta al registrarse. La aplicación y su base de datos están en Cloudflare.</p>
        <p><strong>Asistente de IA (opcional):</strong> solo contesta si el especialista lo activa y el cliente lo acepta, y el cliente puede desactivarlo cuando quiera. Entonces se envían su plan, su ficha, sus entrenos, sus medidas, sus respuestas a los formularios y los últimos mensajes, sin su nombre, a OpenRouter y al proveedor del modelo, que pueden estar fuera de la UE. Pedimos que no los guarden ni entrenen con ellos. El especialista ve todas las respuestas. El asistente puede equivocarse y no sustituye a un médico.</p>
        <h2>5. Conservación, derechos y cookies</h2>
        <p>Si un proyecto no nace, liberamos tu retención al 100 % y no te enviamos spam. Puedes ejercer tus derechos RGPD (acceso, rectificación, supresión, oposición, limitación y portabilidad) desde <a href="/contacto" data-spa-link="/contacto">/contacto</a> o reclamar ante la <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">AEPD</a>. No instalamos cookies publicitarias ni de rastreo; solo almacenamiento técnico de idioma (<code>sessionStorage</code>) y las cookies antifraude propias de Stripe en su checkout.</p>
      </article>
    </section>
  `;
}

function renderTermsView() {
  return `
    <section class="container legal-page">
      <span class="eyebrow">CONDICIONES CLARAS · SIN LETRA PEQUEÑA</span>
      <h1>Términos de Reserva, Suscripción y Política de Reembolsos</h1>
      <p class="legal-meta">Última actualización: diciembre de 2026 · Aplicable a las reservas reembolsables de 1,00 € y suscripciones de productos Lurval.</p>
      <article class="legal-card">
        <h2>1. Cómo funciona la reserva reembolsable de 1,00 €</h2>
        <p>Publicamos cada producto en fase <strong>Public Beta</strong> con una demo gratuita. Si quieres apoyar que el proyecto nazca, dentro de la demo puedes reservar plaza con <strong>1,00 € retenido en Stripe</strong> (pre-autorización + autorización del método de pago para la futura suscripción si el proyecto se lanza).</p>
        <ul>
          <li><strong>Cuenta atrás solo desde la primera reserva:</strong> La ventana de validación (habitualmente 5 días) comienza cuando el proyecto recibe interés real.</li>
          <li><strong>Decisión interna de lanzamiento:</strong> La decisión final recae exclusivamente en Lurval (el número de reservas no es público).</li>
        </ul>
        <h2>2. Si el proyecto NACE (descuento −30 % para siempre y X − 1 €)</h2>
        <ol>
          <li>Confirmamos el cargo de tu reserva de <strong>1,00 €</strong> y abonamos un crédito automático de <strong>−1,00 €</strong> en tu cuenta de Stripe.</li>
          <li>Tu suscripción queda asociada de forma permanente al descuento <strong>Founding Beta del −30 % PARA SIEMPRE</strong> (sin caducidad mientras mantengas la suscripción activa).</li>
          <li>En tu primera factura mensual (<code>X €</code> ya con tu −30 % aplicado), Stripe descuenta automáticamente el euro de tu reserva: el primer mes pagas <strong><code>X − 1 €</code></strong>.</li>
        </ol>
        <h2>2b. Programa Unificado de Invitación y Árbol de Afiliados Lurval</h2>
        <p>Todas las aplicaciones de Lurval comparten las mismas reglas de invitación acumulables sobre cualquier otro descuento:</p>
        <ul>
          <li><strong>Para quien invita (−50 % acumulable por meses):</strong> Cada usuario dispone de un código único (<code>LURV-XXXXXX</code>). Por cada nuevo usuario suscriptor que entre con tu código, ganas <strong>1 mes con un −50 % de descuento adicional acumulable</strong> sobre cualquier otro descuento que ya tengas (incluido el −30 % Founding Beta). Si invitas a <em>N</em> personas, disfrutas de <em>N</em> meses consecutivos con ese −50 % extra.</li>
          <li><strong>Para el invitado (−10 % para siempre):</strong> Cualquier usuario que se suscriba usando un código de invitación obtiene un <strong>−10 % de descuento de por vida</strong>, acumulable sobre cualquier otro descuento vigente, más su propio código para invitar a otros usuarios.</li>
        </ul>
        <h2>3. Política de Reembolso 100 % si el proyecto NO NACE</h2>
        <ul>
          <li><strong>Devolución íntegra automática:</strong> Si la cuenta atrás llega a 0 y el proyecto no se lanza, liberamos la retención de 1,00 € (o devolvemos el 100 % si ya se hubiese capturado) directamente a tu tarjeta, con <strong>cero cargos futuros</strong>.</li>
          <li><strong>Aviso por correo:</strong> Recibirás un correo confirmando que el proyecto se detiene y que tu euro vuelve íntegro a tu cuenta (plazo bancario habitual: 1–5 días laborables).</li>
        </ul>
        <h2>4. Cancelación, desistimiento UE (14 días) y soporte</h2>
        <p>Puedes cancelar tu reserva antes de que acabe la ventana, o cancelar cualquier suscripción activa en 1 clic sin permanencia. Los consumidores de la UE disponen de 14 días de desistimiento conforme a la normativa vigente. Para cualquier gestión o duda, escríbenos desde <a href="/contacto" data-spa-link="/contacto">lurval.com/contacto</a>.</p>
      </article>
    </section>
  `;
}

function renderContactView() {
  const isEn = currentLang === "en";
  return `
    <section class="container legal-page" style="max-width:760px;">
      <span class="eyebrow">${isEn ? "DIRECT CONTACT" : "CONTACTO DIRECTO"}</span>
      <h1>${isEn ? "Send us a message" : "Escríbenos un mensaje"}</h1>
      <p class="legal-meta">${
        isEn
          ? "Questions about a Public Beta, a €1 reservation, privacy/refunds, or networking? Send your message directly below or connect on LinkedIn."
          : "¿Dudas sobre una Public Beta, una reserva de 1 €, privacidad/reembolsos o networking? Envíanos tu mensaje desde aquí o conecta por LinkedIn."
      }</p>

      <article class="legal-card">
        <form id="contactForm" style="display:grid;gap:14px;">
          <div class="contact-form-grid">
            <div>
              <label class="field-lbl" for="cfName">${isEn ? "Your name" : "Tu nombre"}</label>
              <input id="cfName" class="field-input" type="text" required placeholder="${isEn ? "Alex / Company" : "Nombre o empresa"}" />
            </div>
            <div>
              <label class="field-lbl" for="cfEmail">${isEn ? "Your email (for reply)" : "Tu email (para responderte)"}</label>
              <input id="cfEmail" class="field-input" type="email" required placeholder="tu@email.com" />
            </div>
          </div>
          <div>
            <label class="field-lbl" for="cfTopic">${isEn ? "Topic" : "Asunto"}</label>
            <select id="cfTopic" class="field-input">
              <option value="Consulta general">${isEn ? "General inquiry / Product idea" : "Consulta general / Idea de producto"}</option>
              <option value="Reserva 1 EUR / Reembolso">${isEn ? "€1 Reservation / Refund support" : "Soporte reserva 1 € / Reembolso"}</option>
              <option value="Nutri Platform">Nutri Platform</option>
              <option value="Woo Shipping Audit">Woo Shipping Audit</option>
              <option value="Privacidad / RGPD">${isEn ? "Privacy / GDPR request" : "Privacidad / Derechos RGPD"}</option>
              <option value="Networking / Colaboración">${isEn ? "Networking / Collaboration" : "Networking / Colaboración"}</option>
            </select>
          </div>
          <div>
            <label class="field-lbl" for="cfMsg">${isEn ? "Message" : "Mensaje"}</label>
            <textarea id="cfMsg" class="field-input" rows="5" required placeholder="${
              isEn ? "Tell us how we can help..." : "Cuéntanos en qué podemos ayudarte..."
            }"></textarea>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:4px;">
            <button class="btn-primary" type="submit">${isEn ? "Send message →" : "Enviar mensaje →"}</button>
            <a class="btn-ghost" href="https://www.linkedin.com/company/147141195" target="_blank" rel="noopener noreferrer">${
              isEn ? "Or message on LinkedIn ↗" : "O escribir por LinkedIn ↗"
            }</a>
          </div>
          <div id="cfStatus" style="font-size:0.88rem;color:#86efac;"></div>
        </form>
      </article>
    </section>
  `;
}

const LURVAL_CONTACT_CONFIG = {
  // Set web3formsKey (public UUID from web3forms.com) OR customEndpoint (AWS Lambda / Formspree URL)
  web3formsKey: "eaa8645c-6ae2-4dab-8d9b-36dc39449294",
  customEndpoint: "",
};

function wireContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("cfName").value.trim();
    const fromEmail = document.getElementById("cfEmail").value.trim();
    const topic = document.getElementById("cfTopic").value;
    const msg = document.getElementById("cfMsg").value.trim();
    const status = document.getElementById("cfStatus");

    const hasW3F = Boolean(LURVAL_CONTACT_CONFIG.web3formsKey);
    const hasCustom = Boolean(LURVAL_CONTACT_CONFIG.customEndpoint);
    if (!hasW3F && !hasCustom) {
      status.style.color = "#fde68a";
      status.innerHTML =
        currentLang === "en"
          ? '⏳ Contact relay is being activated. Meanwhile, message us directly on <a href="https://www.linkedin.com/company/147141195" target="_blank" rel="noopener noreferrer" style="color:#7dd3fc;">LinkedIn ↗</a>.'
          : '⏳ Estamos activando el envío directo del formulario. Mientras tanto, escríbenos por <a href="https://www.linkedin.com/company/147141195" target="_blank" rel="noopener noreferrer" style="color:#7dd3fc;">LinkedIn ↗</a>.';
      return;
    }

    status.style.color = "#7dd3fc";
    status.textContent = currentLang === "en" ? "Sending message..." : "Enviando mensaje...";

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const url = hasW3F ? "https://api.web3forms.com/submit" : LURVAL_CONTACT_CONFIG.customEndpoint;
      const payload = hasW3F
        ? {
            access_key: LURVAL_CONTACT_CONFIG.web3formsKey,
            subject: `[Lurval · ${topic}] ${name}`,
            from_name: "Lurval Contact Form",
            name,
            email: fromEmail,
            topic,
            message: msg,
          }
        : { name, email: fromEmail, topic, message: msg };

      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.success !== false) {
        status.style.color = "#86efac";
        status.textContent =
          currentLang === "en"
            ? "✅ Message sent! We will reply to your email shortly."
            : "✅ ¡Mensaje enviado! Te responderemos muy pronto a tu correo.";
        form.reset();
      } else {
        throw new Error(data.message || "http_error");
      }
    } catch {
      status.style.color = "#fca5a5";
      status.innerHTML =
        currentLang === "en"
          ? '⚠️ Could not be sent right now, please try again later.'
          : '⚠️ No se ha podido mandar, inténtalo más tarde.';
    } finally {
      clearTimeout(timer);
    }
  });
}

function updateNavActive(route) {
  const dict = I18N[currentLang] || I18N.es;
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = currentLang === "es" ? "EN" : "ES";

  document.querySelectorAll("#navLinks a").forEach((a) => {
    const target = a.getAttribute("data-spa-link");
    a.classList.toggle("active-nav", Boolean(target && target === route));
  });
}

function renderCurrentRoute(scrollToId = null) {
  const route = normalizeRoute(window.location.pathname);
  // Clean legacy .html or trailing slash in URL bar immediately without reload
  if (window.location.pathname !== route && !route.startsWith("/nutrisync") && !route.startsWith("/cazarecargos") && !route.startsWith("/obra-entregada") && !route.startsWith("/nutri") && !route.startsWith("/envios")) {
    history.replaceState(null, "", route + window.location.search);
  }
  const dict = I18N[currentLang] || I18N.es;
  const root = document.getElementById("spaRoot");
  if (!root) return;

  // el portfolio personal ya no vive aquí
  if (route === "/me" || route === "/project" || route.startsWith("/proyecto/")) {
    history.replaceState(null, "", "/");
    return renderCurrentRoute();
  }

  let robots = document.querySelector("meta[name=robots]");
  if (!robots) {
    robots = document.createElement("meta");
    robots.name = "robots";
    document.head.appendChild(robots);
  }
  robots.content = route === "/aviso-legal" || route === "/privacidad" ? "noindex" : "index";

  if (route === "/aviso-legal") {
    document.title = "Aviso Legal — Lurval";
    root.innerHTML = renderLegalNoticeView();
  } else if (route === "/privacidad") {
    document.title = "Política de Privacidad — Lurval";
    root.innerHTML = renderPrivacyView();
  } else if (route === "/terminos") {
    document.title = "Términos y Política de Reembolsos — Lurval";
    root.innerHTML = renderTermsView();
  } else if (route === "/contacto") {
    document.title = currentLang === "en" ? "Contact — Lurval" : "Contacto — Lurval";
    root.innerHTML = renderContactView();
    wireContactForm();
  } else {
    document.title = "Lurval — Productos Digitales en LIVE y Public Beta";
    root.innerHTML = renderHomeView(dict);
  }

  updateNavActive(route);

  if (scrollToId) {
    requestAnimationFrame(() => {
      const target = document.getElementById(scrollToId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function navigateSpa(route, scrollToId = null) {
  const clean = normalizeRoute(route);
  if (normalizeRoute(window.location.pathname) !== clean || window.location.hash) {
    history.pushState(null, "", clean);
  }
  renderCurrentRoute(scrollToId);
}

window.scrollSectionClean = function (sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

document.addEventListener("click", (e) => {
  const scrollHome = e.target.closest("[data-scroll-home]");
  if (scrollHome) {
    e.preventDefault();
    const sec = scrollHome.getAttribute("data-scroll-home");
    if (normalizeRoute(window.location.pathname) !== "/") {
      navigateSpa("/", sec);
    } else {
      if (window.location.hash) history.replaceState(null, "", "/");
      window.scrollSectionClean(sec);
    }
    return;
  }

  const spaLink = e.target.closest("[data-spa-link]");
  if (spaLink && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
    e.preventDefault();
    navigateSpa(spaLink.getAttribute("data-spa-link"));
  }
});

window.addEventListener("popstate", () => renderCurrentRoute());

document.addEventListener("DOMContentLoaded", () => {
  const y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      currentLang = currentLang === "es" ? "en" : "es";
      sessionStorage.setItem("lurval_lang", currentLang);
      renderCurrentRoute();
    });
  }

  renderCurrentRoute();

  // Live 30s ticker for any active sprint countdown on Home
  setInterval(() => {
    const spMap = window.LURVAL_SPRINTS || {};
    document.querySelectorAll("[data-sprint-project]").forEach((box) => {
      const pid = box.getAttribute("data-sprint-project");
      const el = box.querySelector(".sprint-countdown");
      if (!el || !pid) return;
      const info = formatSprintState(spMap[pid], currentLang);
      el.textContent = info.label;
      el.className = "sprint-countdown " + info.cls;
    });
  }, 30000);
});
