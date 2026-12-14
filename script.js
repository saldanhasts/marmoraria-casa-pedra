(function () {
    var d = document.documentElement, e = document.getElementById('intro'), seen = 0; try { seen = sessionStorage.getItem('cpIntro') } catch (x) { }
    if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) { e.remove(); return } try { sessionStorage.setItem('cpIntro', '1') } catch (x) { }
    d.classList.add('intro'); var done = function () { d.classList.remove('intro') };
    e.querySelector('.ib.l').addEventListener('animationstart', function (v) { if (v.animationName === 'ibl') setTimeout(done, 100) });
    e.querySelector('.ib.l').addEventListener('animationend', function (v) { if (v.animationName === 'ibl') e.remove() });
    setTimeout(done, 3000); setTimeout(function () { e.parentNode && e.remove() }, 5000)
})()

// ==================================================

addEventListener('DOMContentLoaded', () => {
    const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
    const WA = '5511900000000'; const CP = window.CP = { $, $$, RM, extra: '' };

    /* header */
    const nav = $('#nav'), pill = $('.pill', nav);
    $$('#nav a').forEach(a => a.addEventListener('mouseenter', () => { pill.style.left = a.offsetLeft + 'px'; pill.style.width = a.offsetWidth + 'px'; pill.style.opacity = 1 })); nav.addEventListener('mouseleave', () => pill.style.opacity = 0);
    const hdr = $('#hdr'); const hs = () => hdr.classList.toggle('sc', scrollY > 40); hs(); addEventListener('scroll', hs, { passive: true });
    const mbt = $('#mbt'), mm = $('#mm'); const tog = o => { mm.classList.toggle('on', o); hdr.classList.toggle('mo', o); mbt.setAttribute('aria-expanded', o); const i = $$('i', mbt); i[0].style.transform = o ? 'translateY(2.75px) rotate(45deg)' : ''; i[1].style.transform = o ? 'translateY(-2.75px) rotate(-45deg)' : '' };
    mbt.addEventListener('click', () => tog(!mm.classList.contains('on'))); $$('#mm a').forEach(a => a.addEventListener('click', () => tog(false)));

    /* hero: só anima quando visível */
    const fs = $$('#topo figure'), hb = $$('#hnav button'); let hi = 0, ht, hvis = true;
    const sched = () => { clearTimeout(ht); if (!RM && hvis) ht = setTimeout(() => hgo((hi + 1) % 3), 6500) };
    const hgo = i => { if (i !== hi) { fs.forEach(f => f.classList.remove('prev')); fs[hi].classList.add('prev'); fs[hi].classList.remove('on'); hi = i; fs[i].classList.add('on'); hb.forEach((b, k) => { b.classList.remove('on'); void b.offsetWidth; b.classList.toggle('on', k === i) }) } sched() };
    hb.forEach((b, k) => b.addEventListener('click', () => hgo(k)));
    new IntersectionObserver(e => { hvis = e[0].isIntersecting; sched() }).observe($('#topo'));

    /* coleção */
    const C = [['col-mesa-hd', 'Mesas de jantar', 'Monólitos em quartzito e mármore', 'Mesa de jantar'], ['col-aparador-hd', 'Aparadores', 'Meia-esquadria, veio contínuo', 'Aparador'], ['col-centro-hd', 'Mesas de centro', 'Esculpidas em um só bloco', 'Mesa de centro ou lateral'], ['col-ilha-hd', 'Ilhas e bancadas especiais', 'Monolíticas e retroiluminadas', 'Ilha ou bancada especial'], ['col-objetos-hd', 'Objetos assinados', 'Vasos, bandejas e bowls', 'Objetos']];
    $('#ix').innerHTML = C.map((c, i) => `<a href="#projeto" data-p="${c[3]}" data-i="${i}"><span class="n">0${i + 1}</span><h3>${c[1]}</h3><p>${c[2]}</p><span class="go" aria-hidden="true">→</span><img class="th" src="img/${c[0]}.webp" alt="" loading="lazy"></a>`).join('');
    if (FINE) {
        const fl = $('#fl'); fl.innerHTML = C.map(c => `<img src="img/${c[0]}.webp" alt="" loading="lazy">`).join(''); const fi = $$('img', fl);
        const mv = e => { fl.style.transform = `translate3d(${e.clientX + 24}px,${e.clientY - 140}px,0)` };
        $$('#ix a').forEach(a => { a.addEventListener('mouseenter', e => { mv(e); fl.classList.add('on'); fi.forEach((im, k) => im.classList.toggle('on', k == a.dataset.i)) }) });
        $('#ix').addEventListener('mousemove', mv, { passive: true }); $('#ix').addEventListener('mouseleave', () => fl.classList.remove('on'))
    }

    /* revestimentos */
    const R = ['Chapas consecutivas do mesmo bloco, abertas como as páginas de um livro, para que o veio se espelhe com perfeição em salas, halls e lareiras.', 'Pedras translúcidas iluminadas por trás. Ao anoitecer, a parede vira a luminária mais bonita da casa: ideal para lavabos, adegas e espaços gourmet.', 'Você aprova a paginação digital com as chapas reais antes do corte. A fixação é calculada para o peso da pedra e o tipo de parede.'];
    const rb = $$('#rtabs button'), ri = $$('#revestimentos .bg img'), rt = $('#rtx'); let rk = 0;
    const rgo = k => { rk = k; rb.forEach((b, i) => b.setAttribute('aria-pressed', i === k)); ri.forEach((im, i) => im.classList.toggle('on', i === k)); rt.style.opacity = 0; setTimeout(() => { rt.textContent = R[k]; rt.style.opacity = 1 }, 200) };
    rt.textContent = R[0]; rb.forEach((b, i) => b.addEventListener('click', () => rgo(i)));

    /* obras */
    const O = [['gal-lavabo-hd', 'Lavabo esculpido', 'Mármore Calacatta Viola', 't'], ['gal-living-hd', 'Painel book-match', 'Quartzito · living', 'wd'], ['gal-recepcao-hd', 'Balcão de recepção', 'Quartzito verde', 'wd'], ['gal-reuniao-hd', 'Mesa de reunião', 'Mármore Calacatta', 'wd'], ['gal-showroom-hd', 'Peças em exposição', 'Loja conceito', 'wd']];
    $('#car').innerHTML = O.map((o, i) => `<figure class="ob ${o[3]}" data-i="${i}" tabindex="0" role="button" aria-label="Ver ${o[1]} em tela cheia"><div class="im"><img src="img/${o[0]}.webp" alt="${o[1]}: ${o[2]}" loading="lazy"></div><figcaption><b>${o[1]}</b><span>${o[2]}</span></figcaption></figure>`).join('');
    const car = $('#car'); $('#cp').onclick = () => car.scrollBy({ left: -car.clientWidth * .6, behavior: 'smooth' }); $('#cnx').onclick = () => car.scrollBy({ left: car.clientWidth * .6, behavior: 'smooth' });
    const lb = $('#lb'); let li = 0; const show = i => { li = (i + O.length) % O.length; $('#lbi').src = `img/${O[li][0]}.webp`; $('#lbi').alt = O[li][1]; $('#lbc').innerHTML = `<b>${O[li][1]}</b>${O[li][2]}` };
    $$('.ob').forEach(f => { const o = () => { show(+f.dataset.i); lb.showModal(); CP.lenis && CP.lenis.stop() }; f.addEventListener('click', o); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o() } }) });
    lb.addEventListener('close', () => CP.lenis && CP.lenis.start()); $('#lbx').onclick = () => lb.close(); $('#lbp').onclick = () => show(li - 1); $('#lbn').onclick = () => show(li + 1); $('#lbcta').onclick = () => lb.close();
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(li - 1); if (e.key === 'ArrowRight') show(li + 1) });

    /* depoimentos */
    const qs = $$('#qb blockquote'); let qi = 0; const qgo = i => { qi = (i + qs.length) % qs.length; qs.forEach((q, k) => q.classList.toggle('on', k === qi)) };
    $('#qp').onclick = () => qgo(qi - 1); $('#qn').onclick = () => qgo(qi + 1);

    /* FAQ */
    const F = [['Qual é o investimento de uma peça Casa Pedra?', 'Depende da pedra, das dimensões e do desenho. Os projetos sob medida começam em R$ 10 mil, com proposta fechada após a conversa de projeto.'], ['Pedra natural mancha ou risca?', 'Quartzito e granito são muito resistentes a riscos e calor. Mármore, travertino e limestone são mais sensíveis a ácidos, como limão e vinho. Toda peça sai impermeabilizada e com manual de cuidados.'], ['Qual a diferença entre mármore e quartzito?', 'Os dois têm veios marcantes, mas o quartzito é bem mais duro. Indicamos quartzito para mesas de uso diário e ilhas, e mármore para paredes, lavabos e peças decorativas.'], ['Posso ver a chapa antes do corte?', 'Sim. Você aprova a chapa real e a posição dos veios no showroom ou por fotos em alta resolução.'], ['A fábrica fica em Minas. Como é a entrega?', 'Transporte protegido e instalação fazem parte do projeto, na capital, na Grande SP e no interior.'], ['Vocês fazem bancadas simples?', 'Nosso foco são móveis autorais, revestimentos de parede e bancadas especiais. Para bancadas padrão, outras marmorarias atenderão você melhor.']];
    $('#faqs').innerHTML = [0, 1].map(c => `<div>${F.filter((_, i) => i % 2 === c).map(f => `<details><summary>${f[0]}</summary><div class="a"><p>${f[1]}</p></div></details>`).join('')}</div>`).join('');
    $$('#faqs details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('#faqs details').forEach(o => { if (o !== d) o.open = false }) }));

    /* formulário */
    const T = ['Mesa de jantar', 'Aparador', 'Mesa de centro ou lateral', 'Revestimento de parede', 'Ilha ou bancada especial', 'Objetos', 'Outro'];
    $('#pecas').innerHTML = T.map(t => `<label><input type="checkbox" name="peca" value="${t}"><span>${t}</span></label>`).join('');
    $$('.opt[data-o]').forEach(c => c.innerHTML = c.dataset.o.split('|').map(o => `<label><input type="radio" name="${c.dataset.n}" value="${o}"><span>${o}</span></label>`).join(''));
    const form = $('#form'); const pre = v => { const i = v && $(`#pecas input[value="${v}"]`); if (i) i.checked = true; upd() }; CP.pre = pre;
    document.addEventListener('click', e => { const a = e.target.closest('[data-p]'); if (a) pre(a.dataset.p) });
    const go = n => { $$('.fp', form).forEach(p => p.classList.toggle('on', p.dataset.s == n)); $$('.fbar i').forEach((b, i) => b.classList.toggle('on', i < Math.min(n, 3))) };
    const val = n => { if (n == 1 && !$$('#pecas input:checked').length) return 'Escolha pelo menos uma opção.'; if (n == 2) for (const k of ['fase', 'investimento', 'regiao']) if (!form.querySelector(`input[name=${k}]:checked`)) return 'Responda as três perguntas para seguirmos.'; if (n == 3) { if ($('#nome').value.trim().length < 2) return 'Precisamos do seu nome.'; if ($('#wpp').value.replace(/\D/g, '').length < 10) return 'Precisamos do seu WhatsApp com DDD.' } return '' };
    $$('[data-go]', form).forEach(b => b.addEventListener('click', () => { const c = +b.closest('.fp').dataset.s, t = +b.dataset.go; if (t > c) { const e = val(c); $('#e' + c).textContent = e; if (e) return } go(t) }));
    $('#wpp').addEventListener('input', e => { let d = e.target.value.replace(/\D/g, '').slice(0, 11); e.target.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d });
    const msg = () => { const g = k => (form.querySelector(`input[name=${k}]:checked`) || {}).value || '-'; return `Olá, Casa Pedra! Enviei meu projeto pelo site.\n\nNome: ${$('#nome').value.trim()}\nWhatsApp: ${$('#wpp').value}\nPeça: ${$$('#pecas input:checked').map(i => i.value).join(', ')}${CP.extra}\nFase: ${g('fase')}\nInvestimento: ${g('investimento')}\nRegião: ${g('regiao')}\nTem arquiteto: ${g('arquiteto')}\n\nGostaria de agendar uma conversa de projeto.` };
    function upd() { const u = `https://wa.me/${WA}?text=${encodeURIComponent(msg())}`; $('#send').href = u; $('#resend').href = u } CP.upd = upd;
    form.addEventListener('input', upd); form.addEventListener('change', upd); form.addEventListener('submit', e => e.preventDefault());
    $('#send').addEventListener('click', e => { const er = val(3); $('#e3').textContent = er; if (er) { e.preventDefault(); return } upd(); setTimeout(() => go(4), 300) });

    const wa = $('#wa'); const hh = new Date().getHours(), dd = new Date().getDay(); if (dd === 0 || dd === 6 || hh < 8 || hh >= 17) $('#walb').textContent = 'Deixe sua mensagem. Respondemos no próximo dia útil';
    if (FINE && !RM) $$('.mg').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .14}px,${(e.clientY - r.top - r.height / 2) * .22}px)` }); b.addEventListener('mouseleave', () => b.style.transform = '') });

    /* fragmentos: poucos, sem sombras, com textura real */
    const TX = ['tx-taj', 'tx-viola', 'tx-verde', 'tx-travertino', 'tx-onix', 'tx-granito']; let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const SH = []; let sh = ''; const N = 56; for (let i = 0; i < N; i++) {
        const a = i * 2.39996, rr = Math.sqrt((i + .5) / N) * 30, tx = 50 + Math.cos(a) * rr * .72, ty = 50 + Math.sin(a) * rr, s = 4.4 + rnd() * 3.4;
        const nv = 4 + Math.floor(rnd() * 3); const pts = Array.from({ length: nv }, (_, k) => { const aa = k / nv * 6.283 + rnd() * .6; const q = 30 + rnd() * 20; return `${50 + Math.cos(aa) * q}% ${50 + Math.sin(aa) * q}%` }).join(',');
        SH.push({ sx: 4 + rnd() * 92, sy: 8 + rnd() * 84, tx, ty, r: (rnd() - .5) * 300 }); sh += `<i style="left:${tx - s / 2}%;top:${ty - s / 2}%;width:${s}%;aspect-ratio:1;clip-path:polygon(${pts});background-image:url(img/${TX[i % 6]}.webp);background-position:${Math.floor(rnd() * 100)}% ${Math.floor(rnd() * 100)}%"></i>`
    }
    $('#shards').innerHTML = sh;

    /* animações */
    const boot = () => {
        const g = window.gsap, ST = window.ScrollTrigger;
        if (!g || !ST || RM) { wa.classList.add('on'); document.documentElement.classList.add('no-anim'); return }
        document.documentElement.classList.add('js'); g.registerPlugin(ST);
        if (window.Lenis && FINE) {
            const lenis = new Lenis({ duration: 1.05, easing: t => 1 - Math.pow(1 - t, 3), wheelMultiplier: .9 }); CP.lenis = lenis; lenis.on('scroll', ST.update); g.ticker.add(t => lenis.raf(t * 1000)); g.ticker.lagSmoothing(0);
            $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: a.getAttribute('href') === '#topo' ? 0 : -60, duration: 1.2 }) } }))
        }
        ST.create({ start: innerHeight * .7, end: 'max', onToggle: s => wa.classList.toggle('on', s.isActive) });
        g.utils.toArray('.hd,.ix a,.st4,.cms div,.ob').forEach(el => el.classList.add('r'));
        ST.batch('.r', { start: 'top 92%', once: true, onEnter: b => g.to(b, { opacity: 1, y: 0, duration: .8, ease: 'power3.out', stagger: .06 }) });
        g.fromTo('#pimg', { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#processo', start: 'top bottom', end: 'bottom bottom', scrub: true } });
        g.to('#pimg', { opacity: 0, yPercent: -18, ease: 'none', scrollTrigger: { trigger: '#processo', start: 'bottom bottom', end: 'bottom 15%', scrub: true } });
        ST.create({ trigger: '#stp4', start: 'top 80%', once: true, onEnter: () => $$('.st4').forEach((s, i) => setTimeout(() => s.style.setProperty('--p', 1), i * 180)) });
        /* revestimentos: troca automática só quando visível */
        let rtm; ST.create({ trigger: '#revestimentos', start: 'top 70%', end: 'bottom 30%', onToggle: s => { clearInterval(rtm); if (s.isActive) rtm = setInterval(() => rgo((rk + 1) % 3), 6000) } });
        /* sustentabilidade */
        const shards = $$('#shards i'), sst = $$('#sst div'), stag = $('#stag'), scn = $('#scn');
        const step = k => { sst.forEach((s, i) => s.classList.toggle('on', i === k)); stag.textContent = ['Retalhos do corte', 'Fragmentos selecionados', 'Mesa feita de sobras'][k] };
        g.set(shards, { x: i => ((SH[i].sx - SH[i].tx) / 100) * scn.offsetWidth, y: i => ((SH[i].sy - SH[i].ty) / 100) * scn.offsetHeight, rotation: i => SH[i].r, force3D: true });
        const t = g.timeline({ scrollTrigger: { trigger: '#sus', start: 'top 70%', end: 'center 40%', scrub: .6, onUpdate: s => step(s.progress < .3 ? 0 : s.progress < .75 ? 1 : 2) } });
        t.to(shards, { x: 0, y: 0, rotation: 0, duration: .6, ease: 'power2.inOut', stagger: { each: .004, from: 'random' } }, 0).to('#scn img', { opacity: 1, clipPath: 'circle(75% at 50% 50%)', duration: .3, ease: 'power2.inOut' }, .68).to(shards, { opacity: 0, duration: .1 }, .9);
        addEventListener('load', () => ST.refresh());
    };
    if (window.gsap) boot(); else addEventListener('load', boot);
});

// ==================================================

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const S = [
    { id: 'tx-taj', n: 'Quartzito Taj Mahal', tp: 'Quartzito · alta dureza', s: [5, 4, 5], u: 'Mesas de jantar, ilhas gourmet e aparadores de uso diário.', rg: .14, cc: .6 },
    { id: 'tx-viola', n: 'Mármore Calacatta Viola', tp: 'Mármore · veios nobres', s: [2, 2, 4], u: 'Paredes, lavabos, mesas de centro e objetos.', rg: .12, cc: .7 },
    { id: 'tx-verde', n: 'Quartzito Verde', tp: 'Quartzito · exótico', s: [5, 4, 5], u: 'Aparadores, mesas e painéis de destaque.', rg: .14, cc: .6 },
    { id: 'tx-travertino', n: 'Travertino Romano', tp: 'Travertino · levigado', s: [2, 2, 4], u: 'Mesas de centro, paredes e pisos internos.', rg: .55, cc: 0 },
    { id: 'tx-onix', n: 'Ônix Mel', tp: 'Ônix · translúcido', s: [2, 2, 3], u: 'Paredes retroiluminadas e peças de destaque.', rg: .1, cc: .8, em: .35 },
    { id: 'tx-granito', n: 'Granito Preto Absoluto', tp: 'Granito · máxima resistência', s: [5, 5, 5], u: 'Ilhas, bancadas gourmet e áreas de uso intenso.', rg: .1, cc: .8 }];
$('#sw').innerHTML = S.map((s, i) => `<button aria-pressed="${i === 1}" aria-label="${s.n}" title="${s.n}" data-i="${i}" style="background-image:url(img/${s.id}.webp)"></button>`).join('');
const L = ['Riscos', 'Manchas', 'Calor'];
const info = s => { $('#sn').textContent = s.n; $('#st').textContent = s.tp; $('#su').innerHTML = '<b>Indicado para:</b> ' + s.u; $('#sb').innerHTML = L.map((l, k) => `<div><span>${l}</span><i></i><span>${s.s[k]}/5</span></div>`).join(''); requestAnimationFrame(() => requestAnimationFrame(() => $$('#sb i').forEach((b, k) => b.style.setProperty('--v', s.s[k] / 5)))) };
let si = 1, piece = 'mesa', sim = null; info(S[si]);
const cta = () => { if (window.CP) { window.CP.extra = ` (${S[si].n}, escolhida no simulador)`; window.CP.upd && window.CP.upd() } };
$('#scta').addEventListener('click', () => { window.CP && window.CP.pre({ mesa: 'Mesa de jantar', aparador: 'Aparador', parede: 'Revestimento de parede' }[piece]); cta() });
$$('#sw button').forEach(b => b.addEventListener('click', () => { si = +b.dataset.i; $$('#sw button').forEach(x => x.setAttribute('aria-pressed', x === b)); info(S[si]); sim && sim.apply(S[si]); cta() }));
$$('.seg button').forEach(b => b.addEventListener('click', () => { $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); piece = b.dataset.k; sim && sim.setP(piece, true) }));

/* 3D carregado só quando a seção se aproxima */
const st = $('#stage');
const io = new IntersectionObserver(async e => { if (!e[0].isIntersecting) return; io.disconnect(); try { await init() } catch (err) { $('#stfb').textContent = 'Seu navegador não exibe 3D. Compare as pedras ao lado.' } }, { rootMargin: '400px' }); io.observe(st);
async function init() {
    const THREE = await import('three');
    const [{ OrbitControls }, { RoomEnvironment }, { RoundedBoxGeometry }] = await Promise.all([import('three/addons/controls/OrbitControls.js'), import('three/addons/environments/RoomEnvironment.js'), import('three/addons/geometries/RoundedBoxGeometry.js')]);
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    $('#stfb').remove(); r.setPixelRatio(Math.min(devicePixelRatio, 1.5)); r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; st.prepend(r.domElement);
    const sc = new THREE.Scene(); const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(r), .035).texture; pm.dispose();
    const cam = new THREE.PerspectiveCamera(30, 1, .1, 100);
    const ctl = new OrbitControls(cam, r.domElement); ctl.enableDamping = true; ctl.dampingFactor = .08; ctl.enablePan = false; ctl.enableZoom = false; ctl.minPolarAngle = .7; ctl.maxPolarAngle = 1.42; ctl.autoRotate = !RM; ctl.autoRotateSpeed = .45;
    r.domElement.style.touchAction = 'pan-y';
    const key = new THREE.DirectionalLight(0xfff3e4, 2.4); key.position.set(3.5, 6, 2.5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 }); key.shadow.bias = -.0003; key.shadow.normalBias = .02; sc.add(key);
    const fill = new THREE.DirectionalLight(0xe8f0ff, .6); fill.position.set(-4, 3, -2); sc.add(fill);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .18 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; sc.add(fl);
    const ld = new THREE.TextureLoader(), tex = {};
    const getT = id => tex[id] || (tex[id] = new Promise(res => ld.load(`img/${id}.webp`, t => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.anisotropy = 4; res(t) })));
    const boxUV = (g, s2 = 1.4, mir = false, ox = 0) => { g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i) * (mir ? -1 : 1) + ox, y = p.getY(i), z = p.getZ(i), ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)); let u, v; if (ay >= ax && ay >= az) { u = x; v = z } else if (ax >= az) { u = z; v = y } else { u = x; v = y } uv.setXY(i, u / s2 + .5, v / s2 + .5) } return g };
    const mat = new THREE.MeshPhysicalMaterial({ roughness: .14, clearcoat: .6, clearcoatRoughness: .08 });
    const M = (g, m = mat) => { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; return x }; const G = {};
    { const gp = new THREE.Group(); const top = M(boxUV(new RoundedBoxGeometry(2.4, .06, 1.05, 2, .008))); top.position.y = .75; gp.add(top);[-.78, .78].forEach(x => { const lg = M(boxUV(new RoundedBoxGeometry(.07, .72, .82, 2, .006), 1.4, false, x)); lg.position.set(x, .36, 0); gp.add(lg) }); G.mesa = gp }
    { const gp = new THREE.Group(); const body = M(boxUV(new RoundedBoxGeometry(1.9, .72, .46, 2, .006))); body.position.y = .44; gp.add(body); const dk = new THREE.MeshBasicMaterial({ color: 0x1a1714 });[-.317, .317].forEach(x => { const s = new THREE.Mesh(new THREE.BoxGeometry(.004, .66, .004), dk); s.position.set(x, .44, .231); gp.add(s) }); const pl = M(new THREE.BoxGeometry(1.7, .08, .38), new THREE.MeshStandardMaterial({ color: 0x1d1b19, roughness: .6 })); pl.position.y = .04; gp.add(pl); G.aparador = gp }
    { const gp = new THREE.Group(); const a = M(boxUV(new THREE.BoxGeometry(1.2, 2.5, .03), 2.4, false, -.6)); a.position.set(-.601, 1.25, 0); const b = M(boxUV(new THREE.BoxGeometry(1.2, 2.5, .03), 2.4, true, -.6)); b.position.set(.601, 1.25, 0); gp.add(a, b); const wall = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.2), new THREE.MeshStandardMaterial({ color: 0xece7df, roughness: .95 })); wall.position.set(0, 1.6, -.03); wall.receiveShadow = true; gp.add(wall); G.parede = gp }
    Object.entries(G).forEach(([k, gp]) => { gp.visible = k === 'mesa'; sc.add(gp) });
    let dirty = true;
    const apply = async s => { const t = await getT(s.id); mat.map = t; mat.roughness = s.rg; mat.clearcoat = s.cc; mat.emissive.set(s.em ? 0xffa860 : 0); mat.emissiveMap = s.em ? t : null; mat.emissiveIntensity = s.em || 0; mat.needsUpdate = true; dirty = true };
    await apply(S[si]);
    const CAM = { mesa: [[3, 1.7, 3.3], .38], aparador: [[2.4, 1.25, 2.8], .42], parede: [[0, 1.3, 4.6], 1.2] };
    const setP = (k, anim) => { Object.entries(G).forEach(([n, gp]) => gp.visible = n === k); const [c, ty] = CAM[k]; if (anim && window.gsap) { gsap.to(cam.position, { x: c[0], y: c[1], z: c[2], duration: 1.1, ease: 'expo.inOut', onUpdate: () => dirty = true }); gsap.to(ctl.target, { y: ty, duration: 1.1, ease: 'expo.inOut' }) } else { cam.position.set(...c); ctl.target.set(0, ty, 0) } ctl.autoRotate = k !== 'parede' && !RM; ctl.minAzimuthAngle = k === 'parede' ? -.5 : -Infinity; ctl.maxAzimuthAngle = k === 'parede' ? .5 : Infinity; dirty = true };
    setP('mesa');
    const size = () => { const w = st.clientWidth, h = st.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1 ? 44 : 30; cam.updateProjectionMatrix(); dirty = true }; size(); new ResizeObserver(size).observe(st);
    let vis = true; new IntersectionObserver(e => vis = e[0].isIntersecting).observe(st);
    ctl.addEventListener('change', () => dirty = true); r.domElement.addEventListener('pointerdown', () => ctl.autoRotate = false);
    /* renderiza só quando visível e quando algo muda */
    (function lp() { requestAnimationFrame(lp); if (!vis) return; const moving = ctl.update(); if (dirty || ctl.autoRotate || moving) { r.render(sc, cam); dirty = false } })();
    sim = { apply, setP }; S.forEach(s => getT(s.id));
}

(() => {
    const container = document.querySelector('.sts');
    if (!container) return;

    const counters = Array.from(container.querySelectorAll('b[data-target]'));
    if (!counters.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Mantém largura fixa e algarismos tabulares para não tremer o layout
    counters.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0) {
            el.style.minWidth = `${Math.ceil(rect.width)}px`;
            el.style.display = 'inline-block';
            el.style.fontVariantNumeric = 'tabular-nums';
        }
    });

    if (prefersReducedMotion) return;

    // Curva suave sem desaceleração brusca no final
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animateCounter = (el) => {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        if (Number.isNaN(target)) return;

        // Offset curto: começa perto do número final para ficar sutil e elegante
        const span = target <= 100 ? Math.min(14, target) : 28;
        const startValue = Math.max(0, target - span);

        // Duração mais lenta e cadenciada
        const duration = target <= 100 ? 1550 : 2050;
        const startTime = performance.now();

        el.textContent = `${startValue}${suffix}`;

        const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutCubic(progress);
            const current = Math.round(startValue + span * eased);

            el.textContent = `${current}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = `${target}${suffix}`;
            }
        };

        requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        counters.forEach((el, index) => {
                            setTimeout(() => animateCounter(el), index * 140);
                        });
                        obs.disconnect();
                    }
                });
            },
            { threshold: 0.25 }
        );

        observer.observe(container);
    } else {
        counters.forEach(animateCounter);
    }
})();

