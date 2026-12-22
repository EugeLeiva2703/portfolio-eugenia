/* Portfolio de María Eugenia Leiva.
   Arma la página con lo que dice contenido.js. Para cambiar textos,
   fotos o videos no hace falta tocar este archivo. */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hayMouse = window.matchMedia('(hover: hover) and (pointer: fine)');

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const C = window.CONTENIDO;
  if (!C) {
    $('#contenido').innerHTML = `
      <div class="aviso" role="alert">
        <p><strong>No se pudo leer contenido.js.</strong></p>
        <p>Seguramente falta una coma, una comilla o una llave en lo último que se cambió.</p>
      </div>`;
    return;
  }

  const ICONO_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6a.7.7 0 0 0 1.07.6l10.7-6.8a.7.7 0 0 0 0-1.2L9.07 4.6A.7.7 0 0 0 8 5.2z" fill="currentColor"/></svg>';
  const trazo = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const IZQ = trazo('M15 5l-7 7 7 7');
  const DER = trazo('M9 5l7 7-7 7');

  const enlace = (url) => `href="${esc(url)}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ''}`;
  const botonCv = (clase) => `<a class="boton ${clase}" href="${esc(C.cv.archivo)}" download="${esc(C.cv.nombreAlDescargar)}">Descargar CV</a>`;
  const chica = (src) => src.replace('.webp', '-chica.webp');
  const mini = (p) => (p.tipo === 'video' ? p.poster : chica(p.src));

  /* ---------- Piezas ---------- */

  const GRUPOS = []; // cada grupo se recorre con las flechas en la vista ampliada
  const nuevoGrupo = (piezas) => GRUPOS.push(piezas) - 1;

  const etiqueta = (p) => `${p.tipo === 'video' ? `Ver video, ${p.duracion}` : 'Ampliar foto'}: ${p.titulo}`;

  const medios = (p) => (p.tipo === 'video'
    ? `<img src="${esc(p.poster)}" alt="" decoding="async">
       <video src="${esc(p.src)}" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>
       <span class="pieza__play">${ICONO_PLAY}${esc(p.duracion)}</span>`
    : `<img src="${esc(chica(p.src))}" alt="" decoding="async">`);

  /* ---------- Portada ---------- */

  const armarPortada = ({ portada: p }) => {
    const [izq, der] = p.cuadros;
    const centro = `<img src="${esc(p.foto.src)}" alt="${esc(p.foto.alt)}">`;
    const letras = (t) => `<span class="linea"><span>${esc(t)}</span></span>`;
    const suelta = (c, clase, fuerza) => `<div class="flota ${clase}" data-fuerza="${fuerza}"><img src="${esc(c.src)}" alt="${esc(c.alt)}"></div>`;

    $('#inicio').innerHTML = `
      <img class="adorno adorno--pelicula" src="assets/img/deco-pelicula.svg" alt="">
      <img class="adorno adorno--micro" src="assets/img/deco-micro.svg" alt="">
      <img class="adorno adorno--chico adorno--globo" src="assets/img/deco-globo.svg" alt="">
      <img class="adorno adorno--chico adorno--ondas" src="assets/img/deco-ondas.svg" alt="">
      <h1 class="portada__nombre">${letras(p.nombre)}${letras(p.apellido)}</h1>
      <div class="portada__texto">
        <p class="portada__rol">${esc(p.titulo)}</p>
        <p class="portada__roles">${p.roles.map((r) => `<span>${esc(r)}</span>`).join('<i aria-hidden="true">|</i>')}</p>
        <p>${esc(p.texto)}</p>
        <p class="portada__lugar">${esc(p.lugar)}</p>
        <div class="botones">
          <a class="boton boton--lleno" href="#trabajos">Ver trabajos</a>
          ${botonCv('boton--linea')}
        </div>
      </div>
      <div class="portada__arte">
        <div class="aro" aria-hidden="true"></div>
        <div class="halo" aria-hidden="true"></div>
        <div class="arco">${centro}</div>
        ${suelta(izq, 'flota--1', 22)}
        ${suelta(der, 'flota--2', 34)}
      </div>`;

    const items = p.cinta.map((x) => `<li>${esc(x)}</li>`).join('');
    $('#inicio').insertAdjacentHTML('afterend', `
      <div class="cinta"><ul aria-label="Servicios">${items}</ul><ul aria-hidden="true">${items}</ul></div>`);
  };

  /* ---------- Trabajos: una pestaña por proyecto ---------- */

  const info = (p) => `
    <div class="ficha-proyecto">
      <h3 class="subtitulo subtitulo--grande">${esc(p.nombre)}</h3>
      <p>${esc(p.texto)}</p>
      ${p.ficha ? `<dl class="ficha">${p.ficha.map(([k, v]) => `<div><dt>${esc(k)}:</dt> <dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
    </div>`;

  const flechas = (que) => `
    <div class="flechas">
      <button class="redondo" type="button" data-paso="-1" aria-label="${que} anterior">${IZQ}</button>
      <button class="redondo" type="button" data-paso="1" aria-label="${que} siguiente">${DER}</button>
    </div>`;

  const panelAbanico = (p) => {
    const g = nuevoGrupo(p.piezas);
    return `
      <div class="abanico-panel">
        <div class="abanico-texto">
          ${info(p)}
          <p class="abanico-titulo" aria-live="polite"></p>
          ${flechas('Video')}
        </div>
        <div class="abanico" data-abanico>
          ${p.piezas.map((q, i) => `
            <button class="carta" type="button" data-grupo="${g}" data-i="${i}" aria-label="${esc(etiqueta(q))}" data-titulo="${esc(q.titulo)}">
              ${medios(q)}
            </button>`).join('')}
        </div>
      </div>`;
  };

  const panelGaleria = (p) => {
    const todas = p.grupos.flatMap((x) => x.filas.flat());
    const g = nuevoGrupo(todas);
    let i = 0;
    const equipos = p.grupos.map((x) => `
      <div class="galeria">
        <h4 class="subtitulo">${esc(x.nombre)}</h4>
        ${x.filas.map((fila) => `
          <div class="fila">
            ${fila.map((q) => `
              <button class="foto${q.ancho > q.alto ? ' foto--ancha' : ''}" type="button" data-grupo="${g}" data-i="${i++}" style="--r:${(q.ancho / q.alto).toFixed(4)}" aria-label="${esc(etiqueta(q))}">
                <img src="${esc(chica(q.src))}" alt="" width="${q.ancho}" height="${q.alto}" decoding="async">
              </button>`).join('')}
          </div>`).join('')}
      </div>`).join('');
    return `<div class="caja">${info(p)}${equipos}</div>`;
  };

  const panelMarcas = (m) => {
    const g = nuevoGrupo(m.clientes.flatMap((c) => c.piezas));
    let i = 0;
    const escenas = m.clientes.map((c, n) => `
      <div class="marca-escena" id="marca-${c.id}" role="tabpanel" aria-labelledby="pestana-marca-${c.id}"${n ? ' hidden' : ''}>
        <div class="marca-ficha vidrio">
          <h4 class="subtitulo subtitulo--marca">${esc(c.nombre)}</h4>
          <p class="marca-ficha__rubro">${esc(c.rubro)} | ${esc(c.con)}.</p>
          <p>${esc(c.descripcion)}</p>
          <p><strong>Tareas realizadas:</strong> ${esc(c.tareas)}</p>
          <button class="copiar" type="button" data-marca="${c.id}">Copiar enlace a esta marca</button>
        </div>
        <div class="marca-piezas">
          ${c.piezas.map((q, k) => `
            <button class="carta carta--fija${q.tipo === 'foto' ? ' carta--foto' : ''}" type="button" data-grupo="${g}" data-i="${i++}" style="--k:${k}" aria-label="${esc(etiqueta(q))}">
              ${medios(q)}
            </button>`).join('')}
        </div>
      </div>`).join('');
    return `
      <div class="caja">
        ${info(m)}
        <div class="lista-marcas" role="tablist" aria-label="Marcas">
          ${m.clientes.map((c, n) => `
            <button type="button" role="tab" id="pestana-marca-${c.id}" aria-controls="marca-${c.id}" aria-selected="${!n}" tabindex="${n ? -1 : 0}">${esc(c.nombre)}</button>`).join('')}
        </div>
        ${escenas}
      </div>`;
  };

  const armarTrabajos = ({ proyectos, marcas }) => {
    const solapas = [
      ...proyectos.map((p) => ({ id: p.id, corto: p.corto, html: p.grupos ? panelGaleria(p) : `<div class="caja">${panelAbanico(p)}</div>` })),
      { id: 'marcas', corto: 'Marcas', html: panelMarcas(marcas) }
    ];
    $('#trabajos').innerHTML = `
      <div class="caja trabajos__cabecera">
        <h2 class="titulo revelar" id="t-trabajos">Trabajos</h2>
        <div class="solapas solapas--proyectos" role="tablist" aria-label="Proyectos">
          <span class="solapas__marca" aria-hidden="true"></span>
          ${solapas.map((s, n) => `<button type="button" role="tab" id="pestana-${s.id}" aria-controls="${s.id}" aria-selected="${!n}" tabindex="${n ? -1 : 0}">${esc(s.corto)}</button>`).join('')}
        </div>
      </div>
      ${solapas.map((s, n) => `<div class="panel" id="${s.id}" role="tabpanel" aria-labelledby="pestana-${s.id}"${n ? ' hidden' : ''}>${s.html}</div>`).join('')}`;
  };

  const armarIdentidad = ({ identidad: d }) => {
    const g = nuevoGrupo(d.piezas);
    $('#identidad').innerHTML = `
      <span class="luces" aria-hidden="true"></span>
      <div class="caja identidad">
        <div class="identidad__texto revelar">
          <h2 class="titulo" id="t-identidad">${esc(d.titulo)}</h2>
          <p class="identidad__entidad">${esc(d.entidad)}</p>
          <p>${esc(d.texto)}</p>
          <p><strong>Año:</strong> ${esc(d.anio)}.</p>
        </div>
        <div>
          <h3 class="subtitulo revelar">Tareas realizadas</h3>
          <ol class="proceso">
            ${d.tareas.map((x, n) => `<li class="vidrio revelar" style="--d:${n * 110}ms"><span aria-hidden="true">${n + 1}</span>${esc(x)}</li>`).join('')}
          </ol>
        </div>
        ${d.piezas.length ? `<div class="identidad__videos">${d.piezas.map((q, i) => `
          <figure class="revelar"><button class="carta carta--fija" type="button" data-grupo="${g}" data-i="${i}" aria-label="${esc(etiqueta(q))}">${medios(q)}</button><figcaption>${esc(q.titulo)}</figcaption></figure>`).join('')}</div>` : ''}
      </div>`;
  };

  /* ---------- Sobre mí, experiencia, contacto ---------- */

  // Iconos de línea de su oficio
  const ICONOS = {
    camara: trazo('M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z'),
    micro: trazo('M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6'),
    redes: trazo('M4 5h16v11H10l-5 4v-4H4zM8 10.5h.01M12 10.5h.01M16 10.5h.01'),
    video: trazo('M3 7h12v10H3zM15 10.5l6-3.5v10l-6-3.5z')
  };

  const retrato = (foto) => `
    <figure class="retrato revelar">
      <span class="retrato__luz" aria-hidden="true"></span>
      <div class="retrato__foto"><img src="${esc(foto.src)}" alt="${esc(foto.alt)}"></div>
      <span class="retrato__mira" aria-hidden="true"></span>
      ${['camara', 'micro', 'redes'].map((n, i) => `<span class="insignia insignia--${i + 1}" aria-hidden="true">${ICONOS[n]}</span>`).join('')}
      <figcaption class="retrato__placa"><strong>Eugenia Leiva</strong><span>Comunicadora Social</span></figcaption>
    </figure>`;

  const armarSobreMi = ({ sobreMi: s }) => {
    $('#sobre-mi').innerHTML = `
      <span class="luces" aria-hidden="true"></span>
      <div class="caja sobre">
        <h2 class="titulo revelar" id="t-sobre-mi">${esc(s.titulo)}</h2>
        <div class="sobre__texto">
          ${s.parrafos.map((p, n) => `<p class="revelar${n ? '' : ' sobre__entrada'}" style="--d:${n * 100}ms">${esc(p)}</p>${!n && s.nota ? `<p class="sobre__nota revelar">${esc(s.nota)}</p>` : ''}`).join('')}
        </div>
        ${s.foto ? `<div class="sobre__foto">${retrato(s.foto)}</div>` : ''}
        <div class="sobre__listas">
          ${s.listas.map((l, n) => `
            <div class="vidrio tarjeta-lista revelar" style="--d:${n * 130}ms">
              <h3 class="subtitulo">${esc(l.titulo)}</h3>
              <ul class="fichas">${l.items.map((x, k) => `<li style="--k:${k}">${esc(x)}</li>`).join('')}</ul>
            </div>`).join('')}
        </div>
      </div>`;
  };

  const armarExperiencia = ({ experiencia: e }) => {
    const orden = ['camara', 'redes', 'video', 'camara'];
    $('#experiencia').innerHTML = `
      <span class="luces" aria-hidden="true"></span>
      <div class="caja">
        <h2 class="titulo revelar" id="t-experiencia">${esc(e.titulo)}</h2>
        <ol class="linea-tiempo">
          ${e.trabajos.map((t, n) => `
            <li class="hito revelar">
              <p class="hito__fecha">${esc(t.fecha)}</p>
              <div class="hito__tarjeta vidrio">
                <span class="hito__icono" aria-hidden="true">${ICONOS[orden[n % orden.length]]}</span>
                <h3 class="subtitulo">${esc(t.lugar)}</h3>
                <p class="hito__rol">${esc(t.rol)}</p>
                <p>${esc(t.detalle)}</p>
              </div>
            </li>`).join('')}
        </ol>
        <div class="estudios revelar">
          <div class="solapas solapas--chicas" role="tablist" aria-label="Estudios">
            <span class="solapas__marca" aria-hidden="true"></span>
            ${e.columnas.map((c, n) => `<button type="button" role="tab" id="pestana-est-${n}" aria-controls="est-${n}" aria-selected="${!n}" tabindex="${n ? -1 : 0}">${esc(c.titulo)}</button>`).join('')}
          </div>
          ${e.columnas.map((c, n) => `
            <ul class="estudios__panel" id="est-${n}" role="tabpanel" aria-labelledby="pestana-est-${n}"${n ? ' hidden' : ''}>
              ${c.items.map((x, k) => `<li class="vidrio" style="--k:${k}"><span class="estudios__fecha">${esc(x.fecha)}</span><strong>${esc(x.nombre)}</strong>${x.lugar ? `<span>${esc(x.lugar)}</span>` : ''}</li>`).join('')}
            </ul>`).join('')}
        </div>
      </div>`;
  };

  const armarContacto = ({ contacto: c }) => {
    $('#contacto').innerHTML = `
      ${c.fondo ? `<img class="contacto__fondo" src="${esc(c.fondo.src)}" alt="${esc(c.fondo.alt)}">` : ''}
      <h2 class="contacto__titulo revelar revelar--lineas" id="t-contacto">
        <span class="linea"><span>${esc(c.lineaArriba)}</span></span>
        <span class="linea"><span>${esc(c.lineaAbajo)}</span></span>
      </h2>
      <p class="contacto__texto revelar">${esc(c.texto)}</p>
      <div class="contacto__abajo">
        <ul class="canales">
          ${c.canales.map((x, n) => `<li class="revelar" style="--d:${n * 120}ms"><a ${enlace(x.url)}><span>${esc(x.nombre)}</span><strong>${esc(x.valor)}</strong></a></li>`).join('')}
        </ul>
        ${botonCv('boton--lleno')}
      </div>`;
  };

  /* ---------- Detalles de fondo ---------- */

  const dibujo = (nombre, clases) => `<img class="deco ${clases}" src="assets/img/deco-${nombre}.svg" alt="">`;
  const chico = (nombre, estilo) => `<img class="deco deco--chico" src="assets/img/deco-${nombre}.svg" alt="" style="${estilo}">`;

  const adornar = () => {
    const grande = (n, lugar) => dibujo(n, `deco--grande ${lugar}`);
    const poner = (id, html) => document.getElementById(id).insertAdjacentHTML('beforeend', html);
    poner('trabajos', grande('claqueta', 'deco--arriba-der') + grande('pelicula', 'deco--abajo-izq'));
    poner('experiencia', grande('globos', 'deco--arriba-der') + grande('camara', 'deco--abajo-izq') + chico('ondas', 'top:6%;left:52%'));
    // Un brillo que sigue al mouse dentro de cada tarjeta
    $$('.vidrio').forEach((el) => el.addEventListener('pointermove', (ev) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--px', `${ev.clientX - r.left}px`);
      el.style.setProperty('--py', `${ev.clientY - r.top}px`);
    }));
  };
  /* ---------- Pestañas ---------- */

  const moverMarca = (lista) => {
    const marca = $('.solapas__marca', lista);
    const activa = $('[aria-selected="true"]', lista);
    if (!marca || !activa) return;
    marca.style.width = `${activa.offsetWidth}px`;
    marca.style.height = `${activa.offsetHeight}px`;
    marca.style.transform = `translate(${activa.offsetLeft}px, ${activa.offsetTop}px)`;
  };

  const elegir = (btn) => {
    const lista = btn.closest('[role="tablist"]');
    $$('[role="tab"]', lista).forEach((b) => {
      const si = b === btn;
      b.setAttribute('aria-selected', si);
      b.tabIndex = si ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !si;
    });
    moverMarca(lista);
    if (lista.matches('.solapas--proyectos, .lista-marcas')) {
      btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: quieto.matches ? 'auto' : 'smooth' });
    }
    $$('video', $('#trabajos')).forEach((v) => { v.pause(); v.closest('button').classList.remove('en-marcha'); });
    $$('[data-abanico]').forEach((a) => a.abanico.actualizar());
  };

  const armarPestanas = () => {
    $$('[role="tablist"]').forEach((lista) => {
      const tabs = $$('[role="tab"]', lista);
      tabs.forEach((b, n) => {
        b.addEventListener('click', () => elegir(b));
        b.addEventListener('keydown', (e) => {
          const paso = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
          if (!paso) return;
          e.preventDefault();
          const otra = tabs[(n + paso + tabs.length) % tabs.length];
          otra.focus();
          elegir(otra);
        });
      });
      moverMarca(lista);
    });
    window.addEventListener('resize', () => $$('[role="tablist"]').forEach(moverMarca));
    document.fonts.ready.then(() => $$('[role="tablist"]').forEach(moverMarca));
  };

  /* ---------- Abanico de videos ---------- */

  const reproducir = (b, si) => {
    const v = $('video', b);
    if (!v) return;
    if (si && !quieto.matches) v.play().then(() => b.classList.add('en-marcha')).catch(() => {});
    else { v.pause(); b.classList.remove('en-marcha'); }
  };

  const armarAbanicos = () => {
    $$('[data-abanico]').forEach((mesa) => {
      const cartas = $$('.carta', mesa);
      const panel = mesa.closest('.abanico-panel');
      let actual = Math.floor((cartas.length - 1) / 2);
      let aLaVista = false;

      const actualizar = () => {
        cartas.forEach((c, i) => {
          const d = i - actual;
          c.style.setProperty('--d', d);
          c.style.setProperty('--a', Math.abs(d));
          c.style.zIndex = 10 - Math.abs(d);
          c.classList.toggle('es-centro', d === 0);
          // La vista previa solo en compu: en celular gastaría datos
          reproducir(c, d === 0 && aLaVista && hayMouse.matches && !mesa.closest('[hidden]'));
        });
        $('.abanico-titulo', panel).textContent = cartas[actual].dataset.titulo;
        $('[data-paso="-1"]', panel).disabled = actual === 0;
        $('[data-paso="1"]', panel).disabled = actual === cartas.length - 1;
      };
      const ir = (i) => { actual = Math.max(0, Math.min(cartas.length - 1, i)); actualizar(); };

      $$('[data-paso]', panel).forEach((b) => b.addEventListener('click', () => ir(actual + Number(b.dataset.paso))));
      // Tocar una carta de costado la trae al centro; la del centro se abre
      cartas.forEach((c, i) => c.addEventListener('click', (e) => { if (i !== actual) { e.stopPropagation(); ir(i); } }));
      mesa.addEventListener('keydown', (e) => {
        const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!paso) return;
        ir(actual + paso);
        cartas[actual].focus();
      });
      let x0 = null;
      mesa.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      mesa.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) ir(actual + (dx < 0 ? 1 : -1));
      });
      mesa.abanico = { actualizar };
      new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; actualizar(); }, { threshold: .5 }).observe(mesa);
      actualizar();
    });
  };

  /* ---------- Movimiento al bajar ---------- */

  const armarMovimiento = () => {
    const barra = $('.barra');
    const links = $$('.barra__menu a');
    const linea = $('.linea-tiempo');
    const arte = $('.portada__arte');

    let pedido = false;
    const alBajar = () => {
      pedido = false;
      const alto = innerHeight;
      const total = document.documentElement.scrollHeight - alto;
      barra.style.setProperty('--avance', total > 0 ? Math.min(scrollY / total, 1) : 0);

      let activo = null;
      links.forEach((a) => { if ($(a.getAttribute('href')).getBoundingClientRect().top < alto * .45) activo = a; });
      links.forEach((a) => a.classList.toggle('es-activo', a === activo));

      if (quieto.matches) return;
      const l = linea.getBoundingClientRect();
      linea.style.setProperty('--lleno', Math.max(0, Math.min((alto * .7 - l.top) / l.height, 1)));
      arte.style.setProperty('--y', Math.min(scrollY, alto));
    };
    const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(alBajar); } };
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir, { passive: true });
    alBajar();

    // Las fotos de la portada acompañan al mouse
    if (hayMouse.matches && !quieto.matches) {
      const portada = $('#inicio');
      portada.addEventListener('pointermove', (e) => {
        const x = e.clientX / innerWidth - .5;
        const y = e.clientY / innerHeight - .5;
        $$('[data-fuerza]', portada).forEach((el) => {
          el.style.setProperty('--mx', `${(x * el.dataset.fuerza).toFixed(1)}px`);
          el.style.setProperty('--my', `${(y * el.dataset.fuerza).toFixed(1)}px`);
        });
      });
    }

    if (quieto.matches || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('con-movimiento');
    const ver = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visto');
      ver.unobserve(e.target);
    }), { threshold: .15 });
    $$('.revelar').forEach((el) => ver.observe(el));
  };

  /* ---------- Vista ampliada ---------- */

  const visor = document.createElement('dialog');
  visor.className = 'visor';
  visor.setAttribute('aria-label', 'Vista ampliada');
  visor.innerHTML = `
    <div class="visor__escena"></div>
    <p class="visor__pie" aria-live="polite"></p>
    <button class="redondo visor__cerrar" type="button" aria-label="Cerrar">${trazo('M6 6l12 12M18 6L6 18')}</button>
    <button class="redondo visor__antes" type="button" aria-label="Anterior">${IZQ}</button>
    <button class="redondo visor__despues" type="button" aria-label="Siguiente">${DER}</button>`;
  document.body.append(visor);

  const escena = $('.visor__escena', visor);
  let lista = [];
  let actual = 0;
  let origen = null;

  const mostrar = (i) => {
    if (i < 0 || i >= lista.length) return;
    actual = i;
    const p = lista[i];
    escena.innerHTML = p.tipo === 'video'
      ? `<video src="${esc(p.src)}" poster="${esc(p.poster)}" controls autoplay playsinline></video>`
      : `<img src="${esc(p.src)}" alt="${esc(p.titulo)}" width="${p.ancho}" height="${p.alto}">`;
    $('.visor__pie', visor).textContent = `${p.titulo} (${i + 1} de ${lista.length})`;
    $('.visor__antes', visor).disabled = i === 0;
    $('.visor__despues', visor).disabled = i === lista.length - 1;
  };

  $('.visor__cerrar', visor).addEventListener('click', () => visor.close());
  $('.visor__antes', visor).addEventListener('click', () => mostrar(actual - 1));
  $('.visor__despues', visor).addEventListener('click', () => mostrar(actual + 1));
  visor.addEventListener('click', (e) => { if (e.target === visor || e.target === escena) visor.close(); });
  visor.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'VIDEO') return; // ahí las flechas adelantan el video
    if (e.key === 'ArrowRight') mostrar(actual + 1);
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
  });
  visor.addEventListener('close', () => {
    escena.innerHTML = '';
    document.documentElement.classList.remove('con-visor');
    origen?.focus({ preventScroll: true });
    $$('[data-abanico]').forEach((a) => a.abanico.actualizar());
  });
  let x0 = null;
  escena.addEventListener('touchstart', (e) => { x0 = e.target.tagName === 'IMG' && e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  escena.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1));
  });

  /* ---------- Arranque ---------- */

  armarPortada(C);
  armarTrabajos(C);
  armarIdentidad(C);
  armarSobreMi(C);
  armarExperiencia(C);
  armarContacto(C);
  adornar();
  armarAbanicos();
  armarPestanas();
  armarMovimiento();

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-grupo]');
    if (!b) return;
    $$('.carta video').forEach((v) => v.pause());
    lista = GRUPOS[Number(b.dataset.grupo)];
    origen = b;
    document.documentElement.classList.add('con-visor');
    visor.showModal();
    mostrar(Number(b.dataset.i));
  });

  // En marcas, al pasar el mouse el video se mueve sin sonido
  $$('.carta--fija').forEach((b) => {
    b.addEventListener('pointerenter', () => { if (hayMouse.matches) reproducir(b, true); });
    b.addEventListener('pointerleave', () => reproducir(b, false));
  });

  // Enlaces directos: …/#contacto, …/#marcas o una marca puntual: …/#marca-campoy
  const irAlEnlace = () => {
    const destino = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (!destino) return;
    const esMarca = destino.classList.contains('marca-escena');
    if (esMarca) {
      elegir($('#pestana-marcas'));
      elegir(document.getElementById(`pestana-${destino.id}`));
    } else if (destino.classList.contains('panel')) elegir(document.getElementById(`pestana-${destino.id}`));
    (esMarca ? $('.lista-marcas') : destino).scrollIntoView();
  };
  addEventListener('hashchange', irAlEnlace);
  irAlEnlace();

  $$('.copiar').forEach((b) => b.addEventListener('click', () => {
    const url = `${location.href.split('#')[0]}#marca-${b.dataset.marca}`;
    const avisar = (t) => { b.textContent = t; setTimeout(() => { b.textContent = 'Copiar enlace a esta marca'; }, 2500); };
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject())
      .then(() => avisar('Enlace copiado'))
      .catch(() => { b.textContent = url; });
  }));
})();
