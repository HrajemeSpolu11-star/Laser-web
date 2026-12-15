// Shared static layout builder. All strings are authored, not user HTML.
const routes=["","features","trace-studio","relief-studio","licences","catalog","materials","hardware","compatibility","tools","lab","projects","academy","guide","development","roadmap","community","account","legal","search"];
const groups=[
 ["Software","Software",[["features","Funkce aplikace","Application features"],["trace-studio","Trace Studio","Trace Studio"],["relief-studio","Relief Studio","Relief Studio"],["licences","Licence","Licences"],["compatibility","Kompatibilita","Compatibility"],["development","Aktualizace","Updates"]]],
 ["Akademie","Academy",[["academy","Akademie a bezpečnost","Academy & safety"],["guide","Nápověda","Guide"]]],
 ["Nástroje","Tools",[["tools","Kalkulačky a analýza","Calculators & inspection"],["lab","Paprsek Lab","Paprsek Lab"],["catalog","Laserové stroje","Laser machines"],["hardware","Elektronika a firmware","Electronics & firmware"]]],
 ["Podpora","Support",[["community","Komunita a podpora","Community & support"],["account","Zákaznické centrum","Customer centre"],["roadmap","Roadmapa","Roadmap"],["legal","Právní centrum","Legal centre"]]]
];
const icons={
 ray:'<path d="M12 1v22M1 12h22M4 4l16 16M20 4 4 20"/>',
 software:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 materials:'<path d="m12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>',
 projects:'<path d="M3 5h7l2 3h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/>',
 academy:'<path d="m2 8 10-5 10 5-10 5-10-5Zm4 2v7l6 3 6-3v-7m4-2v8"/>',
 tools:'<path d="m4 3 17 17-2 2L2 5l2-2Zm12 8 5-5-3-3-5 5M8 13l-6 6 3 3 6-6"/>',
 support:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m5 5 4 4m6 6 4 4M5 19l4-4m6-6 4-4"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 updates:'<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5l-2 3Zm5 3a2 2 0 0 0 4 0M12 2v2"/>',
 account:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2Z"/>',
 bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',
 plant:'<path d="M12 22V10C8 3 3 2 2 3c0 6 4 10 10 10m0-2c3-7 7-8 10-8-1 6-4 9-10 10"/>'
};
const svg=(name,cls="entry-icon")=>'<svg class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
const path=(en,p)=> (en?"/en/":"/")+(p?p+"/":"");
const link=(en,route,p,cs,eng)=>'<a href="'+path(en,p)+'"'+(route===p?' aria-current="page"':'')+'>'+(en?eng:cs)+'</a>';
function menuGroup(en,route,g){return '<details><summary'+(g[2].some(x=>x[0]===route)?' class="contains-current"':'')+'>'+(en?g[1]:g[0])+'</summary><div class="nav-popover">'+g[2].map(x=>link(en,route,...x)).join("")+'</div></details>';}
function header(en,route){
 const T=(c,e)=>en?e:c,href=p=>path(en,p);
 const nav=menuGroup(en,route,groups[0])+link(en,route,"materials","Atlas materiálů","Material atlas")+link(en,route,"projects","Knihovna projektů","Projects")+menuGroup(en,route,groups[1])+menuGroup(en,route,groups[2])+menuGroup(en,route,groups[3]);
 return '<header class="header"><div class="wrap header-inner"><button type="button" class="menu-toggle" aria-controls="site-nav" aria-expanded="false" aria-label="'+T("Hlavní navigace","Main navigation")+'">☰</button><a class="brand" '+(route===""?'aria-current="page" ':'')+'href="'+href("")+'">'+svg("ray","brand-ray")+'Paprsek<span class="brand-dot">.</span></a><nav class="top-navigation" aria-label="'+T("Hlavní nabídka","Main menu")+'">'+nav+'</nav><a class="top-search" aria-label="'+T("Hledat v portálu","Search the portal")+'" href="'+href("search")+'">'+svg("search","search-icon")+'<span>'+T("Hledat v portálu…","Search the portal…")+'</span><kbd>Ctrl + K</kbd></a><a class="header-icon updates-icon" aria-label="'+T("Aktualizace","Updates")+'" title="'+T("Aktualizace","Updates")+'" href="'+href("development")+'">'+svg("updates","header-glyph")+'</a><a class="header-icon account-icon" aria-label="'+T("Zákaznické centrum","Customer centre")+'" title="'+T("Zákaznické centrum","Customer centre")+'" href="'+href("account")+'">'+svg("account","header-glyph")+'</a><a class="language" href="'+path(!en,route)+'" hreflang="'+(en?"cs":"en")+'" lang="'+(en?"cs":"en")+'">'+T("English","Česky")+'</a></div></header>';
}
const entrances=[
 ["software","features","Software","Software","Aplikace pro návrh, přípravu a řízení gravírování.","Design, preparation and engraving software."],
 ["materials","materials","Atlas materiálů","Material atlas","47 materiálových karet, vlastnosti a referenční vzorky.","47 material entries and reference samples."],
 ["projects","projects","Knihovna projektů","Project library","Parametrické návrhy, motivy a SVG ke stažení.","Parametric designs, patterns and SVG downloads."],
 ["academy","academy","Akademie","Academy","Praktická výuka, bezpečnost a diagnostika.","Practical learning, safety and diagnostics."],
 ["tools","tools","Nástroje","Tools","Kalkulačky, analýzy, generátory a úpravy obrázků.","Calculators, inspection, generators and image tools."],
 ["support","community","Podpora","Support","Nápověda, stav vývoje a zpětná vazba.","Guides, development status and feedback."]
];
const gallery=[["wolf","Motiv na dřevě","Wood motif"],["lamp","Dekorativní svítidlo","Decorative lamp"],["slate","Kompas na břidlici","Slate compass"],["leather","Kožený výrobek","Leather product"],["glass","Průhledný dekor","Transparent decoration"],["bottle","Kovový výrobek","Metal product"]];
const benefits=[
 ["bolt","features","Pracovní postup","Workflow","Od návrhu k přípravě","From design to preparation"],
 ["target","tools","Přesné výpočty","Precise calculations","Kalkulačky a kontroly","Calculators and inspection"],
 ["plant","materials","47 materiálů","47 materials","V přehledném atlasu","In the material atlas"],
 ["materials","projects","SVG projekty","SVG projects","Parametrické návrhy","Parametric designs"],
 ["academy","academy","Odborné vzdělávání","Technical learning","Návody a bezpečnost","Guides and safety"],
 ["support","community","Podpora a vývoj","Support & development","Informace a zpětná vazba","Information and feedback"]
];
function home(en){
 const T=(c,e)=>en?e:c,href=p=>path(en,p),img=(id,alt="",cls="")=>'<img '+(cls?'class="'+cls+'" ':'')+'src="/assets/showcase/'+id+'.webp" alt="'+alt+'" loading="lazy" decoding="async">';
 const tiles=entrances.map(([id,route,c,e,dc,de])=>'<a class="entrance" href="'+href(route)+'"><div class="entrance-copy"><h2>'+svg(id)+T(c,e)+'</h2><p>'+T(dc,de)+'</p></div>'+img(id,"","entrance-visual")+(['software','academy'].includes(id)?'<span class="entry-visual-note">'+T("Ilustrace","Illustration")+'</span>':'')+'<span class="entry-arrow" aria-hidden="true">→</span></a>').join("");
 const examples=gallery.map(([id,c,e])=>'<button class="gallery-tile" type="button" aria-label="'+T("Zvětšit ilustraci: ","Enlarge illustration: ")+T(c,e)+'">'+img(id,T(c,e))+'<span>'+T(c,e)+'</span></button>').join("");
 const values=benefits.map(([id,route,c,e,dc,de])=>'<a href="'+href(route)+'">'+svg(id)+'<div><strong>'+T(c,e)+'</strong><small>'+T(dc,de)+'</small></div></a>').join("");
 return '<section class="cinematic-hero"><div class="cinematic-copy"><span class="hero-kicker">'+T("Webový portál Paprsek","Paprsek web portal")+'</span><h1>'+T('Kompletní ekosystém<br> pro <span>laserové gravírování</span>','A complete ecosystem<br> for <span>laser engraving</span>')+'</h1><p>'+T("Software, materiály, projekty, vzdělávání i podpora – vše na jednom místě. Vytvářejte, učte se a posouvejte své možnosti s Paprskem.","Software, materials, projects, learning and support – all in one place. Create, learn and develop your skills with Paprsek.")+'</p><div class="actions"><a class="button primary" href="'+href("features")+'">▷ '+T("Začít s Paprskem","Discover Paprsek")+'</a><a class="button secondary" href="#portal">▷ '+T("Prohlédnout možnosti","Explore the portal")+'</a></div></div><img class="hero-image" src="/assets/showcase/hero.webp" alt="" width="993" height="301" fetchpriority="high" decoding="async"><span class="hero-visual-note">'+T("Ilustrační vizualizace","Illustrative visualisation")+'</span></section>'+
 '<section class="wrap portal-entrances" id="portal" aria-label="'+T("Hlavní sekce portálu","Main portal sections")+'">'+tiles+'</section>'+
 '<section class="wrap home-inspiration" aria-labelledby="inspiration-title"><div class="inspiration-copy"><span class="showcase-kicker">'+T("Inspirace pro tvorbu","Creative inspiration")+'</span><h2 id="inspiration-title">'+T("Co všechno lze s laserem vytvořit?","What can you create with a laser?")+'</h2><a class="button secondary" href="'+href("projects")+'">'+T("Knihovna projektů","Project library")+' →</a><p class="visual-disclaimer">'+T("Ilustrace, nikoli skutečné výpalky či rozhraní aplikace.","Illustrations, not actual engraving results or app screens.")+'</p></div><div class="gallery-track" aria-label="'+T("Ilustrační galerie","Illustration gallery")+'" tabindex="0">'+examples+'</div><div class="gallery-controls"><button type="button" data-gallery-prev aria-label="'+T("Předchozí obrázky","Previous images")+'" disabled>‹</button><button type="button" data-gallery-next aria-label="'+T("Další obrázky","Next images")+'">›</button></div></section>'+
 '<dialog class="inspiration-dialog" aria-labelledby="lightbox-title"><button type="button" class="lightbox-close" aria-label="'+T("Zavřít obrázek","Close image")+'">×</button><img src="/assets/showcase/wolf.webp" alt="" width="199" height="135" loading="lazy"><div class="lightbox-copy"><h2 id="lightbox-title">'+T("Ilustrace","Illustration")+'</h2><p>'+T("Ilustrační vizualizace ze schváleného návrhu webu. Nejde o ověřený výsledek gravírování.","Illustrative visualisation from the approved website concept. Not a verified engraving result.")+'</p></div></dialog>'+
 '<section class="wrap home-value-strip" aria-label="'+T("Možnosti portálu","Portal capabilities")+'">'+values+'</section>';
}
export function updatePage(source,file){
 const en=file.startsWith("public/en/"),route=file.replace(/^public\/(?:en\/)?/,"").replace(/index\.html$/,"").replace(/\/$/,"");
 if(file==="public/404.html")return source.includes('/assets/brand.css?v=4')?source:source.replace('</head>','<link rel="stylesheet" href="/assets/portal.css?v=3"><link rel="stylesheet" href="/assets/brand.css?v=4"></head>');
 if(!routes.includes(route))throw Error(file);
 const bodyClass=route===""?"home-page":source.includes("data-tool=")?"workspace-page":"public-page";
 let s=source.replace(/<body(?: class="[^"]*")?>/,'<body class="'+bodyClass+'">').replace(/<header class="header">[\s\S]*?<\/header>/,header(en,route)).replace(/<link rel="stylesheet" href="\/assets\/brand\.css\?v=4">/g,"").replace(/<script type="module" src="\/assets\/shell\.js\?v=\d+"><\/script>/,'<link rel="stylesheet" href="/assets/brand.css?v=4"><script type="module" src="/assets/shell.js?v=4"></script>').replace(/<meta name="theme-color" content="[^"]*">/,'<meta name="theme-color" content="#111110">');
 if(!s.includes('name="theme-color"'))s=s.replace("</head>",'<meta name="theme-color" content="#111110"></head>');
 if(route===""){const a=s.indexOf('<main id="main" tabindex="-1">'),b=s.indexOf('<section class="section wrap" id="funkce">',a);if(a<0||b<0)throw Error("home anchors "+file);s=s.slice(0,a)+'<main id="main" tabindex="-1">'+home(en)+'<div class="home-secondary">'+s.slice(b).replace(/<\/div><\/main>/g,"</main>").replace("</main>","</div></main>");}
 if(route==="materials")s=s.replace(/31 s referenčními obrázky/g,"36 s referenčními obrázky").replace(/31 with locally hosted/g,"36 with locally hosted");
 if(!s.includes('class="top-navigation"')||!s.includes('/assets/brand.css?v=4')||!s.includes('/assets/shell.js?v=4'))throw Error(file);
 return s;
}