// ==================================================
/* Carrossel de produtos (#colecao) */
(() => {
    const pc = document.getElementById('pc'); if (!pc) return;
    const rail = document.getElementById('pcr'), prev = document.getElementById('pcp'), next = document.getElementById('pcn'), bar = document.getElementById('pcbi');
    const items = [...rail.querySelectorAll('.pi')], tabs = [...pc.querySelectorAll('#pcf button')];
    const RMm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const beh = RMm ? 'auto' : 'smooth';

    /* imagem ausente: mantém o fundo em tom de pedra no lugar do ícone quebrado */
    items.forEach(it => { const im = it.querySelector('img'); if (!im) return; const hide = () => { im.style.visibility = 'hidden' }; if (im.complete && !im.naturalWidth && im.getAttribute('src')) hide(); im.addEventListener('error', hide) });

    /* setas + barra de progresso */
    const step = () => { const v = items.find(i => !i.hidden); return v ? v.offsetWidth + 14 : rail.clientWidth * .8 };
    const page = () => Math.max(step(), Math.floor(rail.clientWidth / step()) * step());
    const upd = () => {
        const max = rail.scrollWidth - rail.clientWidth;
        prev.disabled = rail.scrollLeft <= 2; next.disabled = rail.scrollLeft >= max - 2;
        const vis = max > 0 ? rail.clientWidth / rail.scrollWidth : 1;
        bar.style.width = (max > 0 ? vis + (1 - vis) * (rail.scrollLeft / max) : 1) * 100 + '%';
    };
    prev.addEventListener('click', () => rail.scrollBy({ left: -page(), behavior: beh }));
    next.addEventListener('click', () => rail.scrollBy({ left: page(), behavior: beh }));
    rail.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
    rail.addEventListener('keydown', e => { if (e.target !== rail) return; if (e.key === 'ArrowRight') { e.preventDefault(); rail.scrollBy({ left: step(), behavior: beh }) } if (e.key === 'ArrowLeft') { e.preventDefault(); rail.scrollBy({ left: -step(), behavior: beh }) } });
    new ResizeObserver(upd).observe(rail); upd();

    /* filtros */
    tabs.forEach(b => b.addEventListener('click', () => {
        const f = b.dataset.f;
        tabs.forEach(x => x.setAttribute('aria-pressed', x === b));
        items.forEach(i => { i.hidden = f !== 'all' && i.dataset.g !== f });
        rail.scrollTo({ left: 0 }); upd();
    }));

    /* arrastar com o mouse (desktop) */
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
        let down = false, sx = 0, sl = 0, moved = false;
        rail.addEventListener('pointerdown', e => { if (e.button) return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft });
        addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5 && !moved) { moved = true; rail.style.scrollSnapType = 'none'; rail.style.cursor = 'grabbing' } if (moved) rail.scrollLeft = sl - dx });
        addEventListener('pointerup', () => { if (!down) return; down = false; rail.style.cursor = ''; if (moved) { rail.style.scrollSnapType = ''; const s = step(); rail.scrollTo({ left: Math.round(rail.scrollLeft / s) * s, behavior: beh }) } });
        rail.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }, true);
        rail.addEventListener('dragstart', e => e.preventDefault());
    }

    /* materiais: leva o interesse para a mensagem do WhatsApp (móveis já usam data-p) */
    rail.addEventListener('click', e => {
        const a = e.target.closest('.pi[data-m]'); if (!a) return;
        const CP = window.CP; if (!CP) return;
        CP.extra = ` (Material de interesse: ${a.dataset.m})`; CP.upd && CP.upd();
    });
})();