/* rdr-elements entete | source route-du-rhum f1bdab6 | rdr-entete.js */
try{(window.RDR_ELEMENTS=window.RDR_ELEMENTS||{})["entete"]="f1bdab6";performance.mark("rdr-elements:entete")}catch(e){}
;(function(){
;(function () {
'use strict';
if (typeof window === 'undefined' || !window.customElements || window.customElements.get('rdr-entete')) return;
const CSS_ENTETE = "@font-face{font-family:'GL Montserrat';font-style:normal;font-weight:400;font-display:swap;src:url(https://static.parastorage.com/tag-bundler/api/v1/fonts-cache/googlefont/woff2/s/montserrat/v14/JTUSjIg1_i6t8kCHKm459WlhyyTh89Y.woff2) format('woff2')}\n@font-face{font-family:'GL Montserrat';font-style:normal;font-weight:700;font-display:swap;src:url(https://static.parastorage.com/tag-bundler/api/v1/fonts-cache/googlefont/woff2/s/montserrat/v14/JTURjIg1_i6t8kCHKm45_dJE3gnD_vx3rCs.woff2) format('woff2')}\n@font-face{font-family:'Varien';font-style:italic;font-weight:normal;font-display:swap;src:url(https://static.wixstatic.com/ufonts/5fefd8_1e5b9ef92f5440db968e5ef2f46acb27/woff2/file.woff2) format('woff2')}\n:root{\n--gl-marine:#0E111D;--gl-panneau:#1B2237;--gl-teal:#006F7B;--gl-teal-c:#5DBFC0;\n--gl-jaune:#FCDD00;--gl-jaune-p:#FCF150;--gl-orange:#FFB338;\n--gl-titre:'Varien',Impact,'Arial Black',sans-serif;\n--gl-texte:'GL Montserrat','Montserrat',system-ui,sans-serif;\n--gl-gout:clamp(20px,2.4vw,35px);\n--gl-ease:cubic-bezier(.2,.8,.2,1);\n--gl-grain:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .7 0'/></filter><rect width='200' height='200' filter='url(%23g)'/></svg>\");\n}\nhtml.gl-bloque{overflow:hidden}\n.gl,.gl-plein,.gl-palette{font-family:var(--gl-texte);-webkit-font-smoothing:antialiased}\n.gl *,.gl *::before,.gl *::after,.gl-plein *,.gl-plein *::before,.gl-plein *::after,.gl-palette *,.gl-palette *::before,.gl-palette *::after{box-sizing:border-box}\n:where(.gl,.gl-plein,.gl-palette) :where(a){color:inherit;text-decoration:none}\n:where(.gl,.gl-plein,.gl-palette) :where(ul){list-style:none;margin:0;padding:0}\n:where(.gl,.gl-plein,.gl-palette) :where(img){display:block;max-width:none;border:0}\n:where(.gl,.gl-plein,.gl-palette) :where(button){font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer;text-align:inherit}\n:where(.gl,.gl-plein,.gl-palette) :where(svg){display:block}\n:where(.gl,.gl-plein,.gl-palette) :where(h2,p){margin:0;font-weight:inherit;font-size:inherit}\n.gl :focus-visible,.gl-plein :focus-visible,.gl-palette :focus-visible{outline:2px solid var(--gl-jaune);outline-offset:3px}\n.gl-vh{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}\n.gl svg.gl-drapeau,.gl-plein svg.gl-drapeau{flex:none;width:16px;height:16px;border-radius:50%;overflow:hidden}\n.gl{position:relative;z-index:50;display:block;box-sizing:border-box;width:100%;height:175px;color:var(--gl-marine)}\n.gl-haut{position:relative;z-index:6;display:flex;align-items:center;height:40px;padding:0 var(--gl-gout);background:var(--gl-marine);color:#F7F7F7}\n.gl-reseaux{display:flex;gap:12px;align-items:center}\n.gl-reseaux a{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;transition:opacity .2s}\n.gl-reseaux a:hover{opacity:.7}\n.gl-reseaux img{width:18px;height:18px}\n.gl-services{display:flex;gap:28px;margin-left:auto;margin-right:30px}\n.gl-services a{font-weight:700;font-size:10px;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap}\n.gl-services a:hover{color:var(--gl-jaune)}\n.gl-loupe{display:inline-flex;align-items:center;gap:8px;height:28px;margin-left:auto;margin-right:24px;padding:0 4px;font-weight:700;font-size:10px;letter-spacing:.05em;text-transform:uppercase;color:#F7F7F7;white-space:nowrap}\n.gl-loupe svg{width:14px;height:14px}\n.gl-loupe:hover{color:var(--gl-jaune)}\n.gl-loupe+.gl-services{margin-left:0}\n.gl kbd,.gl-palette kbd{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:4px;font:700 9.5px/1 var(--gl-texte);letter-spacing:.02em;text-transform:none;background:rgba(255,255,255,.12);color:inherit;box-shadow:inset 0 -1px 0 rgba(255,255,255,.2)}\n.gl-espace{display:flex;align-items:center;justify-content:center;gap:10px;width:200px;height:40px;color:var(--gl-marine);font-weight:700;font-size:11px;letter-spacing:.02em;white-space:nowrap;transform:skewX(-10deg);background:linear-gradient(0deg,#FCDD00 0%,#FFB338 100%)}\n.gl-espace:hover{filter:brightness(1.05)}\n.gl-espace img{width:26px;height:30px;object-fit:contain}\n.gl-langue{position:relative;margin-left:-3px}\n.gl-haut.est-langue{z-index:8}\n.gl-langue-btn{display:flex;align-items:center;gap:7px;height:40px;padding:0 14px 0 16px;border:0;border-radius:0;background:var(--gl-panneau);color:#fff;font:700 11px/1 var(--gl-texte);cursor:pointer;transform:skewX(-10deg)}\n.gl-langue-btn svg:not(.gl-drapeau){width:10px;height:10px;margin-left:2px;transition:transform .2s}\n.gl-langue-btn[aria-expanded=\"true\"] svg:not(.gl-drapeau){transform:rotate(180deg)}\n.gl-langue-btn:hover{color:var(--gl-jaune)}\n.gl-langue-liste{position:absolute;left:0;right:0;top:100%;z-index:30;margin:0;padding:4px 0 6px;list-style:none;background:var(--gl-panneau);box-shadow:0 10px 24px rgba(0,0,0,.3);transform:translateX(-3.5px) skewX(-10deg);transform-origin:0 0}\n.gl-langue-liste[hidden]{display:none}\n.gl-langue-liste a{display:flex;align-items:center;gap:8px;padding:8px 14px 8px 16px;color:rgba(255,255,255,.78);font-weight:700;font-size:11px;white-space:nowrap}\n.gl-langue-liste a:hover,.gl-langue-liste a:focus-visible{color:var(--gl-jaune)}\n.gl-langue-liste a[aria-current=\"true\"]{color:#fff}\n.gl-langues{display:flex;margin-left:-3px}\n.gl-langues a{display:flex;align-items:center;gap:7px;height:40px;padding:0 14px;transform:skewX(-10deg);font-weight:700;font-size:11px;color:rgba(255,255,255,.62)}\n.gl-langues a:hover{color:#fff}\n.gl-langues a[aria-current=\"true\"]{color:#fff;background:var(--gl-panneau)}\n.gl-barre{position:relative;z-index:6;display:flex;align-items:center;height:85px;padding:0 var(--gl-gout);background:#fff}\n.gl-marque{position:relative;display:flex;align-items:center;flex:none;width:130px;height:65px;z-index:2}\n.gl-logo{position:relative;z-index:2;display:block}\n.gl-logo img{width:65px;height:65px}\n.gl-tymal{position:absolute;left:52px;top:-4px;width:72px;height:72px;z-index:1;opacity:0;transform:translateX(-26px) rotate(-8deg);transition:opacity .35s ease,transform .45s cubic-bezier(.3,1.4,.5,1);pointer-events:none}\n.gl-tymal img{width:72px;height:72px;object-fit:contain}\n.gl-tymal img:not([src]){visibility:hidden}\n.gl-barre:hover .gl-tymal,.gl-large-ouvert .gl-tymal{opacity:1;transform:none;pointer-events:auto}\n.gl-tymal-ailleurs .gl-tymal{display:none}\n.gl-nav{flex:1;display:flex;justify-content:center;min-width:0;margin-right:56px;position:relative;z-index:2}\n.gl-nav>ul{display:flex;align-items:center;gap:clamp(16px,2vw,30px)}\n.gl-entree{display:flex;align-items:center;gap:2px;height:85px}\n.gl-entree-lien{position:relative;display:flex;align-items:center;gap:6px;padding:10px 0;font-weight:700;font-size:11px;letter-spacing:.02em;text-transform:uppercase;color:var(--gl-teal);white-space:nowrap}\n.gl-entree-lien::after{content:'';position:absolute;left:-2px;right:-2px;bottom:3px;height:4px;background:var(--gl-jaune);transform:skewX(-10deg) scaleX(0);transform-origin:left;transition:transform .25s var(--gl-ease)}\n.gl-entree-lien:hover,.gl-entree.est-ouvert .gl-entree-lien,.gl-entree.est-actif .gl-entree-lien{color:var(--gl-marine)}\n.gl-entree.est-actif .gl-entree-lien::after{transform:skewX(-10deg) scaleX(1)}\n.gl-chev{display:grid;place-items:center;width:24px;height:26px;margin:0 -3px;color:var(--gl-teal)}\n.gl-chev svg,.gl-entree-lien .gl-chev-in{width:10px;height:10px;transition:transform .25s var(--gl-ease)}\n.gl-entree.est-ouvert .gl-chev svg,.gl-entree.est-ouvert .gl-chev-in{transform:rotate(180deg)}\n.gl-decor{position:absolute;top:0;right:calc(var(--gl-gout) + 206px);width:187px;height:85px;pointer-events:none;z-index:0;opacity:.14}\n.gl-decor img{width:187px;height:85px}\n.gl-droite{position:relative;flex:none;width:206px;height:60px;margin-left:auto;padding-left:6px;z-index:2}\n.gl-droite::before{content:'';position:absolute;left:0;top:-4px;bottom:-4px;border-left:1px dashed #cfd8dc}\n.gl-etat{position:absolute;inset:0 0 0 6px;display:flex;align-items:center;justify-content:space-around;gap:10px;opacity:0;visibility:hidden;transition:opacity .6s ease,visibility 0s linear .6s}\n.gl-etat.est-la{opacity:1;visibility:visible;transition:opacity .6s ease}\n.gl-partenaire img{height:60px;width:auto;max-width:62px;object-fit:contain}\n.gl-partenaire:last-child img{height:45px}\n.gl-boutique{display:flex;flex-direction:column;align-items:center;gap:4px;width:auto;white-space:nowrap;text-align:center;color:var(--gl-teal);font-weight:700;font-size:9.5px;line-height:1.15;text-transform:uppercase}\n.gl-boutique img{width:auto;height:26px;max-width:100px;object-fit:contain;object-position:50% 0}\n.gl-boutique img[data-anime-pose]{height:60px;max-width:none;margin:-10px 0}\n@media (max-width:1366px){.gl-boutique img[data-anime-pose]{height:54px;margin:-7px 0}}\n@media (max-width:1299px){.gl-boutique img[data-anime-pose]{height:48px;margin:-4px 0}}\n.gl-boutique:has(img[data-anime-pose]) .gl-b-long,.gl-boutique:has(img[data-anime-pose]) .gl-b-court{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0)}\n@media (min-width:1001px){\n.gl-droite .gl-etat{gap:8px}\n.gl-droite .gl-partenaire{display:flex;align-items:center;justify-content:center;flex:none;height:60px;overflow:hidden}\n.gl-droite .gl-partenaire img{flex:none;max-width:none;object-fit:contain}\n.gl-droite .gl-partenaire:nth-child(1){width:55px}.gl-droite .gl-partenaire:nth-child(1) img{width:63px;height:63px}\n.gl-droite .gl-partenaire:nth-child(2){width:84px}.gl-droite .gl-partenaire:nth-child(2) img{width:84px;height:84px}\n.gl-droite .gl-partenaire:nth-child(3){width:43px}.gl-droite .gl-partenaire:nth-child(3) img{width:64px;height:64px}\n}\n@media (min-width:1300px){\n.gl-decor{right:calc(var(--gl-gout) + 250px)}\n.gl-droite{width:250px}\n.gl-droite .gl-etat{gap:12px}\n.gl-droite .gl-partenaire:nth-child(1){width:60px}.gl-droite .gl-partenaire:nth-child(1) img{width:68px;height:68px}\n.gl-droite .gl-partenaire:nth-child(2){width:92px}.gl-droite .gl-partenaire:nth-child(2) img{width:92px;height:92px}\n.gl-droite .gl-partenaire:nth-child(3){width:48px}.gl-droite .gl-partenaire:nth-child(3) img{width:70px;height:70px}\n}\n.gl-menu{display:none;align-items:center;gap:10px;flex:none;height:42px;padding:0 16px;margin-left:14px;background:var(--gl-marine);color:#fff;transform:skewX(-10deg);font-weight:700;font-size:11px;letter-spacing:.14em;text-transform:uppercase;position:relative;z-index:2}\n.gl-menu>*{transform:skewX(10deg)}\n.gl-menu svg{width:24px;height:16px;color:var(--gl-jaune)}\n.gl-menu:hover svg path:nth-child(2){transform:translateX(-3px)}\n.gl-menu svg path{transition:transform .3s var(--gl-ease)}\n.gl-bande{position:relative;z-index:3;display:flex;align-items:center;gap:16px;height:50px;padding:0 var(--gl-gout);background:linear-gradient(rgba(0,111,123,.7),rgba(0,111,123,.7)),#fff;color:#fff}\n.gl-dates{display:grid;min-width:0;font-weight:700;font-size:12px;text-transform:uppercase;white-space:nowrap;overflow:hidden}\n.gl-date{grid-area:1 / 1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;transition:opacity .7s ease,transform .7s cubic-bezier(.22,.8,.3,1)}\n.gl-date:not(.est-la){opacity:0;transform:translateY(10px);pointer-events:none}\n@media (prefers-reduced-motion:reduce){.gl-date{transition:none}.gl-date:not(.est-la){transform:none}}\n.gl-dates b{font-weight:700;color:var(--gl-jaune)}\n.gl-dates b.gl-sep-txt{margin:0 8px}\n.gl-montre{display:flex;align-items:center;gap:14px;margin-left:auto;flex:none}\n.gl-compte{display:inline-flex;align-items:baseline;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}\n.gl-compte b{display:inline-block;min-width:1.4em;text-align:right;font-weight:700;font-size:14px}\n.gl-compte b[data-u=\"j\"]{font-size:19px}\n.gl-compte i{font-style:normal;font-size:9px;letter-spacing:.04em;opacity:.78;margin:0 7px 0 2px;text-transform:uppercase}\n.gl-compte i:last-child{margin-right:0}\n.gl-pile{display:flex;flex-direction:column;align-items:flex-end;gap:1px;line-height:1}\n.gl-depuis{display:block;font-weight:700;font-size:8px;letter-spacing:.16em;text-transform:uppercase;opacity:.78;padding-right:2px;white-space:nowrap}\n.gl-depuis:empty{display:none}\n.gl-depuis:not(:empty)+.gl-compte b{font-size:13px}\n.gl-depuis:not(:empty)+.gl-compte b[data-u=\"j\"]{font-size:17px}\n.gl-cadran{position:relative;display:block;flex:none;width:40px;height:40px}\n.gl-cadran img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}\n.gl-cadran img[data-aiguille]{transform-origin:46.243% 49.991%}\n.gl-alpina img{height:18px;width:auto}\n@media (max-width:1180px){\n.gl-marque{width:80px}\n.gl-tymal{display:none}\n.gl-nav{margin-right:12px}\n.gl-nav>ul{gap:clamp(12px,1.4vw,30px)}\n.gl-entree-lien{font-size:10.5px;letter-spacing:.01em}\n.gl-loupe .gl-loupe-txt,.gl-loupe kbd{display:none}\n.gl-loupe{margin-right:18px}\n}\n@media (min-width:1001px) and (max-width:1100px){\n.gl-nav>ul{gap:10px}\n.gl-entree-lien{font-size:10px;letter-spacing:0}\n}\n@media (max-width:1000px){\n.gl-reseaux,.gl-nav{display:none}\n.gl-menu{display:flex}\n.gl-marque{flex:1}\n.gl-droite{width:206px}\n.gl-decor{right:calc(var(--gl-gout) + 330px)}\n}\n@media (max-width:899px){\n.gl-dates{display:none}\n.gl-montre{margin:0 auto}\n}\n.gl-b-court,.gl-rot{display:none}\n@media (max-width:750px){\n.gl{height:195px}\n.gl-haut{padding:0 8px 0 0}\n.gl-services,.gl-haut .gl-loupe{display:none}\n.gl-haut .gl-espace{width:auto;flex:1;max-width:230px;margin:0 auto 0 26px}\n.gl-barre{height:105px;padding:0 0 0 14px;overflow:hidden}\n.gl-marque{flex:none;width:clamp(68px,20vw,82px);height:auto}\n.gl-logo img{width:clamp(68px,20vw,82px);height:clamp(68px,20vw,82px)}\n.gl-decor{left:clamp(120px,36vw,160px);right:auto;width:140px;height:96px;top:5px}\n.gl-decor img{width:140px;height:96px}\n.gl-droite{flex:1;width:auto;height:84px;margin:0 clamp(66px,19vw,74px) 0 8px;padding:0}\n.gl-droite::before{display:none}\n.gl-etat{inset:0 0 14px;justify-content:center;gap:clamp(6px,2.4vw,12px);transform:translateY(9px);transition:opacity .5s ease,transform .6s var(--gl-ease),visibility 0s linear .6s}\n.gl-etat.est-la{transform:none;transition:opacity .5s ease .12s,transform .6s var(--gl-ease) .08s}\n.gl-etat.est-sortie{transform:translateY(-9px)}\n.gl-partenaire img{height:clamp(46px,14.6vw,62px);max-width:clamp(46px,14.6vw,62px)}\n.gl-partenaire:last-child img{height:clamp(38px,12vw,50px)}\n.gl-boutique{flex-direction:column;width:auto;gap:5px;font-size:9.5px;letter-spacing:.1em}\n.gl-boutique img{order:-1;width:clamp(44px,13vw,52px);height:clamp(44px,13vw,52px)}\n.gl-b-long{display:none}\n.gl-b-court{display:block}\n.gl-rot{position:absolute;left:50%;bottom:2px;display:flex;gap:5px;transform:translateX(-50%)}\n.gl-rot i{position:relative;width:18px;height:3px;border-radius:2px;background:#dfe6e9;overflow:hidden}\n.gl-rot b{position:absolute;inset:0;background:var(--gl-teal);transform:scaleX(0);transform-origin:left;transition:transform .15s linear}\n.gl-rot i:not(.est-la) b{transform:scaleX(0)!important;transition:none}\n.gl-droite.est-pause .gl-rot i.est-la{background:#c9d4d8}\n.gl-barre .gl-menu{position:absolute;top:0;right:-22px;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:7px;width:clamp(88px,25vw,96px);height:100%;margin:0;padding:0 26px 0 6px;background:var(--gl-marine);transform:skewX(-10deg);transform-origin:0 0;font-size:10px;letter-spacing:.16em}\n.gl-barre .gl-menu svg{order:-1;width:26px;height:17px}\n.gl-barre .gl-menu .gl-menu-txt{display:block}\n.gl-compte b[data-u=\"j\"]{font-size:21px}\n.gl-compte b{font-size:15px}\n.gl-alpina img{height:20px}\n}\n@media (max-width:750px) and (prefers-reduced-motion:reduce){\n.gl-etat,.gl-etat.est-la,.gl-etat.est-sortie{transform:none;transition:none}\n.gl-rot b{transition:none}\n}\n.gl-compacte{position:fixed;left:0;right:0;top:0;z-index:8;display:flex;align-items:center;gap:16px;height:56px;padding-left:var(--gl-gout);background:#fff;overflow:hidden;\nbox-shadow:0 1px 0 rgba(14,17,29,.08),0 14px 30px -18px rgba(14,17,29,.5);transform:translateY(-110%);transition:transform .38s var(--gl-ease);will-change:transform}\n.gl-compacte.est-visible{transform:none}\n.gl-c-logo{position:relative;z-index:2;display:block;flex:none;width:40px;height:40px}\n.gl-c-logo img{width:40px;height:40px;object-fit:contain}\n.gl-cc{display:flex;align-items:center;gap:8px;flex:none;color:var(--gl-marine);white-space:nowrap}\n.gl-cc .gl-cadran{width:32px;height:32px}\n.gl-cc-chrono{position:relative;flex:none;display:flex;transform:translateY(-5.5px)}\n.gl-cc-alp{position:absolute;left:50%;top:calc(100% + 3px);display:block;width:auto;height:8px;max-width:none;transform:translateX(-50%);pointer-events:none}\n.gl-leger .gl-cc-chrono{width:28px;height:8px;transform:none}\n.gl-leger .gl-cc-alp{top:0}\n.gl-cc-txt{display:flex;flex-direction:column;justify-content:center;gap:1px;line-height:1}\n.gl-cc-txt small{font-weight:700;font-size:8px;letter-spacing:.16em;text-transform:uppercase;color:var(--gl-teal)}\n.gl-cc .gl-compte b{font-size:12.5px;color:var(--gl-marine)}\n.gl-cc .gl-compte b[data-u=\"j\"]{font-size:15px}\n.gl-cc .gl-compte i{font-size:7.5px;margin:0 4px 0 1px;opacity:.7}\n.gl-cc .gl-compte b[data-u=\"s\"],.gl-cc .gl-compte i:last-child{display:none}\n.gl-c-nav{flex:1;display:flex;justify-content:safe center;min-width:0}\n.gl-c-nav>ul{display:flex;align-items:center;gap:clamp(14px,1.6vw,26px)}\n.gl-compacte .gl-entree{height:56px}\n.gl-compacte .gl-entree-lien{padding:9px 0 10px}\n.gl-compacte .gl-entree-lien::after{bottom:2px;height:3px}\n.gl-c-loupe{display:inline-flex;align-items:center;flex:none;gap:8px;height:36px;padding:0 10px 0 12px;border:1.5px solid #dde4e7;border-radius:10px 0 10px 0;font-weight:700;font-size:10.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--gl-teal);white-space:nowrap}\n.gl-c-loupe svg{width:15px;height:15px}\n.gl-c-loupe kbd{background:#eef3f4;color:var(--gl-marine);box-shadow:inset 0 -1px 0 #d5dde0}\n.gl-c-loupe:hover{border-color:var(--gl-teal)}\n.gl-duo{display:flex;align-self:stretch;flex:none;margin-right:-16px;transform:skewX(-10deg);transform-origin:0 100%;background:var(--gl-marine)}\n.gl-duo-in{display:flex;align-items:center;gap:8px;transform:skewX(10deg)}\n.gl-duo-espace{position:relative;z-index:1;display:flex;align-items:center;margin-right:-1px;padding:0 16px 0 18px;background:linear-gradient(0deg,#FCDD00 0%,#FFB338 100%);color:var(--gl-marine)}\n.gl-duo-espace:hover{filter:brightness(1.05)}\n.gl-duo-espace img{width:22px;height:26px;object-fit:contain;flex:none}\n.gl-duo-lib{display:flex;flex-direction:column;font-weight:700;font-size:10.5px;line-height:1.08;letter-spacing:.03em;white-space:nowrap}\n.gl-duo-espace:focus-visible,.gl-duo-bouton:focus-visible{outline:2px solid var(--gl-marine);outline-offset:-4px}\n.gl-duo-bouton:focus-visible{outline-color:var(--gl-jaune)}\n.gl-duo-bouton{display:flex;align-items:center;justify-content:center;width:94px;padding:0 30px 0 14px;color:#fff}\n.gl-duo-bouton .gl-duo-in{flex-direction:column;gap:4px}\n.gl-duo-bouton svg{width:22px;height:14px;color:var(--gl-jaune)}\n.gl-duo-bouton.gl-fermer svg{width:16px;height:16px;color:#fff;transition:transform .3s var(--gl-ease)}\n.gl-duo-bouton.gl-fermer:hover svg{transform:rotate(90deg)}\n.gl-duo-bouton small{font-weight:700;font-size:8.5px;letter-spacing:.16em}\n.gl-compacte .gl-duo-espace{padding-right:30px}\n.gl-compacte .gl-c-menu{display:none}\n@media (min-width:1001px){\n.gl-compacte .gl-duo-lib{flex-direction:row;gap:.3em;font-size:11px}\n.gl-compacte .gl-duo-espace{padding:0 36px 0 22px}\n.gl-compacte .gl-duo-espace img{width:26px;height:30px}\n}\n@media (min-width:1001px) and (max-width:1360px){\n.gl-c-loupe .gl-loupe-txt,.gl-c-loupe kbd{display:none}\n.gl-c-loupe{padding:0 9px}\n}\n@media (min-width:1001px) and (max-width:1180px){\n.gl-compacte{gap:12px}\n.gl-cc-txt small{display:none}\n.gl-cc .gl-cadran{width:28px;height:28px}\n.gl-cc .gl-compte b[data-u=\"m\"],.gl-cc .gl-compte i:nth-last-child(3){display:none}\n.gl-c-nav>ul{gap:8px}\n.gl-compacte .gl-duo-lib{flex-direction:column;gap:0;font-size:10px}\n.gl-compacte .gl-duo-espace{padding:0 30px 0 14px}\n.gl-compacte .gl-duo-espace img{width:22px;height:26px}\n}\n@media (max-width:1000px){\n.gl-c-nav{display:none}\n.gl-compacte{gap:8px;padding-left:14px}\n.gl-plein .gl-p-tete{gap:8px;padding-left:14px}\n.gl-plein .gl-p-tete .gl-duo-espace{padding-right:14px}\n.gl-cc{margin-right:auto}\n.gl-c-loupe{width:40px;height:44px;justify-content:center;padding:0;border:0;color:var(--gl-marine)}\n.gl-c-loupe svg{width:21px;height:21px}\n.gl-c-loupe .gl-loupe-txt,.gl-c-loupe kbd{display:none}\n.gl-compacte .gl-c-menu{display:flex}\n.gl-compacte .gl-duo-espace{padding-right:14px}\n}\n@media (max-width:750px){\n.gl-compacte,.gl-p-tete{gap:4px;padding-left:10px}\n.gl-c-logo,.gl-c-logo img{width:44px;height:44px}\n.gl-cc{gap:4px}\n.gl-cc .gl-cadran{width:28px;height:28px}\n.gl-cc .gl-compte b[data-u=\"m\"],.gl-cc .gl-compte b[data-u=\"s\"]{display:inline-block}\n.gl-cc .gl-compte i{display:none}\n.gl-cc .gl-compte i:first-of-type{display:inline;margin:0 5px 0 1px}\n.gl-cc .gl-compte b[data-u=\"m\"]::before,.gl-cc .gl-compte b[data-u=\"s\"]::before{content:':';padding:0 1px;opacity:.55}\n.gl-cc .gl-compte b[data-u=\"m\"],.gl-cc .gl-compte b[data-u=\"s\"]{min-width:1.8em}\n.gl-cc .gl-compte b{font-size:12px}\n.gl-cc .gl-compte b[data-u=\"j\"]{font-size:13.5px}\n.gl-duo-lib,.gl-compacte .gl-duo-lib{flex-direction:row;gap:.28em;font-size:9.5px;letter-spacing:.02em}\n.gl-c-loupe{width:28px}\n.gl-c-loupe svg{width:20px;height:20px}\n.gl-duo-espace,.gl-compacte .gl-duo-espace,.gl-p-tete .gl-duo-espace{padding:0 8px 0 12px}\n.gl-duo-espace img{width:18px;height:22px}\n.gl-duo-in{gap:5px}\n.gl-duo-bouton{width:74px;padding:0 24px 0 8px}\n.gl-plein .gl-p-tete{gap:4px;padding-left:10px}\n.gl-plein .gl-p-tete .gl-duo-espace{padding:0 8px 0 12px}\n}\n@media (max-width:400px){ .gl-duo-espace img{display:none} .gl-duo-lib,.gl-compacte .gl-duo-lib{font-size:9px} .gl-cc-txt small{letter-spacing:.1em} }\n@media (max-width:370px){ .gl-cc .gl-compte b[data-u=\"s\"]{display:none} .gl-c-logo,.gl-c-logo img{width:40px;height:40px} }\n.gl-voile{position:fixed;inset:0;z-index:4;background:rgba(14,17,29,.62);opacity:0;visibility:hidden;transition:opacity .25s ease,visibility 0s linear .25s}\n.gl-large-ouvert .gl-voile{opacity:1;visibility:visible;transition:opacity .25s ease}\n.gl-large{position:absolute;left:0;right:0;top:125px;z-index:5;height:min(calc(100vh - 125px),660px);min-height:420px;overflow:hidden;background:radial-gradient(70% 90% at 100% 0%,rgba(0,111,123,.34),rgba(0,111,123,0) 70%),var(--gl-marine);color:#fff;\nopacity:0;visibility:hidden;transform:translateY(-10px);transition:opacity .2s ease,transform .34s var(--gl-ease),visibility 0s linear .34s}\n.gl-large-ouvert .gl-large{opacity:1;visibility:visible;transform:none;transition:opacity .2s ease,transform .34s var(--gl-ease)}\n.gl-large.gl-large--fixe{position:fixed;top:56px;height:min(calc(100vh - 56px),660px)}\n.gl-large-vague{position:absolute;left:0;top:-1px;z-index:3;width:calc(100% + 360px);height:17px;pointer-events:none;will-change:transform;\nbackground:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='360' height='12' viewBox='0 0 360 12' preserveAspectRatio='none'><path d='M0,1.092C37.3557,1.092,52.6443,12,90,12C127.356,12,142.633,1.092,180,1.092C217.356,1.092,232.644,12,270,12C307.356,12,322.644,1.092,360,1.092V0H0V1.092Z' fill='white'/></svg>\") repeat-x 0 0/360px 100%;\nanimation:gl-derive 16s linear infinite}\n@keyframes gl-derive{to{transform:translateX(-360px)}}\n.gl-grain{position:absolute;inset:-60px;z-index:0;background-image:var(--gl-grain);background-size:200px 200px;opacity:.075;pointer-events:none;will-change:transform;animation:gl-grain 1.4s steps(5) infinite}\n@keyframes gl-grain{0%{transform:translate(0,0)}20%{transform:translate(-22px,14px)}40%{transform:translate(16px,-24px)}60%{transform:translate(-12px,-10px)}80%{transform:translate(24px,18px)}100%{transform:translate(0,0)}}\n.gl-large .gl-damier{position:absolute;left:-140px;bottom:-150px;z-index:0;width:640px;height:auto;opacity:.08;transform:rotate(-8deg);pointer-events:none}\n.gl-large-grille{position:relative;z-index:1;display:grid;grid-template-columns:clamp(290px,28vw,420px) minmax(0,1fr);column-gap:clamp(28px,3.4vw,56px);height:100%;max-width:1600px;margin:0 auto;padding:46px clamp(28px,3.2vw,48px) 30px}\n.gl-sommaire{display:flex;flex-direction:column;min-height:0}\n.gl-onglets{display:flex;flex-direction:column;container-type:inline-size}\n.gl-onglet-lib.gl-onglet-lib--long{font-size:min(var(--ong-fs),calc((100cqi - 58px) / (var(--len) * .72)))}\n.gl-onglets>li{display:block}\n.gl-onglet{position:relative;display:flex;align-items:center;gap:12px;width:100%;padding:clamp(3px,1.1vh,11px) 0;color:#fff}\n.gl-onglet .gl-num{position:relative;flex:none;align-self:flex-start;width:30px;margin-top:clamp(5px,1.1vh,10px);padding:4px 0 3px;text-align:center;font-weight:700;font-size:11px;letter-spacing:.06em;color:var(--gl-teal-c);font-variant-numeric:tabular-nums;transform:skewX(-10deg)}\n.gl-onglet-lib{display:inline-block;font-family:var(--gl-titre);font-style:italic;--ong-fs:clamp(26px,min(4.6vh,2.9vw),42px);font-size:var(--ong-fs);line-height:1.02;text-transform:uppercase;white-space:normal;padding-right:.12em;color:rgba(255,255,255,.45);transition:transform .38s var(--gl-ease)}\n.gl-onglet:hover .gl-onglet-lib,.gl-onglet:focus-visible .gl-onglet-lib{color:#fff}\n.gl-onglet-fleche{flex:none;display:grid;place-items:center;width:30px;height:30px;margin-left:4px;color:rgba(255,255,255,.45);transition:transform .25s var(--gl-ease)}\n.gl-onglet-fleche svg{width:18px;height:18px}\n.gl-onglet--lien:hover .gl-onglet-fleche{color:var(--gl-jaune);transform:translateX(4px)}\n.gl-onglet--lien[aria-current=\"page\"] .gl-onglet-lib{color:#fff}\n.gl-onglet[aria-expanded=\"true\"] .gl-onglet-lib{color:var(--gl-jaune);transform:translateX(8px)}\n.gl-onglet[aria-expanded=\"true\"] .gl-num{background:var(--gl-jaune);color:var(--gl-marine)}\n.gl-onglet.est-actif .gl-num::after{content:'';position:absolute;left:11px;top:calc(100% + 6px);width:7px;height:7px;background:var(--gl-jaune)}\n.gl-sommaire-pied{margin-top:auto;padding-top:18px;display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;font-weight:700;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.62)}\n.gl-sommaire-pied .gl-compte{color:#fff}\n.gl-sommaire-pied .gl-compte b{color:var(--gl-jaune);font-size:13px}\n.gl-sommaire-pied .gl-compte b[data-u=\"j\"]{font-size:16px}\n.gl-sommaire-pied .gl-alpina img{height:15px}\n.gl-sommaire-pied{flex-wrap:nowrap;gap:12px}\n.gl-sommaire-pied .gl-cadran{width:46px;height:46px}\n.gl-sp-txt{display:flex;flex-direction:column;gap:3px}\n.gl-scene{position:relative;min-width:0;min-height:0;padding-top:clamp(10px,2vh,18px)}\n.gl-chiffre{position:absolute;right:-.03em;top:-.36em;z-index:0;font-family:var(--gl-titre);font-style:italic;font-size:clamp(190px,34vh,300px);line-height:1;color:transparent;-webkit-text-stroke:1.5px rgba(93,191,192,.26);pointer-events:none;user-select:none;white-space:nowrap}\n.gl-chiffre.est-entree{animation:gl-chiffre .7s var(--gl-ease) backwards}\n@keyframes gl-chiffre{from{opacity:0;transform:translateY(34px)}}\n.gl-contenu{position:relative;z-index:1;display:flex;flex-direction:column;gap:14px;height:100%}\n.gl-contenu>.gl-cartes{flex:1 1 0;min-height:0}\n.gl-contenu[hidden]{display:none}\n.gl-contenu-tete{display:flex;align-items:flex-end;justify-content:space-between;gap:24px}\n.gl-kicker{margin:0 0 6px;font-weight:700;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--gl-teal-c)}\n.gl-lead{font-size:14px;line-height:1.45;color:rgba(255,255,255,.74);max-width:560px}\n.gl-note{margin-top:6px;font-size:12px;color:rgba(255,255,255,.5)}\n.gl-actions{display:flex;align-items:center;gap:12px;flex:none}\n.gl-tout{display:inline-flex;align-items:center;gap:14px;height:44px;padding:0 18px 0 20px;border:2px solid #fff;border-radius:10px 0 10px 0;font-weight:700;font-size:14px;color:#fff;white-space:nowrap;transition:background .15s}\n.gl-tout svg{width:20px;height:20px;flex:none;transition:transform .25s var(--gl-ease)}\n.gl-tout:hover{background:rgba(255,255,255,.1)}\n.gl-tout:hover svg{transform:translateX(3px)}\n.gl-contenu.est-entree .gl-contenu-tete{animation:gl-apparait .45s var(--gl-ease) backwards}\n.gl-contenu.est-entree .gl-puces{animation:gl-apparait .45s var(--gl-ease) .06s backwards}\n.gl-contenu.est-entree .gl-carte{animation:gl-carte .6s var(--gl-ease) backwards;animation-delay:calc(60ms + var(--k,0) * 45ms)}\n@keyframes gl-apparait{from{opacity:0;transform:translateY(10px)}}\n@keyframes gl-carte{from{opacity:0;transform:translateY(22px)}}\n.gl-cartes{display:grid;gap:12px;min-height:0}\n.gl-dispo-actus .gl-cartes{grid-template-columns:1.5fr 1fr 1fr;grid-template-rows:repeat(2,minmax(0,1fr))}\n.gl-dispo-actus .gl-carte:first-child{grid-row:span 2}\n.gl-dispo-actus .gl-carte:first-child .gl-carte-titre{font-size:clamp(22px,3.3vh,30px);-webkit-line-clamp:4}\n.gl-medias{display:flex;align-self:flex-start;gap:4px;padding:4px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}\n.gl-media{display:inline-flex;align-items:center;gap:8px;padding:5px 14px 5px 5px;border-radius:999px;font-weight:800;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.7);white-space:nowrap;transition:background .15s,color .15s}\n.gl-media i{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:var(--bg);color:var(--c)}\n.gl-media i svg{width:13px;height:13px}\n.gl-media:hover,.gl-media[aria-current=\"page\"]{background:#fff;color:var(--gl-marine)}\n.gl-media:focus-visible{outline:2px solid var(--gl-teal-c);outline-offset:2px}\n.gl-contenu.est-entree .gl-medias{animation:gl-apparait .45s var(--gl-ease) .06s backwards}\n.gl-carte--post{border-radius:16px}\n.gl-sujet{font-weight:800;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--v,#14A79E);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.gl-quand{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:11px;color:rgba(255,255,255,.55);white-space:nowrap}\n.gl-quand b{font-weight:800;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--gl-jaune)}\n.gl-faire{display:inline-flex;align-items:center;gap:7px;font-weight:800;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--gl-jaune)}\n.gl-faire svg{width:13px;height:13px;transition:transform .25s var(--gl-ease)}\n.gl-carte:hover .gl-faire svg{transform:translateX(3px)}\n.gl-dispo-skippers .gl-cartes{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr))}\n.gl-dispo-skippers .gl-carte::after{background:linear-gradient(180deg,rgba(14,17,29,.3) 0%,rgba(14,17,29,0) 18%),linear-gradient(20deg,rgba(14,17,29,.86) 0%,rgba(14,17,29,.5) 22%,rgba(14,17,29,0) 44%)}\n.gl-dispo-skippers .gl-carte-txt{text-shadow:0 1px 2px rgba(14,17,29,.5),0 0 14px rgba(14,17,29,.6)}\n.gl-dispo-village .gl-cartes{grid-template-columns:1.5fr 1fr 1fr;grid-template-rows:repeat(2,minmax(0,1fr))}\n.gl-dispo-village .gl-carte:first-child{grid-row:span 2}\n.gl-dispo-village .gl-carte:first-child .gl-carte-titre{font-size:clamp(30px,5vh,44px)}\n.gl-dispo-a-propos .gl-cartes{grid-template-columns:1.3fr 1fr 1fr;grid-template-rows:repeat(6,minmax(0,1fr));grid-auto-flow:column}\n.gl-dispo-a-propos .gl-carte{grid-row:span 3}\n.gl-dispo-a-propos .gl-carte--grande{grid-column:1;grid-row:1 / span 4}\n.gl-dispo-a-propos .gl-carte--grande~.gl-carte:last-child{grid-column:1;grid-row:5 / span 2}\n.gl-dispo-a-propos .gl-carte--grande .gl-carte-titre{font-size:clamp(22px,3.3vh,30px)}\n.gl-dispo-engagements .gl-cartes{grid-template-columns:repeat(4,minmax(0,1fr))}\n.gl-cartes--groupe{grid-template-rows:auto minmax(0,1fr);row-gap:8px}\n.gl-cartes--groupe>.gl-carte{grid-row:2}\n.gl-groupe-titre{grid-row:1;grid-column:var(--debut) / span var(--nb);display:flex;align-items:center;gap:12px;margin:0;font-weight:700;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--gl-teal-c);white-space:nowrap}\n.gl-groupe-titre::before,.gl-groupe-titre::after{content:'';flex:1;height:1.5px;background:rgba(93,191,192,.4)}\n.gl-large .gl-cartes--groupe .gl-carte-groupe{display:none}\n.gl-large .gl-carte--skipper{--sk-max:clamp(24px,3.6vh,32px)}\n.gl-large .gl-carte--skipper>.gl-photo{object-position:50% 18%}\n.gl-carte{position:relative;display:block;min-width:0;min-height:0;overflow:hidden;isolation:isolate;border-radius:18px 4px 18px 4px;background:var(--gl-panneau);color:#fff}\n.gl-carte>.gl-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .7s var(--gl-ease)}\na.gl-carte:hover>.gl-photo{transform:scale(1.05)}\n.gl-carte::after{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(14,17,29,.4) 0%,rgba(14,17,29,0) 26%,rgba(14,17,29,0) 40%,rgba(14,17,29,.72) 68%,rgba(14,17,29,.96) 100%)}\n.gl-carte:focus-visible{outline:3px solid var(--gl-jaune);outline-offset:2px}\n.gl-carte-txt{position:absolute;left:0;right:0;bottom:0;z-index:2;display:flex;flex-direction:column;gap:6px;padding:14px 14px 16px}\n.gl-carte-titre{font-family:var(--gl-titre);font-style:italic;font-weight:normal;font-size:19px;line-height:1.04;text-transform:uppercase;padding-right:.1em;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:break-word}\n.gl-carte-sous{font-size:12px;line-height:1.4;color:rgba(255,255,255,.74);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.gl-carte-groupe{font-weight:700;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--gl-teal-c)}\n.gl-dates-rub{display:inline-flex;align-items:center;gap:8px;margin:0;font-weight:700;font-size:12px;letter-spacing:.04em;color:#fff;white-space:nowrap}\n.gl-kicker-dates{display:inline-flex;align-items:center;gap:7px;margin-left:12px;padding-left:12px;border-left:1px solid rgba(255,255,255,.28);color:var(--gl-jaune);letter-spacing:.16em;vertical-align:1px}\n.gl-kicker-dates svg{width:13px;height:13px;flex:none}\n.gl-faq{display:inline-flex;align-items:center;gap:10px;height:42px;padding:0 16px 0 5px;border-radius:999px;background:rgba(255,255,255,.08);border:1.5px solid rgba(255,255,255,.2);font-weight:700;font-size:13px;color:#fff;white-space:nowrap;transition:background .15s,border-color .15s,color .15s}\n.gl-faq-point{display:inline-flex;align-items:center;justify-content:center;width:31px;height:31px;border-radius:50%;background:var(--gl-jaune);color:var(--gl-marine);font:italic 400 19px/1 var(--gl-titre);padding-right:1px}\n.gl-faq svg{width:15px;height:15px;flex:none;transition:transform .25s var(--gl-ease)}\n.gl-faq:hover{background:#fff;border-color:#fff;color:var(--gl-marine)}\n.gl-faq:hover svg{transform:translateX(3px)}\n.gl-faq:focus-visible{outline:2px solid var(--gl-teal-c);outline-offset:2px}\n.gl-dates-rub svg{width:16px;height:16px;flex:none;color:var(--gl-jaune)}\n.gl-meta{font-weight:700;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.62)}\n.gl-cat,.gl-etiquette{position:absolute;left:12px;top:12px;z-index:2;display:inline-flex;align-items:center;gap:6px;padding:6px 9px;border-radius:6px;background:var(--bg,#DCF2EF);color:var(--c,#0B6E6B);font-weight:800;font-size:10px;letter-spacing:.1em;text-transform:uppercase;line-height:1;white-space:nowrap}\n.gl-cat svg{width:12px;height:12px;flex:none}\n.gl-etiquette{background:var(--gl-jaune);color:var(--gl-marine)}\n.gl-ext{position:absolute;right:12px;top:12px;z-index:2;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:rgba(14,17,29,.8);color:#fff}\n.gl-ext svg{width:12px;height:12px}\n.gl-carte--skipper{border-radius:26px 3px 16px 3px;background:var(--cc,#1B2237)}\n.gl-carte--skipper>.gl-photo{object-position:50% 10%}\n.gl-carte--skipper::before{content:'';position:absolute;left:0;right:0;bottom:0;height:3px;z-index:3;background:var(--cc)}\n.gl-banniere{position:absolute;right:10px;top:0;z-index:2;height:78px;width:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}\n.gl-sk-prenom{display:flex;align-items:center;gap:6px;font-weight:700;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.78)}\n.gl-sk-prenom img{width:16px;height:16px;border-radius:50%;object-fit:cover}\n.gl-carte--skipper{container-type:inline-size}\n.gl-sk-nom{font-family:var(--gl-titre);font-style:italic;font-size:var(--sk-max,26px);font-size:min(var(--sk-max,26px),calc((100cqi - 30px) / (var(--len,8) * .74)));line-height:.94;text-transform:uppercase;white-space:nowrap;padding-right:.1em}\n.gl-sk-nom--deux{white-space:normal;line-height:.92}\n.gl-sk-bateau{font-weight:700;font-size:9.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--cc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.gl-carte--village .gl-carte-txt{bottom:46px;padding-bottom:10px}\n.gl-carte--village .gl-carte-titre{font-size:32px}\n.gl-bande-date{position:absolute;left:0;right:0;bottom:0;z-index:2;display:flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 12px;border-top:3px solid var(--cb,var(--gl-teal-c));background:rgba(14,17,29,.92);color:var(--cb,var(--gl-teal-c));font-weight:700;font-size:12.5px;text-align:center;line-height:1.15}\n.gl-bande-date svg{width:16px;height:16px;flex:none}\n.gl-carte--bientot{cursor:default}\n.gl-carte--bientot>.gl-photo{filter:grayscale(.8) brightness(.55)}\n.gl-carte--bientot .gl-carte-titre{color:rgba(255,255,255,.75)}\n.gl-tuile{position:absolute;inset:0;z-index:0;display:none;flex-direction:column;align-items:flex-start;gap:8px;padding:16px;overflow:hidden;background:linear-gradient(150deg,var(--t1,#006F7B) 0%,var(--t2,#1B2237) 72%);color:var(--tc,#fff)}\n.gl-tuile::before{content:'';position:absolute;right:-30px;top:-30px;width:170px;height:170px;background:repeating-conic-gradient(rgba(255,255,255,.13) 0 25%,rgba(255,255,255,0) 0 50%) 0 0/30px 30px;transform:rotate(-10deg);pointer-events:none}\n.gl-tuile svg{position:relative;width:34px;height:34px}\n.gl-tuile b{position:relative;font-family:var(--gl-titre);font-style:italic;font-weight:normal;font-size:62px;line-height:.9}\n.gl-tuile small{position:relative;font-weight:700;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase}\n.gl-tuile--picto{align-items:center;justify-content:center;padding-bottom:38%}\n.gl-tuile--picto svg{width:46px;height:46px}\n.gl-carte.sans-image .gl-tuile{display:flex}\n.gl-tuile--musique{align-items:center;justify-content:center;padding-bottom:36%;background:radial-gradient(70% 55% at 50% 38%,rgba(120,148,247,.26),rgba(120,148,247,0) 72%),linear-gradient(160deg,#1B2140 0%,#0E111D 78%)}\n.gl-tuile--musique::before{display:none}\n.gl-egal{position:relative;display:flex;align-items:center;gap:3px;height:44px}\n.gl-egal i{display:block;width:3px;height:calc(var(--h) * 1px);border-radius:2px;background:#7894F7;transform-origin:50% 50%;animation:gl-egal var(--d) ease-in-out infinite alternate}\n@keyframes gl-egal{from{transform:scaleY(.5)}to{transform:scaleY(1)}}\n.gl-leger .gl-egal i{animation:none}\n@media (prefers-reduced-motion:reduce){.gl-egal i{animation:none}}\n.gl-puces{display:flex;flex-wrap:wrap;gap:8px}\n.gl-puce a{display:inline-flex;align-items:center;padding:7px 14px;border-radius:999px;border:1.5px solid rgba(255,255,255,.28);font-weight:700;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:#fff;white-space:nowrap;transition:border-color .15s,background .15s,color .15s}\n.gl-puce a:hover{border-color:#fff;background:#fff;color:var(--gl-marine)}\n.gl-puce a[aria-current=\"page\"]{background:var(--gl-jaune);border-color:var(--gl-jaune);color:var(--gl-marine)}\n.gl-puce-in{display:inline-flex;align-items:center;gap:7px;padding:7px 14px;border-radius:999px;border:1.5px dashed rgba(255,255,255,.22);font-weight:700;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.55);white-space:nowrap}\n.gl-puce-in small{font-size:8.5px;letter-spacing:.12em;padding:2px 5px;border-radius:3px;background:var(--gl-jaune);color:var(--gl-marine)}\n.gl-puce-groupe{display:flex;align-items:center;gap:8px;padding:0 2px 0 6px;font-weight:700;font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--gl-teal-c);white-space:nowrap}\n.gl-puce-groupe::before{content:'';width:14px;height:1.5px;background:currentColor}\n.gl-puce-ext{display:inline-block;margin-left:6px;vertical-align:-1px}\n.gl-puce-ext svg{width:10px;height:10px}\n.gl-voir-img{display:none;align-items:center;gap:8px;height:34px;padding:0 12px;border:1.5px dashed rgba(255,255,255,.4);border-radius:8px 0 8px 0;font-weight:700;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#fff;white-space:nowrap}\n.gl-voir-img svg{width:15px;height:15px}\n.bd-chargees .gl-voir-img{display:none!important}\n.gl-plein{position:fixed;inset:0;z-index:2147483000;background:var(--gl-marine);color:#fff;opacity:0;visibility:hidden;transition:opacity .26s ease,visibility 0s linear .26s}\n.gl-plein.est-ouvert{opacity:1;visibility:visible;transition:opacity .26s ease}\n.gl-mer{position:absolute;inset:0;overflow:hidden;pointer-events:none;background:radial-gradient(95% 48% at 100% 0%,rgba(0,111,123,.45),rgba(0,111,123,0) 72%),radial-gradient(80% 40% at 0% 100%,rgba(93,191,192,.16),rgba(93,191,192,0) 70%)}\n.gl-mer .gl-damier{position:absolute;right:-190px;top:70px;width:560px;height:auto;opacity:.085;transform:rotate(-8deg)}\n.gl-houle{position:absolute;left:0;right:0;bottom:0;height:130px;transform:translateY(60px);transition:transform 1s var(--gl-ease)}\n.gl-plein.est-ouvert .gl-houle{transform:none}\n.gl-vague{position:absolute;left:0;bottom:0;width:calc(100% + 480px);background-repeat:repeat-x;background-position:0 0;background-size:480px 100%;will-change:transform;animation:gl-houle 26s linear infinite}\n.gl-v1{height:66px;opacity:.38;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='480' height='70' viewBox='0 0 480 70' preserveAspectRatio='none'><path d='M0 20C120 20 120 4 240 4S360 20 480 20V70H0Z' fill='%23006F7B'/></svg>\")}\n.gl-v2{bottom:16px;height:80px;opacity:.14;animation-duration:40s;animation-direction:reverse;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='480' height='70' viewBox='0 0 480 70' preserveAspectRatio='none'><path d='M0 20C120 20 120 4 240 4S360 20 480 20V70H0Z' fill='%235DBFC0'/></svg>\")}\n.gl-v3{bottom:-8px;height:52px;opacity:.07;animation-duration:17s;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='480' height='70' viewBox='0 0 480 70' preserveAspectRatio='none'><path d='M0 20C120 20 120 4 240 4S360 20 480 20V70H0Z' fill='white'/></svg>\")}\n@keyframes gl-houle{to{transform:translateX(-480px)}}\n.gl-defil{position:relative;z-index:1;display:flex;flex-direction:column;height:100%;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}\n.gl-p-tete{position:sticky;top:0;z-index:4;flex:none;display:flex;align-items:center;height:56px;padding-left:var(--gl-gout);background:#fff;overflow:hidden;box-shadow:0 1px 0 rgba(14,17,29,.08)}\n.gl-p-tete .gl-cc{margin-right:auto}\n.gl-p-corps{position:relative;z-index:1;flex:1 0 auto}\n.gl-scene-t{display:none}\n.gl-liste{padding:2px 16px 0}\n.gl-rub{position:relative;border-bottom:1px solid rgba(255,255,255,.1)}\n.gl-rub-h{margin:0}\n.gl-rub-btn{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:64px;padding:11px 0 9px;color:#fff}\n.gl-rub-lib{display:inline-block;font-family:var(--gl-titre);font-style:italic;font-size:clamp(26px,8.2vw,38px);line-height:1;text-transform:uppercase;white-space:normal;padding-right:.1em;transform-origin:0 0;transition:opacity .3s ease}\n.gl-insecable{white-space:nowrap}\n.gl-rub-lib--long{font-size:min(clamp(26px,8.2vw,38px),calc((100vw - 72px) / (var(--len) * .78)))}\n.gl-rub-num{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:7px;font-weight:700;font-size:11px;letter-spacing:.1em;color:var(--gl-teal-c);font-variant-numeric:tabular-nums}\n.gl-rub-num svg{width:12px;height:12px;transition:transform .35s var(--gl-ease)}\n.gl-rub-lien .gl-rub-num svg{width:15px;height:15px}\n.gl-rub-lien:hover .gl-rub-num svg{transform:translateX(3px)}\n.gl-rub.est-actif .gl-rub-num>span::before{content:'';display:inline-block;width:7px;height:7px;margin-right:6px;background:var(--gl-jaune);transform:skewX(-10deg)}\n.gl-liste.a-un-large .gl-rub:not(.est-large) .gl-rub-btn{min-height:44px;padding:7px 0 5px}\n.gl-liste.a-un-large .gl-rub:not(.est-large) .gl-rub-lib{font-size:clamp(20px,6.4vw,28px);opacity:.5}\n.gl-rub.est-large .gl-rub-lib{color:var(--gl-jaune);font-size:calc(clamp(26px,8.2vw,38px) * 1.08)}\n.gl-liste{container-type:inline-size}\n.gl-rub.est-large .gl-rub-lib--long{font-size:min(calc(clamp(26px,8.2vw,38px) * 1.08),calc((100cqi - 40px) / (var(--len) * .78)))}\n.gl-rub.est-large .gl-rub-num{color:var(--gl-jaune)}\n.gl-rub.est-large .gl-rub-num svg{transform:rotate(180deg)}\n.gl-rub-btn:hover .gl-rub-lib{opacity:1}\n.gl-flip .gl-rub,.gl-flip .gl-fin{transition:transform .5s var(--gl-ease)}\n.gl-flip .gl-rub-lib{transition:transform .5s var(--gl-ease),opacity .3s ease}\n.gl-plein.est-entree .gl-rub{animation:gl-monte .62s var(--gl-ease) backwards;animation-delay:calc(110ms + var(--i,0) * 55ms)}\n.gl-plein.est-entree .gl-rub-num{animation:gl-glisse-g .5s var(--gl-ease) backwards;animation-delay:calc(260ms + var(--i,0) * 55ms)}\n.gl-plein.est-entree .gl-fin{animation:gl-monte .6s var(--gl-ease) .5s backwards}\n.gl-plein.est-entree .gl-p-recherche{animation:gl-apparait .45s var(--gl-ease) .1s backwards}\n.gl-plein.est-entree .gl-p-tete{animation:gl-apparait .4s var(--gl-ease) .06s backwards}\n@keyframes gl-monte{from{opacity:0;transform:translateY(40px)}}\n@keyframes gl-glisse-g{from{opacity:0;transform:translateX(14px)}}\n.gl-region{padding:2px 0 20px}\n.gl-region[hidden]{display:none}\n.gl-region-tete{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:10px 14px;padding-bottom:12px}\n.gl-region-tete>div:first-child{min-width:0}\n.gl-region .gl-kicker{display:none}\n.gl-region .gl-lead{font-size:13px;max-width:36ch}\n.gl-region .gl-dates-rub{margin-top:8px;font-size:11.5px}\n.gl-region .gl-faq{height:36px;font-size:12px}\n.gl-region .gl-faq-point{width:26px;height:26px;font-size:16px}\n.gl-region-actions{display:flex;flex-direction:column;align-items:flex-end;gap:8px;flex:none}\n.gl-tout--region{display:flex;justify-content:space-between;width:100%;height:48px;margin:0 0 16px;padding:0 16px 0 18px;font-size:14px;background:rgba(255,255,255,.04)}\n.gl-tout--region:active{background:rgba(255,255,255,.14)}\n.gl-rail{display:flex;gap:12px;margin:0 -16px;padding:4px 16px 10px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scroll-padding-inline:16px;scrollbar-width:none}\n.gl-rail::-webkit-scrollbar{display:none}\n.gl-rail>.gl-carte{flex:none;width:248px;height:300px;scroll-snap-align:start}\n.gl-rail>.gl-carte--skipper{width:196px;height:262px}\n.gl-rail>.gl-carte--village{width:min(300px,78vw);height:300px}\n.gl-lignes{display:grid;gap:8px;margin:2px 0 6px}\n.gl-lignes-groupe{grid-column:1 / -1;display:flex;align-items:center;gap:10px;margin:10px 0 2px;font-weight:700;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--gl-teal-c)}\n.gl-lignes-groupe::after{content:'';flex:1;height:1px;background:rgba(93,191,192,.35)}\n.gl-ligne{display:flex;align-items:center;gap:14px;min-height:72px;padding:8px 14px 8px 8px;border-radius:14px 4px 14px 4px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#fff;transition:border-color .15s,background .15s}\na.gl-ligne:hover,a.gl-ligne:focus-visible{border-color:var(--gl-teal-c);background:rgba(255,255,255,.09)}\n.gl-ligne-vign{position:relative;flex:none;width:56px;height:56px;overflow:hidden;border-radius:10px 3px 10px 3px;background:var(--gl-panneau)}\n.gl-ligne-vign .gl-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.gl-ligne-vign .gl-tuile{padding:0;align-items:center;justify-content:center}\n.gl-ligne-vign .gl-tuile::before{width:70px;height:70px;right:-26px;top:-26px;background-size:14px 14px}\n.gl-ligne-vign .gl-tuile svg{width:24px;height:24px}\n.gl-ligne-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}\n.gl-ligne-titre{font-family:var(--gl-titre);font-style:italic;font-size:17px;line-height:1.05;text-transform:uppercase;padding-right:.1em}\n.gl-ligne-sous{font-size:11.5px;line-height:1.35;color:rgba(255,255,255,.66);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.gl-ligne-go{flex:none;width:16px;height:16px;color:var(--gl-teal-c)}\n.gl-ligne-go svg{width:16px;height:16px}\na.gl-ligne:hover .gl-ligne-go{color:var(--gl-jaune)}\n.gl-ligne--bientot>.gl-ligne-vign,.gl-ligne--bientot>.gl-ligne-txt{opacity:.62}\n.gl-ligne--bientot .gl-ligne-vign{filter:grayscale(.8)}\n.gl-ligne-bientot{flex:none;padding:3px 7px;border-radius:4px;background:var(--gl-jaune);color:var(--gl-marine);font-weight:700;font-size:9px;letter-spacing:.12em;text-transform:uppercase}\n.gl-ligne.sans-image .gl-tuile,.gl-leger .gl-ligne .gl-tuile{display:flex}\n.gl-leger .gl-ligne-vign .gl-photo:not(.est-bd){display:none}\n.gl-region.est-entree .gl-ligne{animation:gl-monte-p .5s var(--gl-ease) backwards}\n.gl-region.est-entree li:nth-child(2) .gl-ligne{animation-delay:.05s}\n.gl-region.est-entree li:nth-child(3) .gl-ligne{animation-delay:.1s}\n.gl-region.est-entree li:nth-child(4) .gl-ligne{animation-delay:.15s}\n.gl-region.est-entree li:nth-child(n+5) .gl-ligne{animation-delay:.2s}\n@keyframes gl-monte-p{from{opacity:0;transform:translateY(12px)}}\n.gl-rail::after{content:'';flex:none;width:4px}\n.gl-jauge{position:relative;height:2px;margin:4px 0 14px;background:rgba(255,255,255,.14);overflow:hidden}\n.gl-jauge i{position:absolute;left:0;top:0;height:100%;width:30%;background:var(--gl-jaune);will-change:transform}\n.gl-region .gl-puces{gap:8px}\n.gl-region .gl-note{margin-top:12px}\n.gl-region.est-entree .gl-region-tete{animation:gl-apparait .45s var(--gl-ease) .08s backwards}\n.gl-region.est-entree .gl-carte{animation:gl-glisse .62s var(--gl-ease) backwards;animation-delay:calc(140ms + var(--k,0) * 60ms)}\n.gl-region.est-entree .gl-puces,.gl-region.est-entree .gl-jauge{animation:gl-apparait .45s var(--gl-ease) .3s backwards}\n@keyframes gl-glisse{from{opacity:0;transform:translateX(48px)}}\n.gl-fin{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1fr);gap:18px;padding:30px 16px 34px}\n.gl-services-p{display:grid;gap:8px}\n.gl-service{display:flex;align-items:center;gap:14px;min-height:58px;padding:7px 14px 7px 7px;border:1px solid rgba(255,255,255,.14);border-radius:14px 3px 14px 3px;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase}\n.gl-service:hover{border-color:rgba(255,255,255,.5)}\n.gl-service-ico{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:10px 2px 10px 2px;background:#fff;color:var(--gl-teal)}\n.gl-service-ico img{width:38px;height:38px;object-fit:contain}\n.gl-service-ico svg{width:22px;height:22px}\n.gl-service>svg{width:14px;height:14px;margin-left:auto;flex:none;opacity:.7}\n.gl-reseaux-p{display:flex;flex-wrap:wrap;gap:8px}\n.gl-reseaux-p a{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.18)}\n.gl-reseaux-p a:hover{border-color:#fff}\n.gl-reseaux-p img{width:20px;height:20px}\n.gl-partenaires-bloc{position:relative;margin-top:22px;padding-top:40px}\n.gl-partenaires-p{display:flex;align-items:center;justify-content:center;gap:clamp(14px,5vw,24px);height:100px;padding:0 60px 0 18px;background:#fff;border-radius:18px 4px 18px 4px}\n.gl-partenaires-p a{display:grid;place-items:center;flex:none;height:100px}\n.gl-partenaires-p img{height:clamp(52px,16vw,64px);width:auto;max-width:72px;object-fit:contain}\n.gl-partenaires-p a:last-child img{height:clamp(42px,13vw,52px)}\n.gl-tymal-p{position:absolute;right:-6px;top:0;z-index:2;width:72px;height:72px;transform:rotate(6deg)}\n.gl-tymal-p img{width:72px;height:72px;object-fit:contain}\n.gl-langues--fin{margin:0;gap:8px}\n.gl-langues--fin a{height:46px;padding:0 18px;border:1.5px solid rgba(255,255,255,.28)}\n.gl-langues--fin a[aria-current=\"true\"]{border-color:var(--gl-panneau)}\n.gl-p-recherche{position:relative;z-index:2;flex:none;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:10px;padding:22px 16px 14px}\n.gl-champ{grid-column:1;position:relative;display:flex;align-items:center;gap:10px;height:48px;padding:0 6px 0 14px;border-radius:14px 5px 14px 5px;background:#fff;border:1px solid #fff;box-shadow:0 8px 24px rgba(7,16,34,.3);color:#0A1A35;transition:background .18s,box-shadow .18s}\n.gl-champ>svg{flex:none;width:18px;height:18px;color:#00676E}\n.gl-champ input{flex:1;min-width:0;height:100%;margin:0;padding:0;background:none;border:0;outline:0;color:#0A1A35;font:500 16px var(--gl-texte);text-overflow:ellipsis}\n.gl-champ input::placeholder{color:#5B6A80;font-size:13px}\n.gl-champ input:focus-visible,.gl-pal-champ input:focus-visible{outline:none}\n.gl-effacer{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:50%;color:inherit}\n.gl-effacer svg{width:14px;height:14px}\n.gl-effacer[hidden]{display:none}\n.gl-annuler{grid-column:2;display:none;align-self:center;padding:0 2px;font-weight:700;font-size:12px;letter-spacing:.06em;color:#fff}\n.gl-indice{grid-column:1 / -1;margin:8px 2px 0;font-size:11px;color:rgba(255,255,255,.62)}\n.gl-indice:empty{display:none}\n.gl-acces{grid-column:1 / -1;display:flex;gap:10px;margin-top:10px;padding:0 4px}\n.gl-acces-lien{flex:1;display:flex;align-items:center;justify-content:center;gap:10px;height:48px;border-radius:12px 3px 12px 3px;border:0;background:linear-gradient(115deg,#5DBFC0 0%,#1F8F92 52%,#006F7B 100%);box-shadow:0 10px 24px rgba(0,111,123,.38),inset 0 1px 0 rgba(255,255,255,.22);font-weight:800;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#fff;white-space:nowrap;transition:transform .2s var(--gl-ease),filter .2s}\n.gl-acces-lien svg{width:18px;height:18px;color:var(--gl-jaune)}\n.gl-acces-lien:hover{filter:brightness(1.07);transform:translateY(-1px)}\n.gl-acces-billet{position:relative;align-items:stretch;justify-content:flex-start;gap:0;height:62px;padding:0;border-radius:14px 4px 14px 4px;background:#1B2237;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12),0 12px 26px rgba(0,0,0,.35);letter-spacing:0;text-transform:none;overflow:hidden}\n.gl-acces-billet::before,.gl-acces-billet::after{content:'';position:absolute;left:69px;z-index:2;width:14px;height:14px;border-radius:50%;background:#101626}\n.gl-acces-billet::before{top:-7px}\n.gl-acces-billet::after{bottom:-7px}\n.gl-billet-talon{position:relative;flex:none;width:76px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:linear-gradient(160deg,var(--gl-jaune),#F5BE41);color:var(--gl-marine)}\n.gl-billet-talon::after{content:'';position:absolute;right:-1px;top:6px;bottom:6px;border-right:2px dashed rgba(14,17,29,.35)}\n.gl-acces-billet .gl-billet-talon svg{width:20px;height:20px;color:var(--gl-marine)}\n.gl-billet-talon b{font:italic 400 14px/1 var(--gl-titre);letter-spacing:.02em}\n.gl-billet-corps{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:3px;padding:0 12px 0 18px;text-align:left}\n.gl-billet-corps b{font:italic 400 19px/1 var(--gl-titre);text-transform:uppercase;letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.gl-billet-corps small{font-weight:600;font-size:11.5px;color:#8FD3D4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.gl-billet-fl{flex:none;display:flex;align-items:center;padding-right:16px;color:var(--gl-jaune)}\n.gl-acces-billet .gl-billet-fl svg{width:18px;height:18px;color:var(--gl-jaune);transition:transform .25s var(--gl-ease)}\n.gl-acces-billet:hover{filter:none;transform:translateY(-1px)}\n.gl-acces-billet:hover .gl-billet-fl svg{transform:translateX(3px)}\n.gl-acces-lien.gl-acces-billet[aria-current=\"page\"]{background:#1B2237;border-color:transparent;color:#fff;box-shadow:inset 0 0 0 1.5px var(--gl-jaune),0 12px 26px rgba(0,0,0,.35)}\n.gl-acces-lien--carte{background:linear-gradient(115deg,#FCF150 0%,#F5BE41 100%);box-shadow:0 10px 24px rgba(245,190,65,.3),inset 0 1px 0 rgba(255,255,255,.4);color:var(--gl-marine)}\n.gl-acces-lien--carte svg{color:var(--gl-marine)}\n.gl-acces-lien[aria-current=\"page\"]{background:var(--gl-jaune);border-color:var(--gl-jaune);color:var(--gl-marine)}\n.gl-acces-lien[aria-current=\"page\"] svg{color:var(--gl-marine)}\n.gl-acces-lien.gl-acces-billet[aria-current=\"page\"] .gl-billet-fl svg{color:var(--gl-jaune)}\n@media (max-width:750px){\n.gl-acces{flex-direction:column;gap:8px}\n.gl-acces-lien{flex:none;width:100%}\n.gl-acces-billet{height:56px}\n}\n.gl-p-res{display:none}\n.gl-plein.en-recherche .gl-p-recherche{background:linear-gradient(118deg,#0A1A35 0%,#123A5C 62%,#0E4B52 100%);padding-bottom:16px}\n.gl-plein.en-recherche .gl-p-recherche::after{content:'';position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,#FCF150,#72b9f1,#5DBFC0)}\n.gl-plein.en-recherche .gl-champ{height:54px;background:#fff;border-color:#fff;color:#0A1A35;box-shadow:0 10px 30px rgba(7,16,34,.35)}\n.gl-plein.en-recherche .gl-champ:focus-within{box-shadow:0 10px 30px rgba(7,16,34,.35),0 0 0 4px rgba(252,241,80,.35)}\n.gl-plein.en-recherche .gl-champ>svg{color:#00676E}\n.gl-plein.en-recherche .gl-champ input{color:#0A1A35;font-weight:500}\n.gl-plein.en-recherche .gl-champ input::placeholder{color:#8593A9}\n.gl-plein.en-recherche .gl-annuler{display:block}\n.gl-plein.en-recherche .gl-acces,.gl-plein.en-recherche .gl-p-corps{display:none}\n.gl-plein.en-recherche .gl-p-res{position:relative;z-index:1;display:block;flex:1 0 auto;padding:4px 14px calc(26px + env(safe-area-inset-bottom,0px));background:#F2F6F9;color:#0A1A35}\n.gl-plein.en-recherche .gl-mer{display:none}\n.gl-palette,.gl-plein{--rn-bg:#F2F6F9;--rn-ink:#0A1A35;--rn-ink-2:#45536E;--rn-ink-3:#8593A9;--rn-teal:#5DBFC0;--rn-teal-deep:#00676E;--rn-navy-1:#0A1A35;--rn-navy-2:#123A5C;--rn-navy-3:#0E4B52;--rn-amber:#FCF150;--rn-line:#E1E6EE;\n--rn-shadow:0 1px 2px rgba(10,26,53,.04),0 5px 18px rgba(10,26,53,.07)}\n.gl-sg-groupe+.gl-sg-groupe{margin-top:2px}\n.gl-sg-label{display:flex;align-items:center;gap:9px;margin:0;padding:20px 2px 10px;font-weight:700;font-size:10.5px;letter-spacing:.15em;text-transform:uppercase;color:var(--rn-ink-3)}\n.gl-sg-tuile{flex:none;display:grid;place-items:center;width:22px;height:22px;border-radius:7px 2px 7px 2px;background:var(--rn-navy-1);color:var(--rn-amber)}\n.gl-sg-tuile svg{width:11px;height:11px}\n.gl-sg-label b{display:grid;place-items:center;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:rgba(10,26,53,.07);font-size:10px;letter-spacing:.02em;color:var(--rn-ink-2)}\n.gl-sg-label::after{content:'';flex:1;height:1px;background:var(--rn-line)}\n.gl-sg{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 8px;padding:11px 14px;border-radius:12px 4px 12px 4px;background:#fff;border:1px solid var(--rn-line);box-shadow:0 1px 2px rgba(10,26,53,.04);font-weight:700;font-size:14px;color:var(--rn-ink);cursor:pointer;transition:border-color .14s,box-shadow .14s,transform .14s}\n.gl-sg::after{content:'';flex:none;width:8px;height:8px;margin:0 2px 0 4px;border-top:2px solid var(--rn-teal-deep);border-right:2px solid var(--rn-teal-deep);transform:rotate(45deg);opacity:0;transition:opacity .13s}\n.gl-sg:hover,.gl-sg[aria-selected=\"true\"]{border-color:var(--rn-teal);box-shadow:var(--rn-shadow);transform:translateY(-1px)}\n.gl-sg:hover::after,.gl-sg[aria-selected=\"true\"]::after{opacity:1}\n.gl-sg:focus-visible{outline:2px solid var(--rn-teal-deep);outline-offset:2px}\n.gl-sg[aria-disabled=\"true\"]{opacity:.6;cursor:default}\n.gl-sg[aria-disabled=\"true\"]:hover,.gl-sg[aria-disabled=\"true\"][aria-selected=\"true\"]{transform:none;box-shadow:0 1px 2px rgba(10,26,53,.04)}\n.gl-sg-ava{position:relative;flex:none;display:grid;place-items:center;width:52px;height:52px;overflow:hidden;border-radius:10px 3px 10px 3px;background:#DCF2EF;color:#0B6E6B;box-shadow:inset 0 0 0 1px rgba(10,26,53,.06)}\n.gl-sg-ava img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.gl-sg-ava svg{width:20px;height:20px}\n.gl-sg--skipper .gl-sg-ava{border-radius:50%;box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--rn-line)}\n.gl-sg--skipper:hover .gl-sg-ava,.gl-sg--skipper[aria-selected=\"true\"] .gl-sg-ava{box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--rn-teal)}\n.gl-sg-ini{position:absolute;inset:0;display:grid;place-items:center}\n.gl-sg-ini b{font-family:var(--gl-titre);font-style:italic;font-weight:normal;font-size:18px;line-height:1;color:var(--rn-navy-1)}\n.gl-sg-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}\n.gl-sg-titre{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35}\n.gl-sg-titre mark{padding:0 1px;border-radius:2px;background:rgba(252,241,80,.6);color:inherit}\n.gl-sg-meta{display:flex;align-items:center;gap:6px;font-size:11px;letter-spacing:.03em;color:var(--rn-ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.gl-sg-point{flex:none;width:8px;height:8px;border-radius:50%}\n.gl-sg-ext svg{width:11px;height:11px}\n.gl-sg-grille{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:10px}\n.gl-sg-groupe--focus{margin-bottom:6px}\n.gl-sg-focus{position:relative;display:flex;align-items:stretch;gap:18px;width:100%;padding:12px 18px 12px 12px;border-radius:16px 5px 16px 5px;background:#fff;border:1px solid var(--rn-line);box-shadow:0 1px 2px rgba(10,26,53,.04);color:var(--rn-ink);cursor:pointer;overflow:hidden;transition:border-color .14s,box-shadow .14s,transform .14s}\n.gl-sg-focus::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--sk,#5DBFC0)}\n.gl-sg-focus:hover,.gl-sg-focus[aria-selected=\"true\"]{border-color:var(--rn-teal);box-shadow:var(--rn-shadow);transform:translateY(-1px)}\n.gl-sg-focus-img{position:relative;flex:none;width:88px;height:110px;overflow:hidden;border-radius:12px 4px 12px 4px;background:#DCF2EF}\n.gl-sg-focus-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 18%}\n.gl-sg-focus-img .gl-sg-ini b{font-size:26px;color:#fff}\n.gl-sg-focus-txt{display:flex;flex-direction:column;justify-content:center;gap:4px;min-width:0}\n.gl-sg-focus-txt small{display:flex;align-items:center;gap:7px;font-weight:700;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--rn-ink-3)}\n.gl-sg-focus-txt b{font:italic normal 26px/1.02 var(--gl-titre);text-transform:uppercase;color:var(--rn-ink)}\n.gl-sg-focus-bateau{font-weight:700;font-size:12.5px;letter-spacing:.04em;color:var(--rn-ink-2)}\n.gl-sg-focus-pied{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;margin-top:6px}\n.gl-sg-focus-cta{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--rn-teal-deep)}\n.gl-sg-focus-cta svg{width:14px;height:14px;transition:transform .2s var(--gl-ease)}\n.gl-sg-focus:hover .gl-sg-focus-cta svg{transform:translateX(3px)}\n.gl-sg-focus-n{padding:3px 9px;border-radius:999px;background:#EEF3F7;font-weight:700;font-size:11px;color:var(--rn-ink-2)}\n.gl-sg-vide{padding:28px 12px 4px;text-align:center}\n.gl-sg-vide p{font-weight:700;font-size:13.5px;color:var(--rn-ink-2)}\n.gl-sg-vide small{display:block;margin-top:6px;font-size:12px;color:var(--rn-ink-3)}\n.gl-sg-essais,.gl-sg-themes{display:flex;flex-wrap:wrap;gap:10px;padding:2px 2px 6px}\n.gl-sg-essai,.gl-sg-theme{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 15px;border-radius:11px 4px 11px 4px;border:1px solid var(--rn-line);background:#fff;box-shadow:0 1px 2px rgba(10,26,53,.05);font-weight:700;font-size:12.5px;color:var(--rn-ink-2);white-space:nowrap;cursor:pointer;transition:border-color .15s,color .15s,background .15s,transform .12s,box-shadow .15s}\n.gl-sg-essai-ico{display:grid;color:var(--rn-teal-deep)}\n.gl-sg-essai-ico svg{width:14px;height:14px}\n.gl-sg-theme b{display:grid;place-items:center;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:rgba(10,26,53,.07);font-size:10px;color:var(--rn-ink-2);transition:background .15s,color .15s}\n.gl-sg-essai:hover,.gl-sg-essai[aria-selected=\"true\"],.gl-sg-theme:hover,.gl-sg-theme[aria-selected=\"true\"]{border-color:var(--rn-teal-deep);color:var(--rn-teal-deep);background:#EAF6F4;transform:translateY(-1px);box-shadow:var(--rn-shadow)}\n.gl-sg-theme:hover b,.gl-sg-theme[aria-selected=\"true\"] b{background:var(--rn-teal-deep);color:#fff}\n.gl-sg-essai:focus-visible,.gl-sg-theme:focus-visible{outline:2px solid var(--rn-teal-deep);outline-offset:2px}\n.gl-pg{--pc:#0B6E6B;position:relative;display:flex;align-items:center;gap:14px;width:100%;margin:0 0 8px;padding:12px 16px 12px 16px;border-radius:14px 4px 14px 4px;background:linear-gradient(100deg,color-mix(in srgb,var(--pc) 9%,#fff) 0%,#fff 55%);border:1px solid color-mix(in srgb,var(--pc) 30%,var(--rn-line));box-shadow:0 1px 2px rgba(10,26,53,.04);color:var(--rn-ink);text-decoration:none;cursor:pointer;overflow:hidden;transition:border-color .15s,box-shadow .15s,transform .15s}\n.gl-pg::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--pc)}\n.gl-pg::after{content:'';flex:none;width:8px;height:8px;margin:0 2px 0 4px;border-top:2px solid var(--rn-teal-deep);border-right:2px solid var(--rn-teal-deep);transform:rotate(45deg);opacity:.35;transition:opacity .15s,transform .15s}\n.gl-pg:hover,.gl-pg[aria-selected=\"true\"]{border-color:var(--pc);box-shadow:var(--rn-shadow);transform:translateY(-1px)}\n.gl-pg:hover::after,.gl-pg[aria-selected=\"true\"]::after{opacity:1;transform:translateX(2px) rotate(45deg)}\n.gl-pg:focus-visible{outline:2px solid var(--rn-teal-deep);outline-offset:2px}\n.gl-pg[aria-disabled=\"true\"]{opacity:.6;cursor:default}\n.gl-pg[aria-disabled=\"true\"]:hover{transform:none;box-shadow:0 1px 2px rgba(10,26,53,.04)}\n.gl-pg-ico{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:12px 3px 12px 3px;background:color-mix(in srgb,var(--pc) 20%,#fff);color:var(--rn-navy-1);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--pc) 35%,transparent)}\n.gl-pg-ico svg{width:21px;height:21px}\n.gl-pg-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}\n.gl-pg-kick{display:flex;align-items:center;gap:7px;font-weight:700;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--rn-ink-3)}\n.gl-pg-kick i{flex:none;width:7px;height:7px;border-radius:2px;background:var(--pc)}\n.gl-pg-kick .gl-sg-ext{display:grid}\n.gl-pg-titre{font-weight:800;font-size:15.5px;line-height:1.25;color:var(--rn-ink)}\n.gl-pg-titre mark{padding:0 1px;border-radius:2px;background:rgba(252,241,80,.6);color:inherit}\n.gl-pg-desc{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;font-size:12px;line-height:1.4;color:var(--rn-ink-3)}\n.gl-pg--hub{align-items:stretch;gap:18px;padding:12px 18px 12px 12px;border-radius:16px 5px 16px 5px;margin-bottom:10px}\n.gl-pg-img{position:relative;flex:none;width:118px;height:88px;overflow:hidden;border-radius:12px 4px 12px 4px;background:var(--rn-navy-1)}\n.gl-pg-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.gl-pg-mosaique{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:2px;background:var(--rn-navy-1)}\n.gl-pg-mosaique img{position:static;width:100%;height:100%;object-fit:cover;object-position:50% 20%}\n.gl-pg-img::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,17,29,0) 40%,rgba(14,17,29,.55))}\n.gl-pg-img-ico{position:absolute;left:8px;bottom:7px;z-index:1;display:grid;place-items:center;width:26px;height:26px;border-radius:8px 2px 8px 2px;background:var(--pc);color:#fff}\n.gl-pg-img-ico svg{width:14px;height:14px}\n.gl-pg--hub .gl-pg-txt{justify-content:center;gap:5px}\n.gl-pg-grand{font:italic normal 24px/1.02 var(--gl-titre);text-transform:uppercase;color:var(--rn-ink)}\n.gl-pg-pied{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;margin-top:3px}\n.gl-pg-n{padding:3px 9px;border-radius:999px;background:#EEF3F7;font-weight:700;font-size:11px;color:var(--rn-ink-2)}\n.gl-pg-cta{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--rn-teal-deep)}\n.gl-pg-cta svg{width:14px;height:14px;transition:transform .2s var(--gl-ease)}\n.gl-pg--hub::after{align-self:center}\n.gl-pg--hub:hover .gl-pg-cta svg,.gl-pg--hub[aria-selected=\"true\"] .gl-pg-cta svg{transform:translateX(3px)}\n.gl-sg-plus{display:flex;align-items:center;gap:10px;width:100%;margin:2px 0 6px;padding:11px 16px;border-radius:12px 4px 12px 4px;border:1px dashed color-mix(in srgb,var(--rn-teal-deep) 45%,var(--rn-line));background:rgba(234,246,244,.55);color:var(--rn-teal-deep);font-weight:700;font-size:12.5px;letter-spacing:.02em;text-decoration:none;transition:background .15s,border-color .15s}\n.gl-sg-plus span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.gl-sg-plus b{display:grid;place-items:center;min-width:22px;height:20px;padding:0 7px;border-radius:10px;background:var(--rn-teal-deep);color:#fff;font-size:10.5px}\n.gl-sg-plus svg{flex:none;width:15px;height:15px;transition:transform .2s var(--gl-ease)}\n.gl-sg-plus:hover,.gl-sg-plus[aria-selected=\"true\"]{background:#EAF6F4;border-style:solid;border-color:var(--rn-teal-deep)}\n.gl-sg-plus:hover svg,.gl-sg-plus[aria-selected=\"true\"] svg{transform:translateX(3px)}\n.gl-sg-plus:focus-visible{outline:2px solid var(--rn-teal-deep);outline-offset:2px}\n.gl-palette{position:fixed;inset:0;z-index:2147483100;display:flex;align-items:flex-start;justify-content:center;padding:max(7vh,22px) 24px 24px;background:linear-gradient(160deg,rgba(7,16,34,.55),rgba(11,110,107,.3));-webkit-backdrop-filter:blur(7px) saturate(1.08);backdrop-filter:blur(7px) saturate(1.08);animation:gl-fondu .2s ease-out}\n.gl-palette[hidden]{display:none}\n@keyframes gl-fondu{from{opacity:0}}\n.gl-pal-boite{position:relative;display:flex;flex-direction:column;width:min(1120px,92vw);max-height:min(86vh,800px);overflow:hidden;border-radius:20px 6px 20px 6px;background:var(--rn-bg);color:var(--rn-ink);box-shadow:0 34px 90px rgba(7,16,34,.4),0 8px 28px rgba(7,16,34,.2);animation:gl-pal .3s cubic-bezier(.22,1,.36,1) both}\n@keyframes gl-pal{from{opacity:0;transform:translateY(-16px) scale(.985)}}\n.gl-pal-tete{position:relative;flex:none;padding:18px 22px 20px;background:linear-gradient(118deg,var(--rn-navy-1) 0%,var(--rn-navy-2) 62%,var(--rn-navy-3) 100%)}\n.gl-pal-tete::after{content:'';position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,var(--rn-amber),#72b9f1,var(--rn-teal))}\n.gl-pal-kick{display:flex;align-items:center;gap:10px;min-height:38px;margin:0 0 14px;padding-right:56px;font-weight:700;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#fff}\n.gl-flamme{flex:none;width:auto;height:20px}\n.gl-pal-x{position:absolute;top:14px;right:16px;display:grid;place-items:center;width:38px;height:38px;border-radius:12px 4px 12px 4px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);color:#fff;transition:background .15s,border-color .15s,color .15s,transform .18s}\n.gl-pal-x:hover{background:var(--rn-amber);border-color:var(--rn-amber);color:var(--rn-navy-1);transform:rotate(90deg)}\n.gl-pal-x svg{width:15px;height:15px}\n.gl-pal-champ{display:flex;align-items:center;gap:13px;height:58px;padding:0 10px 0 20px;border-radius:14px 5px 14px 5px;background:#fff;box-shadow:0 10px 30px rgba(7,16,34,.35);transition:box-shadow .18s}\n.gl-pal-champ:focus-within{box-shadow:0 10px 30px rgba(7,16,34,.35),0 0 0 4px rgba(252,241,80,.35)}\n.gl-pal-champ>svg{flex:none;width:20px;height:20px;color:var(--rn-teal-deep)}\n.gl-pal-champ input{flex:1;min-width:0;height:100%;margin:0;padding:0;background:transparent;border:0;outline:0;box-shadow:none;-webkit-appearance:none;appearance:none;font:400 16.5px var(--gl-texte);color:var(--rn-ink)}\n.gl-pal-champ input::placeholder{color:var(--rn-ink-3)}\n.gl-pal-effacer{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:9px;color:var(--rn-ink-2)}\n.gl-pal-effacer:hover{background:rgba(10,26,53,.06)}\n.gl-pal-effacer svg{width:14px;height:14px}\n.gl-pal-effacer[hidden]{display:none}\n.gl-pal-corps{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);flex:1 1 auto;min-height:0;height:min(560px,calc(86vh - 192px))}\n.gl-pal-gauche{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 18px 18px 22px;scrollbar-width:thin;scrollbar-color:var(--rn-teal) transparent}\n.gl-pal-droite{display:flex;flex-direction:column;min-height:0;padding:0 22px 18px 10px}\n.gl-tuiles-pal{flex:1;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:minmax(0,1.45fr) minmax(0,1fr) minmax(0,1fr);gap:10px}\n.gl-tp{position:relative;display:block;min-height:0;overflow:hidden;isolation:isolate;border-radius:16px 4px 16px 4px;background:var(--t1,#006F7B);color:#fff;text-align:left;box-shadow:var(--rn-shadow);cursor:pointer;transition:transform .2s var(--gl-ease),box-shadow .2s}\n.gl-tp-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s var(--gl-ease)}\n.gl-tp::after{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(10,26,53,.25) 0%,rgba(10,26,53,0) 32%,rgba(10,26,53,.1) 48%,rgba(10,26,53,.86) 100%)}\n.gl-tp:hover,.gl-tp:focus-visible{transform:translateY(-2px);box-shadow:0 3px 6px rgba(10,26,53,.07),0 14px 34px rgba(10,26,53,.2)}\n.gl-tp:hover .gl-tp-img{transform:scale(1.05)}\n.gl-tp-mosaique{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:2px;background:#0A1A35}\n.gl-tp-mosaique img{display:block;width:100%;height:100%;min-height:0;object-fit:cover;object-position:50% 20%}\n.gl-tp:focus-visible{outline:3px solid var(--rn-amber);outline-offset:2px}\n.gl-tp-fond{position:absolute;inset:0;display:none;align-items:center;justify-content:flex-end;padding-right:16px;background:linear-gradient(150deg,var(--t1,#006F7B) 0%,#0A1A35 85%);color:rgba(255,255,255,.26)}\n.gl-tp-fond::before{content:'';position:absolute;right:-24px;top:-24px;width:120px;height:120px;background:repeating-conic-gradient(rgba(255,255,255,.12) 0 25%,rgba(255,255,255,0) 0 50%) 0 0/24px 24px;transform:rotate(-10deg)}\n.gl-tp-fond svg{position:relative;width:46px;height:46px}\n.gl-tp.sans-image .gl-tp-fond{display:flex}\n.gl-tp-num{position:absolute;left:12px;top:10px;z-index:2;font-weight:700;font-size:10px;letter-spacing:.14em;color:rgba(255,255,255,.8)}\n.gl-tp-txt{position:absolute;left:0;right:0;bottom:0;z-index:2;display:flex;flex-direction:column;gap:4px;padding:10px 13px 12px}\n.gl-tp-titre{font-family:var(--gl-titre);font-style:italic;font-size:18px;line-height:1;text-transform:uppercase;padding-right:.1em}\n.gl-tp--grand{container-type:inline-size}\n.gl-tp--grand .gl-tp-titre{font-size:min(22px,calc((100cqi - 26px) / (var(--len,10) * .72)))}\n.gl-tp-sous{font-weight:700;font-size:11px;line-height:1.3;color:var(--rn-amber)}\n.gl-pal-pied{flex:none;display:flex;align-items:center;gap:18px;padding:12px 22px;border-top:1px solid var(--rn-line);background:#fff;font-weight:700;font-size:11px;color:var(--rn-ink-3)}\n.gl-pal-pied>span{display:inline-flex;align-items:center}\n.gl-palette .gl-pal-pied kbd{min-width:0;height:auto;margin-right:6px;padding:4px 7px;border:1px solid var(--rn-line);border-bottom-width:2px;border-radius:6px;background:var(--rn-bg);box-shadow:none;font:700 10px/1 var(--gl-texte);color:var(--rn-ink-2)}\n.gl-palette .gl-pal-pied kbd+kbd{margin-left:-2px}\n@media (max-width:1180px){ .gl-pal-corps{grid-template-columns:minmax(0,1.3fr) minmax(280px,1fr)} }\n.gl-plein .gl-sg-grille{grid-template-columns:minmax(0,1fr)}\n.gl-plein .gl-sg{min-height:64px}\n.gl-plein .gl-pg{min-height:68px}\n.gl-plein .gl-pg-img{width:92px;height:78px}\n.gl-plein .gl-pg-grand{font-size:20px}\n.gl-plein .gl-sg-ava{width:48px;height:48px}\n.gl-plein .gl-sg-essai,.gl-plein .gl-sg-theme{height:44px}\n@media (min-width:751px){ .gl-plein .gl-sg-grille{grid-template-columns:repeat(2,minmax(0,1fr))} }\n.gl-prog-pc{flex:1 1 0;min-height:0;display:flex;flex-direction:column;gap:12px}\n.gl-prog{flex:1 1 0;min-height:0;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;gap:12px}\n.gl-prog-jour{grid-row:1 / span 2;position:relative;display:flex;flex-direction:column;min-height:0;overflow:hidden;padding:16px 16px 14px;border-radius:18px 4px 18px 4px;background:var(--gl-panneau);border:1px solid rgba(255,255,255,.08)}\n.gl-prog-jour.a-photo{padding-top:0}\n.gl-prog-jour-img{position:relative;display:block;flex:none;height:clamp(64px,12vh,120px);margin:0 -16px 12px;overflow:hidden}\n.gl-prog-jour-img img{width:100%;height:100%;object-fit:cover}\n.gl-prog-jour-img::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(27,34,55,0) 45%,var(--gl-panneau) 100%)}\n.gl-prog-titre{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:4px 10px;margin:0 0 8px;font-weight:700;font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--gl-teal-c)}\n.gl-prog-quand{font-size:12px;letter-spacing:.02em;text-transform:none;color:#fff}\n.gl-prog-quand::first-letter{text-transform:uppercase}\n.gl-prog-journee-jour{align-self:flex-start;margin:0 0 8px;padding:4px 9px;border-radius:6px;background:rgba(252,221,0,.14);font-weight:700;font-size:11px;color:var(--gl-jaune)}\n.gl-pj{display:flex;flex-direction:column;gap:0;min-height:0;margin:0;padding:0;list-style:none;overflow:hidden}\n.gl-pj>li+li{border-top:1px solid rgba(255,255,255,.08)}\n.gl-pj-item{display:flex;align-items:flex-start;gap:10px;padding:clamp(10px,2vh,18px) 4px;border-radius:10px 3px 10px 3px;color:#fff;transition:background .15s}\n.gl-pj-item:hover{background:rgba(255,255,255,.06)}\n.gl-pj-heure{flex:none;width:3.75em;padding-top:1px;font-family:var(--gl-titre);font-style:italic;font-size:19px;line-height:1;white-space:nowrap;color:var(--gl-jaune)}\n.gl-pj-txt{min-width:0}\n.gl-pj-titre{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-weight:700;font-size:13px;line-height:1.3}\n.gl-pj-lieu{display:block;margin-top:5px;font-size:11px;line-height:1.35;color:rgba(255,255,255,.55)}\n.gl-pj-lieu b{font-weight:700;color:var(--gl-teal-c)}\n.gl-pj-pastille{display:inline-block;width:7px;height:7px;margin-right:7px;vertical-align:0;background:var(--pc,var(--gl-teal-c));transform:skewX(-10deg)}\n.gl-pj-tout{display:inline-flex;align-items:center;gap:8px;margin-top:auto;padding-top:10px;font-weight:700;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--gl-jaune)}\n.gl-pj-tout svg{width:15px;height:15px}\n.gl-prog-avenir{grid-column:2 / span 2;display:flex;flex-direction:column;min-height:0}\n.gl-prog-cartes{flex:1;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.gl-prog-journees{grid-column:2 / span 2}\n.gl-prog-journees ul{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}\n.gl-journee{display:flex;align-items:center;gap:10px;height:60px;padding:0 10px 0 7px;border-radius:14px 4px 14px 4px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#fff;transition:border-color .15s}\n.gl-journee:hover{border-color:var(--gl-teal-c)}\n.gl-journee-txt{min-width:0}\n.gl-journee-titre{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-weight:700;font-size:12px;line-height:1.22}\n.gl-journee-part{display:block;margin-top:2px;font-size:10.5px;color:var(--gl-teal-c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.gl-prog-date{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;width:44px;height:46px;border-radius:10px 3px 10px 3px;background:var(--jc,var(--gl-teal));color:#fff;line-height:1}\n.gl-prog-date b{font-family:var(--gl-titre);font-style:italic;font-weight:normal;font-size:20px}\n.gl-prog-date small{margin-top:2px;font-weight:700;font-size:8.5px;letter-spacing:.1em;text-transform:uppercase}\n.gl-carte .gl-prog-date{position:absolute;left:12px;top:12px;z-index:2}\n.gl-carte--prog .gl-carte-titre{-webkit-line-clamp:3}\n.gl-prog-tel{padding-top:2px}\n.gl-prog-attente{margin:6px 0 14px;font-size:12px;color:rgba(255,255,255,.6)}\n.gl-sq{display:block;border-radius:8px;background:linear-gradient(100deg,rgba(255,255,255,.055) 20%,rgba(255,255,255,.14) 40%,rgba(255,255,255,.055) 60%);background-size:260% 100%;animation:gl-sq 1.5s ease-in-out infinite}\n@keyframes gl-sq{from{background-position:100% 0}to{background-position:-60% 0}}\n.gl-sq-prog{flex:1 1 0;min-height:0;display:flex;flex-direction:column;gap:12px}\n.gl-sq-img{flex:none;height:clamp(64px,12vh,120px);margin:-16px -16px 14px;border-radius:0}\n.gl-sq-ligne{height:13px;margin:0 0 8px}\n.gl-sq-ligne--fine{height:9px}\n.gl-sq-item{display:flex;gap:10px;padding:clamp(10px,2vh,18px) 4px}\n.gl-sq-item>div{flex:1;min-width:0}\n.gl-sq-heure{flex:none;width:62px;height:20px}\n.gl-sq-carte{min-height:120px;border-radius:18px 4px 18px 4px}\n.gl-sq-journee{height:60px;border-radius:14px 4px 14px 4px}\n.gl-rail>.gl-sq-carte--rail{flex:none;width:248px;height:300px}\n@media (prefers-reduced-motion:reduce){.gl-sq{animation:none}}\n.gl-carte--jour{display:flex;flex-direction:column;padding:14px 12px 12px;background:var(--gl-panneau);border:1px solid rgba(255,255,255,.1)}\n.gl-carte--jour::after{display:none}\n.gl-rail>.gl-carte--jour{width:280px}\n.gl-carte--jour .gl-pj-item{padding:7px 4px}\n.gl-carte--jour .gl-pj-heure{font-size:17px}\n.gl-carte--journee .gl-carte-sous{color:var(--gl-teal-c)}\n@media (min-width:751px){\n.gl-prog-tel .gl-rail>.gl-carte--jour{grid-column:1 / -1;height:auto}\n.gl-prog-tel .gl-jauge{display:none}\n}\n@media (min-width:1001px) and (max-height:820px){\n.gl-prog-jour{padding:12px 14px 10px}\n.gl-pj-heure{font-size:17px}\n.gl-pj-tout{letter-spacing:.06em;white-space:nowrap}\n.gl-journee{height:52px}\n.gl-prog-date{width:40px;height:42px}\n.gl-prog-date b{font-size:18px}\n}\n@media (min-width:751px){\n.gl-defil{display:grid;grid-template-rows:auto auto minmax(0,1fr);overflow:hidden}\n.gl-p-recherche{padding:14px 32px 12px;grid-template-columns:minmax(0,1fr) auto auto;column-gap:14px}\n.gl-p-recherche .gl-acces{grid-column:3;grid-row:1;margin-top:0;width:min(400px,40vw)}\n.gl-p-recherche .gl-acces-billet{height:48px}\n.gl-p-recherche .gl-billet-talon{width:60px;flex-direction:row;gap:5px}\n.gl-p-recherche .gl-acces-billet::before,.gl-p-recherche .gl-acces-billet::after{left:53px}\n.gl-p-recherche .gl-billet-corps small{display:none}\n.gl-plein.en-recherche .gl-p-recherche .gl-annuler{grid-column:2;grid-row:1}\n.gl-p-recherche .gl-indice{grid-column:1;grid-row:2}\n.gl-p-corps{grid-row:3}\n.gl-plein.en-recherche .gl-p-res{min-height:0;overflow-y:auto;padding:4px 32px 30px}\n.gl-plein.en-recherche .gl-defil{grid-template-rows:auto auto minmax(0,1fr)}\n.gl-plein.en-recherche .gl-p-res{grid-row:3}\n.gl-lignes{max-width:560px}\n.gl-p-tete{position:relative}\n.gl-p-corps{display:grid;grid-template-columns:minmax(280px,36%) minmax(0,1fr);column-gap:40px;min-height:0;padding:0 32px}\n.gl-gauche{min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.2) transparent}\n.gl-scene-t{position:relative;display:block;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:6px 4px 30px 0;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.2) transparent}\n.gl-scene-t .gl-chiffre{top:-.3em;font-size:230px}\n.gl-liste{padding:0}\n.gl-rub-btn{min-height:60px}\n.gl-rub-lib{font-size:clamp(28px,3.9vw,42px)}\n.gl-liste.a-un-large .gl-rub:not(.est-large) .gl-rub-btn{min-height:60px;padding:11px 0 9px}\n.gl-liste.a-un-large .gl-rub:not(.est-large) .gl-rub-lib{font-size:clamp(28px,3.9vw,42px);opacity:.42}\n.gl-rub.est-large .gl-rub-lib{font-size:clamp(28px,3.9vw,42px);transform:translateX(8px);transition:transform .38s var(--gl-ease),opacity .3s ease}\n.gl-rub-lib--long,.gl-liste.a-un-large .gl-rub:not(.est-large) .gl-rub-lib--long,.gl-rub.est-large .gl-rub-lib--long{font-size:min(clamp(28px,3.9vw,42px),calc((100cqi - 48px) / (var(--len) * .78)))}\n.gl-rub.est-large .gl-rub-num svg{transform:rotate(-90deg)}\n.gl-region{position:relative;z-index:1;padding:0}\n.gl-region .gl-kicker{display:block}\n.gl-region .gl-lead{font-size:13.5px;max-width:46ch}\n.gl-region-actions{flex-direction:row;align-items:center}\n.gl-rail{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 16px;padding:0;overflow:visible}\n.gl-rail::after{display:none}\n.gl-rail>.gl-carte,.gl-rail>.gl-carte--village{width:auto;height:210px}\n.gl-rail>.gl-carte--skipper{width:auto;height:236px}\n.gl-carte--village .gl-carte-titre{font-size:clamp(18px,2.6vw,24px)}\n.gl-rail>.gl-carte--village,.gl-rail>.gl-carte--grande{grid-column:1 / -1}\n.gl-carte--village .gl-bande-date{font-size:11.5px}\n.gl-region[data-cle=\"skippers\"] .gl-rail{grid-template-columns:repeat(3,minmax(0,1fr))}\n.gl-region[data-cle=\"skippers\"] .gl-carte-txt{padding:12px 11px 13px}\n.gl-region[data-cle=\"skippers\"] .gl-carte--skipper{--sk-max:21px}\n.gl-region[data-cle=\"skippers\"] .gl-banniere{height:62px;right:6px}\n.gl-jauge{display:none}\n.gl-fin{padding:26px 0 30px}\n}\n@media (min-width:1001px) and (max-height:820px){\n.gl-large-grille{padding-top:36px;padding-bottom:20px}\n.gl-contenu{gap:10px}\n.gl-lead{font-size:13px;line-height:1.4}\n.gl-kicker{margin-bottom:4px}\n.gl-tout{height:38px;font-size:12.5px}\n.gl-puce a{padding:6px 12px;font-size:10px}\n.gl-carte-txt{padding:11px 12px 13px;gap:4px}\n.gl-carte-titre{font-size:16.5px}\n.gl-carte-sous{font-size:11.5px}\n.gl-bande-date{height:40px;font-size:12px}\n.gl-carte--village .gl-carte-txt{bottom:40px}\n.gl-banniere{height:64px}\n.gl-sommaire-pied{padding-top:12px}\n.gl-large-grille{grid-template-columns:clamp(262px,25vw,360px) minmax(0,1fr);column-gap:clamp(22px,2.6vw,40px);padding-top:26px;padding-bottom:16px}\n.gl-onglet-lib{--ong-fs:clamp(24px,min(4.6vh,2.8vw),38px);font-size:var(--ong-fs)}\n.gl-onglet{padding:clamp(3px,1vh,9px) 0}\n.gl-onglet .gl-num{margin-top:clamp(3px,.8vh,7px);width:26px;font-size:10px}\n.gl-sommaire-pied .gl-cadran{width:36px;height:36px}\n.gl-sommaire-pied .gl-compte b{font-size:12px}\n.gl-sommaire-pied .gl-compte b[data-u=\"j\"]{font-size:14px}\n.gl-cartes{gap:10px}\n.gl-carte-titre{font-size:15.5px}\n.gl-dispo-actus .gl-carte:first-child .gl-carte-titre,.gl-dispo-a-propos .gl-carte--grande .gl-carte-titre{font-size:clamp(19px,3vh,24px)}\n.gl-dispo-village .gl-carte:first-child .gl-carte-titre{font-size:clamp(24px,4.2vh,34px)}\n.gl-carte--village .gl-carte-titre{font-size:26px}\n.gl-large .gl-carte--skipper{--sk-max:clamp(20px,3vh,26px)}\n.gl-tout{height:34px;padding:0 16px;font-size:12px}\n.gl-lead{font-size:12.5px}\n}\n@media (min-width:1001px) and (max-height:700px){\n.gl-large-grille{padding-top:20px;padding-bottom:12px}\n.gl-onglet-lib{--ong-fs:clamp(22px,4.3vh,31px);font-size:var(--ong-fs)}\n.gl-onglet{padding:clamp(2px,.8vh,6px) 0}\n.gl-contenu{gap:8px}\n}\n@media (min-width:751px) and (max-width:1000px) and (max-height:760px){\n.gl-rub-btn,.gl-liste.a-un-large .gl-rub:not(.est-large) .gl-rub-btn{min-height:54px;padding:9px 0 7px}\n.gl-rail>.gl-carte,.gl-rail>.gl-carte--village{height:190px}\n.gl-rail>.gl-carte--skipper{height:216px}\n}\n.gl-leger .gl-vague,.gl-leger .gl-grain,.gl-leger .gl-large-vague{animation:none!important}\n.gl-leger .gl-palette{-webkit-backdrop-filter:none;backdrop-filter:none}\n.gl-leger .gl-carte>.gl-photo:not(.est-bd){display:none}\n.gl-leger .gl-carte>.gl-photo.est-bd{filter:saturate(.9)}\n.gl-leger .gl-tuile{display:flex}\n.gl-leger .gl-banniere,.gl-leger .gl-sk-prenom img,.gl-leger .gl-cadran,.gl-leger .gl-tymal,.gl-leger .gl-tymal-p{display:none}\n.gl-leger .gl-voir-img{display:inline-flex}\n.gl-leger .gl-partenaires-p{padding-right:16px}\n@media (prefers-reduced-motion:reduce){\n.gl *,.gl *::before,.gl *::after,.gl-plein *,.gl-plein *::before,.gl-plein *::after{animation:none!important;transition:none!important}\n.gl-plein,.gl-large,.gl-voile{transition:none!important}\n.gl-palette,.gl-palette *{animation:none!important;transition:none!important}\n}\n.gl.gl-intro-attente>.gl-haut,.gl.gl-intro-attente>.gl-barre,.gl.gl-intro-attente>.gl-bande{opacity:0;pointer-events:none}\n.gl.gl-intro-joue>.gl-haut{animation:gl-in-haut .55s cubic-bezier(.2,.8,.2,1) both}\n.gl.gl-intro-joue>.gl-barre{animation:gl-in-barre .72s cubic-bezier(.2,.8,.2,1) .12s both}\n.gl.gl-intro-joue .gl-logo{animation:gl-in-logo .75s cubic-bezier(.34,1.56,.64,1) .36s both}\n.gl.gl-intro-joue .gl-nav .gl-entree{animation:gl-in-entree .5s cubic-bezier(.2,.8,.2,1) .5s both}\n.gl.gl-intro-joue .gl-nav .gl-entree:nth-child(2){animation-delay:.56s}\n.gl.gl-intro-joue .gl-nav .gl-entree:nth-child(3){animation-delay:.62s}\n.gl.gl-intro-joue .gl-nav .gl-entree:nth-child(4){animation-delay:.68s}\n.gl.gl-intro-joue .gl-nav .gl-entree:nth-child(5){animation-delay:.74s}\n.gl.gl-intro-joue .gl-nav .gl-entree:nth-child(6){animation-delay:.8s}\n.gl.gl-intro-joue .gl-droite,.gl.gl-intro-joue .gl-decor{animation:gl-in-fondu .7s ease .82s both}\n.gl.gl-intro-joue>.gl-bande{animation:gl-in-bande .6s cubic-bezier(.2,.8,.2,1) .8s both}\n@keyframes gl-in-haut{from{transform:translateY(-100%)}}\n@keyframes gl-in-barre{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}\n@keyframes gl-in-logo{from{opacity:0;transform:scale(.55) rotate(-6deg)}}\n@keyframes gl-in-entree{from{opacity:0;transform:translateY(12px)}}\n@keyframes gl-in-fondu{from{opacity:0}}\n@keyframes gl-in-bande{from{opacity:0;transform:translateY(-100%)}}\n.gl.gl-douce-attente>.gl-haut,.gl.gl-douce-attente>.gl-barre,.gl.gl-douce-attente>.gl-bande{opacity:0;pointer-events:none}\n.gl.gl-douce-joue>.gl-haut,.gl.gl-douce-joue>.gl-barre,.gl.gl-douce-joue>.gl-bande{animation:gl-douce .5s cubic-bezier(.2,.8,.2,1) both}\n.gl.gl-douce-joue>.gl-barre{animation-delay:.05s}\n.gl.gl-douce-joue>.gl-bande{animation-delay:.1s}\n@keyframes gl-douce{from{opacity:0;transform:translateY(-14px)}}\nhtml:has([data-hook=\"fullscreen-root\"]) #rdr-entete-portail,html:has([data-hook=\"fullscreen-root\"]) .gt{display:none!important}\n.gl-bh{display:flex;align-self:stretch}\n.gl-bh-b{display:flex;align-items:stretch;height:40px;transform:skewX(-10deg);color:var(--gl-marine);background:var(--gl-teal-c);text-decoration:none;transition:filter .2s}\n.gl-bh-b--classement{background:var(--gl-teal);color:#fff}\na.gl-bh-b:hover{filter:brightness(1.08)}\n.gl-bh-in{display:flex;align-items:center;gap:8px;padding:0 18px;transform:skewX(10deg);font-weight:800;font-size:11px;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap}\n.gl-bh-b svg{width:16px;height:16px;flex:none}\n.gl-bh-b[aria-current=\"page\"]{box-shadow:inset 0 -3px 0 var(--gl-jaune)}\n.gl-bh-b.est-bientot{background:rgba(255,255,255,.07);color:rgba(247,247,247,.88);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);cursor:default}\n.gl-bh-b small{padding:3px 6px;border-radius:3px;font-size:9.5px;letter-spacing:.04em;color:var(--gl-jaune);background:rgba(252,221,0,.12)}\n.gl-bh-direct,.gt-bc-direct{flex:none;width:8px;height:8px;border-radius:50%;background:#FF3B3B;animation:gl-bat 1.6s ease-out infinite}\n@keyframes gl-bat{0%{box-shadow:0 0 0 0 rgba(255,59,59,.6)}70%{box-shadow:0 0 0 7px rgba(255,59,59,0)}100%{box-shadow:0 0 0 0 rgba(255,59,59,0)}}\n@media (prefers-reduced-motion:reduce){.gl-bh-direct,.gt-bc-direct{animation:none}}\n@media (max-width:750px){.gl-bh{display:none}}\n.gl-date-lien{color:inherit;text-decoration:none}\n.gl-date-lien svg{display:inline-block;width:13px;height:13px;margin-left:8px;vertical-align:-2px;fill:none;stroke:currentColor}\n.gl-date-lien:hover,.gl-date-lien:hover b{color:var(--gl-jaune-p)}\n.gl-dispo-course .gl-cartes,.gl-dispo-guadeloupe .gl-cartes{grid-template-columns:1.5fr 1fr 1fr;grid-template-rows:repeat(2,minmax(0,1fr))}\n.gl-dispo-course .gl-carte:first-child,.gl-dispo-guadeloupe .gl-carte:first-child{grid-row:span 2}\n.gl-dispo-course .gl-carte:first-child .gl-carte-titre{font-size:clamp(24px,4vh,36px)}\n.gl-dispo-guadeloupe .gl-carte:first-child .gl-carte-titre{font-size:clamp(30px,5vh,44px)}\n.gl-dispo-guadeloupe .gl-carte:last-child{grid-column:2 / span 2}\n.gl-dispo-course .gl-cartes--n6{grid-template-columns:repeat(3,minmax(0,1fr))}\n.gl-dispo-course .gl-cartes--n6 .gl-carte:first-child{grid-row:auto}\n.gl-dispo-course .gl-cartes--n6 .gl-carte:first-child .gl-carte-titre{font-size:19px}\n.gl-dispo-course .gl-cartes--n4 .gl-carte:last-child{grid-column:2 / span 2}\n.gl-dispo-a-propos .gl-cartes--n4{grid-template-columns:1.3fr 1fr}\n.gl-champ-haut{display:inline-flex;align-items:center;gap:9px;width:clamp(176px,15vw,236px);height:28px;margin:0 18px 0 auto;padding:0 12px;border-radius:6px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);color:rgba(247,247,247,.62);font-weight:500;font-size:11.5px;letter-spacing:.01em;text-transform:none;white-space:nowrap;overflow:hidden;cursor:text;transition:background .2s,box-shadow .2s,color .2s}\n.gl-champ-haut:hover{background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.36);color:rgba(247,247,247,.88)}\n.gl-champ-haut svg{width:14px;height:14px;flex:none;color:#F7F7F7}\n.gl-champ-haut span{overflow:hidden;text-overflow:ellipsis}\n.gl--dessus .gl-champ-haut{height:24px}\n.gl-bh-b{height:auto}\n.gl-bh-b.est-bientot+.gl-bh-b.est-bientot{box-shadow:inset 0 0 0 1px rgba(255,255,255,.22),inset 1px 0 0 rgba(255,255,255,.22)}\n.gl-acces--course .gl-ac{flex:1;min-width:0;position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:14px 14px 13px;border-radius:16px 4px 16px 4px;background:linear-gradient(150deg,rgba(93,191,192,.26),rgba(0,111,123,.08));box-shadow:inset 0 0 0 1px rgba(93,191,192,.5);color:#fff;text-decoration:none;transition:transform .2s var(--gl-ease),background .2s}\n.gl-acces--course .gl-ac--classement{background:linear-gradient(150deg,rgba(252,221,0,.2),rgba(255,179,56,.05));box-shadow:inset 0 0 0 1px rgba(252,221,0,.45)}\n.gl-acces--course .gl-ac:hover{transform:translateY(-1px)}\n.gl-ac-ico{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--gl-teal-c);color:var(--gl-marine)}\n.gl-ac--classement .gl-ac-ico{background:var(--gl-jaune)}\n.gl-ac-ico svg{width:18px;height:18px}\n.gl-ac-t{display:flex;flex-direction:column;gap:4px;min-width:0}\n.gl-ac-t b{font:400 17px/1 var(--gl-titre);font-style:italic;text-transform:uppercase;letter-spacing:.01em;white-space:nowrap}\n.gl-ac-t small{font-size:11.5px;line-height:1.3;color:rgba(255,255,255,.72)}\n.gl-ac-direct{position:absolute;top:15px;right:12px;display:inline-flex;align-items:center;gap:6px;font-style:normal;font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#fff}\n.gl-ac-direct::before{content:'';width:7px;height:7px;border-radius:50%;background:#FF3B3B;animation:gl-bat 1.6s ease-out infinite}\n@media (prefers-reduced-motion:reduce){.gl-ac-direct::before{animation:none}}\n.gl-acces.gl-acces--course{flex-direction:row}\n.gl-bh-b{position:relative;overflow:hidden}\n.gl-bh-in{position:relative;z-index:1}\na.gl-bh-b::before{content:'';position:absolute;inset:0 -30px;opacity:0;transition:opacity .35s ease;pointer-events:none}\na.gl-bh-b--cartographie::before{background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='40'%3E%3Cpath d='M0 9.5h120M0 30.5h120M20.5 0v40M60.5 0v40M100.5 0v40' fill='none' stroke='%230E111D' stroke-opacity='.13'/%3E%3Cpath d='M0 26C22 26 32 12 60 13S100 30 120 26' fill='none' stroke='%23006F7B' stroke-opacity='.6' stroke-width='1.6' stroke-dasharray='4 4'/%3E%3Ccircle cx='60' cy='13' r='2.6' fill='%23006F7B' fill-opacity='.75'/%3E%3C/svg%3E\") 0 0/120px 40px repeat}\na.gl-bh-b--classement::before{background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='42'%3E%3Cg fill='%23FFFFFF' fill-opacity='.17'%3E%3Crect x='14' y='5' width='46' height='4' rx='2'/%3E%3Crect x='14' y='19' width='34' height='4' rx='2'/%3E%3Crect x='14' y='33' width='24' height='4' rx='2'/%3E%3C/g%3E%3Cg fill='%23FCDD00' fill-opacity='.7'%3E%3Ccircle cx='8' cy='7' r='2'/%3E%3C/g%3E%3Cg fill='%23FFFFFF' fill-opacity='.3'%3E%3Ccircle cx='8' cy='21' r='2'/%3E%3Ccircle cx='8' cy='35' r='2'/%3E%3C/g%3E%3C/svg%3E\") 0 0/72px 42px repeat}\na.gl-bh-b:hover::before,a.gl-bh-b:focus-visible::before{opacity:1}\na.gl-bh-b--cartographie:hover::before,a.gl-bh-b--cartographie:focus-visible::before{animation:gl-bh-carte 5s linear infinite}\na.gl-bh-b--classement:hover::before,a.gl-bh-b--classement:focus-visible::before{animation:gl-bh-rangs 2.6s linear infinite}\n@keyframes gl-bh-carte{to{background-position:-120px 0}}\n@keyframes gl-bh-rangs{to{background-position:0 -42px}}\n@media (prefers-reduced-motion:reduce){a.gl-bh-b::before{animation:none !important}}\n.gl-haut--course .gl-reseaux{margin-right:16px}\n.gl-champ-haut{flex:none}\n.gl-champ-court{display:none}\n@media (max-width:1240px){\n.gl-champ-haut{width:auto;margin-right:14px}\n.gl-champ-haut .gl-champ-long{display:none}\n.gl-champ-haut .gl-champ-court{display:inline}\n.gl-bh-in{padding:0 13px;gap:7px}\n.gl-bh-b small{padding:2px 5px;font-size:9px}\n}\n@media (max-width:1120px){\n.gl-haut--course .gl-reseaux{gap:8px}\n.gl-champ-haut{width:30px;padding:0;justify-content:center}\n.gl-champ-haut .gl-champ-court{display:none}\n}\n.gl-bh-court{display:none}\n@media (min-width:751px) and (max-width:1000px){\n.gl-haut--course .gl-bh{order:-1}\n.gl-bh-long{display:none}\n.gl-bh-court{display:inline}\n.gl-droite{width:300px;margin-right:24px}\n.gl-etat{justify-content:space-evenly}\n.gl-decor{right:calc(var(--gl-gout) + 440px)}\n}\n@media (min-width:751px){\n.gl-p-recherche .gl-acces--course .gl-ac{flex-direction:row;align-items:center;gap:10px;height:48px;padding:0 14px 0 9px;border-radius:14px 4px 14px 4px}\n.gl-p-recherche .gl-acces--course .gl-ac-ico{flex:none;width:30px;height:30px}\n.gl-p-recherche .gl-acces--course .gl-ac-ico svg{width:16px;height:16px}\n.gl-p-recherche .gl-acces--course .gl-ac-t b{font-size:15px}\n.gl-p-recherche .gl-acces--course .gl-ac-t small{display:none}\n}\n@media (min-width:751px){\n.gl-p-recherche .gl-acces--course{width:min(460px,54vw)}\n.gl-p-recherche .gl-acces--course .gl-ac-t b{font-size:14px;letter-spacing:0}\n}\n@media (min-width:751px) and (max-width:1000px){\n.gl-reseaux-p{flex-wrap:nowrap;gap:6px}\n.gl-reseaux-p a{width:clamp(34px,4.6vw,40px);height:clamp(34px,4.6vw,40px)}\n}\n@property --p{syntax:'<number>';inherits:true;initial-value:0}\n:root{\n--gt-pente:.17633;\n--gt-h-n:78;\n--gt-hc-n:60;\n--gt-r-n:42;\n--gt-logo-n:66;\n--gt-logo-cn:50;\n--gt-pad:12px;--gt-gap:12px;--gt-montre:28px;--gt-esp:9.5px;--gt-esp-d:10px;--gt-menu-l:60px;\n--gt-ty-l:36px;--gt-ty-h:42px;\n--gt-ty-out:15px;\n}\n@media (min-width:751px){ .gt{display:none!important} }\n.gt{font-family:var(--gl-texte);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}\n.gt *,.gt *::before,.gt *::after{box-sizing:border-box}\n:where(.gt) :where(a){color:inherit;text-decoration:none}\n:where(.gt) :where(img){display:block;max-width:none;border:0}\n:where(.gt) :where(button){font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer;text-align:inherit}\n:where(.gt) :where(svg){display:block}\n.gt :focus-visible{outline:2px solid var(--gl-jaune);outline-offset:2px}\n.gt-rangee :focus-visible{outline-color:var(--gl-teal)}\n.gt{--gt-h:calc(var(--gt-h-n) * 1px);--gt-dh:calc((var(--gt-h-n) - var(--gt-hc-n)) * 1px);--gt-course:calc((var(--gt-h-n) + var(--gt-r-n) - var(--gt-hc-n)) * 1px);\n--gt-f:8px;--gt-fx:12px;--gt-fb:27px;--gt-fm:8px;--gt-biais:calc(var(--gt-hc-n) * var(--gt-pente) * 1px);\nposition:fixed;top:0;left:0;right:0;z-index:2147483001;height:calc((var(--gt-h-n) + var(--gt-r-n)) * 1px);color:var(--gl-marine);pointer-events:none}\n.gt>*{pointer-events:auto}\n.gt.est-anime{transition:--p .42s var(--gl-ease)}\n.gt-coque{position:absolute;left:0;right:0;top:0;z-index:2;height:var(--gt-h);pointer-events:none;filter:drop-shadow(0 6px 10px rgba(14,17,29,calc(.3 * var(--p))))}\n.gt-coque>*{pointer-events:auto}\n.gt-rangee{position:absolute;inset:0;display:flex;align-items:center;padding-left:var(--gt-pad);background:#fff;\ntransform:translate3d(0,calc((var(--gt-dh) - var(--gt-f)) * -1 * var(--p)),0);will-change:transform;\nclip-path:polygon(\ncalc((var(--gt-f) + var(--gt-biais)) * var(--p)) calc(var(--gt-dh) * var(--p)),\ncalc(100% - var(--gt-f) * var(--p)) calc(var(--gt-dh) * var(--p)),\ncalc(100% - (var(--gt-f) + var(--gt-biais)) * var(--p)) 100%,\ncalc(var(--gt-f) * var(--p)) 100%)}\n.gt-logo{position:relative;z-index:1;flex:none;display:block;width:calc(var(--gt-logo-n) * 1px);height:calc(var(--gt-logo-n) * 1px);transform-origin:0 50%;\ntransform:translate3d(calc(var(--gt-fx) * var(--p)),calc(var(--gt-dh) * .5 * var(--p)),0) scale(calc(1 - (1 - var(--gt-logo-cn) / var(--gt-logo-n)) * var(--p)))}\n.gt-logo img{width:100%;height:100%}\n.gt-instr{flex:none;display:flex;align-items:center;gap:6px;margin-left:var(--gt-gap);white-space:nowrap;\ntransform:translate3d(calc((var(--gt-logo-cn) - var(--gt-logo-n)) * 1px * var(--p) + var(--gt-fx) * var(--p)),calc(var(--gt-dh) * .5 * var(--p)),0)}\n.gt .gl-cadran{width:var(--gt-montre);height:var(--gt-montre)}\n.gt-chrono{position:relative;flex:none;display:flex;transform:translate3d(-3px,-5.5px,0)}\n.gt-alpina-m{position:absolute;left:50%;top:calc(100% + 3px);display:block;width:auto;height:8px;max-width:none;transform:translateX(-50%);pointer-events:none}\n.gt-compte{display:grid;grid-template-rows:auto 19px 12px;row-gap:1px;align-content:center}\n.gt-compte small{display:block;width:0;min-width:100%;white-space:pre;font-weight:700;font-size:8px;line-height:9px;letter-spacing:.08em;text-transform:uppercase;color:var(--gl-teal);\nopacity:calc(1 - var(--p) * 2.4);transform:translate3d(0,calc(-4px * var(--p)),0)}\n.gt-jour{display:block;font:italic normal 20px/19px var(--gl-titre);letter-spacing:.01em;color:var(--gl-marine);transform:translate3d(0,calc(-6px * var(--p)),0)}\n.gt-hms{display:block;font-weight:700;font-size:10.5px;line-height:12px;letter-spacing:.03em;font-variant-numeric:tabular-nums;color:var(--gl-teal);transform:translate3d(0,calc(-6px * var(--p)),0)}\n.gt-hms b{display:inline-block;min-width:1.5em;text-align:center;font-weight:700}\n.gt-bloc{position:absolute;top:0;bottom:0;right:-16px;display:flex;transform:translate3d(calc(var(--gt-fb) * -1 * var(--p)),0,0) skewX(-10deg)}\n.gt-bloc-in{display:flex;align-items:center;gap:6px;\ntransform:translate3d(calc(var(--gt-dh) * .5 * var(--p) * var(--gt-pente)),calc(var(--gt-dh) * .5 * var(--p)),0) skewX(10deg)}\n.gt-espace{position:relative;z-index:1;display:flex;align-items:center;margin-right:-2px;\npadding:0 calc(var(--gt-esp-d) + 2px) 0 calc(var(--gt-ty-l) - var(--gt-ty-out) + 5px);\nbackground:linear-gradient(0deg,#FCDD00 0%,#FFB338 100%);color:var(--gl-marine);\nfont-weight:700;font-size:var(--gt-esp);letter-spacing:.02em;white-space:nowrap;\nclip-path:inset(0 0 0 calc((var(--gt-ty-l) - var(--gt-ty-out) + 5px - var(--gt-esp-d)) * var(--p)))}\n.gt-espace:active{filter:brightness(.97)}\n.gt-ty{position:absolute;z-index:3;bottom:0;left:calc(var(--gt-ty-out) * -1);display:block;width:var(--gt-ty-l);height:var(--gt-ty-h);\ntransform-origin:50% 100%;transform:skewX(10deg) translate3d(0,calc(var(--gt-ty-h) * 1.6 * var(--p)),0);opacity:calc(1 - var(--p) * 2.6);\nclip-path:inset(0 0 calc(var(--gt-ty-h) * 1.6 * var(--p)) 0)}\n.gt-ty img{width:100%;height:100%;object-fit:contain;object-position:50% 100%}\n.gt.est-compacte .gt-ty{visibility:hidden}\n.gt-menu{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;width:var(--gt-menu-l);padding:0 20px 0 2px;color:#fff;background:var(--gl-marine)}\n.gt-menu .gt-bloc-in{flex-direction:column;gap:5px;\ntransform:translate3d(calc(var(--gt-dh) * .5 * var(--p) * var(--gt-pente) + var(--gt-fm) * var(--p)),calc(var(--gt-dh) * .5 * var(--p)),0) skewX(10deg)}\n.gt-menu svg{width:22px;height:14px;color:var(--gl-jaune)}\n.gt-menu .gt-x{display:none;width:14px;height:14px;color:#fff;transition:transform .3s var(--gl-ease)}\n.gt-menu small{font-weight:700;font-size:8.5px;line-height:1;letter-spacing:.16em;text-transform:uppercase}\n.gt-menu[aria-expanded=\"true\"] small{letter-spacing:.02em}\n.gt-menu[aria-expanded=\"true\"] .gt-houle{display:none}\n.gt-menu[aria-expanded=\"true\"] .gt-x{display:block}\n.gt-espace:focus-visible,.gt-menu:focus-visible{outline-offset:-5px}\n.gt-espace:focus-visible{outline-color:var(--gl-marine)}\n.gt-menu:focus-visible{outline-color:var(--gl-jaune)}\n.gt-ruban{position:absolute;left:0;right:0;top:var(--gt-h);z-index:1;display:flex;align-items:center;height:calc(var(--gt-r-n) * 1px);\nbackground:linear-gradient(90deg,#006F7B,#006571);color:#fff;clip-path:inset(0);\ntransform:translate3d(0,calc(var(--gt-course) * -1 * var(--p)),0);opacity:calc(1 - var(--p) * 2.2);will-change:transform,opacity}\n.gt.est-compacte .gt-ruban{visibility:hidden}\n.gt-lg{flex:none;position:relative;display:flex;align-items:center;height:28px;margin-left:var(--gt-pad);padding:0 10px 0 9px;border:1px solid rgba(255,255,255,.42);background:rgba(255,255,255,.07);color:#fff;transform:skewX(-10deg);font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.gt-lg::after{content:'';position:absolute;left:-6px;right:-6px;top:-6px;bottom:-6px}\n.gt-lg:active{background:rgba(255,255,255,.16)}\n.gt-lg-in{display:flex;align-items:center;gap:6px;transform:skewX(10deg);font-weight:800;font-size:11px;letter-spacing:.08em}\n.gt-lg-chev{width:9px;height:9px;transition:transform .25s}\n.gt-lg[aria-expanded=\"true\"] .gt-lg-chev{transform:rotate(180deg)}\n.gt-lg:focus-visible{outline:2px solid #fff;outline-offset:2px}\n.gt-rond{display:block;flex:none;width:16px;height:16px;border-radius:50%;overflow:hidden;box-shadow:0 0 0 1.5px rgba(255,255,255,.7)}\n.gt-rond svg{display:block;width:100%;height:100%}\n.gt-lg-liste{position:absolute;z-index:3;left:var(--gt-pad);top:calc(var(--gt-h) + var(--gt-r-n) * 1px + 6px);min-width:168px;margin:0;padding:6px;list-style:none;background:#fff;border-radius:12px 3px 12px 3px;box-shadow:0 18px 34px -12px rgba(14,17,29,.55);transform-origin:20px 0;animation:gt-deroule .22s cubic-bezier(.2,.8,.2,1)}\n.gt-lg-liste[hidden]{display:none}\n@keyframes gt-deroule{from{opacity:0;transform:translateY(-6px) scale(.97)}}\n.gt-lg-liste a{display:flex;align-items:center;gap:10px;height:44px;padding:0 10px;border-radius:8px 2px 8px 2px;font-weight:700;font-size:13px;color:var(--gl-marine)}\n.gt-lg-liste a[aria-current=\"true\"]{background:#E7F3F3;color:#006571}\n.gt-lg-liste a:focus-visible{outline:2px solid var(--gl-teal);outline-offset:-2px}\n.gt-lg-liste .gt-rond{width:20px;height:20px;box-shadow:0 0 0 1px rgba(14,17,29,.14)}\n.gt-lg-ok{margin-left:auto;width:15px;height:15px}\n.gt-pille{position:relative;flex:1;min-width:0;align-self:stretch;overflow:hidden;margin-left:4px}\n.gt-etat{position:absolute;top:4px;bottom:4px;left:8px;right:calc(var(--gt-pad) + 2px);display:flex;gap:8px;\ntransform:translate3d(calc(100% + 30px),0,0);transition:transform .7s cubic-bezier(.65,0,.25,1)}\n.gt-etat.est-la{transform:none}\n.gt-etat.est-sortie{transform:translate3d(calc(-100% - 30px),0,0)}\n.gt-etat.sans-transition{transition:none}\n.gt-blanc{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:8px;background:#fff;color:#006571;transform:skewX(-10deg);box-shadow:0 1px 0 rgba(14,17,29,.2)}\n.gt-blanc>*{transform:skewX(10deg)}\n.gt-blanc--p{justify-content:space-between;padding:0 6px}\n.gt-p{position:relative;display:grid;place-items:center;flex:1;min-width:0;height:100%}\n.gt-coupe{display:block;overflow:hidden;width:calc(var(--w) / var(--hh) * var(--H));height:var(--H)}\n.gt-coupe img{width:calc(var(--c) / var(--hh) * var(--H));height:calc(var(--c) / var(--hh) * var(--H));margin:calc(var(--y) / var(--hh) * var(--H) * -1) 0 0 calc(var(--x) / var(--hh) * var(--H) * -1)}\n.gt-p:focus-visible{outline:2px solid var(--gl-teal);outline-offset:-2px}\n.gt-sv{color:#006571;padding:0 8px}\n.gt-sv-armor{flex-grow:1.3}\n.gt-sv:focus-visible{outline:2px solid #fff;outline-offset:2px}\n.gt-sv-lab{display:flex;flex-direction:column;gap:2px;line-height:1;font-weight:800;font-size:10px;letter-spacing:.05em;text-transform:uppercase}\n.gt-sv-lab small{font-size:7.5px;letter-spacing:.12em;color:var(--gl-marine);opacity:.6}\n.gt-sv img{display:block;width:auto}\n.gt-sv-armor img{height:11px}\n.gt-sv-vr img{height:24px}\n.gt-sv-vr img[data-anime-pose]{height:32px}\n@media (min-width:410px){\n:root{--gt-pad:14px;--gt-gap:14px;--gt-montre:30px;--gt-esp:10px;--gt-esp-d:13px;--gt-menu-l:70px;--gt-ty-l:38px;--gt-ty-h:44px;--gt-ty-out:16px}\n.gt-instr{gap:7px}\n.gt-menu small{font-size:9px}\n}\n@media (max-width:389px){\n:root{--gt-esp:9px;--gt-esp-d:8px;--gt-menu-l:56px;--gt-ty-l:32px;--gt-ty-h:38px;--gt-ty-out:13px}\n.gt-jour{font-size:18.5px}\n.gt-hms{font-size:10px}\n}\n@media (max-width:374px){\n:root{--gt-pad:10px}\n.gt-rangee .gl-cadran,.gt-rangee .gt-chrono{display:none}\n.gt-etat{gap:6px}\n.gt-blanc{gap:6px}\n.gt-sv{padding:0 6px}\n.gt-sv-lab{font-size:9px}\n.gt-sv-lab small{font-size:6.5px}\n.gt-sv-armor img{height:9.5px}\n.gt-sv-vr img{height:20px}\n}\n@media (max-width:339px){\n.gt-sv{gap:5px;padding:0 5px}\n.gt-sv-lab{font-size:8px}\n.gt-sv-lab small{font-size:6px}\n.gt-sv-armor img{height:8.5px}\n.gt-sv-vr img{height:18px}\n}\n.gl-leger .gt .gl-cadran{display:none}\n.gl-leger .gt .gt-chrono{width:var(--gt-montre);height:8px;transform:translate3d(-3px,0,0)}\n.gl-leger .gt .gt-alpina-m{top:0}\n@media (prefers-reduced-motion:reduce){\n.gt.est-anime{transition:none}\n.gt-etat,.gt-etat.est-sortie{transform:none;opacity:0;transition:opacity .3s linear}\n.gt-etat.est-la{transform:none;opacity:1}\n.gt-lg-liste{animation:none}\n}\n@media (max-width:750px){\n.gl{height:120px}\n.gl>.gl-haut,.gl>.gl-barre,.gl>.gl-bande,.gl>.gl-compacte-hote,.gl>.gl-voile{display:none!important}\n.gl-plein .gl-p-tete{display:none}\n.gl-plein .gl-defil{padding-top:76px}\n.gl-plein .gl-p-recherche{padding-top:12px}\n.gl-plein::after{content:'';position:absolute;left:0;right:0;top:0;z-index:3;height:88px;pointer-events:none;\nbackground:linear-gradient(var(--gl-marine) 0,var(--gl-marine) 74px,rgba(14,17,29,0) 88px)}\n}\n.gt.gt-intro-attente .gt-coque,.gt.gt-intro-attente .gt-ruban{opacity:0;pointer-events:none}\n.gt.gt-intro-joue .gt-coque{animation:gt-in-rangee .7s cubic-bezier(.34,1.3,.64,1) both}\n.gt.gt-intro-joue .gt-ruban{animation:gt-in-ruban .5s cubic-bezier(.2,.8,.2,1) .38s both}\n.gt.gt-intro-joue .gt-ty img{animation:gt-in-ty .65s cubic-bezier(.34,1.56,.64,1) .78s both}\n@keyframes gt-in-rangee{from{transform:translateY(-115%)}}\n@keyframes gt-in-ruban{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}\n@keyframes gt-in-ty{from{opacity:0;transform:translateY(60%) scale(.6)}}\n.gt.gt-douce-attente .gt-coque,.gt.gt-douce-attente .gt-ruban{opacity:0;pointer-events:none}\n.gt.gt-douce-joue .gt-coque,.gt.gt-douce-joue .gt-ruban{animation:gt-douce .5s cubic-bezier(.2,.8,.2,1) both}\n.gt.gt-douce-joue .gt-ruban{animation-delay:.06s}\n@keyframes gt-douce{from{opacity:0;transform:translateY(-14px)}}\n.gt-sonde{position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1}\n.gt-carto{position:fixed;left:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:60;width:160px;height:56px;transition:left .3s cubic-bezier(.2,.8,.2,1),width .3s cubic-bezier(.2,.8,.2,1)}\n.gt-carto.est-cachee{display:none}\n.gt-carto-lien{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:5px;padding:0 30px 0 13px;border-radius:14px 4px 14px 4px;overflow:hidden;isolation:isolate;background:#0B2234 var(--fond,none) center/cover no-repeat;box-shadow:0 12px 28px rgba(7,16,34,.5),inset 0 0 0 1px rgba(93,191,192,.65);color:#fff;text-decoration:none}\n.gt-carto-lien::before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(11,18,32,.92) 0%,rgba(11,18,32,.6) 62%,rgba(11,18,32,.3) 100%)}\n.gt-carto-lien::after{content:'';position:absolute;inset:0;z-index:-1;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='62'%3E%3Cpath d='M0 15.5h120M0 46.5h120M30.5 0v62M90.5 0v62' fill='none' stroke='%23FFFFFF' stroke-opacity='.08'/%3E%3Cpath d='M0 42C24 42 34 22 62 24S102 46 120 42' fill='none' stroke='%235DBFC0' stroke-opacity='.85' stroke-width='1.6' stroke-dasharray='4 4'/%3E%3C/svg%3E\") 0 0/120px 62px repeat-x;animation:gt-route 6s linear infinite}\n.gt-carto-lien b{font:400 15px/1 var(--gl-titre);font-style:italic;text-transform:uppercase;letter-spacing:.01em}\n.gt-carto-lien small{font-size:9.5px;font-weight:800;line-height:1;letter-spacing:.08em;text-transform:uppercase;color:#7FD3D4}\n.gt-carto-fl{position:absolute;right:9px;bottom:9px;width:16px;height:16px;color:var(--gl-jaune);animation:gt-fleche 1.8s ease-in-out infinite}\n@keyframes gt-fleche{0%,100%{transform:translate(0,0)}50%{transform:translate(2px,-2px)}}\n@keyframes gt-route{to{background-position:-120px 0}}\n.gt-carto-reduire{position:absolute;top:-9px;right:-9px;z-index:2;display:grid;place-items:center;width:24px;height:24px;padding:0;border:0;border-radius:50%;background:#fff;color:var(--gl-marine);box-shadow:0 2px 8px rgba(7,16,34,.35);cursor:pointer}\n.gt-carto-reduire::before{content:'';position:absolute;inset:-10px}\n.gt-carto-reduire svg{width:12px;height:12px}\n.gt-carto-onglet{display:none}\n.gt-carto.est-replie,.gt-carto.est-range,.gt-carto.est-gene{left:0;width:40px}\n.gt-carto.est-replie .gt-carto-lien,.gt-carto.est-replie .gt-carto-reduire,.gt-carto.est-range .gt-carto-lien,.gt-carto.est-range .gt-carto-reduire,.gt-carto.est-gene .gt-carto-lien,.gt-carto.est-gene .gt-carto-reduire{display:none}\n.gt-carto.est-replie .gt-carto-onglet,.gt-carto.est-range .gt-carto-onglet,.gt-carto.est-gene .gt-carto-onglet{display:grid;place-items:center;width:100%;height:100%;padding:0;border:0;border-radius:0 12px 12px 0;background:#0B2234;color:#7FD3D4;box-shadow:0 8px 20px rgba(7,16,34,.45),inset 0 0 0 1px rgba(93,191,192,.65);cursor:pointer}\n.gt-carto-onglet svg{width:18px;height:18px}\n@media (prefers-reduced-motion:reduce){.gt-carto-lien::after,.gt-carto-fl{animation:none}.gt-carto{transition:none}}\n@media (min-width:751px){.gt-carto{display:none}}\nrdr-entete{display:block;position:relative;width:100%}\n#rdr-entete-portail{position:relative;z-index:2147482000;font-family:var(--gl-texte);-webkit-font-smoothing:antialiased;color:var(--gl-marine)}\n#rdr-entete-portail *,#rdr-entete-portail *::before,#rdr-entete-portail *::after{box-sizing:border-box}\n:where(#rdr-entete-portail) :where(a){color:inherit;text-decoration:none}\n:where(#rdr-entete-portail) :where(ul){list-style:none;margin:0;padding:0}\n:where(#rdr-entete-portail) :where(img){display:block;max-width:none;border:0}\n:where(#rdr-entete-portail) :where(button){font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer;text-align:inherit}\n:where(#rdr-entete-portail) :where(svg){display:block}\n:where(#rdr-entete-portail) :where(h2,p){margin:0;font-weight:inherit;font-size:inherit}\n#rdr-entete-portail :focus-visible{outline:2px solid var(--gl-jaune);outline-offset:3px}\n#rdr-entete-portail svg.gl-drapeau{flex:none;width:16px;height:16px;border-radius:50%;overflow:hidden}\n#rdr-entete-portail .gl-large{position:fixed;top:var(--gl-large-top,125px);height:min(calc(100vh - var(--gl-large-top,125px)),660px)}\n#rdr-entete-portail .gl-large.gl-large--fixe{top:56px;height:min(calc(100vh - 56px),660px)}\n#rdr-entete-portail .gl-voile{top:var(--gl-large-top,0px)}\n@media (min-width:1001px) and (max-height:820px){\n#rdr-entete-portail .gl-large{height:min(calc(100vh - var(--gl-large-top,125px) - 44px),560px);min-height:380px}\n#rdr-entete-portail .gl-large.gl-large--fixe{height:min(calc(100vh - 56px - 44px),560px)}\n}\n:root{--rdr-entete-h:175px}\n@media (max-width:750px){:root{--rdr-entete-h:120px}}\nrdr-entete.est-dessus{height:0!important;min-height:0!important}\n#rdr-entete-dessus{position:absolute!important;top:0;left:0;right:0;z-index:2147481000}\n@media (min-width:1001px) and (max-height:820px){\n:root{--rdr-entete-h:136px}\n.gl.gl--dessus{height:136px}\n.gl--dessus .gl-haut{height:36px}\n.gl--dessus .gl-reseaux{gap:10px}\n.gl--dessus .gl-reseaux a{width:20px;height:20px}\n.gl--dessus .gl-reseaux img{width:15px;height:15px}\n.gl--dessus .gl-loupe{height:24px}\n.gl--dessus .gl-espace{width:184px;height:36px;font-size:10.5px}\n.gl--dessus .gl-espace img{width:22px;height:25px}\n.gl--dessus .gl-langues a,.gl--dessus .gl-langue-btn{height:36px;padding:0 12px}\n.gl--dessus .gl-barre{height:62px}\n.gl--dessus .gl-marque{width:108px;height:52px}\n.gl--dessus .gl-logo img{width:52px;height:52px}\n.gl--dessus .gl-tymal{left:42px;top:-3px;width:58px;height:58px}\n.gl--dessus .gl-tymal img{width:58px;height:58px}\n.gl--dessus .gl-entree{height:62px}\n.gl--dessus .gl-decor{right:calc(var(--gl-gout) + 216px);width:146px;height:62px}\n.gl--dessus .gl-decor img{width:146px;height:62px}\n.gl--dessus .gl-droite{width:216px;height:48px}\n.gl--dessus .gl-partenaire img{height:48px;max-width:52px}\n.gl--dessus .gl-partenaire:last-child img{height:36px}\n.gl--dessus .gl-droite .gl-partenaire{height:48px}\n.gl--dessus .gl-droite .gl-partenaire img{max-width:none}\n.gl--dessus .gl-droite .gl-partenaire:nth-child(1){width:48px}.gl--dessus .gl-droite .gl-partenaire:nth-child(1) img{width:54px;height:54px}\n.gl--dessus .gl-droite .gl-partenaire:nth-child(2){width:80px}.gl--dessus .gl-droite .gl-partenaire:nth-child(2) img{width:80px;height:80px}\n.gl--dessus .gl-droite .gl-partenaire:nth-child(3){width:40px}.gl--dessus .gl-droite .gl-partenaire:nth-child(3) img{width:60px;height:60px}\n.gl--dessus .gl-boutique img[data-anime-pose]{height:48px;margin:-4px 0}\n.gl--dessus .gl-boutique{font-size:9px}\n.gl--dessus .gl-boutique{gap:3px}\n.gl--dessus .gl-boutique img{height:20px;max-width:88px}\n.gl--dessus .gl-bande{height:38px}\n.gl--dessus .gl-dates{font-size:11px}\n.gl--dessus .gl-cadran{width:30px;height:30px}\n.gl--dessus .gl-compte b{font-size:12.5px}\n.gl--dessus .gl-compte b[data-u=\"j\"]{font-size:16px}\n.gl--dessus .gl-alpina img{height:15px}\n.gl--dessus .gl-depuis{font-size:7.5px}\n.gl--dessus .gl-depuis:not(:empty)+.gl-compte b{font-size:11.5px}\n.gl--dessus .gl-depuis:not(:empty)+.gl-compte b[data-u=\"j\"]{font-size:14.5px}\n}\n@media (min-width:1001px) and (max-height:700px){\n:root{--rdr-entete-h:124px}\n.gl.gl--dessus{height:124px}\n.gl--dessus .gl-haut,.gl--dessus .gl-espace,.gl--dessus .gl-langues a,.gl--dessus .gl-langue-btn{height:34px}\n.gl--dessus .gl-barre,.gl--dessus .gl-entree{height:56px}\n.gl--dessus .gl-marque{width:100px;height:48px}\n.gl--dessus .gl-logo img{width:48px;height:48px}\n.gl--dessus .gl-decor,.gl--dessus .gl-decor img{width:132px;height:56px}\n.gl--dessus .gl-droite{height:44px}\n.gl--dessus .gl-partenaire img{height:44px;max-width:48px}\n.gl--dessus .gl-partenaire:last-child img{height:33px}\n.gl--dessus .gl-droite .gl-partenaire{height:44px}\n.gl--dessus .gl-droite .gl-partenaire img{max-width:none}\n.gl--dessus .gl-droite .gl-partenaire:nth-child(1){width:44px}.gl--dessus .gl-droite .gl-partenaire:nth-child(1) img{width:50px;height:50px}\n.gl--dessus .gl-droite .gl-partenaire:nth-child(2){width:74px}.gl--dessus .gl-droite .gl-partenaire:nth-child(2) img{width:74px;height:74px}\n.gl--dessus .gl-droite .gl-partenaire:nth-child(3){width:38px}.gl--dessus .gl-droite .gl-partenaire:nth-child(3) img{width:56px;height:56px}\n.gl--dessus .gl-boutique img[data-anime-pose]{height:44px;margin:-3px 0}\n.gl--dessus .gl-boutique img{height:18px;max-width:80px}\n.gl--dessus .gl-bande{height:34px}\n.gl--dessus .gl-cadran{width:26px;height:26px}\n}\nhtml[data-rch] .gl-tymal::after,html[data-rch] .gl-tymal-p::after,html[data-rch] .gt-ty::after{content:var(--rch-n);position:absolute;right:-6px;top:-2px;min-width:24px;height:20px;padding:0 5px;border-radius:999px;background:#FCF150;color:#16355D;font:800 10.5px/20px var(--gl-texte);text-align:center;box-shadow:0 0 0 2px #fff;pointer-events:none}\nhtml[data-rch] .gt-ty::after{right:2px;top:8px}\n.gl-tymal[data-rch-href],.gl-tymal-p[data-rch-href],.gt-ty[data-rch-href]{cursor:pointer}\n.rch-bord{position:fixed;z-index:2147482990;width:clamp(66px,17vw,88px);height:clamp(89px,23vw,119px);padding:0;margin:0;border:0;background:none;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.rch-bord--d{right:0;top:44vh}\n.rch-bord--g{left:0;top:27vh}\n.rch-bord-qui{position:absolute;inset:0;transition:transform .45s cubic-bezier(.3,1.3,.5,1)}\n.rch-bord img{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;user-select:none}\n.rch-bord--d .rch-bord-qui{transform:translateX(105%)}\n.rch-bord--d img{transform:scaleX(-1)}\n.rch-bord--d.rch-guette .rch-bord-qui{transform:translateX(50%)}\n.rch-bord--d.rch-attrape .rch-bord-qui{transform:translateX(6%)}\n.rch-bord--g .rch-bord-qui{transform:translateX(-105%)}\n.rch-bord--g.rch-guette .rch-bord-qui{transform:translateX(-50%)}\n.rch-bord--g.rch-attrape .rch-bord-qui{transform:translateX(-6%)}\n.rch-onde{position:fixed;z-index:2147482991;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.75),rgba(255,255,255,0) 70%);pointer-events:none;animation:rch-onde .6s ease-out forwards}\n@keyframes rch-onde{from{transform:scale(.3);opacity:1}to{transform:scale(2.2);opacity:0}}\n.rch-bandeau{position:fixed;left:50%;top:14px;z-index:2147483301;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 24px);padding:8px 16px 8px 8px;border-radius:999px;background:#fff;color:#16355D;font:800 14px/1.25 var(--gl-texte);box-shadow:0 14px 34px rgba(0,0,0,.35);transform:translate(-50%,-160%);transition:transform .5s cubic-bezier(.2,1.35,.4,1)}\n.rch-bandeau img{flex:none;width:36px;height:44px;object-fit:contain}\n.rch-bandeau.rch-vu{transform:translate(-50%,0)}\n.rch-voile{position:fixed;inset:0;z-index:2147483300;display:grid;place-items:center;padding:14px;background:radial-gradient(circle at 50% 40%,rgba(22,53,93,.55),rgba(5,8,18,.85));opacity:0;transition:opacity .3s;font-family:var(--gl-texte);-webkit-font-smoothing:antialiased;color:#fff}\n.rch-voile *,.rch-voile *::before,.rch-voile *::after{box-sizing:border-box}\n.rch-voile.rch-vu{opacity:1}\n.rch-boite{position:relative;width:min(460px,100%);max-height:calc(100dvh - 28px);overflow:auto;border-radius:24px 8px 24px 8px;background:linear-gradient(160deg,#1d4474 0%,#16355D 45%,#0E1F3D 100%);box-shadow:0 30px 70px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.12);padding:22px 22px 20px;text-align:center;transform:translateY(40px) scale(.94);transition:transform .55s cubic-bezier(.2,1.35,.4,1);scrollbar-width:none}\n.rch-boite::-webkit-scrollbar{display:none}\n.rch-voile.rch-vu .rch-boite{transform:none}\n.rch-boite::before{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(120% 70% at 50% 0%,rgba(252,241,80,.18),transparent 60%)}\n.rch-fermer{position:absolute;right:10px;top:10px;z-index:2;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.1);display:grid;place-items:center;cursor:pointer}\n.rch-fermer svg{width:16px;height:16px;stroke:#fff;stroke-width:2.4;fill:none;stroke-linecap:round}\n.rch-voile :focus-visible{outline:2px solid #FCDD00;outline-offset:3px}\n.rch-sur{position:relative;margin:0;font-weight:800;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#5DBFC0}\n.rch-titre{position:relative;margin:4px 0 0;font-family:var(--gl-titre);font-style:italic;font-weight:400;text-transform:uppercase;line-height:1.02;font-size:clamp(30px,5vw,40px);color:#fff}\n.rch-titre em{font-style:inherit;color:#FCF150}\n.rch-scene{position:relative;height:150px;width:200px;margin:6px auto 2px}\n.rch-pop{position:absolute;left:50%;bottom:0;height:100%;width:auto;max-width:170px;object-fit:contain;translate:-50% 0;transform:translateY(40px) scale(.3) rotate(-14deg);opacity:0;transition:transform .7s cubic-bezier(.2,1.35,.4,1) .1s,opacity .2s .1s}\n.rch-voile.rch-vu .rch-pop{transform:none;opacity:1}\n.rch-etincelle{position:absolute;left:50%;top:55%;width:10px;height:10px;margin:-5px;border-radius:2px;background:var(--rch-c,#FCF150);opacity:0}\n.rch-voile.rch-vu .rch-etincelle{animation:rch-etincelle 1s cubic-bezier(.2,.8,.3,1) .25s forwards}\n@keyframes rch-etincelle{0%{transform:rotate(var(--rch-a)) translateY(0) scale(.4);opacity:1}100%{transform:rotate(var(--rch-a)) translateY(-120px) scale(1) rotate(180deg);opacity:0}}\n.rch-message{position:relative;margin:6px 0 0;font-size:14.5px;line-height:1.55;color:rgba(255,255,255,.74)}\n.rch-message b{color:#fff}\n.rch-message--fin{margin-top:18px}\n.rch-carnet{position:relative;display:flex;justify-content:center;gap:10px;margin:16px 0 4px}\n.rch-fanion{position:relative;width:56px;height:70px;display:grid;place-items:center;padding-bottom:10px;background:rgba(255,255,255,.08);clip-path:polygon(0 0,100% 0,100% 100%,50% 84%,0 100%);transition:background .3s}\n.rch-fanion img{width:42px;height:48px;object-fit:contain;filter:brightness(0) invert(1);opacity:.14}\n.rch-fanion span{position:absolute;bottom:14px;font-weight:800;font-size:10px;color:rgba(255,255,255,.5)}\n.rch-fanion.rch-pris{background:var(--rch-c)}\n.rch-fanion.rch-pris img{filter:none;opacity:1}\n.rch-fanion.rch-pris span{display:none}\n.rch-fanion.rch-neuf{animation:rch-tamponne .6s cubic-bezier(.5,1.6,.5,1) .7s both}\n@keyframes rch-tamponne{0%{transform:scale(1.8) rotate(-12deg);opacity:.2}100%{transform:none;opacity:1}}\n.rch-indice{position:relative;margin-top:14px;padding:14px 16px 14px 58px;border-radius:16px;background:#F7F1E1;color:#3a2e14;text-align:left;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}\n.rch-bouteille{position:absolute;left:12px;top:50%;width:34px;height:34px;margin-top:-17px}\n.rch-indice small{display:block;font-weight:800;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#a07a2c}\n.rch-indice p{margin:3px 0 0;font-size:15px;line-height:1.45;font-weight:600;font-style:italic}\n.rch-actions{position:relative;display:flex;flex-direction:column;gap:8px;margin-top:16px}\n.rch-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:48px;padding:6px 20px;border:0;border-radius:3px 15px 3px 15px;font:800 14px/1.2 var(--gl-texte);text-decoration:none;cursor:pointer}\n.rch-btn small{font-weight:600;font-size:11.5px;opacity:.75}\n.rch-plein{background:#FCF150;color:#16355D}\n.rch-plein:hover{background:#fff;color:#16355D}\n.rch-ligne{background:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35);color:#fff}\n.rch-ligne:hover{background:rgba(255,255,255,.08);color:#fff}\n.rch-tournee{position:relative;display:inline-block;margin-top:12px;font-weight:700;font-size:12px;color:rgba(255,255,255,.74);text-decoration:underline;text-underline-offset:3px}\n.rch-tournee:hover{color:#fff}\n.rch-medaille{position:relative;width:150px;height:150px;margin:8px auto 0}\n.rch-disque{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 200deg,#FCF150,#EFA253,#5DBFC0,#56BCF6,#FCF150);transform:scale(.2) rotate(-90deg);opacity:0;transition:transform .8s cubic-bezier(.2,1.35,.4,1) .2s,opacity .3s .2s}\n.rch-disque::after{content:'';position:absolute;inset:7px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#24548c,#0E1F3D)}\n.rch-medaille img{position:absolute;left:50%;bottom:8px;z-index:1;width:104px;height:128px;margin-left:-52px;object-fit:contain;transform:translateY(30px) scale(.4);opacity:0;transition:transform .7s cubic-bezier(.2,1.35,.4,1) .6s,opacity .2s .6s}\n.rch-ruban{position:absolute;left:50%;bottom:-8px;z-index:2;transform:translateX(-50%) scale(.3);opacity:0;padding:6px 14px;border-radius:4px;background:#FCF150;color:#16355D;font-family:var(--gl-titre);font-style:italic;font-size:14px;white-space:nowrap;box-shadow:0 8px 18px rgba(0,0,0,.35);transition:transform .5s cubic-bezier(.2,1.35,.4,1) 1s,opacity .2s 1s}\n.rch-voile.rch-vu .rch-disque,.rch-voile.rch-vu .rch-medaille img{transform:none;opacity:1}\n.rch-voile.rch-vu .rch-ruban{transform:translateX(-50%);opacity:1}\n.rch-confettis{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none}\n.rch-confetti{position:absolute;top:-10px;width:8px;height:14px;border-radius:2px;opacity:0;pointer-events:none}\n.rch-voile.rch-vu .rch-confetti{animation:rch-confetti 2.6s cubic-bezier(.25,.6,.4,1) forwards}\n@keyframes rch-confetti{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--rch-dx),520px) rotate(var(--rch-r));opacity:0}}\n@media (max-height:820px){\n.rch-titre{font-size:30px}\n.rch-scene{height:104px}\n.rch-carnet{margin:10px 0 2px;gap:8px}\n.rch-fanion{width:48px;height:60px}\n.rch-fanion img{width:34px;height:40px}\n.rch-indice{margin-top:10px;padding:10px 14px 10px 54px}\n.rch-actions{margin-top:12px}\n.rch-btn{min-height:42px}\n.rch-message{font-size:13.5px}\n.rch-medaille{width:128px;height:128px}\n.rch-medaille img{width:88px;height:108px;margin-left:-44px}\n.rch-boite{padding:18px 18px 16px}\n}\n@media (prefers-reduced-motion:reduce){\n.rch-voile,.rch-voile *,.rch-bandeau,.rch-bord-qui{animation:none!important;transition-duration:.01s!important}\n}";
const __arborescence = (function () {
const SM = { panneau: 'villages', lien: '/saint-malo' };

const ARBORESCENCE = {
  fr: [
    

    { cle: 'actualites', libelle: 'Actualités', lien: '/medias-actualites', lienMenu: '/medias-actualites', panneau: 'actus', prefixes: ['/post'],
      liens: [
        { libelle: 'Actualités', lien: '/medias-actualites?cat=actualites' },
        { libelle: 'Photos', lien: '/medias-actualites?cat=image' },
        { libelle: 'Vidéos', lien: '/medias-actualites?cat=video' },
        { libelle: 'Audio', lien: '/medias-actualites?cat=audio' }    
      ] },
    { cle: 'programme', libelle: 'Programmation', lien: '/programmation', lienMenu: '/programmation', panneau: 'programme', liens: [] },    
    { cle: 'skippers', libelle: 'Skippers', lien: '/skippers', lienMenu: '/skippers', panneau: 'skippers',
      liens: [{ libelle: 'Skippers', lien: '/skippers' }] },
    

    { cle: 'village', libelle: 'Village de Saint-Malo', lien: '/saint-malo', panneau: 'villages', dates: SM, sansTout: true, faq: { libelle: 'Vos questions sur le village', lien: '/faq#village' },
      liens: [
        { libelle: 'Présentation', lien: '/saint-malo', source: SM, date: true },
        { libelle: 'Préparer sa venue', lien: '/se-rendre-au-village', picto: 'itineraire', source: { panneau: 'engagements', lien: '/se-rendre-au-village' } },
        { libelle: 'Covoiturage', lien: 'https://covoiturage.routedurhum.com/', picto: 'voiture', image: { panneau: 'villages', lien: 'https://covoiturage.routedurhum.com/' } },
        { libelle: 'Plan interactif', lien: '/carte-village-saint-malo', picto: 'carte', image: 'wix:image://v1/547c0f_c1fe9e114419474891bbdacaa47fc632~mv2.avif/plan-interactif-village.avif' },
        { libelle: 'Suivre le départ', lien: '/suivre-le-depart', picto: 'voile', image: 'wix:image://v1/547c0f_4595978e1a434bb6a48fa5507ad1a35c~mv2.avif/suivre-le-depart.avif' }
      ] },
    { cle: 'a-propos', libelle: 'À propos', panneau: 'a-propos',
      liens: [
        { libelle: "Qu'est-ce que la Route du Rhum", lien: '/qu-est-ce-que-la-route-du-rhum', source: { panneau: 'a-propos', lien: '/qu-est-ce-que-la-route-du-rhum' } },
        { libelle: 'Héritage', lien: '/heritage', source: { panneau: 'a-propos', lien: '/heritage' } },
        { libelle: 'Bateaux', lien: '/bateaux', source: { panneau: 'a-propos', lien: '/bateaux' } },
        { libelle: 'Édition 2022', lien: '/edition-2022', source: { panneau: 'a-propos', lien: '/edition-2022' } },
        { libelle: 'Parcours', lien: '/parcours', picto: 'parcours', image: 'wix:image://v1/7bb303_85dbcc095ad54780a2c7454015771488~mv2.avif/parcours-officiel-2026.avif' },
        { libelle: 'Nos partenaires', lien: '/nos-partenaires', source: { panneau: 'entreprises', lien: '/nos-partenaires' } }
      ] },
    { cle: 'engagements', libelle: 'Engagements', panneau: 'engagements',
      liens: [
        { libelle: "Terres d'engagements", lien: '/terres-engagements', source: { panneau: 'engagements', lien: '/terres-engagements' } },
        { libelle: 'Protéger le littoral', lien: '/proteger-littoral', source: { panneau: 'engagements', lien: '/proteger-littoral' } },
        { libelle: 'Kit pédagogique', lien: '/kit-pedagogique', groupe: 'Route du Rhum Junior', source: { panneau: 'engagements', lien: '/kit-pedagogique' } },
        { libelle: 'Cartographie enfant', bientot: true, groupe: 'Route du Rhum Junior', picto: 'globe', image: 'wix:image://v1/df962b_7bef857bacc34afea1cab73344577484~mv2.webp/application-suivi.webp' }
      ] }
  ],
  

  en: [
    { cle: 'actualites', libelle: 'News', lien: '/medias-actualites', lienMenu: '/medias-actualites', panneau: 'actus', prefixes: ['/post'],
      liens: [
        { libelle: 'News', lien: '/medias-actualites?cat=news' },
        { libelle: 'Photos', lien: '/medias-actualites?cat=image' },
        { libelle: 'Videos', lien: '/medias-actualites?cat=video' },
        { libelle: 'Audio', lien: '/medias-actualites?cat=audio' }
      ] },
    { cle: 'programme', libelle: 'Programme', lien: '/programmation', lienMenu: '/programmation', panneau: 'programme', liens: [] },
    { cle: 'skippers', libelle: 'Skippers', lien: '/skippers', lienMenu: '/skippers', panneau: 'skippers',
      liens: [{ libelle: 'Skippers', lien: '/skippers' }] },
    { cle: 'village', libelle: 'Saint-Malo race village', lien: '/saint-malo', panneau: 'villages', dates: SM, sansTout: true, faq: { libelle: 'Village FAQ', lien: '/faq#village' },
      liens: [
        { libelle: 'Overview', lien: '/saint-malo', source: SM, date: true },
        { libelle: 'Plan your visit', lien: '/se-rendre-au-village', picto: 'itineraire', source: { panneau: 'engagements', lien: '/se-rendre-au-village' } },
        { libelle: 'Carpooling', lien: 'https://covoiturage.routedurhum.com/', picto: 'voiture', image: { panneau: 'villages', lien: 'https://covoiturage.routedurhum.com/' } },
        { libelle: 'Interactive map', lien: '/carte-village-saint-malo', picto: 'carte', image: 'wix:image://v1/547c0f_c1fe9e114419474891bbdacaa47fc632~mv2.avif/plan-interactif-village.avif' },
        { libelle: 'Follow the start', lien: '/suivre-le-depart', picto: 'voile', image: 'wix:image://v1/547c0f_4595978e1a434bb6a48fa5507ad1a35c~mv2.avif/suivre-le-depart.avif' }
      ] },
    { cle: 'a-propos', libelle: 'About', panneau: 'a-propos',
      liens: [
        { libelle: 'What is the Route du Rhum', lien: '/qu-est-ce-que-la-route-du-rhum', source: { panneau: 'a-propos', lien: '/qu-est-ce-que-la-route-du-rhum' } },
        { libelle: 'Heritage', lien: '/heritage', source: { panneau: 'a-propos', lien: '/heritage' } },
        { libelle: 'Boats', lien: '/bateaux', source: { panneau: 'a-propos', lien: '/bateaux' } },
        { libelle: '2022 edition', lien: '/edition-2022', source: { panneau: 'a-propos', lien: '/edition-2022' } },
        { libelle: 'Race course', lien: '/parcours', picto: 'parcours', image: 'wix:image://v1/7bb303_85dbcc095ad54780a2c7454015771488~mv2.avif/parcours-officiel-2026.avif' },
        { libelle: 'Our partners', lien: '/nos-partenaires', source: { panneau: 'entreprises', lien: '/nos-partenaires' } }
      ] },
    { cle: 'engagements', libelle: 'Commitments', panneau: 'engagements',
      liens: [
        { libelle: 'Terres d\'engagements', lien: '/terres-engagements', source: { panneau: 'engagements', lien: '/terres-engagements' } },
        { libelle: 'Protecting the coastline', lien: '/proteger-littoral', source: { panneau: 'engagements', lien: '/proteger-littoral' } },
        { libelle: 'Educational kit', lien: '/kit-pedagogique', groupe: 'Route du Rhum Junior', source: { panneau: 'engagements', lien: '/kit-pedagogique' } },
        { libelle: 'Kids race tracking', bientot: true, groupe: 'Route du Rhum Junior', picto: 'globe', image: 'wix:image://v1/df962b_7bef857bacc34afea1cab73344577484~mv2.webp/application-suivi.webp' }
      ] }
  ]
};

const MOMENTS_REPLI = {
  'direct-youtube': '2026-11-01T11:45:00Z',
  depart: '2026-11-01T12:02:00Z'
};

 
const CALENDRIER_FIGE = {"moments":{"ouverture-village":"2026-10-20T10:00:00.000Z","depart":"2026-11-01T12:02:00.000Z","direct-youtube":"2026-11-01T11:45:00.000Z","entete-depart":"2026-10-29T23:30:00.000Z","entete-course":"2026-11-01T14:30:00.000Z","menu-guadeloupe":"2026-11-01T21:00:00.000Z","ouverture-classement":"2026-10-31T09:29:00.992Z","ouverture-cartographie":"2026-10-29T23:30:00.000Z","ouverture-suivre-arrivees":"2026-11-07T13:15:00.000Z","fin-course":"2026-12-03T12:02:00.000Z"},"apercu":"a01ac530"};
 
const MOMENTS_FIGES = CALENDRIER_FIGE.moments || {};
const GUA = { panneau: 'villages', lien: '/guadeloupe' };
const IMG = {
  carto: 'wix:image://v1/df962b_15636b14c2244117b3e924669b0f9626~mv2.webp/cartographie.webp',
  cartoJunior: 'wix:image://v1/df962b_243d4d6e385449e49f766f6d4b53ef9e~mv2.png/carto-junior.png',
  depart: 'wix:image://v1/547c0f_4595978e1a434bb6a48fa5507ad1a35c~mv2.avif/suivre-le-depart.avif',
  ultims: 'wix:image://v1/7bb303_9468348c82c44ff99b715e9a81744afb~mv2.png/ultims-couchant.png',
  parcours: 'wix:image://v1/7bb303_85dbcc095ad54780a2c7454015771488~mv2.avif/parcours-officiel-2026.avif',
  

  classement: 'wix:image://v1/df962b_6777314d1dc14868a0a1023fb4db4c5a~mv2.jpg/menu-classement-classes.jpg',
  jeu: 'wix:image://v1/df962b_230c6a519e314083903301ba0899ef39~mv2.jpg/menu-jeu-virtual-regatta.jpg'
};
const VR = 'https://click.virtualregatta.com/?li=5811';
const ent = (lang, cle) => ARBORESCENCE[lang].find((e) => e.cle === cle);

function laCourseFinie(lang) {
  const en = lang === 'en';
  return {
    cle: 'course', libelle: en ? 'The race' : 'La course', lien: '/classement', panneau: 'course', sansTout: true,
    prefixes: ['/classement', '/ranking', '/cartographie', '/parcours', '/bateaux', '/saint-malo', '/guadeloupe', '/suivre-le-depart', '/suivre-les-arrivees', '/programmation', '/carte-village-saint-malo'],
    titre: en ? 'The 2026 edition' : "L'édition 2026",
    sous: en ? 'The final rankings, the race tracker, the boats, the course and the two race villages.' : 'Le classement final, la cartographie, les bateaux, le parcours et les deux villages.',
    faq: null,
    liens: [
      { libelle: en ? 'Final rankings' : 'Classement final', lien: '/classement', bientotAvant: 'ouverture-classement', sansHeure: true, picto: 'classement', image: IMG.classement, al: 't', sous: en ? 'Six classes, every finishing time' : 'Les six classes, tous les temps' },
       
      { libelle: en ? 'Race tracker 2026' : 'Cartographie 2026', lien: '/cartographie', picto: 'carte', image: IMG.carto, sous: en ? "Every boat's track, start to finish" : "La trace de chaque bateau, du départ à l'arrivée" },
      { libelle: en ? 'Boats' : 'Bateaux', lien: '/bateaux', source: { panneau: 'a-propos', lien: '/bateaux' } },
      { libelle: en ? 'Race course' : 'Parcours', lien: '/parcours', picto: 'parcours', image: IMG.parcours, sous: en ? 'From Saint-Malo to Pointe-à-Pitre' : 'De Saint-Malo à Pointe-à-Pitre' },
      { libelle: en ? 'Saint-Malo race village' : 'Village de Saint-Malo', lien: '/saint-malo', source: SM, date: true },
      { libelle: en ? 'Guadeloupe race village' : 'Village de Guadeloupe', lien: '/guadeloupe', source: GUA, date: true }
    ]
  };
}
function laCourse(lang, apres) {
  const en = lang === 'en';
  return {
    cle: 'course', libelle: en ? 'The race' : 'La course', lien: apres ? '/cartographie' : '/suivre-le-depart', panneau: 'course', sansTout: true,
    prefixes: ['/classement', '/ranking', '/cartographie', '/suivre-le-depart', '/parcours'],
    titre: en ? 'Follow the race' : 'Suivre la course',
    sous: apres
      ? (en ? 'Follow the fleet across the Atlantic, from Saint-Malo to Pointe-à-Pitre.' : 'Suivez la flotte sur l\'Atlantique, de Saint-Malo à Pointe-à-Pitre.')
      : (en ? 'Follow the fleet on the race tracker, from the harbour to Pointe-à-Pitre.' : 'Suivez la flotte sur la cartographie, du port jusqu\'à Pointe-à-Pitre.'),
    faq: apres ? null : { libelle: en ? 'How to follow the start' : 'Comment suivre le départ', lien: '/suivre-le-depart' },
    liens: (apres
      ? [
          { libelle: en ? 'Race tracker' : 'Cartographie', lien: '/cartographie', picto: 'carte', image: IMG.carto, sous: en ? 'Every boat, at every position report' : 'Toute la flotte, à chaque pointage' },
          { libelle: en ? 'Rankings' : 'Classement', lien: '/classement', bientotAvant: 'ouverture-classement', sansHeure: true, picto: 'classement', image: IMG.classement, al: 't', sous: en ? 'Six classes, every position report' : 'Les six classes, à chaque pointage' },
          

          { libelle: en ? 'Follow the finishes' : 'Suivre les arrivées', lien: '/suivre-les-arrivees', bientotAvant: 'ouverture-suivre-arrivees', sansHeure: true, picto: 'voile', image: GUA_IMG.villages, sous: en ? 'Pointe-à-Pitre, from 8 November' : 'Pointe-à-Pitre, dès le 8 novembre' }
        ]
      : [
          { libelle: en ? 'Follow the start' : 'Suivre le départ', lien: '/suivre-le-depart', picto: 'voile', image: IMG.depart, sous: en ? 'Sunday 1:02 pm, live' : 'Dimanche 13 h 02, en direct' },
          { libelle: en ? 'Race tracker' : 'Cartographie', lien: '/cartographie', bientotAvant: 'ouverture-cartographie', picto: 'carte', image: IMG.carto, sous: en ? 'Every boat, at every position report' : 'Toute la flotte, à chaque pointage' },
          { libelle: en ? 'Rankings' : 'Classement', lien: '/classement', bientotAvant: 'ouverture-classement', sansHeure: true, picto: 'classement', image: IMG.classement, al: 't', sous: en ? 'Six classes, every position report' : 'Les six classes, à chaque pointage' }
        ]
    ).concat([
      { libelle: en ? 'Race course' : 'Le parcours', lien: '/parcours', picto: 'parcours', image: IMG.parcours, sous: en ? 'From Saint-Malo to Pointe-à-Pitre' : 'De Saint-Malo à Pointe-à-Pitre' },
      { libelle: en ? 'Play the official game' : 'Jouer au jeu officiel', lien: VR, picto: 'manette', image: IMG.jeu, sous: 'Virtual Regatta' }
    ])
  };
}

const GUA_IMG = {
  venue: 'wix:image://v1/547c0f_a93eb849bc914ad9bc053ba279699491~mv2.avif/macte-vu-du-ciel.avif',
  programme: 'wix:image://v1/f7bdc2_213188ec8ec44e289e19d1b21cbd85a4~mv2.jpg/village-arrivee-musiciens.jpg',
  villages: 'wix:image://v1/df962b_5b67262245ed43399be52b6a0e277161~mv2.jpg/macte-trimaran.jpg'
};
function villageGuadeloupe(lang) {
  const en = lang === 'en';
  return {
    cle: 'guadeloupe', libelle: en ? 'Guadeloupe race village' : 'Village de Guadeloupe', lien: '/guadeloupe', panneau: 'guadeloupe', dates: GUA, sansTout: true,
    faq: { libelle: en ? 'Finish FAQ' : "Vos questions sur l'arrivée", lien: '/faq#arrivee' },
    liens: [
      { libelle: en ? 'Overview' : 'Présentation', lien: '/guadeloupe', source: GUA, date: true },
      { libelle: en ? 'Plan your visit' : 'Préparer sa venue', lien: '/guadeloupe#venue', picto: 'itineraire', image: GUA_IMG.venue, sous: en ? 'The MACTe, Pointe-à-Pitre' : 'Au MACTe, à Pointe-à-Pitre' },
      { libelle: en ? 'Programme' : 'Programmation', lien: '/programmation', picto: 'calendrier', image: GUA_IMG.programme, sous: en ? 'The finish villages, day by day' : "Les villages de l'arrivée, jour après jour" },
      { libelle: en ? 'The three villages' : 'Les trois villages', lien: '/guadeloupe#villages', picto: 'carte', image: GUA_IMG.villages, sous: 'MACTe, Bas-du-Fort, Basse-Terre' }
    ]
  };
}
function engagements(lang, apres) {
  const e = ent(lang, 'engagements');
  return Object.assign({}, e, { liens: e.liens.map((l) => (l.picto === 'globe'
    ? Object.assign({}, l, { bientot: false, bientotAvant: apres ? '' : 'ouverture-cartographie', lien: '/cartographie?mode=enfant', image: IMG.cartoJunior })
    : l)) });
}
 
const phase = (lang, etape) => {
  const v = (cle) => ent(lang, cle);
  const apres = etape !== 'depart';
  if (etape === 'fin') {
    

    const skippers = Object.assign({}, v('skippers'), { libelle: 'Skippers 2026', liens: [{ libelle: 'Skippers 2026', lien: '/skippers' }] });
    const aPropos = Object.assign({}, v('a-propos'), { liens: v('a-propos').liens.filter((l) => l.lien !== '/parcours' && l.lien !== '/bateaux') });
    return [v('actualites'), laCourseFinie(lang), skippers, aPropos, engagements(lang, true)];
  }
  const village = Object.assign({}, v('village'), { libelle: lang === 'en' ? 'Race village' : 'Village', titre: v('village').libelle });
  return etape === 'guadeloupe'
    ? [v('actualites'), laCourse(lang, true), v('skippers'), villageGuadeloupe(lang), v('a-propos'), engagements(lang, true)]
    : [v('actualites'), laCourse(lang, apres), v('programme'), v('skippers'), village, v('a-propos'), engagements(lang, apres)];
};
const PHASES_MENU = [
  { moment: 'entete-depart', fr: phase('fr', 'depart'), en: phase('en', 'depart') },
  { moment: 'entete-course', fr: phase('fr', 'course'), en: phase('en', 'course') },
  { moment: 'menu-guadeloupe', fr: phase('fr', 'guadeloupe'), en: phase('en', 'guadeloupe') },
  { moment: 'fin-course', fr: phase('fr', 'fin'), en: phase('en', 'fin') }
];

return { ARBORESCENCE, MOMENTS_REPLI, MOMENTS_FIGES, PHASES_MENU };
})();

const __programme = (function () {
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const sansEmoji = (s) => String(s || '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/\s{2,}/g, ' ').trim();
const minutes = (h) => { const m = String(h || '').match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
 
const finMinutes = (a) => { const d = minutes(a.debut), f = minutes(a.fin); return f == null ? (d == null ? 24 * 60 : d + 60) : (d != null && f < d ? f + 24 * 60 : f); };
const joursEntre = (a, b) => Math.round((Date.UTC(+b.slice(0, 4), +b.slice(5, 7) - 1, +b.slice(8, 10)) - Date.UTC(+a.slice(0, 4), +a.slice(5, 7) - 1, +a.slice(8, 10))) / 86400000);
const parHeure = (x, y) => (x.date < y.date ? -1 : x.date > y.date ? 1 : (minutes(x.debut) ?? -1) - (minutes(y.debut) ?? -1));

function fusionner(liste) {
  const parCle = new Map();
  const sortie = [];
  liste.forEach((a) => {
    const k = a.date + '|' + (a.debut || '') + '|' + a.cat + '|' + (a.photo || norm(a.titre));
    const deja = parCle.get(k);
    if (deja) { if (a.lieu && !deja.lieux.includes(a.lieu)) deja.lieux.push(a.lieu); deja.payant = deja.payant || !!a.payant; return; }
    const item = { titre: sansEmoji(a.titre), date: a.date, debut: a.debut || '', fin: a.fin || '', lieux: a.lieu ? [a.lieu] : [], cat: a.cat, catLib: a.catLib, photo: a.photo || '', payant: !!a.payant, vedette: !!a.vedette, _a: a };
    parCle.set(k, item);
    sortie.push(item);
  });
  return sortie;
}

function resumer(JEU, maintenant) {
  const jours = (JEU.jours || []).slice().sort();
  const ouverture = jours[0], fermeture = jours[jours.length - 1];
  const auj = maintenant.date, heure = maintenant.minutes;
  const anims = (JEU.animations || []).filter((a) => a.type !== 'guadeloupe').slice().sort(parHeure);
  const etat = auj < ouverture ? 'avant' : auj > fermeture ? 'apres' : 'pendant';

  

  const jour = etat === 'avant' ? ouverture : auj;
  const h = etat === 'avant' ? 0 : heure;
  const duJour = fusionner(anims.filter((a) => a.date === jour));
  let items = duJour.filter((a) => a.vedette && finMinutes(a._a) > h);
  let mode = 'vedettes';
  

  if (items.length && items.length < 3) {
    const deja = new Set(items);
    const suite = duJour.filter((a) => !deja.has(a) && minutes(a.debut) != null && minutes(a.debut) >= h && finMinutes(a._a) - minutes(a.debut) <= 240);
    items = items.concat(suite.slice(0, 3 - items.length)).sort((x, y) => (minutes(x.debut) ?? -1) - (minutes(y.debut) ?? -1));
  }
  if (!items.length) {
    items = duJour.filter((a) => minutes(a.debut) != null && minutes(a.debut) >= h).slice(0, 3);
    mode = 'suite';
  }
  if (!items.length) {
    items = duJour.filter((a) => minutes(a.debut) != null && minutes(a.debut) < h && finMinutes(a._a) > h).slice(0, 3);
    mode = 'encours';
  }
  if (etat === 'apres') { items = []; mode = 'vedettes'; }

   
  const vus = new Set(items.map((a) => norm(a.titre)));
  const aVenir = fusionner(anims.filter((a) => a.vedette && a.date > jour)).filter((a) => {
    const k = norm(a.titre);
    if (vus.has(k)) return false;
    vus.add(k);
    return true;
  }).slice(0, 6);

   
  const restants = anims.filter((a) => a.date >= (etat === 'avant' ? ouverture : auj) && jours.includes(a.date));
  const compte = new Map();
  

  restants.forEach((a) => { if (!a.cat) return; const t = compte.get(a.cat) || { slug: a.cat, lib: a.catLib, n: 0 }; t.n++; compte.set(a.cat, t); });
  const themes = [...compte.values()].sort((x, y) => y.n - x.n);

  const journees = (JEU.journees || []).filter((j) => j.date >= auj).map((j) => ({ date: j.date, titre: sansEmoji(j.titre), partenaire: j.partenaire || '', image: j.image || '', couleur: j.couleur || '' }));

  return {
    etat, ouverture, fermeture, jour,
    joursAvant: etat === 'avant' ? joursEntre(auj, ouverture) : 0,
    temps: { items: items.map(({ _a, ...x }) => x), mode },
    aVenir: aVenir.map(({ _a, ...x }) => x),
    themes, journees
  };
}

function maintenantParis(simule) {
  const m = String(simule || '').match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{1,2}):(\d{2}))?$/);
  if (m) return { date: m[1], minutes: m[2] ? +m[2] * 60 + +m[3] : 0, simule: true };
  try {
    const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const g = (k) => (p.find((x) => x.type === k) || {}).value;
    return { date: g('year') + '-' + g('month') + '-' + g('day'), minutes: (+g('hour') % 24) * 60 + +g('minute'), simule: false };
  } catch (e) {
    const d = new Date();
    return { date: d.toISOString().slice(0, 10), minutes: d.getHours() * 60 + d.getMinutes(), simule: false };
  }
}

return { resumer, maintenantParis };
})();

const __recherche = (function () {
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function normMap(s) {
  let n = '';
  const map = [];
  for (let i = 0; i < s.length; i++) {
    const d = s[i].normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    for (let k = 0; k < d.length; k++) { n += d[k]; map.push(i); }
  }
  return { n, map };
}
const jetons = (q) => norm(q).replace(/[^a-z0-9œæ]+/g, ' ').trim().split(' ').filter(Boolean);
const sansEmoji = (s) => String(s || '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/\s{2,}/g, ' ').trim();
const debutMot = (s, i) => i === 0 || !/[a-z0-9]/.test(s[i - 1]);
function trouver(s, t) {
  let i = s.indexOf(t);
  const premier = i;
  while (i >= 0) { if (debutMot(s, i)) return { i, mot: true }; i = s.indexOf(t, i + 1); }
  return premier >= 0 ? { i: premier, mot: false } : null;
}
const cheminDe = (u) => String(u || '').replace(/^https?:\/\/(www\.)?routedurhum\.com/i, '').split('#')[0].replace(/\/+$/, '') || '/';
const initiales = (p, n) => ((p || '').trim().charAt(0) + (n || '').trim().charAt(0)).toUpperCase();

const TEXTES = {
  fr: { groupes: { page: 'Pages du site', skipper: 'Skippers', article: 'Articles', faq: 'Questions fréquentes' }, page: 'Page', siteExterne: 'Site externe', voirPage: 'Voir la page',
        tousPages: { '/skippers': 'Tous les skippers', '/medias-actualites': 'Toutes les actualités', '/programmation': 'Toute la programmation' },
        nbSkippers: (n) => n + ' skippers engagés', nbArticles: (n) => n + ' articles',
        tousArticles: (q) => 'Tous les articles sur « ' + q + ' »', tousSkippers: (n) => 'Voir les ' + n + ' skippers', toutesQuestions: (n) => 'Voir les ' + n + ' questions', faqPage: 'Questions fréquentes', faqMots: 'faq questions frequentes aide reponses', parleDe: (q) => 'parle de ' + q, skipperCourt: 'Skipper', voirFiche: 'Voir sa fiche', articlesSur: (n) => n + (n > 1 ? ' articles' : ' article'), rubrique: 'Rubrique', pages: (n) => n + (n > 1 ? ' pages' : ' page'), bientot: 'Bientôt',
        encore: (n) => 'Encore ' + n + (n > 1 ? ' lettres' : ' lettre'), resultats: (n) => n ? n + (n > 1 ? ' résultats' : ' résultat') : 'Aucun résultat',
        aucun: (q) => 'Aucun résultat pour « ' + q + ' »', essayer: 'Essayez un nom de skipper, un village, une rubrique.',
        rubriques: 'Les rubriques', acces: 'Accès directs', dernieres: 'Dernières actualités', espace: 'Espace membre', service: 'Service', partenaire: 'Partenaire',
        naviguer: 'naviguer', ouvrir: 'ouvrir', fermer: 'fermer', echap: 'Échap', tous: 'Tous les skippers', skipper: 'Skipper',
        moment: 'Raccourcis du moment', essayez: 'Essayez', themes: 'La programmation par thème', fermerPalette: 'Fermer la recherche' },
  en: { groupes: { page: 'Site pages', skipper: 'Skippers', article: 'Articles', faq: 'FAQ' }, page: 'Page', siteExterne: 'External site', voirPage: 'See the page',
        tousPages: { '/skippers': 'All the skippers', '/medias-actualites': 'All the news', '/programmation': 'The whole programme' },
        nbSkippers: (n) => n + ' skippers entered', nbArticles: (n) => n + ' articles',
        tousArticles: (q) => 'All articles about “' + q + '”', tousSkippers: (n) => 'See the ' + n + ' skippers', toutesQuestions: (n) => 'See the ' + n + ' questions', faqPage: 'Frequently asked questions', faqMots: 'faq questions help answers', parleDe: (q) => 'about ' + q, skipperCourt: 'Skipper', voirFiche: 'See the profile', articlesSur: (n) => n + (n > 1 ? ' articles' : ' article'), rubrique: 'Section', pages: (n) => n + (n > 1 ? ' pages' : ' page'), bientot: 'Coming soon',
        encore: (n) => n + ' more ' + (n > 1 ? 'letters' : 'letter'), resultats: (n) => n ? n + (n > 1 ? ' results' : ' result') : 'No result',
        aucun: (q) => 'No result for “' + q + '”', essayer: 'Try a skipper, a village, a section.',
        rubriques: 'Sections', acces: 'Quick access', dernieres: 'Latest news', espace: 'Members area', service: 'Service', partenaire: 'Partner',
        naviguer: 'navigate', ouvrir: 'open', fermer: 'close', echap: 'Esc', tous: 'All skippers', skipper: 'Skipper',
        moment: 'Right now', essayez: 'Try', themes: 'The programme by theme', fermerPalette: 'Close the search' }
};

function monterRecherche(ctx) {
  const { R, LANG, TXT, ICO, CLASSES, ACCES, esc, lien, cible, externe, wix, idMedia, ilYa } = ctx;
  const X = TEXTES[LANG] || TEXTES.fr;
  let idx = [];
  

  let distant = null;

   
  function preparer(o) {
    const nm = normMap(o.titre);
    o.n = nm.n; o.map = nm.map;
    o.nm = norm((o.meta || '') + ' ' + (o.mots || ''));
    o.nx = o.extrait ? norm(o.extrait) : '';
    o.nf = o.motsFaibles ? norm(o.motsFaibles) : '';
    return o;
  }
  

  function construireLocal() {
    const { J, RUBS } = ctx.donnees();
    const liste = [], parLien = new Map();
    const ajouter = (o) => {
       
      const k = o.type !== 'page' ? '' : o.lien ? cheminDe(o.lien) : 'bientot:' + norm(o.titre);
      if (k) {
        const deja = parLien.get(k);
        if (deja) { deja.mots = (deja.mots || '') + ' ' + o.titre + ' ' + (o.mots || ''); deja.nm = norm((deja.meta || '') + ' ' + deja.mots); return; }
        parLien.set(k, o);
      }
      liste.push(preparer(o));
    };
    RUBS.forEach((r) => {
      ajouter({ type: 'page', titre: r.libelle, lien: r.lien, action: r.lien ? '' : 'rubrique:' + r.cle, meta: X.rubrique + (r.liens.length ? ' · ' + X.pages(r.liens.length) : ''), ico: r.cle, motsFaibles: r.titre + ' ' + r.liens.map((l) => l.libelle).join(' ') });
      r.cartes.forEach((c) => {
        if (c.type === 'skipper') ajouter({ type: 'skipper', titre: c.prenom + ' ' + c.nom, lien: c.lien || '/skippers', meta: [c.classe, c.bateau && c.bateau !== 'NC' ? c.bateau : ''].filter(Boolean).join(' · '), image: c.image, couleur: c.couleur, ini: initiales(c.prenom, c.nom), mots: X.skipper });
        else if (c.type === 'carte' || c.type === 'village') ajouter({ type: 'page', titre: c.titre, lien: c.lien, meta: [r.libelle, c.groupe, c.bientot ? X.bientot : ''].filter(Boolean).join(' · '), image: c.image, ico: c.picto || r.cle, bientot: c.bientot, extrait: c.sous, mots: (c.groupe || '') + ' ' + (c.pastille || '') });
      });
      r.liens.forEach((l) => { if (norm(l.libelle) !== norm(r.libelle)) ajouter({ type: 'page', titre: l.libelle, lien: l.bientot ? '' : l.lien, meta: [r.libelle, l.groupe, l.bientot ? X.bientot : ''].filter(Boolean).join(' · '), ico: l.picto || r.cle, bientot: !!l.bientot, mots: l.groupe || '' }); });
      if (r.tout && r.tout.lien) ajouter({ type: 'page', titre: r.tout.libelle, lien: r.tout.lien, meta: r.libelle, ico: r.cle });
    });
    ctx.ACCES.forEach((a) => ajouter({ type: 'page', titre: TXT[a.cle], lien: a.lien, meta: X.acces, ico: a.cle, mots: a.cle === 'carte' ? 'plan saint-malo village map' : 'agenda horaires animations concerts' }));
    if (R.espace) ajouter({ type: 'page', titre: R.espace.libelle, lien: R.espace.lien, meta: X.espace, ico: 'skipper', mots: 'compte membre connexion profil account' });
     
    ajouter({ type: 'page', titre: X.faqPage, lien: '/faq', meta: X.groupes.faq, ico: 'faq', mots: X.faqMots });
    const hl = R.liensHaut || [], bq = R.boutique || [];
    hl.filter((l) => !l.bouton).forEach((l, i) => ajouter({ type: 'page', titre: l.libelle, lien: l.lien, meta: i === 0 && bq[0] ? bq[0].alt : X.service, ico: i === 0 ? 'sac' : 'verre', mots: 'boutique hospitalites' }));
    if (bq[1]) ajouter({ type: 'page', titre: bq[1].libelleTiroir || bq[1].libelle, lien: bq[1].lienTiroir || bq[1].lien, meta: bq[1].alt, ico: 'manette', mots: bq[1].alt + ' jeu' });
    (R.partenaires || []).forEach((p) => ajouter({ type: 'page', titre: p.alt, lien: p.lien, meta: X.partenaire, ico: 'quai' }));
    (ctx.extras ? ctx.extras() : []).forEach((e) => ajouter(Object.assign({}, e)));
    (J.posts || []).forEach((p) => {
      const cat = p.categorie || {};
      ajouter({ type: 'article', titre: sansEmoji(p.title), lien: p.postPageUrl, meta: [cat.label ? cat.label.charAt(0) + cat.label.slice(1).toLowerCase() : '', ilYa(p.publishedDate)].filter(Boolean).join(' · '), image: idMedia(p.coverImage), date: Date.parse(p.publishedDate || '') || 0, cat: cat.slug, mots: (p.tags || []).join(' '), extrait: p.excerpt });
    });
    idx = liste;
  }
   
  function fusionnerDistant(d) {
    const imageDe = (i) => idMedia(i) || (/^https:\/\//.test(i || '') ? i : '');
     
    const sur = (u) => (/^\/(?!\/)|^https?:\/\//i.test(String(u || '')) ? String(u) : '');
    const sk = (Array.isArray(d.skippers) ? d.skippers : []).filter((s) => s && (s.p || s.n)).map((s) => {
      const cl = CLASSES[s.c] || {};
      const nom = String(s.n || '').trim(), prenom = String(s.p || '').trim();
      const u = sur(s.u);
      return preparer({ type: 'skipper', titre: (prenom + ' ' + nom).trim(), lien: u || '/skippers', meta: [s.c, s.b && s.b !== 'NC' ? s.b : '', u ? '' : X.tous].filter(Boolean).join(' · '), image: imageDe(s.i), couleur: cl.c || '#5DBFC0', ini: initiales(prenom, nom), mots: (s.b || '') + ' ' + (s.c || '') });
    });
    

    const ar = (Array.isArray(d.articles) ? d.articles : []).filter((a) => a && a.t && sur(a.u)).map((a) => {
      const qui = String(a.m || '').trim();
      return preparer({ type: 'article', titre: sansEmoji(a.t), lien: cheminDe(sur(a.u)), meta: a.d ? ilYa(a.d) : '', image: imageDe(a.i), date: Date.parse(a.d || '') || 0, mots: qui, qui, extrait: a.e || '' });
    });
    

    const ancre = (a) => String(a || '').replace(/[^a-z0-9-]/gi, '');
    const fq = (Array.isArray(d.faq) ? d.faq : []).filter((x) => x && x.q && ancre(x.a)).map((x) =>
      preparer({ type: 'faq', titre: String(x.q), lien: '/faq#' + ancre(x.a), meta: String(x.r || ''), ico: 'faq', mots: String(x.k || ''), extrait: String(x.e || ''), pageLiee: sur(x.p) ? cheminDe(x.p) : '' }));
    if (!sk.length && !ar.length && !fq.length) return false;
    idx = idx.filter((e) => (sk.length ? e.type !== 'skipper' : true) && (ar.length ? e.type !== 'article' : true) && (fq.length ? e.type !== 'faq' : true)).concat(sk, ar, fq);
    fusionnerPages(Array.isArray(d.pages) ? d.pages : []);
    distant = d;
    return true;
  }
  

  const couleurPage = (c) => (/^#[0-9a-f]{3,8}$/i.test(String(c || '')) && !/^#fc(dd|f1)/i.test(c) ? c : /^#fc/i.test(String(c || '')) ? '#E3B500' : '#5E6B85');
  function fusionnerPages(pages) {
    const sur = (u) => (/^\/(?!\/)|^https?:\/\//i.test(String(u || '')) ? String(u) : '');
    const parChemin = new Map();
     
    const cle = (u) => cheminDe(u).toLowerCase();
    idx.forEach((e) => { if (e.type === 'page' && e.lien) parChemin.set(cle(e.lien), e); });
    pages.filter((p) => p && p.t).forEach((p) => {
      const u = p.b ? '' : sur(p.u);
      const deja = u ? parChemin.get(cle(u)) : null;
      if (deja) {
        deja.site = true; deja.description = String(p.d || ''); deja.couleur = deja.couleur || couleurPage(p.c); deja.rubrique = String(p.r || '');
        deja.mots = (deja.mots || '') + ' ' + String(p.k || ''); deja.nm = norm((deja.meta || '') + ' ' + deja.mots);
        return;
      }
      const e = preparer({ type: 'page', site: true, titre: String(p.t), lien: u, meta: String(p.r || ''), rubrique: String(p.r || ''), couleur: couleurPage(p.c), description: String(p.d || ''), mots: String(p.k || ''), bientot: !!p.b, externeSite: !!p.x, ico: 'page' });
      idx.push(e);
      if (u) parChemin.set(cle(u), e);
    });
  }
  construireLocal();

  

  const sources = (ctx.sources || []).filter(Boolean);
  const cleMemoire = ctx.cleMemoire || (sources.length ? 'rdrRechercheV1:' + LANG + ':' + sources[0].split('?')[0] : '');
  function lireAvecDelai(u) {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const delai = setTimeout(() => { if (ctrl) ctrl.abort(); }, 2000);
    return fetch(u, { signal: ctrl ? ctrl.signal : undefined, credentials: /^\//.test(u) ? 'same-origin' : 'omit' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status))))
      .finally(() => clearTimeout(delai));
  }
  async function chargerIndex() {
    try {
      const m = JSON.parse(sessionStorage.getItem(cleMemoire) || 'null');
      if (m && m.d && fusionnerDistant(m.d)) return;
    } catch (e) {   }
    for (const u of sources) {
      try {
        const d = await lireAvecDelai(u);
        if (d && fusionnerDistant(d)) {
          try { sessionStorage.setItem(cleMemoire, JSON.stringify({ d })); } catch (e) {   }
          return;
        }
      } catch (e) {   }
    }
  }
   
  const redessiner = () => champs.forEach((c) => { if (c.input.value || c.palette) c.maj(); });
  let pret = Promise.resolve();
  if (sources.length) pret = chargerIndex().finally(redessiner);

   
  function chercher(toks) {
    const lettres = toks.join('').length;
    const seulsSkippers = lettres < 3;
    const bonus = { page: 5, skipper: 4, faq: 3, article: 0 };
    

    const generique = (t) => t.length >= 3 && ['skipper', 'skippers'].some((g) => g.startsWith(t));
    const trouves = [];
    for (let k = 0; k < idx.length; k++) {
      const e = idx[k];
      if (seulsSkippers && e.type !== 'skipper') continue;
      let s = 0, ok = true, vise = false, titre = false, fort = false;
      for (const t of toks) {
        if (e.type === 'skipper' && !seulsSkippers && generique(t)) continue;
        vise = true;
        let v = 0, f = trouver(e.n, t);
        if (f && (f.mot || t.length >= 3)) { v = f.i === 0 ? 16 : f.mot ? 11 : 6; titre = fort = true; }
        if (!v && !seulsSkippers) { f = trouver(e.nm, t); if (f && (f.mot || t.length >= 3)) { v = f.mot ? 5 : 2; fort = true; } }
        if (!v && !seulsSkippers && e.nf) { f = trouver(e.nf, t); if (f && f.mot) v = 1; }
        if (!v && !seulsSkippers && e.nx && t.length >= 4) { f = trouver(e.nx, t); if (f) v = f.mot ? 2 : 1; }
        if (!v) { ok = false; break; }
        s += v;
      }
       
      if (ok && vise && (e.type !== 'page' || fort)) trouves.push({ e, s: s + (bonus[e.type] || 0) + (e.bientot ? -3 : 0) + (e.site && e.type === 'page' ? 1 : 0), titre });
    }
    

    trouves.sort((a, b) => (a.e.type === 'article' && b.e.type === 'article' ? (b.e.date || 0) - (a.e.date || 0) : b.s - a.s || (b.e.date || 0) - (a.e.date || 0)));
    const lim = { page: 3, skipper: 6, faq: 5, article: 5 };
    

    const parNom = trouves.some((x) => x.e.type === 'page' && x.titre);
    const retenus = trouves.filter((x) => x.e.type !== 'page' || !parNom || x.titre);
    const groupes = [], parType = {};
    retenus.forEach(({ e, s }) => {
      e._s = s;
      let g = parType[e.type];
      if (!g) { g = parType[e.type] = { type: e.type, items: [], total: 0, meilleur: s }; groupes.push(g); }
      g.total++;
      if (g.items.length < lim[e.type]) g.items.push(e);
    });
     
    const rang = (g) => (g.type === 'page' ? 0 : g.type === 'article' ? 2 : 1);
    groupes.sort((a, b) => rang(a) - rang(b) || b.meilleur - a.meilleur);
    return groupes;
  }
  function surligner(e, toks) {
    const plages = [];
    toks.forEach((t) => {
      const f = trouver(e.n, t);
      if (!f || (!f.mot && t.length < 3)) return;
      plages.push([e.map[f.i], e.map[Math.min(e.map.length - 1, f.i + t.length - 1)] + 1]);
    });
    if (!plages.length) return esc(e.titre);
    plages.sort((x, y) => x[0] - y[0]);
    let h = '', i = 0;
    plages.forEach(([a, b]) => { if (a < i) a = i; if (b <= a) return; h += esc(e.titre.slice(i, a)) + '<mark>' + esc(e.titre.slice(a, b)) + '</mark>'; i = b; });
    return h + esc(e.titre.slice(i));
  }

  

  function vignette(e) {
    const L = ctx.leger();
    const img = (al) => (/^https?:\/\//.test(e.image) ? '<img src="' + esc(e.image) + '" alt="" loading="lazy" decoding="async">' : '<img src="' + esc(wix(e.image, 52, 52, 75, al)) + '" srcset="' + esc(wix(e.image, 104, 104, 70, al)) + ' 2x" alt="" width="52" height="52" loading="lazy" decoding="async">');
    if (e.type === 'skipper') return L || !e.image ? '<span class="gl-sg-ini" style="background:' + esc(e.couleur) + '"><b>' + esc(e.ini) + '</b></span>' : img('t');
    if (e.type === 'article') return L || !e.image ? (ICO[e.cat] || ICO.actualites) : img('c');
    if (e.image && !L) return img('c');
    return ICO[e.ico] || ICO.fleche;
  }
  

  function quiVise(e, toks) {
    if (e.type !== 'article' || !e.qui) return '';
    return e.qui.split(', ').filter((nom) => { const n = norm(nom); return toks.some((t) => { const f = trouver(n, t); return f && (f.mot || t.length >= 3); }); }).slice(0, 2).join(', ');
  }
  

  function carteRubrique(e) {
    const chemin = cheminDe(e.lien || '');
    const { RUBS } = ctx.donnees();
    const rub = RUBS.find((r) => r.lien && cheminDe(r.lien) === chemin);
    const tuile = rub && (ctx.tuiles ? ctx.tuiles() : []).find((x) => x.cle === rub.cle);
    if (!rub || !tuile) return null;
    const n = chemin === '/skippers' ? idx.filter((x) => x.type === 'skipper').length : chemin === '/medias-actualites' ? idx.filter((x) => x.type === 'article').length : 0;
    return { tuile, titre: X.tousPages[chemin] || e.titre, compte: n ? (chemin === '/skippers' ? X.nbSkippers(n) : X.nbArticles(n)) : '', mosaique: chemin === '/skippers' ? visages() : null };
  }
  

  let mosaique = null;
  function visages() {
    if (mosaique) return mosaique;
    const avec = idx.filter((x) => x.type === 'skipper' && x.image);
    if (avec.length < 4) return null;
    const l = avec.slice();
    for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
    mosaique = l.slice(0, 4);
    return mosaique;
  }
  function optionPage(e, toks, id, grande) {
    const off = e.bientot || (!e.lien && !e.action);
    const attrs = off ? ' aria-disabled="true"' : e.action ? ' data-action="' + esc(e.action) + '"' : ' href="' + esc(lien(e.lien)) + '"' + cible(e.lien);
    const tag = off || e.action ? 'div' : 'a';
    const coul = e.couleur || '#0B6E6B';
    const hub = grande && !off ? carteRubrique(e) : null;
    const kick = (e.externeSite || externe(e.lien) ? X.siteExterne : X.page) + (e.rubrique || (e.meta && !/·/.test(e.meta) ? e.meta : '') ? ' · ' + (e.rubrique || e.meta) : '');
    const desc = e.bientot ? X.bientot : (e.description || (e.meta && e.meta !== e.rubrique ? e.meta : ''));
    if (hub) {
      const L = ctx.leger();
      const photo = (i, l, h) => (/^https?:\/\//.test(i) ? '<img src="' + esc(i) + '" alt="" loading="lazy" decoding="async">' : '<img src="' + esc(wix(i, l, h, 72, 't')) + '" srcset="' + esc(wix(i, l * 2, h * 2, 62, 't')) + ' 2x" alt="" width="' + l + '" height="' + h + '" loading="lazy" decoding="async">');
      const img = L ? '' : hub.mosaique ? '<span class="gl-pg-mosaique">' + hub.mosaique.map((x) => photo(x.image, 60, 44)).join('') + '</span>' : hub.tuile.image ? '<img src="' + esc(wix(hub.tuile.image, 200, 150, 72, hub.tuile.al || 'c')) + '" srcset="' + esc(wix(hub.tuile.image, 400, 300, 62, hub.tuile.al || 'c')) + ' 2x" alt="" width="200" height="150" loading="lazy" decoding="async">' : '';
      return '<a class="gl-pg gl-pg--hub" role="option" id="' + id + '" aria-selected="false"' + attrs + ' style="--pc:' + esc(hub.tuile.t1 || coul) + '">' +
        '<span class="gl-pg-img">' + img + '<span class="gl-pg-img-ico">' + (ICO[hub.tuile.cle] || ICO.page || ICO.fleche) + '</span></span>' +
        '<span class="gl-pg-txt"><span class="gl-pg-kick"><i></i>' + esc(X.page + ' · ' + hub.tuile.titre) + '</span>' +
        '<span class="gl-pg-grand">' + esc(hub.titre) + '</span>' +
        '<span class="gl-pg-pied">' + (hub.compte ? '<b class="gl-pg-n">' + esc(hub.compte) + '</b>' : '') + '<span class="gl-pg-cta">' + esc(X.voirPage) + ICO.fleche + '</span></span></span></a>';
    }
    return '<' + tag + ' class="gl-pg" role="option" id="' + id + '" aria-selected="false"' + attrs + ' style="--pc:' + esc(coul) + '">' +
      '<span class="gl-pg-ico">' + (ICO[e.ico] && e.ico !== 'page' ? ICO[e.ico] : ICO.page || ICO.fleche) + '</span>' +
      '<span class="gl-pg-txt"><span class="gl-pg-kick"><i></i>' + esc(kick) + (externe(e.lien) ? '<span class="gl-sg-ext">' + ICO.externe + '</span>' : '') + '</span>' +
      '<span class="gl-pg-titre">' + surligner(e, toks) + '</span>' +
      (desc ? '<span class="gl-pg-desc">' + esc(desc) + '</span>' : '') + '</span></' + tag + '>';
  }
  

  function plus(texte, n, adresse, id) {
    return '<a class="gl-sg-plus" role="option" id="' + id + '" aria-selected="false" href="' + esc(lien(adresse)) + '"><span>' + esc(texte) + '</span>' + (n ? '<b>' + n + '</b>' : '') + ICO.fleche + '</a>';
  }
  function option(e, toks, id) {
    const off = e.bientot || (!e.lien && !e.action);
    const attrs = off ? ' aria-disabled="true"' : e.action ? ' data-action="' + esc(e.action) + '"' : ' href="' + esc(lien(e.lien)) + '"' + cible(e.lien);
    const tag = off || e.action ? 'div' : 'a';
    const qui = quiVise(e, toks);
    const meta = [e.meta, qui ? X.parleDe(qui) : ''].filter(Boolean).join(' · ');
    return '<' + tag + ' class="gl-sg gl-sg--' + e.type + (e.image && !ctx.leger() ? '' : ' gl-sg--picto') + '" role="option" id="' + id + '" aria-selected="false"' + attrs + '>' +
      '<span class="gl-sg-ava">' + vignette(e) + '</span>' +
      '<span class="gl-sg-txt"><span class="gl-sg-titre">' + surligner(e, toks) + '</span>' + (meta ? '<span class="gl-sg-meta">' + (e.couleur && e.type === 'skipper' ? '<i class="gl-sg-point" style="background:' + esc(e.couleur) + '"></i>' : '') + esc(meta) + (externe(e.lien) ? '<span class="gl-sg-ext">' + ICO.externe + '</span>' : '') + '</span>' : '') + '</span></' + tag + '>';
  }
  

  function skipperVise(groupes) {
    const g = groupes.find((x) => x.type === 'skipper');
    if (!g || !g.items.length) return null;
    const a = g.items[0], b = g.items[1];
    if (a._s < 18 || (b && b._s > a._s - 6)) return null;
    return a;
  }
  function htmlFocus(e, nbArticles, id) {
    const L = ctx.leger();
    const img = !L && e.image ? (/^https?:\/\//.test(e.image) ? '<img src="' + esc(e.image) + '" alt="" loading="lazy" decoding="async">' : '<img src="' + esc(wix(e.image, 132, 164, 78, 't')) + '" srcset="' + esc(wix(e.image, 264, 328, 70, 't')) + ' 2x" alt="" width="132" height="164" loading="lazy" decoding="async">') : '<span class="gl-sg-ini" style="background:' + esc(e.couleur) + '"><b>' + esc(e.ini) + '</b></span>';
    const [classe, bateau] = String(e.meta || '').split(' · ');
    return '<a class="gl-sg-focus" role="option" id="' + id + '" aria-selected="false" href="' + esc(lien(e.lien)) + '" style="--sk:' + esc(e.couleur || '#5DBFC0') + '">' +
      '<span class="gl-sg-focus-img">' + img + '</span>' +
      '<span class="gl-sg-focus-txt">' +
        '<small><i class="gl-sg-point" style="background:' + esc(e.couleur || '#5DBFC0') + '"></i>' + esc([X.skipperCourt, classe].filter(Boolean).join(' · ')) + '</small>' +
        '<b>' + esc(e.titre) + '</b>' +
        (bateau ? '<span class="gl-sg-focus-bateau">' + esc(bateau) + '</span>' : '') +
        '<span class="gl-sg-focus-pied"><span class="gl-sg-focus-cta">' + esc(X.voirFiche) + ICO.fleche + '</span>' + (nbArticles ? '<span class="gl-sg-focus-n">' + esc(X.articlesSur(nbArticles)) + '</span>' : '') + '</span>' +
      '</span></a>';
  }
  const TUILE_GROUPE = { page: 'actualites', skipper: 'skipper', article: 'photo', faq: 'faq' };
  const label = (ic, txt, n, id) => '<p class="gl-sg-label"' + (id ? ' id="' + id + '"' : '') + ' role="presentation"><span class="gl-sg-tuile">' + (ICO[ic] || ICO.fleche) + '</span><span>' + esc(txt) + '</span>' + (n != null ? '<b>' + n + '</b>' : '') + '</p>';
  function htmlResultats(groupes, toks, pre, q) {
    let n = 0;
    const saisie = String(q || '').trim().slice(0, 60);
    let tete = '';
    const vise = skipperVise(groupes);
    if (vise) {
      const art = groupes.find((g) => g.type === 'article');
      tete = '<div class="gl-sg-groupe gl-sg-groupe--focus">' + htmlFocus(vise, art ? art.total : 0, pre + '-o' + (n++)) + '</div>';
      groupes = groupes.map((g) => (g.type === 'skipper' ? Object.assign({}, g, { items: g.items.slice(1), total: g.total - 1 }) : g)).filter((g) => g.items.length);
      groupes.sort((a, b) => (b.type === 'article') - (a.type === 'article'));
    }
    const suite = (g) => {
      const adr = (base) => base + '?q=' + encodeURIComponent(saisie);
      if (g.type === 'article' && g.total > g.items.length) return plus(X.tousArticles(saisie), g.total, adr('/medias-actualites'), pre + '-o' + (n++));
      if (g.type === 'skipper' && g.total > g.items.length) return plus(X.tousSkippers(g.total), 0, adr('/skippers'), pre + '-o' + (n++));
      if (g.type === 'faq' && g.total > g.items.length) return plus(X.toutesQuestions(g.total), 0, adr('/faq'), pre + '-o' + (n++));
      return '';
    };
    return tete + groupes.map((g, gi) => '<div class="gl-sg-groupe" role="group" aria-labelledby="' + pre + '-g' + gi + '">' + label(g.type === 'page' ? 'page' : TUILE_GROUPE[g.type], X.groupes[g.type], g.total, pre + '-g' + gi) +
      '<div class="' + (g.type === 'skipper' ? 'gl-sg-grille' : 'gl-sg-pile') + '">' + g.items.map((e, i) => (g.type === 'page' ? optionPage(e, toks, pre + '-o' + (n++), i === 0 && e._s >= 21) : option(e, toks, pre + '-o' + (n++)))).join('') + '</div>' + suite(g) + '</div>').join('');
  }
  function htmlVide(q, pre) {
    return '<div class="gl-sg-vide"><p>' + esc(X.aucun(q.trim())) + '</p><small>' + esc(X.essayer) + '</small></div>' + htmlEssais(pre + '-v');
  }
  

  let essais = null;
  function tirerEssais() {
    const hasard = (l) => l[Math.floor(Math.random() * l.length)];
    const sk = idx.filter((e) => e.type === 'skipper');
     
    const village = !ctx.themes || ctx.themes();
    const themes = village ? idx.filter((e) => e.type === 'page' && /^\/programmation\?cat=/.test(e.lien || '') && !/cat=animation/.test(e.lien)) : [];
    const pages = idx.filter((e) => e.type === 'page' && e.lien && !e.bientot && (village ? /^\/(heritage|carte-village-saint-malo|kit-pedagogique|bateaux|se-rendre-au-village)$/ : /^\/(heritage|kit-pedagogique|bateaux|parcours)$/).test(e.lien));
    const classes = [...new Set(sk.map((e) => (e.meta || '').split(' · ')[0]).filter((c) => CLASSES[c]))];
    const l = [];
    if (sk.length) { const s = hasard(sk); l.push({ t: s.titre, k: 'skipper' }); }
    if (themes.length) l.push({ t: hasard(themes).titre, k: 'programme' });
    if (pages.length) l.push({ t: hasard(pages).titre, k: 'actualites' });
    if (classes.length) l.push({ t: hasard(classes), k: 'voile' });
    return l;
  }
  function htmlEssais(pre) {
    if (!essais) essais = tirerEssais();
    if (!essais.length) return '';
    return '<div class="gl-sg-groupe">' + label('loupe', X.essayez) + '<div class="gl-sg-essais">' + essais.map((x, i) =>
      '<button type="button" class="gl-sg-essai" role="option" id="' + pre + '-e' + i + '" aria-selected="false" data-essai="' + esc(x.t) + '"><span class="gl-sg-essai-ico">' + (ICO[x.k] || ICO.loupe) + '</span>' + esc(x.t) + '</button>').join('') + '</div></div>';
  }
   
  function htmlAccueil(pre) {
    let n = 0;
    const id = () => pre + '-r' + (n++);
    const racc = (ctx.raccourcis ? ctx.raccourcis() : []).map((e) => preparer(Object.assign({ type: 'page' }, e)));
    const themes = !ctx.themes || ctx.themes() ? idx.filter((e) => e.type === 'page' && /^\/programmation\?cat=/.test(e.lien || '')) : [];
    return (racc.length ? '<div class="gl-sg-groupe" role="group" aria-labelledby="' + pre + '-gm">' + label('calendrier', X.moment, null, pre + '-gm') + '<div class="gl-sg-grille">' + racc.map((e) => option(e, [], id())).join('') + '</div></div>' : '') +
      htmlEssais(pre) +
      (themes.length ? '<div class="gl-sg-groupe" role="group" aria-labelledby="' + pre + '-gt">' + label('programme', X.themes, null, pre + '-gt') + '<div class="gl-sg-themes">' + themes.map((e) =>
        '<a class="gl-sg-theme" role="option" id="' + id() + '" aria-selected="false" href="' + esc(lien(e.lien)) + '">' + esc(e.titre) + '<b>' + esc((e.meta.match(/(\d+)/) || [])[1] || '') + '</b></a>').join('') + '</div></div>' : '');
  }
   
  function htmlTuiles() {
    const L = ctx.leger();
    const tuiles = ctx.tuiles ? ctx.tuiles() : [];
    

    const plusLong = (t) => Math.max(1, ...String(t.titre || '').split(/\s+/).map((m) => m.length));
    const len = Math.max(1, ...tuiles.filter((t) => t.grand).map(plusLong));
    return tuiles.map((t) => {
      

      const quatre = !L && t.cle === 'skippers' ? visages() : null;
      const photo = (i) => (/^https?:\/\//.test(i) ? '<img src="' + esc(i) + '" alt="" loading="lazy" decoding="async">' : '<img src="' + esc(wix(i, 160, 110, 72, 't')) + '" srcset="' + esc(wix(i, 320, 220, 62, 't')) + ' 2x" alt="" loading="lazy" decoding="async">');
      const img = quatre ? '<span class="gl-tp-img gl-tp-mosaique">' + quatre.map((x) => photo(x.image)).join('') + '</span>'
        : !L && t.image ? '<img class="gl-tp-img" alt="" loading="lazy" decoding="async" src="' + esc(wix(t.image, t.grand ? 420 : 210, t.grand ? 200 : 110, 72, t.al || 'c')) + '" srcset="' + esc(wix(t.image, t.grand ? 840 : 420, t.grand ? 400 : 220, 62, t.al || 'c')) + ' 2x">' : '';
      return '<button type="button" class="gl-tp' + (t.grand ? ' gl-tp--grand' : '') + (img ? '' : ' sans-image') + '" data-action="rubrique:' + esc(t.cle) + '" style="--t1:' + esc(t.t1 || '#006F7B') + ';--len:' + len + '">' +
        '<span class="gl-tp-fond" aria-hidden="true">' + (ICO[t.cle] || ICO.fleche) + '</span>' + img +
        '<span class="gl-tp-num" aria-hidden="true">' + esc(t.num) + '</span>' +
        '<span class="gl-tp-txt"><span class="gl-tp-titre">' + esc(t.titre) + '</span>' + (t.sous ? '<span class="gl-tp-sous">' + esc(t.sous) + '</span>' : '') + '</span></button>';
    }).join('');
  }

   
  const champs = [];
  function brancher(input, liste, o) {
    o = o || {};
    const pre = o.palette ? 'gl-pal' : 'gl-pr';
    const e = { opts: [], actif: -1 };
    const marquer = (defiler) => {
      e.opts.forEach((x, i) => x.setAttribute('aria-selected', String(i === e.actif)));
      const a = e.opts[e.actif];
      if (a) { input.setAttribute('aria-activedescendant', a.id); if (defiler !== false) a.scrollIntoView({ block: 'nearest' }); }
      else input.removeAttribute('aria-activedescendant');
    };
    const maj = () => {
      const q = input.value;
      const toks = jetons(q);
      const lettres = toks.join('').length;
      let indice = '', resultats = false;
      if (lettres < 2) {
        liste.innerHTML = htmlAccueil(pre);
        indice = lettres ? X.encore(3 - lettres) : '';
      } else {
        const groupes = chercher(toks);
        const nb = groupes.reduce((a, g) => a + g.items.length, 0);
        if (!nb && lettres < 3) {
           
          liste.innerHTML = htmlAccueil(pre);
          indice = X.encore(1);
        } else {
          liste.innerHTML = nb ? htmlResultats(groupes, toks, pre, q) : htmlVide(q, pre);
          indice = X.resultats(groupes.reduce((a, g) => a + g.total, 0));
          resultats = true;
        }
      }
      input.setAttribute('aria-expanded', 'true');
      if (o.indice) o.indice.textContent = indice;
      if (o.effacer) o.effacer.hidden = !q;
      if (o.surMaj) o.surMaj(!!q);
      e.opts = [...liste.querySelectorAll('[role="option"]')];
       
      e.actif = resultats && o.palette && e.opts.length ? 0 : -1;
      marquer(false);
      if (liste.scrollTop) liste.scrollTop = 0;
    };
    input.addEventListener('input', maj);
    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        if (!e.opts.length) return;
        ev.preventDefault();
        e.actif = e.actif < 0 ? (ev.key === 'ArrowDown' ? 0 : e.opts.length - 1) : (e.actif + (ev.key === 'ArrowDown' ? 1 : -1) + e.opts.length) % e.opts.length;
        marquer();
      } else if (ev.key === 'Enter') {
        const a = e.opts[e.actif];
        if (a) { ev.preventDefault(); a.click(); }
      }
    });
    liste.addEventListener('mousemove', (ev) => {
      const x = ev.target.closest('[role="option"]');
      const i = x ? e.opts.indexOf(x) : -1;
      if (i >= 0 && i !== e.actif) { e.actif = i; marquer(false); }
    });
    liste.addEventListener('click', (ev) => {
      const essai = ev.target.closest('[data-essai]');
      if (essai) { ev.preventDefault(); input.value = essai.dataset.essai; maj(); input.focus(); return; }
      const x = ev.target.closest('[data-action]');
      if (!x) {
         
        if (o.palette && ev.target.closest('a[href]')) setTimeout(() => fermerPalette(false), 0);
        return;
      }
      ev.preventDefault();
      const [type, cle] = x.dataset.action.split(':');
      if (type === 'rubrique') { if (o.palette) fermerPalette(false); ctx.surRubrique(cle); }
    });
    if (o.effacer) o.effacer.addEventListener('click', () => { input.value = ''; maj(); input.focus(); });
    const c = { input, maj, palette: !!o.palette };
    oublierDetaches();
    champs.push(c);
    return c;
  }
  

  function oublierDetaches() {
    for (let i = champs.length - 1; i >= 0; i--) if (!champs[i].input.isConnected) champs.splice(i, 1);
  }
  function vider(input) { const c = champs.find((x) => x.input === input); if (c) { input.value = ''; c.maj(); } }

  

  let palette = null, palChamp = null, invocateur = null;
  function construirePalette() {
    if (palette) return;
    palette = document.createElement('div');
    palette.className = 'gl-palette';
    palette.hidden = true;
    palette.innerHTML = '<div class="gl-pal-boite" role="dialog" aria-modal="true" aria-label="' + esc(TXT.chercher) + '">' +
      '<div class="gl-pal-tete">' +
        '<p class="gl-pal-kick">' + (ctx.flamme || '') + '<span>' + esc(TXT.chercher) + '</span></p>' +
        '<button type="button" class="gl-pal-x" aria-label="' + esc(X.fermerPalette) + '">' + ICO.fermer + '</button>' +
        '<div class="gl-pal-champ">' + ICO.loupe + '<input type="text" role="combobox" aria-expanded="true" aria-controls="gl-pal-liste" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="' + esc(TXT.placeholder) + '" aria-label="' + esc(TXT.chercher) + '">' +
          '<button type="button" class="gl-pal-effacer" aria-label="' + esc(TXT.effacer) + '" hidden>' + ICO.fermer + '</button></div>' +
      '</div>' +
      '<p class="gl-vh gl-pal-indice" aria-live="polite"></p>' +
      '<div class="gl-pal-corps">' +
        '<div class="gl-pal-gauche gl-res-liste" id="gl-pal-liste" role="listbox" aria-label="' + esc(TXT.resultats) + '"></div>' +
        '<nav class="gl-pal-droite" aria-label="' + esc(X.rubriques) + '">' + label('menuFin', X.rubriques) + '<div class="gl-tuiles-pal">' + htmlTuiles() + '</div></nav>' +
      '</div>' +
      '<div class="gl-pal-pied"><span><kbd>↑</kbd><kbd>↓</kbd>' + esc(X.naviguer) + '</span><span><kbd>↵</kbd>' + esc(X.ouvrir) + '</span><span><kbd>' + esc(X.echap) + '</kbd>' + esc(X.fermer) + '</span></div>' +
      '</div>';
    document.body.appendChild(palette);
    const input = palette.querySelector('input');
    palChamp = brancher(input, palette.querySelector('.gl-pal-gauche'), { palette: true, indice: palette.querySelector('.gl-pal-indice'), effacer: palette.querySelector('.gl-pal-effacer') });
    palette.querySelector('.gl-pal-x').addEventListener('click', () => fermerPalette(true));
    palette.querySelector('.gl-pal-droite').addEventListener('click', (ev) => {
      const t = ev.target.closest('[data-action]');
      if (!t) return;
      fermerPalette(false);
      ctx.surRubrique(t.dataset.action.split(':')[1]);
    });
    palette.addEventListener('mousedown', (ev) => { if (ev.target === palette) fermerPalette(true); });
    palette.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' || ev.key === 'Esc') { ev.preventDefault(); ev.stopPropagation(); fermerPalette(true); return; }
      if (ev.key !== 'Tab') return;
      const boite = palette.querySelector('.gl-pal-boite');
      const f = [...boite.querySelectorAll('input, a[href], button, [tabindex]:not([tabindex="-1"])')].filter((x) => x.getClientRects().length && !x.closest('[hidden]'));
      if (!f.length) return;
      const i = f.indexOf(document.activeElement);
      if (ev.shiftKey && i <= 0) { ev.preventDefault(); f[f.length - 1].focus(); }
      else if (!ev.shiftKey && (i === f.length - 1 || i < 0)) { ev.preventDefault(); f[0].focus(); }
    });
  }
  function ouvrirPalette(texte) {
    construirePalette();
    if (!palette.hidden) { palette.querySelector('input').focus(); return; }
    invocateur = document.activeElement;
    palette.hidden = false;
    const input = palette.querySelector('input');
    input.value = texte || '';
    palChamp.maj();
    ctx.bloquer(true);
    document.querySelectorAll('[data-recherche]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
    requestAnimationFrame(() => input.focus());
  }
  function fermerPalette(rendreFocus) {
    if (!palette || palette.hidden) return;
    palette.hidden = true;
    ctx.bloquer(false);
    document.querySelectorAll('[data-recherche]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (rendreFocus && invocateur && invocateur.isConnected && invocateur.getClientRects().length) invocateur.focus();
  }

  return {
    pret, brancher, vider, ouvrirPalette, fermerPalette,
    paletteOuverte: () => !!palette && !palette.hidden,
     
    rafraichir: () => {
      oublierDetaches();
      if (palette) palette.querySelector('.gl-tuiles-pal').innerHTML = htmlTuiles();
      champs.forEach((c) => c.maj());
    },
    

    reconstruire: () => {
      oublierDetaches();
      essais = null;
      construireLocal();
      if (distant) fusionnerDistant(distant);
      redessiner();
    }
  };
}

return { monterRecherche };
})();

const __telephone = (function () {
const COUPES = [
  { c: 105, x: 6.8, y: 5.9, w: 90.4, hh: 92.2, H: 26 },     
  { c: 140, x: 1.3, y: 44.8, w: 137.4, hh: 50.4, H: 19 },   
  { c: 120, x: 20, y: 20, w: 80, hh: 80, H: 26 }            
];
 
const FLECHE_CARTO = '<svg class="gt-carto-fl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
const CHEV_GAUCHE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
const CARTE_ONGLET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg>';
const CHEVRON = '<svg class="gt-lg-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const COCHE = '<svg class="gt-lg-ok" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
 
const NOMS = { fr: 'Français', en: 'English' };
const HOULE = '<svg class="gt-houle" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1 3q2.75-2.5 5.5 0t5.5 0 5.5 0 5.5 0"/><path d="M1 8q2.75-2.5 5.5 0t5.5 0 5.5 0 5.5 0"/><path d="M1 13q2.75-2.5 5.5 0t5.5 0 5.5 0 5.5 0"/></svg>';
const CROIX = '<svg class="gt-x" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg>';

const TXTS = {
  fr: { reduire: 'Réduire la cartographie', rouvrir: 'Afficher la cartographie', depart: 'Départ', J: 'J-', Japres: 'J+', partenaires: 'Partenaires institutionnels', menu: 'MENU', fermer: 'FERMER', boutique: ['Boutique', 'officielle'], jeu: ['Jeu', 'officiel'] },
  en: { reduire: 'Minimise the race tracker', rouvrir: 'Show the race tracker', depart: 'Start', J: 'D-', Japres: 'D+', partenaires: 'Institutional partners', menu: 'MENU', fermer: 'CLOSE', boutique: ['Official', 'store'], jeu: ['Official', 'game'] }
};
 
const ROT_MS = 8000, ROT_PAS = 150;

function creerTelephone(o) {
  const { R, T, LANG, esc, lien, urlLangue, montreHTML, nouvelOnglet, libCompte, libAttrs, ariaCompte, departDonne } = o;
  const srcJeu = o.srcJeu || ((b) => b.image), animeAttr = o.animeAttr || (() => '');
  

  const drapeaux = o.drapeaux || {};
  const TX = TXTS[LANG] || TXTS.fr;
  const mqTel = matchMedia('(max-width: 750px)');
  const mqReduit = matchMedia('(prefers-reduced-motion: reduce)');
  const racineNum = (nom) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(nom)) || 0;
  

  const tymal = () => (o.leger() ? R.espace.icone : String(R.espace.icone || '').replace(/w_\d+,h_\d+/, 'w_120,h_138'));

  let el = null, ruban = null, pille = null, bouton = null, boutonLib = null, lgBouton = null, lgListe = null;
  let p = -1, ouvert = false, course = 60, raf = 0, animT = 0;
  let etat = 0, ecoule = 0, pauseJusqua = 0;

  function html() {
    const partenaires = (R.partenaires || []).map((x, i) => {
      const c = COUPES[i] || COUPES[0];
      return '<a class="gt-p" href="' + esc(lien(x.lien)) + '" style="--c:' + c.c + ';--x:' + c.x + ';--y:' + c.y + ';--w:' + c.w + ';--hh:' + c.hh + ';--H:' + c.H + 'px"><span class="gt-coupe"><img alt="' + esc(x.alt) + '" decoding="async" src="' + esc(x.src) + '"></span></a>';
    }).join('');
     
    const boutique = (R.boutique || []).slice(0, 2).map((b, i) => {
      const t = i ? TX.jeu : TX.boutique;
      return '<a class="gt-blanc gt-sv ' + (i ? 'gt-sv-vr' : 'gt-sv-armor') + '" href="' + esc(b.lien) + '" target="_blank" rel="noopener"><span class="gt-sv-lab"><b>' + esc(t[0]) + '</b><small>' + esc(t[1]) + '</small></span><img alt="' + esc(b.alt || '') + '" decoding="async" src="' + esc(srcJeu(b)) + '"' + animeAttr(b) + '>' + nouvelOnglet(b.lien) + '</a>';
    }).join('');
     
    const langues = R.langues || [];
    const cur = langues.find((l) => l.code === LANG) || langues[0] || { code: LANG, libelle: LANG };
    const rond = (code) => (drapeaux[code] ? '<span class="gt-rond">' + drapeaux[code] + '</span>' : '');
    const selecteur = '<button class="gt-lg" type="button" aria-expanded="false" aria-controls="gt-lg-liste" aria-label="' + esc((T.langue || 'Langue') + ' : ' + (NOMS[cur.code] || cur.libelle)) + '">' +
      '<span class="gt-lg-in">' + rond(cur.code) + '<b>' + esc(String(cur.code).toUpperCase()) + '</b>' + CHEVRON + '</span></button>';
    const e = R.espace || {};
    return '<div class="gt-ruban">' + selecteur +
        

        '<div class="gt-pille">' +
          '<div class="gt-etat" role="group" aria-label="' + esc(TX.partenaires) + '"><div class="gt-blanc gt-blanc--p">' + partenaires + '</div></div>' +
          '<div class="gt-etat" role="group" aria-label="' + esc(T.services || '') + '">' + boutique + '</div>' +
        '</div>' +
      '</div>' +
      '<ul class="gt-lg-liste" id="gt-lg-liste" hidden aria-label="' + esc(T.langue || 'Langue') + '">' + langues.map((l) =>
        '<li><a href="' + esc(urlLangue(l.code)) + '" lang="' + l.code + '" hreflang="' + l.code + '"' + (l.code === LANG ? ' aria-current="true"' : '') + '>' + rond(l.code) + '<span>' + esc(NOMS[l.code] || l.libelle) + '</span>' + (l.code === LANG ? COCHE : '') + '</a></li>').join('') + '</ul>' +
      '<div class="gt-coque"><div class="gt-rangee">' +
        '<a class="gt-logo" href="' + esc(lien(R.logo.lien || '/')) + '"><img src="' + esc(R.logo.src) + '" alt="' + esc(R.logo.alt) + '" width="64" height="64" decoding="async" fetchpriority="high"></a>' +
        

        '<div class="gt-instr"' + ariaCompte() + '><span class="gt-chrono">' + montreHTML() +
          (R.alpina && R.alpina.logoSombre ? '<img class="gt-alpina-m" data-fmt="' + esc(R.alpina.logoSombre) + '" alt="' + esc(R.alpina.alt) + '" width="35" height="8" decoding="async">' : '') + '</span>' +
          '<span class="gt-compte" data-compte><small' + libAttrs('tel', TX.depart) + '>' + esc(libCompte('tel', TX.depart)) + '</small><b class="gt-jour" data-u="J">' + (departDonne() ? TX.Japres + '0' : TX.J + '00') + '</b><span class="gt-hms"><b data-u="h">00</b>:<b data-u="m">00</b>:<b data-u="s">00</b></span></span></div>' +
        '<div class="gt-bloc">' +
          '<a class="gt-ty" href="' + esc(lien(e.lien)) + '" tabindex="-1" aria-hidden="true"><img data-fmt="' + esc(tymal()) + '" alt="" decoding="async"></a>' +
          '<a class="gt-espace" href="' + esc(lien(e.lien)) + '"><span class="gt-bloc-in">' + esc(e.libelle) + '</span></a>' +
          '<button class="gt-menu" type="button" aria-expanded="false" aria-controls="gl-plein" aria-label="' + esc(T.menu || 'Menu') + '"><span class="gt-bloc-in">' + HOULE + CROIX + '<small aria-hidden="true">' + esc(TX.menu) + '</small></span></button>' +
        '</div>' +
      '</div></div>';
  }

   
  function mesurer() {
    if (!el || !mqTel.matches) return;
    const haut = racineNum('--gt-h-n'), rub = racineNum('--gt-r-n');
    course = haut + rub - racineNum('--gt-hc-n');
  }
  const pDuDefilement = () => {
    const y = Math.max(0, window.scrollY || 0);
    return mqReduit.matches ? (y > course / 2 ? 1 : 0) : Math.min(1, y / course);
  };
  function poser(v) {
    if (!el || v === p) return;
    p = v;
    el.style.setProperty('--p', v.toFixed(4));
    el.classList.toggle('est-compacte', v >= 1);
    ruban.inert = v >= 1;
    if (v > 0.3) langueOuverte(false);
  }
  function surDefilement() { raf = 0; if (!ouvert) poser(pDuDefilement()); }
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(surDefilement); }, { passive: true });
  addEventListener('resize', () => { mesurer(); surDefilement(); });
   
  const chargerFormat = () => { if (el && mqTel.matches && o.chargerFormat) o.chargerFormat(el); };
  mqTel.addEventListener('change', () => { mesurer(); p = -1; surDefilement(); chargerFormat(); });

  function animer() {
    if (mqReduit.matches || !el) return;
    el.classList.add('est-anime');
    clearTimeout(animT);
    animT = setTimeout(() => el && el.classList.remove('est-anime'), 460);
  }
   
  function menuOuvert(oui) {
    if (!el || oui === ouvert) return;
    ouvert = oui;
    animer();
    poser(oui ? 1 : pDuDefilement());
    bouton.setAttribute('aria-expanded', String(oui));
    bouton.setAttribute('aria-label', oui ? (T.fermer || 'Fermer le menu') : (T.menu || 'Menu'));
    boutonLib.textContent = oui ? TX.fermer : TX.menu;
    el.classList.toggle('est-ouvert', oui);
    if (oui) langueOuverte(false);
    majPastille();
  }

  

  function langueOuverte(oui) {
    if (!lgListe || lgListe.hidden === !oui) return;
    lgListe.hidden = !oui;
    lgBouton.setAttribute('aria-expanded', String(oui));
  }
  document.addEventListener('click', (e) => {
    if (lgListe && !lgListe.hidden && !lgListe.contains(e.target) && !lgBouton.contains(e.target)) langueOuverte(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lgListe && !lgListe.hidden) { langueOuverte(false); lgBouton.focus(); }
  });

  

  function montrerEtat(n, sansAnim) {
    if (!el) return;
    const etats = [...el.querySelectorAll('.gt-etat')];
    etats.forEach((x, i) => {
      if (i === n) {
        if (!x.classList.contains('est-la')) {
          x.classList.add('sans-transition');
          x.classList.remove('est-sortie');
          void x.offsetWidth;
          if (!sansAnim) x.classList.remove('sans-transition');
          x.classList.add('est-la');
        }
      } else if (x.classList.contains('est-la')) {
        x.classList.remove('est-la');
        x.classList.toggle('est-sortie', !sansAnim);
      }
      x.inert = i !== n;
      if (i === n) x.removeAttribute('aria-hidden'); else x.setAttribute('aria-hidden', 'true');
    });
    if (sansAnim) requestAnimationFrame(() => etats.forEach((x) => x.classList.remove('sans-transition')));
  }
  setInterval(() => {
    if (!el) return;
    const pause = document.hidden || !mqTel.matches || ouvert || p >= 0.5 || Date.now() < pauseJusqua || pille.matches(':focus-within') || (lgListe && !lgListe.hidden);
    el.classList.toggle('est-pause', pause);
    if (pause) return;
    ecoule += ROT_PAS;
    if (ecoule >= ROT_MS) { etat = (etat + 1) % Math.max(1, el.querySelectorAll('.gt-etat').length); ecoule = 0; montrerEtat(etat); }
  }, ROT_PAS);

  

  let sonde = null, tCale = 0;
  function caler() {
    tCale = 0;
    if (!el) return;
    const vv = window.visualViewport;
    const tel = window.matchMedia && matchMedia('(max-width:750px)').matches;
    const ecart = !!(tel && vv && Math.abs(vv.scale - 1) < 0.02 && innerWidth - vv.width > 2);
    const g = ecart ? Math.round(vv.offsetLeft) + 'px' : '';
    const l = ecart ? Math.round(vv.width) + 'px' : '';
    if (el.style.width === l && el.style.left === g) return;
    el.style.left = g; el.style.width = l; el.style.right = ecart ? 'auto' : '';
    mesurer();
  }
  const calerBientot = () => { if (!tCale) tCale = requestAnimationFrame(caler); };
  function surveillerLargeur() {
    if (sonde) return;
    sonde = document.createElement('i');
    sonde.className = 'gt-sonde';
    sonde.setAttribute('aria-hidden', 'true');
    document.body.appendChild(sonde);
    if (window.visualViewport) { visualViewport.addEventListener('resize', calerBientot); visualViewport.addEventListener('scroll', calerBientot); }
    addEventListener('resize', calerBientot);
    if (window.ResizeObserver) new ResizeObserver(calerBientot).observe(sonde);
  }

  

  const CLE_REPLIE = 'rdrCartoReplieV1';
  let pastille = null, tRange = 0;
  const replie = () => { try { return sessionStorage.getItem(CLE_REPLIE) === '1'; } catch (e) { return false; } };
  function replier(oui) {
    try { sessionStorage.setItem(CLE_REPLIE, oui ? '1' : '0'); } catch (e) {   }
    if (!pastille) return;
    pastille.classList.toggle('est-replie', oui);
    const f = pastille.querySelector(oui ? '.gt-carto-onglet' : '.gt-carto-lien'); if (f) f.focus();
  }
  

  function gene() {
    const b = document.querySelector('rdr-dernieres-infos');
    const r = b && b.getClientRects().length ? b.getBoundingClientRect() : null;
    if (!r || !r.height) return false;
    const p = pastille.getBoundingClientRect();
    return r.top < p.bottom && r.bottom > p.top - 8;
  }
  function majPastille() { if (!pastille) return; pastille.classList.toggle('est-cachee', !mqTel.matches || ouvert); pastille.classList.toggle('est-gene', gene()); }
  function monterPastille() {
    if (pastille) { pastille.remove(); pastille = null; }
    const c = o.cartoPastille ? o.cartoPastille() : null;
    if (!c) return;
    pastille = document.createElement('div');
    pastille.className = 'gt-carto' + (replie() ? ' est-replie' : '');
    pastille.innerHTML = '<a class="gt-carto-lien" href="' + esc(c.lien) + '"' + (c.image ? ' style="--fond:url(' + esc(c.image) + ')"' : '') + '><b>' + esc(c.libelle) + '</b><small>' + esc(c.sous || '') + '</small>' + FLECHE_CARTO + '</a>' +
      '<button type="button" class="gt-carto-reduire" aria-label="' + esc(TX.reduire) + '">' + CHEV_GAUCHE + '</button>' +
      '<button type="button" class="gt-carto-onglet" aria-label="' + esc(TX.rouvrir) + '">' + CARTE_ONGLET + '</button>';
    document.body.appendChild(pastille);
    pastille.querySelector('.gt-carto-reduire').addEventListener('click', () => replier(true));
    pastille.querySelector('.gt-carto-onglet').addEventListener('click', () => { if (pastille.classList.contains('est-gene') && !pastille.classList.contains('est-replie')) location.href = c.lien; else replier(false); });
    majPastille();
  }
  addEventListener('scroll', () => {
    if (!pastille) return;
    pastille.classList.add('est-range');
    clearTimeout(tRange);
    tRange = setTimeout(() => { if (pastille) { pastille.classList.remove('est-range'); majPastille(); } }, 700);
    if (pastille.classList.contains('est-gene')) majPastille();
  }, { passive: true });
  addEventListener('resize', () => majPastille());
  [800, 2000, 4000].forEach((t) => setTimeout(() => majPastille(), t));
  if (mqTel.addEventListener) mqTel.addEventListener('change', majPastille);

   
  function monter() {
    const garder = ouvert;
    if (el) el.remove();
    el = document.createElement('header');
    el.className = 'gt';
    el.id = 'gt';
    el.setAttribute('aria-label', T.principal || 'Menu principal');
    el.innerHTML = html();
    document.body.prepend(el);
    ruban = el.querySelector('.gt-ruban');
    pille = el.querySelector('.gt-pille');
    bouton = el.querySelector('.gt-menu');
    boutonLib = bouton.querySelector('small');
    lgBouton = el.querySelector('.gt-lg');
    lgListe = el.querySelector('.gt-lg-liste');
    bouton.addEventListener('click', () => o.surMenu());
    lgBouton.addEventListener('click', () => langueOuverte(lgListe.hidden));
    pille.addEventListener('pointerdown', () => { pauseJusqua = Date.now() + 6000; });
    p = -1; ouvert = false; ecoule = 0;
    if (etat >= el.querySelectorAll('.gt-etat').length) etat = 0;
    montrerEtat(etat, true);
    o.chargerImages(el);
    chargerFormat();
    mesurer();
    surDefilement();
    surveillerLargeur();
    caler();
    if (garder) menuOuvert(true);
    monterPastille();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(mesurer);
    return el;
  }

  return {
    monter, menuOuvert, mesurer,
    get element() { return el; },
    get bouton() { return bouton; },
     
    focusables: () => (el ? [...el.querySelectorAll('.gt-rangee a:not([tabindex="-1"]), .gt-rangee button')].filter((x) => x.getClientRects().length) : []),
    etat: () => ({ p, ouvert, etat })
  };
}

return { creerTelephone };
})();

const __synthese = (function () {
const { ARBORESCENCE, PHASES_MENU, MOMENTS_REPLI, MOMENTS_FIGES } = __arborescence;
 
const { creerTelephone } = __telephone;
const { resumer, maintenantParis } = __programme;
const { monterRecherche } = __recherche;

function creerEnteteD(ctx) {

const q = new URLSearchParams(location.search);
const LANG = ctx.lang === 'en' ? 'en' : 'fr';
const R = ctx.reglages;

let J = ctx.donnees();

function instantMoment(cle) {
  const m = cle && typeof ctx.moments === 'function' ? ctx.moments() : null;
  const t = m && typeof m[cle] === 'string' ? Date.parse(m[cle]) : NaN;
  if (isFinite(t)) return t;
  

  return Date.parse((!m && MOMENTS_FIGES[cle]) || MOMENTS_REPLI[cle] || '');
}
function momentPasse(cle) { const t = instantMoment(cle); return isFinite(t) && Date.now() >= t; }
function phaseMenu() {
  let choix = null, debut = -Infinity;
  (PHASES_MENU || []).forEach((p) => { const t = instantMoment(p.moment); if (isFinite(t) && Date.now() >= t && t >= debut) { choix = p; debut = t; } });
  return choix;
}
 
function quandCourt(cle) {
  const t = instantMoment(cle);
  if (!isFinite(t)) return '';
  const loc = LANG === 'en' ? 'en-GB' : 'fr-FR';
  const jour = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(t));
  const h = Number((p.find((x) => x.type === 'hour') || {}).value), mn = (p.find((x) => x.type === 'minute') || {}).value;
  const heure = LANG === 'en' ? ((h % 12) || 12) + ':' + mn + ' ' + (h < 12 ? 'am' : 'pm') : h + ' h ' + mn;
  if (jour(new Date(t)) === jour(new Date())) return heure;
  const j = new Intl.DateTimeFormat(loc, { timeZone: 'Europe/Paris', weekday: 'short' }).format(new Date(t));
  return j.charAt(0).toUpperCase() + j.slice(1) + ' ' + heure;
}
const menuDuMoment = () => { const p = phaseMenu(); return (p && (p[LANG] || p.fr)) || ARBORESCENCE[LANG] || ARBORESCENCE.fr; };
let MENU = menuDuMoment();
const T = R.textes || {};

const M = 'https://static.wixstatic.com/media/';
const S = 'https://static.wixstatic.com/shapes/';
const mqTel = matchMedia('(max-width: 750px)');
const mqTab = matchMedia('(max-width: 1000px)');
const mqReduit = matchMedia('(prefers-reduced-motion: reduce)');
const format = () => (mqTel.matches ? 'tel' : mqTab.matches ? 'tab' : 'pc');
const reduit = () => mqReduit.matches;
const MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
 
const FLAMME = "<svg class=\"rn-flame\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"1473.61 623.30 83.73 162.62\"><path fill=\"#fff\" d=\"M 1498.37 741.84 C 1498.66 740.71 1498.99 739.54 1499.41 738.32 C 1499.71 737.41 1500.12 736.45 1500.6 735.45 L 1539.64 735.45 C 1537.89 737.59 1535.91 739.73 1534.05 741.84 Z M 1498.37 741.84 \"/><path fill=\"#fff\" d=\"M 1543.87 730.15 L 1503.63 730.15 C 1505.02 727.96 1506.69 725.67 1508.43 723.33 L 1548.33 723.33 C 1548.31 723.36 1548.29 723.4 1548.27 723.43 C 1547.05 725.63 1545.52 727.88 1543.87 730.15 \"/><path fill=\"#fff\" d=\"M 1512.67 718.03 C 1514.45 715.82 1516.41 713.61 1518.23 711.46 L 1554.03 711.46 C 1553.31 713.89 1552.41 716 1551.35 718.03 Z M 1512.67 718.03 \"/><path fill=\"#fff\" d=\"M 1555.32 702.41 C 1555.29 703.75 1555.19 704.99 1555.05 706.16 L 1522.9 706.16 C 1524.9 703.86 1526.93 701.7 1528.59 699.77 L 1555.14 699.77 C 1555.22 700.64 1555.34 701.52 1555.32 702.41 \"/><path fill=\"#fff\" d=\"M 1487.24 736.77 C 1482.21 728.27 1475.61 718.86 1482.02 701.7 C 1487.43 687.25 1515.62 660.77 1521.25 653.25 C 1525.88 647.07 1529.16 641.99 1529.01 637.19 L 1529.01 637.18 C 1528.45 635.83 1518.21 628.73 1512.08 625.3 C 1516.82 625.86 1521.14 626.7 1524.24 628.72 C 1525.75 629.58 1527.89 630.98 1529.86 632.94 C 1530.03 633.11 1530.22 633.3 1530.43 633.51 C 1532.74 635.96 1534.68 639.19 1534.86 643.16 C 1535.12 648.46 1533.54 653.21 1529.7 659.15 C 1521.04 672.55 1494.14 697.96 1488.28 709.99 C 1482.21 722.43 1482.25 727.78 1487.24 736.77 \"/><path fill=\"#fff\" d=\"M 1491.39 725.37 C 1497.51 710.82 1523.89 687.39 1531.37 675.89 C 1533.68 672.34 1540.08 664.17 1540.55 654.21 C 1540.8 648.88 1538.6 644.03 1536.05 640.23 C 1537.53 642.04 1545.53 653.03 1544.99 664.25 C 1544.76 668.91 1543.89 672.55 1542.67 675.71 C 1543.88 676.95 1545.39 678.64 1546.81 680.67 C 1547.81 681.86 1551.81 687.48 1553.91 694.47 L 1533.07 694.47 C 1533.52 693.9 1533.89 693.4 1534.2 692.96 C 1537.4 688.36 1539.6 684.43 1540.24 680.8 C 1539.08 682.88 1537.81 684.87 1536.54 686.99 C 1526.98 702.89 1504.43 720.76 1498.52 731.75 C 1496.63 735.25 1495.48 738.81 1495.7 741.97 C 1497.62 743.58 1500.06 745.31 1502.79 747.04 L 1529.29 747.04 C 1527.25 749.3 1525.05 751.6 1523.21 753.71 L 1497.75 753.71 C 1497.48 751.81 1497.3 749.74 1497.49 747.43 C 1496.57 746.82 1495.67 746.16 1494.82 745.46 C 1494.81 745.45 1494.8 745.43 1494.79 745.43 C 1489.04 739.91 1487.72 734.08 1491.39 725.37 \"/><path fill=\"#fff\" d=\"M 1516.4 780.91 C 1514.86 780.07 1513.39 779.1 1512.03 778.02 C 1512.02 778.01 1512.01 778 1512 777.98 C 1509.16 775.74 1506.74 773.04 1505.04 770.27 C 1502.95 766.87 1500.59 763.31 1499.07 759.01 L 1518.75 759.01 C 1516.94 761.33 1516 763.47 1515.05 765.38 C 1513.44 768.63 1512.48 771.92 1512.75 774.8 C 1516.35 777.72 1521.95 781.06 1527.66 783.86 C 1527.57 783.86 1527.48 783.86 1527.38 783.86 C 1523.62 783.92 1519.84 782.78 1516.41 780.91 C 1516.4 780.91 1516.4 780.91 1516.4 780.91 \"/></svg>".replace('class="rn-flame"', 'class="gl-flamme"');
const COMPACTE_H = 56;

 
const CLASSES = {
  'Ultim': { c: '#429991', icone: S + '7bb303_0ed87d76a89f4e6ebd6008778014958e.svg' },
  'Ocean Fifty': { c: '#72b9f1', icone: S + '7bb303_0b5383f285c8470089ae854bc67b13b5.svg' },
  'Class40': { c: '#7e93ef', icone: S + '7bb303_b13535fe4621478fb5fb52e98c751b11.svg' },
  'IMOCA': { c: '#76bcbe', icone: S + '7bb303_4420799ee09c4437a8c8d7aaf5cfbc4c.svg' },
  'Vintage Mono': { c: '#f9f06e', icone: S + '7bb303_9b4ee8478c6b4453b668b04eb278406c.svg' },
  'Vintage Multi': { c: '#f19f39', icone: S + '7bb303_cc12f16ccf964c61b89d11ebfaf17b7f.svg' }
};
 
const MONTRE = ['df962b_6f374b182ba647af8ba5b808bcd0fc67~mv2.avif', 'df962b_23e0b40b8b8749a3af6a736bd3ad18fe~mv2.webp', 'df962b_bfb9d81ed5494964851d188bc89ab132~mv2.webp', 'df962b_e5d91ebdb4fb431bb0a875a1bb72c7ab~mv2.webp']
  .map((id) => M + id + '/v1/fit/w_120,h_120,q_90,enc_auto/m.webp');
const CATS = { actualites: '#5DBFC0', interview: '#FCF150', image: '#FFFFFF', video: '#FFB338', audio: '#5DBFC0' };

const CAT_PROG = {
  ceremonie: '#FCF150', nautique: '#56BCF6', concert: '#7894F7', conference: '#5DBFC0',
  talk: '#479ED7', spectacle: '#F5BE41', exposition: '#85D8D5', animation: '#F19F39',
  famille: '#C1E1D9', soiree: '#4F5BA5', feu: '#F8D849', feudartifice: '#F8D849'
};

const HUB = {
  actualites: { c: '#0B6E6B', bg: '#DCF2EF', v: '#14A79E', ico: 'actualites' },
  image: { c: '#5747C9', bg: '#E9E6FB', v: '#5DBFC0', ico: 'photo' },
  video: { c: '#A14D00', bg: '#FBEAD6', v: '#F19F39', ico: 'video' },
  audio: { c: '#0E5B84', bg: '#DCEBF7', v: '#8B86E0', ico: 'audio' },
  interview: { c: '#8A6C00', bg: '#FBF3CD', v: '#F5BE41', ico: 'interview' }
};
const hubDe = (slug) => HUB[slug] || (slug === 'news' ? HUB.actualites : slug === 'photo' ? HUB.image : HUB.actualites);
 
const TAGS_TUS = /^(partenaire|partenaires|interview|actualit[eé]s?|news|d[eé]part|amrae|kit p[eé]dagogique)$/i;
const NOUVEAU_H = 48;

const carteOuverte = () => MENU.some((r) => (r.liens || []).some((l) => l.lien === '/carte-village-saint-malo' && !l.bientot));

const enCourse = () => { const p = phaseMenu(); return !!p && (p.moment === 'entete-course' || p.moment === 'menu-guadeloupe' || p.moment === 'fin-course'); };

const apresCourse = () => { const p = phaseMenu(); return !!p && p.moment === 'fin-course'; };
const compteFige = () => { const f = R.bandeau && R.bandeau.fin; const d = f ? Number(f.dureeMs) : NaN; return apresCourse() && isFinite(d) && d > 0 ? d : null; };
 
const dureeDite = (ms) => { const s = Math.floor(ms / 1000); return Math.floor(s / 86400) + ' ' + TXT.u.j + ' ' + Math.floor(s % 86400 / 3600) + ' ' + TXT.u.h + ' ' + Math.floor(s % 3600 / 60) + ' ' + TXT.u.m + ' ' + (s % 60) + ' ' + TXT.u.s; };
const accesDuMoment = () => (enCourse()
  ? [{ cle: 'cartographie', lien: '/cartographie' }, { cle: 'classement', lien: '/classement' }].filter((a) => a.cle !== 'classement' || momentPasse('ouverture-classement'))
  : [{ cle: 'carte', lien: '/carte-village-saint-malo' }, { cle: 'programme', lien: '/programmation' }].filter((a) => a.cle !== 'carte' || carteOuverte()));
let ACCES = accesDuMoment();

const TXT = {
  fr: { depart: 'Départ dans', toutVoir: 'Tout voir', images: 'Voir les images', bientot: 'Bientôt', nouvel: '(nouvel onglet)', enCours: 'rubrique en cours',
        actusTitre: 'Actualités', actusSous: 'La dernière actu, et la dernière de chaque média', voirTout: 'Voir toutes les actualités',
        nouveau: 'Nouveau', lire: 'Lire l\'article', regarder: 'Regarder', ecouter: 'Écouter', voirPhotos: 'Voir le reportage', medias: 'Les rubriques des actualités',
        u: { j: 'j', h: 'h', m: 'min', s: 's' }, ilYa: (n, u) => 'il y a ' + n + ' ' + u, jour: 'j', heure: 'h', locale: 'fr-FR',
        chercher: 'Rechercher', placeholder: 'Rechercher une page, un article, un skipper', effacer: 'Effacer la recherche', resultats: 'Résultats de la recherche',
        carte: 'Carte du village', programme: 'Programmation', cartographie: 'Cartographie', classement: 'Classement', direct: 'En direct', courseLive: 'Suivre la course', cartoPastille: 'Suivre la flotte', ouvreA: 'ouvre', cartographieSous: 'La flotte à chaque pointage', cartographieSousFin: 'La trace de chaque bateau', classementSous: 'Les six classes', chercherSite: 'Rechercher sur le site',  acces: 'Accès directs', compacte: 'Menu principal, barre compacte', dates: 'Dates du village',
        espaceL1: 'MON ESPACE', espaceL2: 'RHUM', menuMot: 'MENU', fermerMot: 'FERMER', partenaires: 'Partenaires institutionnels',
        progTitre: 'Programmation', progTout: 'Toute la programmation', billetAvant: '13 jours de fête au village', billetJour: 'Le programme du jour', progJour: 'Toute la programmation du jour', aVenir: 'À venir', journees: 'Journées thématiques',
        tempsForts: 'Temps forts du jour', tempsFortsPremier: 'Temps forts du premier jour', suite: 'La suite aujourd\'hui', enCeMoment: 'En ce moment', aujourdhui: 'Aujourd\'hui',
        ouvreDans: (n, j) => 'Le village ouvre dans ' + n + (n > 1 ? ' jours' : ' jour') + ', le ' + j + '.', ouvert: (j) => 'Le village est ouvert jusqu\'au ' + j + '.',
        ferme: (j) => 'Le village de Saint-Malo s\'est achevé le ' + j + '.', rdv: (n) => n + (n > 1 ? ' rendez-vous' : ' rendez-vous'), avec: 'avec', payant: 'Payant', chargement: 'Chargement de la programmation', progIndispo: 'La programmation ne répond pas pour l\'instant.',
        annuler: 'Annuler', espaceMeta: 'Espace membre', boutiqueCourt: ['Boutique', 'Jouer'], departCourt: 'Départ', progDuJour: 'Programmation du jour', placeholderCourt: 'Une page, un article, un skipper', ouvreDansCourt: (n) => 'Le village ouvre dans ' + n + (n > 1 ? ' jours' : ' jour'),
        aujourdhuiVillage: (n) => 'Aujourd\'hui au village : ' + n + (n > 1 ? ' temps forts' : ' temps fort'), aujourdhuiProgramme: 'Aujourd\'hui au village',
        apres: { long: 'En course depuis', bande: 'En course depuis', court: 'En course', tel: 'En course\ndepuis', aria: 'Temps de course depuis le départ' },
        record: { long: 'Nouveau record', bande: 'Nouveau record', court: 'Record', tel: 'Nouveau\nrecord', aria: 'Nouveau record de la course' },
        themes: { animation: 'Animations', ceremonie: 'Cérémonies', concert: 'Concerts', conference: 'Conférences', exposition: 'Expositions', nautique: 'Nautique', soiree: 'Soirées', spectacle: 'Spectacles' } },
  en: { depart: 'Race start in', toutVoir: 'See all', images: 'Show images', bientot: 'Coming soon', nouvel: '(new tab)', enCours: 'current section',
        actusTitre: 'News', actusSous: 'The latest news, and the latest of each medium', voirTout: 'See all news',
        nouveau: 'New', lire: 'Read the article', regarder: 'Watch', ecouter: 'Listen', voirPhotos: 'See the story', medias: 'News sections',
        u: { j: 'd', h: 'h', m: 'min', s: 's' }, ilYa: (n, u) => n + ' ' + u + ' ago', jour: 'd', heure: 'h', locale: 'en-GB',
        chercher: 'Search', placeholder: 'Search a page, an article, a skipper', effacer: 'Clear the search', resultats: 'Search results',
        carte: 'Village map', programme: 'Programme', cartographie: 'Race tracker', classement: 'Rankings', direct: 'Live', courseLive: 'Follow the race', cartoPastille: 'Follow the fleet', ouvreA: 'opens', cartographieSous: 'The fleet at every report', cartographieSousFin: 'Every boat’s track', classementSous: 'All six classes', chercherSite: 'Search the site',  acces: 'Quick access', compacte: 'Main menu, compact bar', dates: 'Village dates',
        espaceL1: 'MY ESPACE', espaceL2: 'RHUM', menuMot: 'MENU', fermerMot: 'CLOSE', partenaires: 'Institutional partners',
        progTitre: 'Programme', progTout: 'Full programme', billetAvant: '13 festival days at the village', billetJour: 'Today\'s programme', progJour: 'Full programme of the day', aVenir: 'Coming up', journees: 'Theme days',
        tempsForts: 'Today\'s highlights', tempsFortsPremier: 'First day highlights', suite: 'Later today', enCeMoment: 'Right now', aujourdhui: 'Today',
        ouvreDans: (n, j) => 'The village opens in ' + n + (n > 1 ? ' days' : ' day') + ', on ' + j + '.', ouvert: (j) => 'The village is open until ' + j + '.',
        ferme: (j) => 'The Saint-Malo village closed on ' + j + '.', rdv: (n) => n + (n > 1 ? ' events' : ' event'), avec: 'with', payant: 'Paid', chargement: 'Loading the programme', progIndispo: 'The programme is not available right now.',
        annuler: 'Cancel', espaceMeta: 'Members area', boutiqueCourt: ['Store', 'Play'], departCourt: 'Race start', progDuJour: 'Today\'s programme', placeholderCourt: 'A page, an article, a skipper', ouvreDansCourt: (n) => 'The village opens in ' + n + (n > 1 ? ' days' : ' day'),
        aujourdhuiVillage: (n) => 'Today at the village: ' + n + (n > 1 ? ' highlights' : ' highlight'), aujourdhuiProgramme: 'Today at the village',
        apres: { long: 'Racing for', bande: 'Racing for', court: 'Racing', tel: 'Racing\nfor', aria: 'Race time since the start' },
        record: { long: 'New record', bande: 'New record', court: 'Record', tel: 'New\nrecord', aria: 'New race record' },
        themes: { animation: 'Activities', ceremonie: 'Ceremonies', concert: 'Concerts', conference: 'Conferences', exposition: 'Exhibitions', nautique: 'On the water', soiree: 'Evenings', spectacle: 'Shows' } }
}[LANG];

const trait = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const ICO = {
  chevron: '<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false"><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  fleche: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  page: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
   
  bouton: '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" fill="currentColor"><path d="M100 20c-44.184 0-80 35.817-80 80.001C20 144.183 55.817 180 100 180s80-35.817 80-79.999S144.183 20 100 20zm-9.999 126.345l-10.997-10.998 35.346-35.346-35.346-35.347 10.997-10.998L136.345 100l-46.344 46.345z"/></svg>',
  externe: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 13v6H5V6h6"/></svg>',
  fermer: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
  loupe: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
  menu: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 3c2.75 0 2.75-2 5.5-2s2.75 2 5.5 2 2.75-2 5.5-2S20.25 3 23 3"/><path d="M1 8c2.75 0 2.75-2 5.5-2s2.75 2 5.5 2 2.75-2 5.5-2S20.25 8 23 8"/><path d="M1 13c2.75 0 2.75-2 5.5-2s2.75 2 5.5 2 2.75-2 5.5-2 2.75 2 5.5 2"/></svg>',
  calendrier: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  carte: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
  image: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/></svg>',
  actualites: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10M7 17h6"/></svg>',
  photo: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.2"/></svg>',
  video: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M7 5.5v13l11-6.5z"/></svg>',
  audio: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M4 12v2M8 8v8M12 5v14M16 9v6M20 11v2"/></svg>',
  interview: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  voile: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M11 3 4 16h7zM13 6l6 10h-6zM2 19.5c3.3 2 6.7 2 10 0s6.7-2 10 0"/></svg>',
  ancre: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 13a7 7 0 0 0 14 0M8 11h8"/></svg>',
  quai: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/></svg>',
  vague: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M2 10c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 5 3M2 16c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 5 3"/></svg>',
  verre: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v6M8 21h8"/></svg>',
  skipper: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  sac: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  manette: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M6 9h12a4 4 0 0 1 3.8 5.2l-.9 2.8a2 2 0 0 1-3.4.7L15 15H9l-2.5 2.7a2 2 0 0 1-3.4-.7l-.9-2.8A4 4 0 0 1 6 9z"/><path d="M8 11v3M6.5 12.5h3"/></svg>',
  fr: '<svg class="gl-drapeau" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path fill="#002395" d="M0 0h7v20H0z"/><path fill="#fff" d="M7 0h6v20H7z"/><path fill="#ED2939" d="M13 0h7v20h-7z"/></svg>',
  en: '<svg class="gl-drapeau" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path fill="#012169" d="M0 0h20v20H0z"/><path d="M0 0l20 20M20 0 0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l20 20M20 0 0 20" stroke="#C8102E" stroke-width="1.6"/><path d="M10 0v20M0 10h20" stroke="#fff" stroke-width="6"/><path d="M10 0v20M0 10h20" stroke="#C8102E" stroke-width="3.4"/></svg>'
};
ICO.cartographie = ICO.carte;
ICO.classement = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/></svg>';
ICO.itineraire = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/></svg>';
ICO.voiture = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M3 16v-3.5L5.5 7h13L21 12.5V16"/><path d="M3 16h18v2.5h-3V16M6 16v2.5H3V16"/><circle cx="7.5" cy="13" r="1"/><circle cx="16.5" cy="13" r="1"/><path d="M5.5 11h13"/></svg>';
ICO.parcours = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M5 19c2.5-3.5 6.5-3 8-7s3.5-6 6-6.5" stroke-dasharray="2.4 2.8"/><circle cx="5" cy="19" r="2"/><path d="M19 3.5v5M19 3.5l3 1.4-3 1.4"/></svg>';
ICO.globe = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3.4 3.2 14.6 0 18M12 3c-3.2 3.4-3.2 14.6 0 18"/></svg>';
ICO.th_concert = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>';
ICO.th_spectacle = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>';
ICO.th_ceremonie = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20h7l-1-3h-5z"/></svg>';
ICO.th_animation = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>';
ICO.th_soiree = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';
 
ICO.faq = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + trait + '><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>';
ICO['a-propos'] = ICO.voile; ICO.village = ICO.ancre; ICO.villages = ICO.ancre; ICO.engagements = ICO.vague; ICO.skippers = ICO.skipper; ICO.programme = ICO.calendrier;
ICO.course = ICO.parcours; ICO.guadeloupe = ICO.ancre;
ICO.th_nautique = ICO.voile; ICO.th_exposition = ICO.image; ICO.th_conference = ICO.interview;
ICO.menuFin = '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M1 3c2.75 0 2.75-2 5.5-2s2.75 2 5.5 2 2.75-2 5.5-2S20.25 3 23 3"/><path d="M1 8c2.75 0 2.75-2 5.5-2s2.75 2 5.5 2 2.75-2 5.5-2S20.25 8 23 8"/><path d="M1 13c2.75 0 2.75-2 5.5-2s2.75 2 5.5 2 2.75-2 5.5-2 2.75 2 5.5 2"/></svg>';

const TUILES = {
  'a-propos': { ico: 'voile', t1: ['#1f6f7a', '#2d5f86'], t2: '#1B2237' },
  'village': { ico: 'ancre', t1: ['#006F7B', '#2d5f86', '#0c7a6a', '#8a5d12'], t2: '#0E111D' },
  'engagements': { ico: 'vague', t1: ['#0c7a6a', '#2d5f86'], t2: '#0E111D' }
};

 
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n, l) => String(n).padStart(l || 2, '0');
const externe = (u) => /^https?:\/\//i.test(u || '') && !/^https?:\/\/(www\.)?routedurhum\.com/i.test(u || '');

const adresseSure = (u) => /^\/(?!\/)|^https?:\/\//i.test(String(u || ''));
const lien = (u) => {
  if (!u || !adresseSure(u)) return '';
  if (externe(u) || u.charAt(0) !== '/') return u;
   
  const c = LANG === 'en' && !/^\/en(\/|$|\?)/.test(u) ? '/en' + (u === '/' ? '' : u.replace(/^\/classement(?=[/?#]|$)/, '/ranking')) : u;
  return (ctx.base || '') + (ctx.base && c === '/' ? '' : c);
};
const cible = (u) => (externe(u) ? ' target="_blank" rel="noopener"' : '');
const nouvelOnglet = (u) => (externe(u) ? '<span class="gl-vh">' + esc(TXT.nouvel) + '</span>' : '');

let jeuAnime = false;
const srcJeu = (b) => (jeuAnime && b.imageAnimee ? b.imageAnimee : b.image);
const animeAttr = (b) => (b.imageAnimee ? ' data-anime="' + esc(b.imageAnimee) + '"' + (jeuAnime ? ' data-anime-pose' : '') : '');
function poserJeuAnime() {
  document.querySelectorAll('img[data-anime]').forEach((im) => { im.src = im.getAttribute('data-anime'); im.setAttribute('data-anime-pose', ''); });
}
function animerJeuPlusTard() {
  const b = (R.boutique || []).find((x) => x.imageAnimee);
  if (!b) return;
  const lancer = () => {
    if (jeuAnime || etat.leger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const im = new Image();
    im.onload = () => { jeuAnime = true; poserJeuAnime(); };
    im.src = b.imageAnimee;
  };
  const libre = () => (window.requestIdleCallback ? window.requestIdleCallback(lancer, { timeout: 5000 }) : setTimeout(lancer, 2000));
  if (document.readyState === 'complete') setTimeout(libre, 1000);
  else window.addEventListener('load', () => setTimeout(libre, 1000), { once: true });
}
const chemin =(u) => String(u || '').split('?')[0].replace(/\/+$/, '') || '/';

function idMedia(src) {
  const s = String(src || '');
  const m = s.match(/^wix:image:\/\/v1\/([^/#]+)/) || s.match(/static\.wixstatic\.com\/media\/([^/?#]+)/);
  return m && /^[\w.~%-]+$/.test(m[1]) ? m[1] : null;
}
 
const couleurSure = (c) => (/^#[0-9a-f]{3,8}$/i.test(String(c || '')) ? c : '');

function vecteur(src) {
  const m = String(src || '').match(/^wix:vector:\/\/v1\/([^/#]+)/);
  if (m) return S + m[1];
  const i = idMedia(src);
  if (i && /^wix:image:/.test(String(src))) return M + i + '/v1/fit/w_32,h_32,q_90,enc_auto/drapeau.png';
  return src || '';
}

const imageExterne = (src) => (/^https:\/\/[\w.-]+\/[^\s"'<>]*$/.test(String(src || '')) && !idMedia(src) ? String(src) : null);

const wix = (id, w, h, qual, al) => (/^https:\/\//.test(String(id)) ? String(id) : M + id + '/v1/fill/w_' + Math.round(w) + ',h_' + Math.round(h) + ',al_' + (al || 'c') + ',q_' + (qual || 80) + ',enc_avif,quality_auto/i.avif');
function ilYa(iso) {
  const d = (Date.now() - Date.parse(iso)) / 86400000;
  if (!(d >= 0)) return '';
  if (d < 1) return TXT.ilYa(Math.max(1, Math.round(d * 24)), TXT.heure);
  if (d < 30) return TXT.ilYa(Math.floor(d), TXT.jour);
  return new Date(iso).toLocaleDateString(TXT.locale, { day: 'numeric', month: 'long', year: new Date(iso).getFullYear() === new Date().getFullYear() ? undefined : 'numeric' });
}
const rejouer = (el, cls) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

 
const etat = {
  chemin: ctx.chemin(),
  force: /^(1|oui)$/.test(q.get('leger') || '') ? 'oui' : /^(0|non)$/.test(q.get('leger') || '') ? 'non' : 'auto',
  detecte: false, raisons: [], leger: false,
  large: null,         
  source: 'entete',    
  plein: false,        
  rub: null,           
  tab: null,           
  compacte: false      
};

 

function carteSource(src) {
  if (!src) return null;
  const c = ((J.menus && J.menus[src.panneau] && J.menus[src.panneau].cartes) || []).find((x) => chemin(x.lien) === chemin(src.lien));
  return c ? { c } : null;
}
const domaine = (u) => String(u || '').replace(/^https?:\/\//, '').replace(/\/.*$/, '');
function modele() {
  const menus = J.menus || {};
  return MENU.map((e, i) => {
    const base = { cle: e.cle, num: pad(i + 1), libelle: e.libelle, lien: e.lien || '', lienMenu: e.lienMenu || '', liens: e.liens || [], prefixes: e.prefixes || [], panneau: e.panneau || '', cartes: [] };
     
    if (!e.panneau) return Object.assign(base, { dispo: 'lien', titre: e.libelle, sous: '', note: '', tout: null });
     
    if (e.panneau === 'programme') return Object.assign(base, { dispo: 'programme', titre: TXT.progTitre, sous: '', note: '', tout: { libelle: TXT.progTout, lien: e.lien } });
    if (e.panneau === 'actus') {
      const posts = (J.posts || []).slice().sort((a, b) => Date.parse(b.publishedDate) - Date.parse(a.publishedDate)).slice(0, 8);
      return Object.assign(base, {
        dispo: 'actus', titre: TXT.actusTitre, sous: TXT.actusSous, note: '',
        tout: { libelle: TXT.voirTout, lien: e.lien },
        cartes: posts.map((p) => ({ type: 'post', titre: p.title, image: idMedia(p.coverImage) || imageExterne(p.coverImage), lien: p.postPageUrl, cat: p.categorie || {}, date: p.publishedDate,
          sujet: (Array.isArray(p.tags) ? p.tags : []).map((t) => String((t && typeof t === 'object' ? t.label : t) || '').trim()).find((t) => t && !TAGS_TUS.test(t)) || '' }))
      });
    }
    const m = menus[e.panneau] || {};
    const rg = (menus[e.panneau] || {}).reglages || {};
    if (m.skippers && m.skippers.length) {
      return Object.assign(base, {
        dispo: 'skippers', titre: rg.titre || e.libelle, sous: rg.sousTitre || '', note: rg.note || '',
        tout: rg.boutonLien ? { libelle: rg.boutonLibelle || TXT.toutVoir, lien: rg.boutonLien } : { libelle: TXT.toutVoir, lien: e.lien },
        cartes: m.skippers.map((s) => ({ type: 'skipper', prenom: String(s.prenom || '').trim(), nom: String(s.nom || '').trim(), bateau: String(s.bateau || '').trim(), image: idMedia(s.photoVignette), lien: s['link-skippers-prenomNom'], drapeau: vecteur(s.drapeau), classe: s.classes && s.classes.nom, couleur: couleurSure(s.classes && s.classes.couleur) || '#5DBFC0' }))
      });
    }
    

    const cartes = e.liens.map((l) => {
      const s = carteSource(l.source);
      const bientot = !!l.bientot || (!!l.bientotAvant && !momentPasse(l.bientotAvant));
      const commun = { lien: bientot ? '' : l.lien, bientot, etiquette: bientot && l.bientotAvant && !l.sansHeure ? quandCourt(l.bientotAvant) : '', groupe: l.groupe || '', picto: l.picto || '', al: l.al === 't' ? 't' : '' };
      if (s) {
        const c = s.c;
        return Object.assign(commun, {
          type: l.date ? 'village' : 'carte',
          titre: l.date ? l.libelle : c.titre,
          sous: l.date ? '' : c.sousTitre,
          image: idMedia(c.image), format: c.format === 'grande' ? 'grande' : '',
          pastille: l.date ? c.pastille : '', pastilleStyle: c.pastilleStyle
        });
      }
      

      const refImage = l.image && typeof l.image === 'object' ? carteSource(l.image) : null;
      const img = idMedia(refImage ? refImage.c.image : l.image);
      return Object.assign(commun, { type: 'carte', titre: l.libelle, sous: l.sous || (externe(l.lien) ? domaine(l.lien) : ''), image: img, tuile: !img });
    });
    const dates = e.dates ? carteSource(e.dates) : null;
    return Object.assign(base, {
      dispo: e.cle,
      titre: e.titre || (e.dates ? e.libelle : rg.titre || e.libelle),
      sous: e.sous || (e.dates ? (dates ? dates.c.sousTitre : '') : rg.sousTitre || ''),
      note: rg.note || '',
      dates: dates ? dates.c.pastille : '',
      faq: e.faq && e.faq.lien ? e.faq : null,
      tout: e.sansTout ? null : rg.boutonLien ? { libelle: rg.boutonLibelle || TXT.toutVoir, lien: rg.boutonLien } : e.lien ? { libelle: TXT.toutVoir, lien: e.lien } : null,
      cartes
    });
  });
}
let RUBS = modele();

function calculerCleActive() {
  const p = etat.chemin;
  const internes = (l) => l.filter((u) => u && u.charAt(0) === '/').map(chemin);
  let r = RUBS.find((x) => x.lien && chemin(x.lien) === p);
  if (!r) r = RUBS.find((x) => internes(x.liens.map((l) => l.lien)).includes(p));
  if (!r) r = RUBS.find((x) => internes([x.lien].concat(x.liens.map((l) => l.lien), x.prefixes, x.cartes.map((c) => c.lien))).some((c) => c !== '/' && (p === c || p.indexOf(c + '/') === 0)));
  return r ? r.cle : null;
}
const cleActive = () => calculerCleActive();
const estActif = (r) => r.cle === calculerCleActive();
 
const clePanneau = (cle) => (RUBS.find((x) => x.cle === cle && x.panneau) || RUBS.find((x) => x.panneau)).cle;
const estCourant = (u) => !!u && u.charAt(0) === '/' && u.indexOf('?') < 0 && chemin(u) === etat.chemin;

 
function espaceHTML(cls, court) {
  const e = R.espace;
  return e ? '<a class="' + cls + '" href="' + esc(lien(e.lien)) + '"><span>' + esc(court ? e.libelle.replace(/^(MON|MY)\s+/i, '') : e.libelle) + '</span><img src="' + esc(e.icone) + '" alt="" width="26" height="30" decoding="async"></a>' : '';
}
function urlLangue(code) { return ctx.autreLangue(code); }
function languesHTML(cls) {
  return '<nav class="gl-langues ' + (cls || '') + '" aria-label="' + esc(T.langue) + '">' +
    (R.langues || []).map((l) => '<a href="' + esc(urlLangue(l.code)) + '" hreflang="' + l.code + '" lang="' + l.code + '"' + (l.code === LANG ? ' aria-current="true"' : '') + '>' + (ICO[l.code] || '') + '<span>' + esc(l.libelle) + '</span></a>').join('') +
    '</nav>';
}

function langueMenuHTML() {
  const ls = R.langues || [];
  const cur = ls.find((l) => l.code === LANG) || ls[0];
  if (!cur) return '';
  return '<div class="gl-langue">' +
    '<button type="button" class="gl-langue-btn" aria-haspopup="true" aria-expanded="false" aria-label="' + esc(T.langue + ' : ' + cur.libelle) + '">' + (ICO[cur.code] || '') + '<span>' + esc(cur.libelle) + '</span>' + ICO.chevron + '</button>' +
    '<ul class="gl-langue-liste" hidden>' + ls.map((l) => '<li><a href="' + esc(urlLangue(l.code)) + '" hreflang="' + l.code + '" lang="' + l.code + '"' + (l.code === LANG ? ' aria-current="true"' : '') + '>' + (ICO[l.code] || '') + '<span>' + esc(l.libelle) + '</span></a></li>').join('') + '</ul>' +
  '</div>';
}
function langueOuverte() { const b = racine.querySelector('.gl-langue-btn'); return !!b && b.getAttribute('aria-expanded') === 'true'; }
function ouvrirLangue(ouvrir, rendreFocus) {
  const b = racine.querySelector('.gl-langue-btn'), l = racine.querySelector('.gl-langue-liste');
  if (!b || !l) return;
  b.setAttribute('aria-expanded', ouvrir ? 'true' : 'false');
  l.hidden = !ouvrir;
  const haut = racine.querySelector('.gl-haut'); if (haut) haut.classList.toggle('est-langue', !!ouvrir);
  if (ouvrir) { const a = l.querySelector('a:not([aria-current])') || l.querySelector('a'); if (a) a.focus(); } else if (rendreFocus) b.focus();
}

const moment = (cle) => {
  const m = cle && typeof ctx.moments === 'function' ? ctx.moments() : null;
  const t = m && typeof m[cle] === 'string' ? Date.parse(m[cle]) : NaN;
  return isFinite(t) ? t : null;
};
const cibleDepart = () => { const t = moment('depart'); return t !== null ? t : Date.parse((R.bandeau || {}).cible || '2026-11-01T12:02:00Z'); };
const departDonne = () => Date.now() >= cibleDepart();

const decalageParis = (t) => {
  const a = new Date(t).getUTCFullYear();
  const dimanche = (mois) => { const d = new Date(Date.UTC(a, mois + 1, 0, 1)); return d.getTime() - d.getUTCDay() * 86400000; };
  return t >= dimanche(2) && t < dimanche(9) ? 7200000 : 3600000;
};
const DATES_TXT = {
  fr: { j: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], m: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'] },
  en: { j: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], m: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] }
};
const texteDepart = (forme) => {
  const t = cibleDepart();
  if (!isFinite(t)) return '';
  const d = new Date(t + decalageParis(t)), D = DATES_TXT[LANG] || DATES_TXT.fr;
  const jour = d.getUTCDate(), h = d.getUTCHours(), mn = String(d.getUTCMinutes()).padStart(2, '0');
  if (forme === 'quand') {
    const ecartJours = Math.round((Math.floor((t + decalageParis(t)) / 86400000) - Math.floor((Date.now() + decalageParis(Date.now())) / 86400000)));
    const heure = LANG === 'en' ? (h % 12 || 12) + ':' + mn + ' ' + (h < 12 ? 'am' : 'pm') : h + ' h ' + mn;
    if (ecartJours === 0) return (LANG === 'en' ? 'today at ' : 'aujourd\'hui à ') + heure;
    if (ecartJours === 1) return (LANG === 'en' ? 'tomorrow at ' : 'demain à ') + heure;
  }
  if (forme === 'date') return (LANG === 'en' ? jour : (jour === 1 ? '1er' : jour)) + ' ' + D.m[d.getUTCMonth()];
  if (LANG === 'en') return D.j[d.getUTCDay()] + ' ' + jour + ' ' + D.m[d.getUTCMonth()] + ' at ' + (h % 12 || 12) + ':' + mn + ' ' + (h < 12 ? 'am' : 'pm');
  return D.j[d.getUTCDay()] + ' ' + (jour === 1 ? '1er' : jour) + ' ' + D.m[d.getUTCMonth()] + ' à ' + h + ' h ' + mn;
};
const REPERES_DEPART = { '{depart-quand}': 'quand', '{depart}': '', '{depart-date}': 'date' };
const remplirDepart = (x) => (typeof x !== 'string' || x.indexOf('{depart') < 0 ? x
  : Object.keys(REPERES_DEPART).reduce((s, k) => (s.indexOf(k) >= 0 ? s.split(k).join(texteDepart(REPERES_DEPART[k])) : s), x));

const phaseBandeau = (b) => {
  let choix = null, debut = -Infinity;
  for (const p of (Array.isArray(b.phases) ? b.phases : [])) {
    if (!p) continue;
    

    if (p.si && !momentPasse(p.si)) continue;
    const m = moment(p.moment);
    

    const fige = m === null && !(typeof ctx.moments === 'function' && ctx.moments()) ? Date.parse(MOMENTS_FIGES[p.moment] || '') : NaN;
    const t = m !== null ? m : (isFinite(fige) ? fige : Date.parse(p.des));
    if (isFinite(t) && Date.now() >= t && t >= debut) { choix = p; debut = t; }
  }
  return choix;
};
const messagesBandeau = (b) => {
  const p = phaseBandeau(b);
  const texte = p && p.texte ? p.texte : b.texte;
  const autres = p && Array.isArray(p.autres) ? p.autres : (Array.isArray(b.autres) ? b.autres : []);
  return [texte].concat(autres).filter((x) => x && !(typeof x === 'object' && x.si && !momentPasse(x.si))).map((x) => (x && typeof x === 'object' ? remplirDepart(x.texte || '') + (x.lien ? '\u0001' + x.lien : '') : remplirDepart(x)));
};
const marquer = (t) => esc(t || '').replace(/\*([^*]+)\*/g, (m, x) => (x.trim() === '|' ? '<b class="gl-sep-txt">|</b>' : '<b>' + x + '</b>'));
const bandeHTML = (messages) => messages.map((m, i) => { const [t, u] = String(m).split('\u0001');
  return '<span class="gl-date' + (i ? '' : ' est-la') + '"' + (i ? ' aria-hidden="true"' : '') + '>' + (u ? '<a class="gl-date-lien" href="' + esc(lien(u)) + '"' + (i ? ' tabindex="-1"' : '') + '>' + marquer(t) + ICO.fleche + '</a>' : marquer(t)) + '</span>'; }).join('');
let bandeauCle = '';

const boutonsDuMoment = () => (R.liensHaut || []).filter((l) => l.bouton && (!l.des || momentPasse(l.des)))
  .map((l) => ({ l, ouvert: !l.ouvre || momentPasse(l.ouvre) }));
function boutonsHautHTML(cls, avant) {
  const b = boutonsDuMoment();
  const lib = (l) => (cls === 'gt-bc' && l.libelleCourt ? l.libelleCourt : l.libelle);
  const libs = (l) => (cls === 'gl-bh' && l.libelleCourt ? '<span class="gl-bh-long">' + esc(l.libelle) + '</span><span class="gl-bh-court">' + esc(l.libelleCourt) + '</span>' : '<span>' + esc(lib(l)) + '</span>');
  if (!b.length) return '';
  return '<nav class="' + cls + '" aria-label="' + esc(TXT.courseLive) + '">' + (avant || '') + b.map(({ l, ouvert }) => (ouvert
    ? '<a class="' + cls + '-b ' + cls + '-b--' + l.bouton + '" href="' + esc(lien(l.lien)) + '"' + (estCourant(l.lien) ? ' aria-current="page"' : '') + '><span class="' + cls + '-in">' + (ICO[l.bouton] || '') + libs(l) + (l.direct ? '<i class="' + cls + '-direct" aria-label="' + esc(TXT.direct) + '"></i>' : '') + '</span></a>'
    : '<span class="' + cls + '-b ' + cls + '-b--' + l.bouton + ' est-bientot" role="note" tabindex="0" aria-label="' + esc(l.libelle + ', ' + ((l.sansHeure ? '' : quandCourt(l.ouvre)) ? TXT.ouvreA + ' ' + (l.sansHeure ? '' : quandCourt(l.ouvre)) : TXT.bientot)) + '"><span class="' + cls + '-in">' + (ICO[l.bouton] || '') + libs(l) + '<small>' + esc((l.sansHeure ? '' : quandCourt(l.ouvre)) || TXT.bientot) + '</small></span></span>')).join('') + '</nav>';
}

const cleBascules = () => [(phaseMenu() || {}).moment || 'village'].concat(boutonsDuMoment().map((x) => x.l.bouton + (x.ouvert ? 1 : 0)), (R.liensHaut || []).map((l) => (l.jusqua && momentPasse(l.jusqua) ? 1 : 0)), [quandCourt('depart')]).join('|');
let basculesVues = null;
const libCompte = (cle, avant) => (compteFige() !== null ? TXT.record[cle] : departDonne() ? TXT.apres[cle] : avant);
const libAttrs = (cle, avant) => ' data-cpt-lib="' + cle + '" data-cpt-avant="' + esc(avant) + '"';
const ariaCompte = () => (compteFige() !== null ? ' role="img" aria-label="' + esc(TXT.record.aria + ', ' + dureeDite(compteFige())) + '"'
  : ' role="timer" aria-label="' + esc(libCompte('aria', T.compte)) + '" data-cpt-aria="' + esc(T.compte) + '"');
const compteHTML = () => '<span class="gl-compte" data-compte><b data-u="j">000</b><i>' + TXT.u.j + '</i><b data-u="h">00</b><i>' + TXT.u.h + '</i><b data-u="m">00</b><i>' + TXT.u.m + '</i><b data-u="s">00</b><i>' + TXT.u.s + '</i></span>';
const montreHTML = () => '<span class="gl-cadran" aria-hidden="true">' + MONTRE.map((u, i) => '<img alt="" decoding="async" data-src="' + u + '"' + (i ? ' data-aiguille="' + 'hms'.charAt(i - 1) + '"' : '') + '>').join('') + '</span>';
 
const alpinaHTML = (fmt) => (R.alpina ? '<a class="gl-alpina" href="' + esc(R.alpina.lien) + '" target="_blank" rel="noopener"><img ' + (fmt ? 'data-fmt' : 'src') + '="' + esc(R.alpina.logo) + '" alt="' + esc(R.alpina.alt) + '" decoding="async" height="18">' + nouvelOnglet(R.alpina.lien) + '</a>' : '');
const raccourciClavier = () => (MAC ? '⌘ K' : 'Ctrl K');

const compteCourtHTML = () => '<div class="gl-cc"' + ariaCompte() + '><span class="gl-cc-chrono">' + montreHTML() +
   
  (R.alpina && R.alpina.logoSombre ? '<img class="gl-cc-alp" src="' + esc(R.alpina.logoSombre) + '" alt="' + esc(R.alpina.alt) + '" width="35" height="8" decoding="async">' : '') + '</span>' +
  '<span class="gl-cc-txt"><small aria-hidden="true"' + libAttrs('court', TXT.departCourt) + '>' + esc(libCompte('court', TXT.departCourt)) + '</small>' + compteHTML() + '</span></div>';
 
function duoHTML(bouton) {
  const e = R.espace;
  const lib = '<span class="gl-duo-lib"><span>' + esc(TXT.espaceL1) + '</span> <span>' + esc(TXT.espaceL2) + '</span></span>';
  return '<div class="gl-duo">' +
    (e ? '<a class="gl-duo-espace" href="' + esc(lien(e.lien)) + '" aria-label="' + esc(e.libelle) + '"><span class="gl-duo-in"><img src="' + esc(e.icone) + '" alt="" width="22" height="26" decoding="async">' + lib + '</span></a>' : '') +
    (bouton === 'fermer'
      ? '<button type="button" class="gl-duo-bouton gl-fermer" aria-label="' + esc(T.fermer || 'Fermer le menu') + '"><span class="gl-duo-in">' + ICO.fermer + '<small aria-hidden="true">' + esc(TXT.fermerMot) + '</small></span></button>'
      : bouton === 'menu' ? '<button type="button" class="gl-duo-bouton gl-c-menu" aria-expanded="false" aria-controls="gl-plein" aria-label="' + esc(T.menu || 'Menu') + '"><span class="gl-duo-in">' + ICO.menuFin + '<small aria-hidden="true">' + esc(TXT.menuMot) + '</small></span></button>' : '') +
  '</div>';
}

function puces(r) {
  

  const aCarte = (x) => r.cartes.some((c) => (x.lien && c.lien && chemin(c.lien) === chemin(x.lien) && c.lien.indexOf('?') < 0) || (!x.lien && c.titre === x.libelle));
  const l = r.liens.filter((x) => !(r.liens.length === 1 && chemin(x.lien) === chemin(r.lien)) && !aCarte(x));
  if (!l.length) return '';
  

  if (r.dispo === 'actus') {
    return '<nav class="gl-medias" aria-label="' + esc(TXT.medias) + '">' + l.map((x) => {
      const m = String(x.lien || '').match(/[?&]cat=([^&#]+)/);
      const h = hubDe(m ? m[1] : 'actualites');
      return '<a class="gl-media" href="' + esc(lien(x.lien)) + '"' + cible(x.lien) + (estCourant(x.lien) ? ' aria-current="page"' : '') + ' style="--c:' + h.c + ';--bg:' + h.bg + '"><i>' + ICO[h.ico] + '</i><span>' + esc(x.libelle) + '</span></a>';
    }).join('') + '</nav>';
  }
  let groupe = '';
  return '<ul class="gl-puces">' + l.map((x) => {
    let h = '';
    if (x.groupe && x.groupe !== groupe) h += '<li class="gl-puce-groupe" aria-hidden="true">' + esc(x.groupe) + '</li>';
    groupe = x.groupe || '';
    const avant = x.groupe ? '<span class="gl-vh">' + esc(x.groupe) + ', </span>' : '';
    const tard = !!x.bientotAvant && !momentPasse(x.bientotAvant);
    h += x.bientot || tard || !x.lien
      ? '<li class="gl-puce gl-puce--bientot"><span class="gl-puce-in">' + avant + '<span>' + esc(x.libelle) + '</span><small>' + esc((tard && !x.sansHeure && quandCourt(x.bientotAvant)) || TXT.bientot) + '</small></span></li>'
      : '<li class="gl-puce"><a href="' + esc(lien(x.lien)) + '"' + cible(x.lien) + (estCourant(x.lien) ? ' aria-current="page"' : '') + '>' + avant + '<span>' + esc(x.libelle) + '</span>' + (externe(x.lien) ? '<i class="gl-puce-ext">' + ICO.externe + '</i>' : '') + nouvelOnglet(x.lien) + '</a></li>';
    return h;
  }).join('') + '</ul>';
}
const datesHTML = (r) => (r.dates ? '<p class="gl-dates-rub"><span class="gl-vh">' + esc(TXT.dates) + ' : </span>' + ICO.calendrier + '<span>' + esc(r.dates) + '</span></p>' : '');

const datesMentionHTML = (r) => (r.dates ? '<span class="gl-kicker-dates"><span class="gl-vh">' + esc(TXT.dates) + ' : </span>' + ICO.calendrier + '<span>' + esc(r.dates) + '</span></span>' : '');

const faqHTML = (r) => (r.faq ? '<a class="gl-faq" href="' + esc(lien(r.faq.lien)) + '"' + cible(r.faq.lien) + '><span class="gl-faq-point" aria-hidden="true">?</span><span>' + esc(r.faq.libelle) + '</span>' + ICO.fleche + '</a>' : '');

const VILLAGE_JOURS = ['2026-10-20', '2026-11-01'];
function billetProgrammeHTML(a) {
  const jour = new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const pendant = jour >= VILLAGE_JOURS[0] && jour <= VILLAGE_JOURS[1];
  const apres = jour > VILLAGE_JOURS[1];
  const d = pendant ? jour : VILLAGE_JOURS[0];
  const talon = apres ? '' : d.slice(8, 10) + '.' + d.slice(5, 7);
  const ligne = pendant ? TXT.billetJour : apres ? TXT.progTout : TXT.billetAvant;
  return '<a class="gl-acces-lien gl-acces-billet" href="' + esc(lien(a.lien)) + '"' + (estCourant(a.lien) ? ' aria-current="page"' : '') + '>' +
    '<span class="gl-billet-talon" aria-hidden="true">' + ICO.calendrier + (talon ? '<b>' + esc(talon) + '</b>' : '') + '</span>' +
    '<span class="gl-billet-corps"><b>' + esc(TXT[a.cle]) + '</b><small>' + esc(ligne) + '</small></span>' +
    '<span class="gl-billet-fl" aria-hidden="true">' + ICO.fleche + '</span></a>';
}
const voirImagesHTML = () => '<button type="button" class="gl-voir-img">' + ICO.image + '<span>' + esc(TXT.images) + '</span></button>';
 

function rubLibHTML(libelle) {
  const t = String(libelle || '');
  const long = !/\s/.test(t.trim()) && t.length > 11;
  

  return '<span class="gl-rub-lib' + (long ? ' gl-rub-lib--long" style="--len:' + t.length : '') + '">' + esc(t).replace(/(\S+-\S+)/g, '<span class="gl-insecable">$1</span>') + '</span>';
}
function entreeHTML(r) {
  const actif = estActif(r);
   
  if (!r.panneau) return '<li class="gl-entree gl-entree--directe' + (actif ? ' est-actif' : '') + '" data-cle="' + r.cle + '"><a class="gl-entree-lien" href="' + esc(lien(r.lien)) + '"' + (estCourant(r.lien) ? ' aria-current="page"' : actif ? ' aria-current="true"' : '') + '>' + esc(r.libelle) + '</a></li>';
  const principal = r.lien
    ? '<a class="gl-entree-lien" href="' + esc(lien(r.lien)) + '"' + (estCourant(r.lien) ? ' aria-current="page"' : actif ? ' aria-current="true"' : '') + '>' + esc(r.libelle) + '</a>' +
      '<button type="button" class="gl-chev" data-ouvre="' + r.cle + '" aria-expanded="false" aria-controls="gl-large" aria-label="' + esc((T.plus || 'Plus de pages') + ' ' + r.libelle) + '">' + ICO.chevron + '</button>'
    : '<button type="button" class="gl-entree-lien" data-ouvre="' + r.cle + '" aria-expanded="false" aria-controls="gl-large">' + esc(r.libelle) + '<span class="gl-chev-in">' + ICO.chevron + '</span></button>';
  return '<li class="gl-entree' + (actif ? ' est-actif' : '') + '" data-cle="' + r.cle + '">' + principal + '</li>';
}

 
function dims(c, ctx, k, r) {
  if (ctx === 'pc') {
    switch (r.dispo) {
      case 'actus': return k === 0 ? [400, 470] : [260, 230];
      case 'skippers': return [300, 230];
      case 'village': return k === 0 ? [400, 470] : [260, 230];
       
      case 'course': return k === 0 ? [400, 470] : [260, 230];
      case 'guadeloupe': return k === 0 ? [400, 470] : k === (r.cartes || []).length - 1 ? [520, 230] : [260, 230];
      case 'a-propos': return c.format === 'grande' ? [360, 470] : [270, 230];
      default: return [240, 420];
    }
  }
  if (c.type === 'skipper') return [196, 262];
  if (c.type === 'village') return [300, 300];
  return [248, 300];
}
function tuileHTML(c, r) {
  let t1 = '#006F7B', t2 = '#1B2237', tc = '#fff', dedans;
  if (c.type === 'skipper') {
    t1 = c.couleur; t2 = '#0E111D'; tc = '#0E111D';
    dedans = '<b>' + esc(c.prenom.charAt(0) + c.nom.charAt(0)) + '</b><small>' + esc(c.classe || '') + '</small>';
  } else if (c.type === 'post') {
    const slug = (c.cat && c.cat.slug) || 'actualites';
    dedans = '<span style="color:' + (CATS[slug] || '#5DBFC0') + '">' + (ICO[slug] || ICO.actualites) + '</span>';
  } else {
    const d = TUILES[r.cle] || TUILES['a-propos'];
    const teintes = [].concat(d.t1);
    t1 = c.bientot ? '#2a3150' : teintes[(r.cartes.indexOf(c) + teintes.length) % teintes.length]; t2 = d.t2;
    dedans = ICO[c.picto] || ICO[d.ico];
  }
  return '<span class="gl-tuile' + (c.type === 'skipper' ? '' : ' gl-tuile--picto') + '" style="--t1:' + t1 + ';--t2:' + t2 + ';--tc:' + tc + '" aria-hidden="true">' + dedans + '</span>';
}

function nomSkipperHTML(nom) {
  const parties = nom.split(/\s+|(?<=-)/).filter(Boolean);
  const deux = nom.length > 12 && parties.length > 1;
  const len = Math.max(7, deux ? Math.max(...parties.map((p) => p.length)) : nom.length);
  return '<span class="gl-sk-nom' + (deux ? ' gl-sk-nom--deux' : '') + '" style="--len:' + len + '">' + esc(nom) + '</span>';
}
function carte(c, ctx, k, r) {
  const d = dims(c, ctx, k, r), w = d[0], h = d[1];
   
  const al = c.type === 'skipper' || c.al === 't' ? 't' : 'c';
  const img = c.image
    ? '<img class="gl-photo" alt="" loading="lazy" decoding="async" width="' + w + '" height="' + h + '" data-src="' + esc(wix(c.image, w, h, 80, al)) + '" data-srcset="' + esc(wix(c.image, w, h, 80, al) + ' 1x, ' + wix(c.image, w * 2, h * 2, 70, al) + ' 2x') + '" data-bd="' + esc(wix(c.image, w / 3, h / 3, 30, al)) + '">'
    : '';
  const cls = ['gl-carte', 'gl-carte--' + c.type];
  if (c.format === 'grande') cls.push('gl-carte--grande');
  if (c.bientot) cls.push('gl-carte--bientot');
  if (!c.image) cls.push('sans-image');
  let style = '--k:' + k, corps = '';
  if (c.type === 'post') {
    

    const slug = (c.cat && c.cat.slug) || 'actualites';
    const h = hubDe(slug);
    const neuf = (Date.now() - Date.parse(c.date)) < NOUVEAU_H * 3600000;
    const faire = h === HUB.image ? TXT.voirPhotos : h === HUB.video ? TXT.regarder : h === HUB.audio ? TXT.ecouter : TXT.lire;
    corps = '<span class="gl-cat" style="--c:' + h.c + ';--bg:' + h.bg + '">' + ICO[h.ico] + '<span>' + esc(c.cat.label || '') + '</span></span>' +
      '<span class="gl-carte-txt">' + (c.sujet ? '<span class="gl-sujet" style="--v:' + h.v + '">' + esc(c.sujet) + '</span>' : '') +
        '<span class="gl-carte-titre">' + esc(c.titre) + '</span>' +
        '<span class="gl-quand">' + (neuf ? '<b>' + esc(TXT.nouveau) + '</b>' : '') + '<span>' + esc(ilYa(c.date)) + '</span>' +
          (k === 0 && ctx === 'pc' ? '<span class="gl-faire">' + esc(faire) + ICO.fleche + '</span>' : '') + '</span></span>';
  } else if (c.type === 'skipper') {
    style += ';--cc:' + c.couleur;
    const cl = CLASSES[c.classe];
    corps = (cl ? '<img class="gl-banniere" alt="' + esc(c.classe) + '" decoding="async" data-src="' + cl.icone + '">' : '') +
      '<span class="gl-carte-txt"><span class="gl-sk-prenom">' + (c.drapeau ? '<img alt="" width="16" height="16" decoding="async" data-src="' + esc(c.drapeau) + '">' : '') + esc(c.prenom) + '</span>' +
      nomSkipperHTML(c.nom) + '<span class="gl-sk-bateau">' + esc(c.bateau) + '</span></span>';
  } else if (c.type === 'village') {
    const cb = c.pastilleStyle === 'jaune' ? 'var(--gl-jaune-p)' : 'var(--gl-teal-c)';
    corps = '<span class="gl-carte-txt"><span class="gl-carte-titre">' + esc(c.titre) + '</span>' + (c.sous ? '<span class="gl-carte-sous">' + esc(c.sous) + '</span>' : '') + '</span>' +
      (c.pastille ? '<span class="gl-bande-date" style="--cb:' + cb + '">' + ICO.calendrier + '<span>' + esc(c.pastille) + '</span></span>' : '');
  } else {
    corps = (c.bientot ? '<span class="gl-etiquette"><span>' + esc(c.etiquette || TXT.bientot) + '</span></span>' : '') +
      (externe(c.lien) && !c.bientot ? '<span class="gl-ext">' + ICO.externe + '</span>' : '') +
      '<span class="gl-carte-txt">' + (c.groupe ? '<span class="gl-carte-groupe">' + esc(c.groupe) + '</span>' : '') + '<span class="gl-carte-titre">' + esc(c.titre) + '</span>' + (c.sous ? '<span class="gl-carte-sous">' + esc(c.sous) + '</span>' : '') + '</span>';
  }
  const lienOk = c.lien && !c.bientot;
  const tag = lienOk ? 'a' : 'div';
  const attrs = lienOk ? ' href="' + esc(lien(c.lien)) + '"' + cible(c.lien) : c.bientot ? ' aria-disabled="true"' : '';
  return '<' + tag + ' class="' + cls.join(' ') + '" style="' + style + '"' + attrs + '>' + tuileHTML(c, r) + img + corps + (lienOk ? nouvelOnglet(c.lien) : '') + '</' + tag + '>';
}

 
function chargerImages(scope) {
  if (!scope || etat.leger) return;
  scope.querySelectorAll('img[data-src]').forEach((im) => {
    if (im.dataset.srcset) im.srcset = im.dataset.srcset;
    im.src = im.dataset.src;
    im.classList.remove('est-bd');
    im.removeAttribute('data-src'); im.removeAttribute('data-srcset');
  });
}

function chargerFormat(scope) {
  if (!scope) return;
  scope.querySelectorAll('img[data-fmt]').forEach((im) => { im.src = im.dataset.fmt; im.removeAttribute('data-fmt'); });
}
 
function chargerBD(scope) {
  if (!scope) return;
  scope.classList.add('bd-chargees');
  scope.querySelectorAll('img[data-bd]').forEach((im) => { if (im.dataset.src) { im.removeAttribute('srcset'); im.src = im.dataset.bd; im.classList.add('est-bd'); } });
}

let racine = ctx.racine;

const portail = ctx.portail;
const tous = (sel) => [...racine.querySelectorAll(sel), ...portail.querySelectorAll(sel)];
let large = null;       
let plein = null;       
let compacte = null;    
let tel = null;         

function rendreEntete() {
   
  document.documentElement.classList.toggle('gl-apres-course', apresCourse());
  const reseaux = (R.reseaux || []).map((s) => '<li><a href="' + esc(s.lien) + '" target="_blank" rel="noopener" aria-label="' + esc(s.nom) + '"><img data-fmt="' + esc(s.icone) + '" alt="" width="18" height="18" decoding="async"></a></li>').join('');
  const services = (R.liensHaut || []).filter((l) => !l.horsBarre && !l.bouton && !(l.jusqua && momentPasse(l.jusqua))).map((l) => '<a href="' + esc(lien(l.lien)) + '"' + cible(l.lien) + '>' + esc(l.libelle) + nouvelOnglet(l.lien) + '</a>').join('');
  const partenaires = (R.partenaires || []).map((p) => '<a class="gl-partenaire" href="' + esc(lien(p.lien)) + '"><img src="' + esc(p.src) + '" alt="' + esc(p.alt) + '" decoding="async"></a>').join('');
  const boutique = (R.boutique || []).map((b, i) => '<a class="gl-boutique" href="' + esc(b.lien) + '" target="_blank" rel="noopener"><span class="gl-b-long">' + esc(b.libelle) + '</span><span class="gl-b-court" aria-hidden="true">' + esc(TXT.boutiqueCourt[i] || b.libelle) + '</span><img src="' + esc(srcJeu(b)) + '"' + animeAttr(b) + ' alt="' + esc(b.alt || '') + '" loading="lazy" decoding="async">' + nouvelOnglet(b.lien) + '</a>').join('');
  const b = R.bandeau || {};
  const blocCourse = boutonsDuMoment().length > 0;
  

  const messages = messagesBandeau(b);
  bandeauCle = messages.join('\n');
  const dates = bandeHTML(messages);

  racine.innerHTML =
    '<div class="gl-haut' + (blocCourse ? ' gl-haut--course' : '') + '">' +
      '<ul class="gl-reseaux" aria-label="' + esc(T.reseaux) + '">' + reseaux + '</ul>' +
      

      (blocCourse
        ? (services ? '<nav class="gl-services" aria-label="' + esc(T.services) + '">' + services + '</nav>' : '') +
          '<button type="button" class="gl-loupe gl-champ-haut" data-recherche aria-haspopup="dialog" aria-label="' + esc(TXT.chercher) + '">' + ICO.loupe + '<span class="gl-champ-long">' + esc(TXT.chercherSite) + '</span><span class="gl-champ-court">' + esc(TXT.chercher) + '</span></button>' +
          boutonsHautHTML('gl-bh')
        : '<button type="button" class="gl-loupe" data-recherche aria-haspopup="dialog" aria-label="' + esc(TXT.chercher) + '">' + ICO.loupe + '<span class="gl-loupe-txt" aria-hidden="true">' + esc(TXT.chercher) + '</span><kbd aria-hidden="true">' + raccourciClavier() + '</kbd></button>' +
          '<nav class="gl-services" aria-label="' + esc(T.services) + '">' + services + '</nav>') +
      espaceHTML('gl-espace') + langueMenuHTML() +
    '</div>' +
    '<div class="gl-barre">' +
      '<div class="gl-marque">' +
        '<a class="gl-logo" href="' + esc(lien(R.logo.lien || '/')) + '"><img src="' + esc(R.logo.src) + '" alt="' + esc(R.logo.alt) + '" width="65" height="65" decoding="async" fetchpriority="high"></a>' +
        '<a class="gl-tymal" href="' + esc(lien(R.tymal.lien)) + '" tabindex="-1"><img alt="' + esc(R.tymal.alt) + '" width="72" height="72" decoding="async" data-survol="' + esc(R.tymal.src) + '"></a>' +
      '</div>' +
      '<nav class="gl-nav" aria-label="' + esc(T.principal) + '"><ul>' + RUBS.map(entreeHTML).join('') + '</ul></nav>' +
      '<div class="gl-decor" aria-hidden="true"><img data-fmt="' + esc(R.decor) + '" alt="" decoding="async"></div>' +
      '<div class="gl-droite"><div class="gl-etat est-la">' + partenaires + '</div><div class="gl-etat" aria-hidden="true" inert>' + boutique + '</div>' +
        '<span class="gl-rot" aria-hidden="true"><i class="est-la"><b></b></i><i><b></b></i></span></div>' +
      '<button type="button" class="gl-menu" aria-expanded="false" aria-controls="gl-plein" aria-label="' + esc(T.menu || 'Menu') + '"><span class="gl-menu-txt" aria-hidden="true">' + esc(T.menu || 'Menu') + '</span>' + ICO.menu + '</button>' +
    '</div>' +
    '<div class="gl-bande">' +
      '<p class="gl-dates">' + dates + '</p>' +
      '<div class="gl-montre"><span class="gl-pile"' + ariaCompte() + '><small class="gl-depuis" aria-hidden="true"' + libAttrs('bande', '') + '>' + esc(libCompte('bande', '')) + '</small>' + compteHTML() + '</span>' + montreHTML() + alpinaHTML(true) + '</div>' +
    '</div>';
  portail.innerHTML = '<div class="gl-voile" aria-hidden="true"></div><div class="gl-large-hote"></div><div class="gl-compacte-hote"></div>';
  large = null; compacte = null; etat.compacte = false;
  brancherEntete();
  if (format() !== 'tel') chargerFormat(racine);
  chargerImages(racine.querySelector('.gl-bande'));
  if (tel) tel.monter();
  poserAttenteIntro();
  poserAttenteDouce();
  tic();
  surDefilement(true);
}

let tOuvrir = null, tFermer = null, tOnglet = null, dernierPointeur = 'mouse', pauseRot = false;
 
function brancherEntrees(scope, source) {
  scope.querySelectorAll('.gl-entree').forEach((li) => {
    const cle = li.dataset.cle;
     
    if (li.classList.contains('gl-entree--directe')) {
      li.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch' && etat.large) planifierFermeture(); });
      return;
    }
    li.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || format() !== 'pc') return;
      clearTimeout(tFermer); clearTimeout(tOuvrir);
      if (etat.large) ouvrirLarge(cle, false, source); else tOuvrir = setTimeout(() => ouvrirLarge(cle, false, source), 90);
    });
    li.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') planifierFermeture(); });
    li.addEventListener('pointerdown', (e) => { dernierPointeur = e.pointerType; });
    li.querySelectorAll('[data-ouvre]').forEach((b) => b.addEventListener('click', (e) => {
      e.preventDefault();
      const clavier = e.detail === 0;
      if (etat.large === cle && etat.source === source && !clavier) fermerLarge(); else ouvrirLarge(cle, clavier, source);
    }));
     
    const a = li.querySelector('a.gl-entree-lien');
    if (a) a.addEventListener('click', (e) => { if (dernierPointeur === 'touch' && etat.large !== cle) { e.preventDefault(); ouvrirLarge(cle, false, source); } });
  });
}

function tymalSelonPage() {
  racine.classList.toggle('gl-tymal-ailleurs', ctx.chemin() !== '/');
}
function brancherEntete() {
  brancherEntrees(racine.querySelector('.gl-barre'), 'entete');
  racine.querySelector('.gl-barre .gl-menu').addEventListener('click', () => ouvrirPlein());
  racine.querySelector('.gl-loupe').addEventListener('click', () => ouvrirRecherche());
  portail.querySelector('.gl-voile').addEventListener('click', () => fermerLarge());
  const barre = racine.querySelector('.gl-barre');
  barre.addEventListener('pointerenter', () => {
    tymalSelonPage();
    if (racine.classList.contains('gl-tymal-ailleurs')) return;
    const im = racine.querySelector('.gl-tymal img[data-survol]');
    if (im && !etat.leger) { im.src = im.dataset.survol; im.removeAttribute('data-survol'); }
  });
  const droite = racine.querySelector('.gl-droite');
  droite.addEventListener('pointerenter', () => { pauseRot = true; });
  droite.addEventListener('pointerleave', () => { pauseRot = false; });
  droite.addEventListener('focusin', () => { pauseRot = true; });
  droite.addEventListener('focusout', () => { pauseRot = false; });
  droite.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') pauseToucher = Date.now() + 6000; });
  etatRot = 0; rotEcoule = 0;
  observerRotation();
  racine.addEventListener('focusout', (e) => {
    if (!etat.large) return;
    const v = e.relatedTarget;
    if (v && !(v.closest('.gl-nav') || v.closest('.gl-c-nav') || v.closest('.gl-large'))) fermerLarge();
  });
}
function planifierFermeture() {
  clearTimeout(tOuvrir); clearTimeout(tFermer);
  tFermer = setTimeout(() => fermerLarge(), 280);
}

function construireCompacte() {
  if (compacte) return;
  const hote = portail.querySelector('.gl-compacte-hote');
  hote.innerHTML =
    '<div class="gl-compacte" aria-hidden="true" inert>' +
      '<a class="gl-c-logo" href="' + esc(lien(R.logo.lien || '/')) + '"><img src="' + esc(R.logo.src) + '" alt="' + esc(R.logo.alt) + '" width="40" height="40" decoding="async"></a>' +
      compteCourtHTML() +
      '<nav class="gl-c-nav" aria-label="' + esc(TXT.compacte) + '"><ul>' + RUBS.map(entreeHTML).join('') + '</ul></nav>' +
      '<button type="button" class="gl-c-loupe" data-recherche aria-haspopup="dialog" aria-label="' + esc(TXT.chercher) + '">' + ICO.loupe + '<span class="gl-loupe-txt" aria-hidden="true">' + esc(TXT.chercher) + '</span><kbd aria-hidden="true">' + raccourciClavier() + '</kbd></button>' +
      duoHTML('menu') +
    '</div>';
  compacte = hote.firstElementChild;
  chargerImages(compacte.querySelector('.gl-cc'));
  tic();
  brancherEntrees(compacte, 'compacte');
  compacte.querySelector('.gl-c-loupe').addEventListener('click', () => ouvrirRecherche());
  compacte.querySelector('.gl-c-menu').addEventListener('click', () => ouvrirPlein());
  majEntrees();
}
function montrerCompacte(oui) {
  if (oui === etat.compacte) return;
  if (oui) construireCompacte();
  if (!compacte) return;
  etat.compacte = oui;
  if (oui) void compacte.offsetWidth;
  compacte.classList.toggle('est-visible', oui);
  compacte.inert = !oui;
  compacte.setAttribute('aria-hidden', String(!oui));
  if (!oui && compacte.contains(document.activeElement)) document.activeElement.blur();
}

let enAttenteDefil = false;
function surDefilement(force) {
  if (enAttenteDefil && !force) return;
  enAttenteDefil = true;
  requestAnimationFrame(() => {
    enAttenteDefil = false;
    if (etat.plein) return;
    const y = window.scrollY || window.pageYOffset || 0;
    const h = racine.offsetHeight;
    const voir = y > h;
    if (etat.large) placerLarge();
    if (etat.large) {
      if (etat.source === 'compacte' && !voir) fermerLarge();
      else if (etat.source === 'entete' && y > h) fermerLarge();
    }
     
    montrerCompacte(voir && format() !== 'tel');
  });
}
window.addEventListener('scroll', () => surDefilement(), { passive: true });

function construireLarge() {
  if (large) return;
  

  const onglets = RUBS.map((r) => {
    const encours = estActif(r) ? '<span class="gl-vh">, ' + esc(TXT.enCours) + '</span>' : '';
    const dedans = '<span class="gl-num">' + r.num + '</span>' + rubLibHTML(r.libelle).replace('gl-rub-lib', 'gl-onglet-lib').replace('gl-rub-lib--long', 'gl-onglet-lib--long') + encours;
    const vers = r.lienMenu;
    const attrs = ' id="gl-t-' + r.cle + '" data-cle="' + r.cle + '" aria-expanded="false" aria-controls="gl-p-' + r.cle + '"';
    return '<li>' + (r.panneau
      ? (vers
        ? '<a class="gl-onglet' + (estActif(r) ? ' est-actif' : '') + '" href="' + esc(lien(vers)) + '"' + cible(vers) + (estCourant(vers) ? ' aria-current="page"' : '') + attrs + ' data-vers="' + esc(vers) + '">' + dedans + '</a>'
        : '<button type="button" class="gl-onglet' + (estActif(r) ? ' est-actif' : '') + '"' + attrs + '>' + dedans + '</button>')
      : '<a class="gl-onglet gl-onglet--lien' + (estActif(r) ? ' est-actif' : '') + '" href="' + esc(lien(r.lien)) + '"' + (estCourant(r.lien) ? ' aria-current="page"' : '') + '>' + dedans + '<span class="gl-onglet-fleche">' + ICO.fleche + '</span></a>') + '</li>';
  }).join('');
  const max = { actus: 5, skippers: 6 };
   
  const cartesPc = (r) => {
    const liste = r.cartes.slice(0, max[r.dispo] || 99);
    const g = liste.find((c) => c.groupe);
    const debut = g ? liste.indexOf(g) : -1;
    return (g ? '<p class="gl-groupe-titre" style="--debut:' + (debut + 1) + ';--nb:' + liste.filter((c) => c.groupe === g.groupe).length + '"><span>' + esc(g.groupe) + '</span></p>' : '') + liste.map((c, k) => carte(c, 'pc', k, r)).join('');
  };
  const panneaux = RUBS.filter((r) => r.panneau).map((r) => r.dispo === 'programme' ? programmeSectionPC(r) :
    '<section class="gl-contenu gl-dispo-' + r.dispo + '" id="gl-p-' + r.cle + '" role="region" aria-labelledby="gl-t-' + r.cle + '" data-cle="' + r.cle + '" hidden>' +
      '<div class="gl-contenu-tete"><div><p class="gl-kicker">' + esc(r.titre) + datesMentionHTML(r) + '</p>' + (r.sous ? '<p class="gl-lead">' + esc(r.sous) + '</p>' : '') + (r.note ? '<p class="gl-note">' + esc(r.note) + '</p>' : '') + '</div>' +
        '<div class="gl-actions">' + voirImagesHTML() + faqHTML(r) + (r.tout ? '<a class="gl-tout" href="' + esc(lien(r.tout.lien)) + '"' + cible(r.tout.lien) + '><span>' + esc(r.tout.libelle) + '</span>' + ICO.bouton + '</a>' : '') + '</div></div>' +
      puces(r) +
       
      '<div class="gl-cartes' + (r.cartes.some((c) => c.groupe) ? ' gl-cartes--groupe' : '') + ((r.cle === 'course' && r.cartes.length !== 5) || (r.cle === 'a-propos' && r.cartes.length !== 6) ? ' gl-cartes--n' + r.cartes.length : '') + '">' + cartesPc(r) + '</div>' +
    '</section>').join('');
  const hote = portail.querySelector('.gl-large-hote');
  hote.innerHTML =
    '<div class="gl-large" id="gl-large" role="region" aria-label="' + esc(T.principal) + '">' +
      '<div class="gl-large-vague" aria-hidden="true"></div>' +
      '<div class="gl-grain" aria-hidden="true"></div>' +
      '<img class="gl-damier" src="' + esc(R.decor) + '" alt="" aria-hidden="true" decoding="async">' +
      '<div class="gl-large-grille">' +
        '<div class="gl-sommaire">' +
          '<ul class="gl-onglets" aria-label="' + esc(T.principal) + '">' + onglets + '</ul>' +
          '<div class="gl-sommaire-pied"' + ariaCompte() + '>' + montreHTML() + '<span class="gl-sp-txt"><span' + libAttrs('long', TXT.depart) + '>' + esc(libCompte('long', TXT.depart)) + '</span>' + compteHTML() + '</span>' + alpinaHTML() + '</div>' +
        '</div>' +
        '<div class="gl-scene"><span class="gl-chiffre" aria-hidden="true"></span>' + panneaux + '</div>' +
      '</div>' +
    '</div>';
  large = hote.firstElementChild;
  chargerImages(large.querySelector('.gl-sommaire-pied'));
   
  chargerProgramme().then((p) => { if (p) remplirProgramme(); });
  large.addEventListener('pointerenter', () => clearTimeout(tFermer));
  large.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') planifierFermeture(); });
  large.querySelectorAll('.gl-onglet[data-cle]').forEach((t) => {
    let pointeur = '';
    t.addEventListener('pointerdown', (e) => { pointeur = e.pointerType; });
    t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; clearTimeout(tOnglet); tOnglet = setTimeout(() => choisirOnglet(t.dataset.cle), 70); });
    t.addEventListener('pointerleave', () => clearTimeout(tOnglet));
    t.addEventListener('click', (e) => {
      const touche = pointeur === 'touch';
      pointeur = '';
      if (t.tagName !== 'A') { choisirOnglet(t.dataset.cle); return; }
      if (touche && large.dataset.cle !== t.dataset.cle) { e.preventDefault(); choisirOnglet(t.dataset.cle); return; }
      

      if (estCourant(t.dataset.vers)) { e.preventDefault(); fermerLarge(); }
    });
    if (t.tagName === 'A') t.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); choisirOnglet(t.dataset.cle); } });
  });
  large.querySelector('.gl-onglets').addEventListener('keydown', (e) => {
    const liste = [...large.querySelectorAll('.gl-onglet')];
    const i = liste.indexOf(document.activeElement);
    if (i < 0) return;
    let j = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % liste.length;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i - 1 + liste.length) % liste.length;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = liste.length - 1;
    if (j === null) return;
    e.preventDefault();
    liste[j].focus();
    if (liste[j].dataset.cle) choisirOnglet(liste[j].dataset.cle);
  });
  large.querySelectorAll('.gl-voir-img').forEach((b) => b.addEventListener('click', () => chargerBD(b.closest('.gl-contenu'))));
  tic();
}
function ouvrirLarge(cle, clavier, source) {
  if (format() !== 'pc') return;
  const rub = RUBS.find((x) => x.cle === cle);
  if (!rub || !rub.panneau) return;
  construireLarge();
   
  chargerProgramme();
  clearTimeout(tFermer); clearTimeout(tOuvrir);
  etat.large = cle;
  etat.source = source === 'compacte' ? 'compacte' : 'entete';
   
  large.classList.toggle('gl-large--fixe', etat.source === 'compacte');
  tymalSelonPage();
  racine.classList.add('gl-large-ouvert');
  portail.classList.add('gl-large-ouvert');
  placerLarge();
  choisirOnglet(cle);
  if (clavier) { const t = large.querySelector('#gl-t-' + cle); if (t) t.focus(); }
}
function fermerLarge(rendreFocus) {
  clearTimeout(tFermer); clearTimeout(tOuvrir); clearTimeout(tOnglet);
  if (!etat.large) return;
  const cle = etat.large;
  etat.large = null;
  racine.classList.remove('gl-large-ouvert');
  portail.classList.remove('gl-large-ouvert');
  majEntrees();
  if (rendreFocus) {
    const barre = etat.source === 'compacte' && compacte ? compacte : racine.querySelector('.gl-barre');
    const b = barre.querySelector('.gl-entree[data-cle="' + cle + '"] [data-ouvre]');
    if (b) b.focus();
  }
}

function placerLarge() {
  const barre = racine.querySelector('.gl-barre');
  const bas = etat.source === 'compacte' ? COMPACTE_H : Math.max(0, barre ? barre.getBoundingClientRect().bottom : 125);
  portail.style.setProperty('--gl-large-top', Math.round(bas) + 'px');
}
function choisirOnglet(cle) {
  if (!large) return;
  const avant = large.dataset.cle;
  large.dataset.cle = cle;
  if (etat.large) etat.large = cle;
  large.querySelectorAll('.gl-onglet[data-cle]').forEach((t) => t.setAttribute('aria-expanded', String(t.dataset.cle === cle)));
  large.querySelectorAll('.gl-contenu').forEach((p) => {
    const oui = p.dataset.cle === cle;
    if (oui && p.hidden) { p.hidden = false; rejouer(p, 'est-entree'); } else if (!oui) p.hidden = true;
  });
  if (avant !== cle) {
    const r = RUBS.find((x) => x.cle === cle);
    const ch = large.querySelector('.gl-chiffre');
    ch.textContent = r ? r.num : '';
    rejouer(ch, 'est-entree');
  }
  chargerImages(large.querySelector('#gl-p-' + cle));
  majEntrees();
}
function majEntrees() {
  tous('.gl-entree').forEach((li) => {
    const oui = li.dataset.cle === etat.large && !!li.closest(etat.source === 'compacte' ? '.gl-compacte' : '.gl-barre');
    li.classList.toggle('est-ouvert', oui);
    li.querySelectorAll('[data-ouvre]').forEach((b) => b.setAttribute('aria-expanded', String(oui)));
  });
}

const CONTENU = ['actus', 'skippers', 'programme'];
 
function ligneHTML(c, r) {
  const ok = c.lien && !c.bientot;
  const tag = ok ? 'a' : 'div';
  const attrs = ok ? ' href="' + esc(lien(c.lien)) + '"' + cible(c.lien) : ' aria-disabled="true"';
  const vign = c.image
    ? '<img class="gl-photo" alt="" loading="lazy" decoding="async" width="56" height="56" data-src="' + esc(wix(c.image, 56, 56, 75)) + '" data-srcset="' + esc(wix(c.image, 56, 56, 75) + ' 1x, ' + wix(c.image, 112, 112, 70) + ' 2x') + '" data-bd="' + esc(wix(c.image, 28, 28, 30)) + '">'
    : '';
  const sous = c.sous;
  return '<li><' + tag + ' class="gl-ligne' + (c.bientot ? ' gl-ligne--bientot' : '') + (c.image ? '' : ' sans-image') + '"' + attrs + '>' +
    '<span class="gl-ligne-vign">' + tuileHTML(c, r) + vign + '</span>' +
    '<span class="gl-ligne-txt"><span class="gl-ligne-titre">' + esc(c.titre) + '</span>' + (sous ? '<span class="gl-ligne-sous">' + esc(sous) + '</span>' : '') + '</span>' +
    (c.bientot ? '<span class="gl-ligne-bientot">' + esc(c.etiquette || TXT.bientot) + '</span>' : '<span class="gl-ligne-go">' + (externe(c.lien) ? ICO.externe : ICO.fleche) + '</span>') +
    (ok ? nouvelOnglet(c.lien) : '') + '</' + tag + '></li>';
}
function lignesHTML(r) {
  let groupe = '', h = '';
  r.cartes.forEach((c) => {
    if (c.groupe && c.groupe !== groupe) h += '<li class="gl-lignes-groupe" role="presentation">' + esc(c.groupe) + '</li>';
    groupe = c.groupe || '';
    h += ligneHTML(c, r);
  });
  return '<ul class="gl-lignes">' + h + '</ul>';
}

function regionHTML(r) {
  const contenu = CONTENU.includes(r.dispo);
  const vers = r.tout;
  const cartes = r.cartes;
  const bouton = vers ? '<a class="gl-tout gl-tout--region" href="' + esc(lien(vers.lien)) + '"' + cible(vers.lien) + (estCourant(vers.lien) ? ' aria-current="page"' : '') + '><span>' + esc(vers.libelle) + '</span>' + ICO.bouton + '</a>' : '';
  const corps = r.dispo === 'programme'
    ? '<div class="gl-prog-tel" data-prog="tel"><p class="gl-prog-attente">' + esc(TXT.chargement) + '</p>' + squeletteTel() + '</div>'
    : contenu
      ? '<div class="gl-rail">' + cartes.map((c, k) => carte(c, 'rail', k, r)).join('') + '</div><div class="gl-jauge" aria-hidden="true"><i></i></div>'
      : lignesHTML(Object.assign({}, r, { cartes }));
  return '<div class="gl-region gl-region--' + (contenu ? 'contenu' : 'liste') + '" id="gl-r-' + r.cle + '" role="region" aria-labelledby="gl-b-' + r.cle + '" data-cle="' + r.cle + '" hidden>' +
    '<div class="gl-region-tete"><div><p class="gl-kicker">' + esc(r.titre) + '</p>' + (r.sous ? '<p class="gl-lead">' + esc(r.sous) + '</p>' : '') + (r.dispo === 'programme' ? '<p class="gl-lead" data-prog="etat"></p>' : '') + datesHTML(r) + '</div>' +
      '<div class="gl-region-actions">' + faqHTML(r) + voirImagesHTML() + '</div></div>' +
    bouton +
    corps +
    (r.note ? '<p class="gl-note">' + esc(r.note) + '</p>' : '') +
  '</div>';
}
 
function recherchePleinHTML() {
  return '<div class="gl-p-recherche" role="search">' +
    '<div class="gl-champ">' + ICO.loupe +
      '<input type="text" id="gl-p-q" role="combobox" aria-expanded="false" aria-controls="gl-p-res" aria-autocomplete="list" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="' + esc(TXT.placeholder) + '" aria-label="' + esc(TXT.chercher) + '">' +
      '<button type="button" class="gl-effacer" aria-label="' + esc(TXT.effacer) + '" hidden>' + ICO.fermer + '</button>' +
    '</div>' +
    '<button type="button" class="gl-annuler">' + esc(TXT.annuler) + '</button>' +
    '<p class="gl-indice" aria-live="polite"></p>' +
    '<nav class="gl-acces' + (ACCES.some((a) => a.cle === 'cartographie') ? ' gl-acces--course' : '') + '" aria-label="' + esc(TXT.acces) + '">' + ACCES.map((a) => a.cle === 'programme' ? billetProgrammeHTML(a) : a.cle === 'cartographie' || a.cle === 'classement' ? accesCourseHTML(a) : '<a class="gl-acces-lien gl-acces-lien--' + a.cle + '" href="' + esc(lien(a.lien)) + '"' + (estCourant(a.lien) ? ' aria-current="page"' : '') + '>' + ICO[a.cle] + '<span>' + esc(TXT[a.cle]) + '</span></a>').join('') + '</nav>' +
  '</div>' +
  '<div class="gl-p-res gl-res-liste" id="gl-p-res" role="listbox" aria-label="' + esc(TXT.resultats) + '"></div>';
}
function finPleinHTML() {
  const b0 = (R.boutique || [])[0], b1 = (R.boutique || [])[1];
  const service = (libelle, u, ico) => '<a class="gl-service" href="' + esc(lien(u)) + '"' + cible(u) + '><span class="gl-service-ico">' + ico + '</span><span>' + esc(libelle) + '</span>' + (externe(u) ? ICO.externe : ICO.fleche) + nouvelOnglet(u) + '</a>';
  const hl = R.liensHaut || [];
  const services = (hl[0] ? service(hl[0].libelle, hl[0].lien, b0 ? '<img src="' + esc(b0.image) + '" alt="' + esc(b0.alt) + '" loading="lazy" decoding="async">' : ICO.quai) : '') +
     
    (hl[1] ? service(hl[1].libelle, hl[1].lien, hl[1].logo ? '<img src="' + esc(hl[1].logo) + '" alt="" loading="lazy" decoding="async">' : ICO.verre) : '') +
    

    (b1 && !apresCourse() ? service(b1.libelleTiroir || b1.libelle, b1.lienTiroir || b1.lien, '<img src="' + esc(b1.image) + '" alt="' + esc(b1.alt) + '" loading="lazy" decoding="async">') : '');
  const reseaux = (R.reseaux || []).map((s) => '<li><a href="' + esc(s.lien) + '" target="_blank" rel="noopener" aria-label="' + esc(s.nom) + '"><img src="' + esc(s.icone) + '" alt="" width="20" height="20" loading="lazy" decoding="async"></a></li>').join('');
  const partenaires = (R.partenaires || []).map((p) => '<a href="' + esc(lien(p.lien)) + '"><img src="' + esc(p.src) + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async"></a>').join('');
  return '<div class="gl-fin">' +
    '<div class="gl-services-p">' + services + '</div>' +
    languesHTML('gl-langues--fin') +
    '<ul class="gl-reseaux-p" aria-label="' + esc(T.reseaux) + '">' + reseaux + '</ul>' +
    '<div class="gl-partenaires-bloc"><div class="gl-partenaires-p" aria-label="' + esc(TXT.partenaires) + '">' + partenaires + '</div><a class="gl-tymal-p" href="' + esc(lien(R.tymal.lien)) + '"><img alt="' + esc(R.tymal.alt) + '" width="78" height="78" decoding="async" data-src="' + esc(R.tymal.src) + '"></a></div>' +
  '</div>';
}

function accesCourseHTML(a) {
   
  const sous = (apresCourse() && TXT[a.cle + 'SousFin']) || TXT[a.cle + 'Sous'];
  return '<a class="gl-ac gl-ac--' + a.cle + '" href="' + esc(lien(a.lien)) + '"' + (estCourant(a.lien) ? ' aria-current="page"' : '') + '>' +
    '<span class="gl-ac-ico">' + ICO[a.cle] + '</span>' +
    '<span class="gl-ac-t"><b>' + esc(TXT[a.cle]) + '</b><small>' + esc(sous) + '</small></span></a>';
}
function construirePlein() {
  if (plein) return;
  plein = document.createElement('div');
  plein.className = 'gl-plein';
  plein.id = 'gl-plein';
  plein.setAttribute('role', 'dialog');
  plein.setAttribute('aria-modal', 'true');
  plein.setAttribute('aria-label', T.menu || 'Menu');
  const lignes = RUBS.map((r, i) => !r.panneau
     
    ? '<div class="gl-rub gl-rub--directe' + (estActif(r) ? ' est-actif' : '') + '" data-cle="' + r.cle + '" style="--i:' + i + '">' +
        '<h2 class="gl-rub-h"><a class="gl-rub-btn gl-rub-lien" href="' + esc(lien(r.lien)) + '"' + (estCourant(r.lien) ? ' aria-current="page"' : '') + '>' +
          rubLibHTML(r.libelle) + (estActif(r) ? '<span class="gl-vh">, ' + esc(TXT.enCours) + '</span>' : '') +
          '<span class="gl-rub-num" aria-hidden="true"><span>' + r.num + '</span>' + ICO.fleche + '</span>' +
        '</a></h2></div>'
    : '<div class="gl-rub' + (estActif(r) ? ' est-actif' : '') + '" data-cle="' + r.cle + '" style="--i:' + i + '">' +
      '<h2 class="gl-rub-h"><button type="button" class="gl-rub-btn" id="gl-b-' + r.cle + '" aria-expanded="false" aria-controls="gl-r-' + r.cle + '">' +
        rubLibHTML(r.libelle) + (estActif(r) ? '<span class="gl-vh">, ' + esc(TXT.enCours) + '</span>' : '') +
        '<span class="gl-rub-num" aria-hidden="true"><span>' + r.num + '</span>' + ICO.chevron + '</span>' +
      '</button></h2>' +
      regionHTML(r) +
    '</div>').join('');
  plein.innerHTML =
    '<div class="gl-mer" aria-hidden="true">' +
      '<img class="gl-damier" src="' + esc(R.decor) + '" alt="" decoding="async">' +
      '<div class="gl-houle"><div class="gl-vague gl-v2"></div><div class="gl-vague gl-v1"></div><div class="gl-vague gl-v3"></div></div>' +
      '<div class="gl-grain"></div>' +
    '</div>' +
    '<div class="gl-defil">' +
      

      '<div class="gl-p-tete"><a class="gl-c-logo gl-p-logo" href="' + esc(lien(R.logo.lien || '/')) + '"><img src="' + esc(R.logo.src) + '" alt="' + esc(R.logo.alt) + '" width="40" height="40" decoding="async"></a>' +
        compteCourtHTML() + duoHTML('fermer') + '</div>' +
      recherchePleinHTML() +
      '<div class="gl-p-corps">' +
        '<div class="gl-gauche"><nav class="gl-liste" aria-label="' + esc(T.principal) + '">' + lignes + '</nav>' + finPleinHTML() + '</div>' +
        '<div class="gl-scene-t"><span class="gl-chiffre" aria-hidden="true"></span></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(plein);
  chargerImages(plein.querySelector('.gl-p-tete'));
  chargerProgramme().then((p) => { if (p) remplirProgramme(); });

  plein.querySelector('.gl-fermer').addEventListener('click', () => fermerPlein(true));
  plein.querySelectorAll('button.gl-rub-btn').forEach((b) => b.addEventListener('click', () => {
    const cle = b.closest('.gl-rub').dataset.cle;
    if (format() === 'tab') choisirTab(cle); else basculerRub(cle);
  }));
  plein.querySelectorAll('.gl-rail').forEach((rail) => {
    let enAttente = false;
    rail.addEventListener('scroll', () => { if (enAttente) return; enAttente = true; requestAnimationFrame(() => { enAttente = false; majJauge(rail); }); }, { passive: true });
  });
  plein.querySelectorAll('.gl-voir-img').forEach((b) => b.addEventListener('click', () => chargerBD(b.closest('.gl-region'))));
   
  const champ = plein.querySelector('#gl-p-q');
  const brancherChamp = () => chargerRecherche().then((rc) => {
    if (champ._branche) return;
    champ._branche = true;
    rc.brancher(champ, plein.querySelector('#gl-p-res'), {
      indice: plein.querySelector('.gl-indice'),
      effacer: plein.querySelector('.gl-effacer')
    });
    champ.dispatchEvent(new Event('input'));
  });
  

  const enRecherche = (oui) => {
    plein.classList.toggle('en-recherche', oui);
    champ.placeholder = oui && format() === 'tel' ? TXT.placeholderCourt : TXT.placeholder;
    champ.setAttribute('aria-expanded', String(oui));
    if (oui) plein.querySelector('.gl-defil').scrollTop = 0;
  };
  champ.addEventListener('focus', () => { enRecherche(true); brancherChamp(); });
  champ.addEventListener('input', () => { enRecherche(true); if (!champ._branche) brancherChamp(); });
  plein.querySelector('.gl-annuler').addEventListener('click', () => {
    if (moduleRecherche) moduleRecherche.vider(champ); else champ.value = '';
    enRecherche(false);
    champ.blur();
  });
  placerRegions();
  tic();
}
 
function placerRegions() {
  if (!plein) return;
  const scene = plein.querySelector('.gl-scene-t');
  const tab = format() === 'tab';
  plein.querySelectorAll('.gl-region').forEach((reg) => {
    const hote = tab ? scene : plein.querySelector('.gl-rub[data-cle="' + reg.dataset.cle + '"]');
    if (reg.parentNode !== hote) hote.appendChild(reg);
  });
}
function majJauge(rail) {
  const reg = rail.closest('.gl-region');
  const j = reg && reg.querySelector('.gl-jauge i');
  if (!j) return;
  const sw = rail.scrollWidth, cw = rail.clientWidth;
  const f = sw > 0 ? Math.min(1, cw / sw) : 1;
  const ratio = sw - cw > 0 ? rail.scrollLeft / (sw - cw) : 0;
  const l = (f * 100).toFixed(2) + '%';
  if (j.style.width !== l) j.style.width = l;
  j.style.transform = 'translateX(' + (ratio * (1 - f) / f * 100).toFixed(2) + '%)';
}

let retourFocus = null, tEntree = null, tFlip = null;
function ouvrirPlein(cle, focusRecherche) {
  if (format() === 'pc') return;
  construirePlein();
  chargerProgramme();
  if (etat.plein) { if (focusRecherche) plein.querySelector('#gl-p-q').focus(); return; }
  etat.plein = true;
  retourFocus = document.activeElement;
   
  etat.rub = null;
  plein.querySelector('.gl-liste').classList.remove('a-un-large');
  plein.querySelectorAll('.gl-rub').forEach((row) => { row.classList.remove('est-large'); const b = row.querySelector('button.gl-rub-btn'); if (b) b.setAttribute('aria-expanded', 'false'); });
  plein.querySelectorAll('.gl-region').forEach((reg) => { reg.hidden = true; });
  plein.querySelector('.gl-defil').scrollTop = 0;
  document.documentElement.classList.add('gl-bloque');
  plein.classList.add('est-ouvert');
  rejouer(plein, 'est-entree');
  clearTimeout(tEntree);
  tEntree = setTimeout(() => plein && plein.classList.remove('est-entree'), 1400);
  racine.querySelectorAll('.gl-menu, .gl-c-menu').forEach((b) => b.setAttribute('aria-expanded', 'true'));
   
  if (tel && format() === 'tel') tel.menuOuvert(true);
  if (format() === 'tab') choisirTab(clePanneau(cle || etat.tab || cleActive()));
  else if (cle) basculerRub(cle, true);
  chargerImages(plein.querySelector('.gl-fin'));
  requestAnimationFrame(() => {
    const f = !focusRecherche && tel && format() === 'tel' ? tel.bouton : plein.querySelector(focusRecherche ? '#gl-p-q' : '.gl-fermer');
    if (f) f.focus({ preventScroll: true });
  });
}
function fermerPlein(rendreFocus) {
  if (!etat.plein) return;
  etat.plein = false;
  plein.classList.remove('est-ouvert', 'est-entree');
  document.documentElement.classList.remove('gl-bloque');
  racine.querySelectorAll('.gl-menu, .gl-c-menu').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  if (tel) tel.menuOuvert(false);
  if (rendreFocus) {
    const repli = tel && format() === 'tel' ? tel.bouton : etat.compacte && compacte ? compacte.querySelector('.gl-c-menu') : racine.querySelector('.gl-barre .gl-menu');
    (retourFocus && document.contains(retourFocus) && retourFocus !== document.body && retourFocus.getClientRects().length ? retourFocus : repli).focus();
  }
}
function montrerRegion(reg) {
  const neuf = reg.hidden;
  reg.hidden = false;
  if (neuf) rejouer(reg, 'est-entree');
  chargerImages(reg);
  const rail = reg.querySelector('.gl-rail');
  if (rail) { rail.scrollLeft = 0; majJauge(rail); }
}
 
function choisirTab(cle) {
  etat.tab = cle;
  plein.querySelector('.gl-liste').classList.add('a-un-large');
  plein.querySelectorAll('.gl-rub').forEach((row) => { const oui = row.dataset.cle === cle; row.classList.toggle('est-large', oui); const b = row.querySelector('button.gl-rub-btn'); if (b) b.setAttribute('aria-expanded', String(oui)); });
  plein.querySelectorAll('.gl-region').forEach((reg) => { if (reg.dataset.cle === cle) montrerRegion(reg); else reg.hidden = true; });
  const scene = plein.querySelector('.gl-scene-t');
  scene.scrollTop = 0;
  const ch = scene.querySelector('.gl-chiffre');
  const r = RUBS.find((x) => x.cle === cle);
  if (ch && r && ch.textContent !== r.num) { ch.textContent = r.num; rejouer(ch, 'est-entree'); }
}

function basculerRub(cle, sansFlip) {
  const nouveau = etat.rub === cle ? null : cle;
  const corps = plein.querySelector('.gl-p-corps');
  const liste = plein.querySelector('.gl-liste');
  const lignes = [...liste.querySelectorAll('.gl-rub')];
  const libs = lignes.map((l) => l.querySelector('.gl-rub-lib'));
  const fin = plein.querySelector('.gl-fin');
  const anime = !sansFlip && !reduit();
  const mesure = () => ({ lignes: lignes.map((l) => l.getBoundingClientRect()), libs: libs.map((l) => l.getBoundingClientRect()), fin: fin.getBoundingClientRect() });
  let avant = null;
  if (anime) {
    corps.classList.remove('gl-flip');
    lignes.concat(libs, [fin]).forEach((el) => { el.style.transform = ''; });
    avant = mesure();
  }
  etat.rub = nouveau;
  liste.classList.toggle('a-un-large', !!nouveau);
  lignes.forEach((l) => {
    const oui = l.dataset.cle === nouveau;
    l.classList.toggle('est-large', oui);
    const b = l.querySelector('button.gl-rub-btn'); if (b) b.setAttribute('aria-expanded', String(oui));
    const reg = l.querySelector('.gl-region');
    if (!reg) return;
    if (oui) montrerRegion(reg); else reg.hidden = true;
  });
  const defil = plein.querySelector('.gl-defil');
  let decalage = 0;
  if (nouveau) {
     
    const ligne = liste.querySelector('.gl-rub.est-large');
    const b = ligne.getBoundingClientRect();
     
    const haut = (format() === 'tel' ? 76 : plein.querySelector('.gl-p-tete').getBoundingClientRect().height) + 4;
    const bas = defil.clientHeight;
    if (b.top < haut || b.bottom > bas) decalage = b.top - haut;
  }
  if (anime) {
    const apres = mesure();
    lignes.forEach((l, i) => {
      const dy = avant.lignes[i].top - apres.lignes[i].top;
      l.style.transform = dy ? 'translateY(' + dy + 'px)' : '';
      const a = avant.libs[i], b = apres.libs[i];
      const s = b.height ? a.height / b.height : 1;
      const lx = a.left - b.left, ly = (a.top - b.top) - dy;
      libs[i].style.transform = (Math.abs(s - 1) > 0.001 || lx || ly) ? 'translate(' + lx + 'px,' + ly + 'px) scale(' + s + ')' : '';
    });
    const df = avant.fin.top - apres.fin.top;
    fin.style.transform = df ? 'translateY(' + df + 'px)' : '';
    void corps.offsetWidth;
    corps.classList.add('gl-flip');
    lignes.concat(libs, [fin]).forEach((el) => { el.style.transform = ''; });
    clearTimeout(tFlip);
    tFlip = setTimeout(() => corps.classList.remove('gl-flip'), 560);
  }
  if (decalage) defil.scrollBy({ top: decalage, behavior: anime ? 'smooth' : 'auto' });
}

function piege(e, boite, avant) {
  const f = (avant || []).concat([...boite.querySelectorAll('a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])')].filter((x) => x.getClientRects().length && !x.closest('[hidden]') && getComputedStyle(x).visibility !== 'hidden'));
  if (!f.length) return;
  const premier = f[0], dernier = f[f.length - 1];
  if (!f.includes(document.activeElement)) { e.preventDefault(); premier.focus(); }
  else if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
  else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
}

let promProg = null, resumeProg = null, photosProg = [];

function photosDe(jeu) {
  return ((jeu && jeu.animations) || []).filter((a) => a && a.type !== 'guadeloupe' && idMedia(a.photo))
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))).map((a) => idMedia(a.photo));
}
function chargerProgramme() {
  if (!promProg) {
    promProg = ctx.programme().then((jeu) => {
      resumeProg = resumer(jeu, maintenantParis());
      photosProg = photosDe(jeu);
      remplirProgramme();
      return resumeProg;
    }).catch(() => {
      

      promProg = null;
      document.querySelectorAll('.gl-prog-attente').forEach((el) => { el.textContent = TXT.progIndispo; });
      

      document.querySelectorAll('.gl-sq-prog').forEach((el) => el.remove());
      document.querySelectorAll('[data-prog="etat"]').forEach((el) => { el.textContent = TXT.progIndispo; });
      return null;
    });
  }
  return promProg;
}

const sqBloc = (cls, st) => '<span class="gl-sq ' + cls + '"' + (st ? ' style="' + st + '"' : '') + '></span>';
function squelettePC() {
  return '<div class="gl-sq-prog" aria-hidden="true">' +
    '<div class="gl-prog">' +
      '<div class="gl-prog-jour">' + (etat.leger ? '' : sqBloc('gl-sq-img')) + sqBloc('gl-sq-ligne', 'width:62%') + sqBloc('gl-sq-ligne gl-sq-ligne--fine', 'width:36%;margin-bottom:14px') +
        [0, 1, 2].map(() => '<div class="gl-sq-item">' + sqBloc('gl-sq-heure') + '<div>' + sqBloc('gl-sq-ligne', 'width:86%') + sqBloc('gl-sq-ligne gl-sq-ligne--fine', 'width:50%') + '</div></div>').join('') +
      '</div>' +
      '<div class="gl-prog-avenir">' + sqBloc('gl-sq-ligne gl-sq-ligne--fine', 'width:84px;margin-bottom:10px') + '<div class="gl-prog-cartes">' + sqBloc('gl-sq-carte') + sqBloc('gl-sq-carte') + '</div></div>' +
      '<div class="gl-prog-journees">' + sqBloc('gl-sq-ligne gl-sq-ligne--fine', 'width:150px;margin-bottom:8px') + '<ul>' + [0, 1, 2].map(() => '<li>' + sqBloc('gl-sq-journee') + '</li>').join('') + '</ul></div>' +
    '</div></div>';
}
function squeletteTel() {
  return '<div class="gl-sq-prog" aria-hidden="true"><div class="gl-rail">' + [0, 1, 2].map(() => sqBloc('gl-sq-carte gl-sq-carte--rail')).join('') + '</div></div>';
}
const dateUTC = (j) => new Date(Date.UTC(+j.slice(0, 4), +j.slice(5, 7) - 1, +j.slice(8, 10), 12));
 
const premierDuMois = (t) => (LANG === 'fr' ? t.replace(/(^|\s)1 (?=[a-zéû])/, '$1' + '1er ') : t);
const jourLong = (j) => premierDuMois(dateUTC(j).toLocaleDateString(TXT.locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }));
const jourMois = (j) => ({ jour: dateUTC(j).getUTCDate(), mois: dateUTC(j).toLocaleDateString(TXT.locale, { month: 'short', timeZone: 'UTC' }).replace('.', '') });
 
const heureLib = (h) => (!h ? '' : LANG === 'en' ? h : h.replace(':', ' h ').replace(/ h 00$/, ' h'));
const lienJour = (j) => '/programmation?jour=' + j;
const libTheme = (t) => (TXT.themes && TXT.themes[t.slug]) || t.lib;
 
const themesTries = (th) => th.slice().sort((a, b) => (a.slug === 'animation') - (b.slug === 'animation') || b.n - a.n);
function etatProgramme(p) {
  if (p.etat === 'avant') return TXT.ouvreDans(p.joursAvant, jourLong(p.ouverture));
  if (p.etat === 'apres') return TXT.ferme(jourLong(p.fermeture));
  return TXT.ouvert(jourLong(p.fermeture));
}
function titreTemps(p) {
  if (p.etat === 'avant') return TXT.tempsFortsPremier;
  return p.temps.mode === 'suite' ? TXT.suite : p.temps.mode === 'encours' ? TXT.enCeMoment : TXT.tempsForts;
}
const imgProg = (u, w, h) => {
  const id = idMedia(u);
  return id ? '<img class="gl-photo" alt="" loading="lazy" decoding="async" width="' + w + '" height="' + h + '" src="' + esc(wix(id, w, h, 78)) + '" srcset="' + esc(wix(id, w, h, 78) + ' 1x, ' + wix(id, w * 2, h * 2, 68) + ' 2x') + '">' : '';
};

function itemJourHTML(a) {
  const cat = libTheme({ slug: a.cat, lib: a.catLib }) || '';
  const lieu = a.lieux.join(' · ');
  const payant = a.payant ? '<b>' + esc(TXT.payant) + '</b>' : '';
  const pastille = cat ? '<i class="gl-pj-pastille"' + (CAT_PROG[a.cat] ? ' style="--pc:' + CAT_PROG[a.cat] + '"' : '') + ' title="' + esc(cat) + '" aria-hidden="true"></i>' : '';
  const ligne = lieu
    ? pastille + esc(lieu) + (cat ? '<span class="gl-vh">, ' + esc(cat) + '</span>' : '') + (payant ? ' · ' + payant : '')
    : payant ? pastille + (cat ? '<span class="gl-vh">' + esc(cat) + ', </span>' : '') + payant : '';
  return '<li><a class="gl-pj-item" href="' + esc(lien(lienJour(a.date))) + '"><span class="gl-pj-heure">' + esc(heureLib(a.debut) || '·') + '</span>' +
    '<span class="gl-pj-txt"><span class="gl-pj-titre">' + esc(a.titre) + '</span>' +
    (ligne ? '<span class="gl-pj-lieu">' + ligne + '</span>' : cat ? '<span class="gl-vh">, ' + esc(cat) + '</span>' : '') + '</span></a></li>';
}

const EGALISEUR = [8, 14, 22, 17, 29, 24, 36, 30, 41, 33, 38, 26, 32, 21, 27, 18, 22, 14, 17, 10];
const TEMPOS_EGAL = [730, 910, 640, 1090, 830, 1210, 690, 970, 770, 1150, 610, 880];
const tuileMusique = () => '<span class="gl-tuile gl-tuile--musique" aria-hidden="true"><span class="gl-egal">' +
  EGALISEUR.map((hh, i) => '<i style="--h:' + hh + ';--d:' + TEMPOS_EGAL[i % TEMPOS_EGAL.length] + 'ms"></i>').join('') + '</span></span>';
function carteAVenirHTML(a, w, h, k) {
  const leger = etat.leger || !a.photo;
  const jm = jourMois(a.date);
  const musique = a.cat === 'concert' || a.cat === 'soiree';
  return '<a class="gl-carte gl-carte--prog' + (leger ? ' sans-image' : '') + '" style="--k:' + (k || 0) + '" href="' + esc(lien(lienJour(a.date))) + '">' +
    (musique ? tuileMusique() : '<span class="gl-tuile gl-tuile--picto" style="--t1:#2d5f86;--t2:#0E111D" aria-hidden="true">' + (ICO['th_' + a.cat] || ICO.programme) + '</span>') +
    (leger ? '' : imgProg(a.photo, w, h)) +
    '<span class="gl-prog-date"><b>' + jm.jour + '</b><small>' + esc(jm.mois) + '</small></span>' +
    '<span class="gl-carte-txt"><span class="gl-meta">' + esc([heureLib(a.debut), libTheme({ slug: a.cat, lib: a.catLib })].filter(Boolean).join(' · ')) + '</span><span class="gl-carte-titre">' + esc(a.titre) + '</span></span></a>';
}
function journeeHTML(j) {
  const jm = jourMois(j.date);
  return '<li><a class="gl-journee" href="' + esc(lien(lienJour(j.date))) + '"' + (j.couleur ? ' style="--jc:' + esc(j.couleur) + '"' : '') + '><span class="gl-prog-date"><b>' + jm.jour + '</b><small>' + esc(jm.mois) + '</small></span>' +
    '<span class="gl-journee-txt"><span class="gl-journee-titre">' + esc(j.titre) + '</span>' + (j.partenaire ? '<span class="gl-journee-part">' + esc(TXT.avec) + ' ' + esc(j.partenaire) + '</span>' : '') + '</span></a></li>';
}
 
function programmeSectionPC(r) {
  return '<section class="gl-contenu gl-dispo-programme" id="gl-p-' + r.cle + '" role="region" aria-labelledby="gl-t-' + r.cle + '" data-cle="' + r.cle + '" hidden>' +
    '<div class="gl-contenu-tete"><div><p class="gl-kicker">' + esc(r.titre) + '</p><p class="gl-lead" data-prog="etat">' + esc(TXT.chargement) + '</p></div>' +
      '<div class="gl-actions"><a class="gl-tout" href="' + esc(lien(r.lien)) + '"><span>' + esc(TXT.progTout) + '</span>' + ICO.bouton + '</a></div></div>' +
    '<div data-prog="pc" class="gl-prog-pc">' + (resumeProg ? '' : squelettePC()) + '</div>' +
  '</section>';
}

function programmePC(p) {
  if (p.etat === 'apres') return '';
  const t = p.temps.items;
  const photo = t.find((a) => a.photo);
  const jour = p.etat === 'avant' ? p.ouverture : p.jour;
  const journeeDuJour = (resumeProg.journees || []).find((j) => j.date === jour);
  return '<div class="gl-prog">' +
      '<div class="gl-prog-jour' + (photo && !etat.leger ? ' a-photo' : '') + '">' +
        (photo && !etat.leger ? '<span class="gl-prog-jour-img" aria-hidden="true">' + imgProg(photo.photo, 380, 170) + '</span>' : '') +
        '<p class="gl-prog-titre"><span>' + esc(titreTemps(p)) + '</span><span class="gl-prog-quand">' + esc(jourLong(jour)) + '</span></p>' +
        (journeeDuJour ? '<p class="gl-prog-journee-jour">' + esc(journeeDuJour.titre) + (journeeDuJour.partenaire ? ' ' + esc(TXT.avec) + ' ' + esc(journeeDuJour.partenaire) : '') + '</p>' : '') +
        '<ol class="gl-pj">' + t.slice(0, 3).map(itemJourHTML).join('') + '</ol>' +
        '<a class="gl-pj-tout" href="' + esc(lien(lienJour(jour))) + '"><span>' + esc(TXT.progJour) + '</span>' + ICO.fleche + '</a>' +
      '</div>' +
      '<div class="gl-prog-avenir"><p class="gl-prog-titre"><span>' + esc(TXT.aVenir) + '</span></p><div class="gl-prog-cartes">' + p.aVenir.slice(0, 2).map((a, k) => carteAVenirHTML(a, 300, 220, k)).join('') + '</div></div>' +
      (p.journees.length ? '<div class="gl-prog-journees"><p class="gl-prog-titre"><span>' + esc(TXT.journees) + '</span></p><ul>' + p.journees.slice(0, 3).map(journeeHTML).join('') + '</ul></div>' : '') +
    '</div>';
}
 
function programmeTel(p) {
  if (p.etat === 'apres') return '';
  const jour = p.etat === 'avant' ? p.ouverture : p.jour;
  const carteJour = '<div class="gl-carte gl-carte--jour" style="--k:0"><p class="gl-prog-titre"><span>' + esc(titreTemps(p)) + '</span><span class="gl-prog-quand">' + esc(jourLong(jour)) + '</span></p>' +
    '<ol class="gl-pj">' + p.temps.items.slice(0, 3).map(itemJourHTML).join('') + '</ol>' +
    '<a class="gl-pj-tout" href="' + esc(lien(lienJour(jour))) + '"><span>' + esc(TXT.progJour) + '</span>' + ICO.fleche + '</a></div>';
  const journees = p.journees.slice(0, 3).map((j, k) => '<a class="gl-carte gl-carte--journee' + (etat.leger || !j.image ? ' sans-image' : '') + '" style="--k:' + (k + 4) + (j.couleur ? ';--jc:' + esc(j.couleur) : '') + '" href="' + esc(lien(lienJour(j.date))) + '">' +
    '<span class="gl-tuile gl-tuile--picto" style="--t1:#0c7a6a;--t2:#0E111D" aria-hidden="true">' + ICO.calendrier + '</span>' + (etat.leger ? '' : imgProg(j.image, 248, 300)) +
    '<span class="gl-prog-date"><b>' + jourMois(j.date).jour + '</b><small>' + esc(jourMois(j.date).mois) + '</small></span>' +
    '<span class="gl-carte-txt"><span class="gl-carte-groupe">' + esc(TXT.journees) + '</span><span class="gl-carte-titre">' + esc(j.titre) + '</span>' + (j.partenaire ? '<span class="gl-carte-sous">' + esc(TXT.avec) + ' ' + esc(j.partenaire) + '</span>' : '') + '</span></a>').join('');
  return '<div class="gl-rail">' + carteJour + p.aVenir.slice(0, 3).map((a, k) => carteAVenirHTML(a, 248, 300, k + 1)).join('') + journees + '</div>' +
    '<div class="gl-jauge" aria-hidden="true"><i></i></div>';
}
function remplirProgramme() {
  const p = resumeProg;
  if (!p) return;
  document.querySelectorAll('[data-prog="etat"]').forEach((el) => { el.textContent = etatProgramme(p); });
  document.querySelectorAll('[data-prog="pc"]').forEach((el) => { el.innerHTML = programmePC(p); });
  document.querySelectorAll('[data-prog="tel"]').forEach((el) => {
    el.innerHTML = programmeTel(p);
    const rail = el.querySelector('.gl-rail');
    if (rail) rail.addEventListener('scroll', () => requestAnimationFrame(() => majJauge(rail)), { passive: true });
  });
}
 
function pagesProgramme() {
  const p = resumeProg;
  if (!p) return [];
  return themesTries(p.themes).map((t) => ({ type: 'page', titre: libTheme(t), lien: '/programmation?cat=' + t.slug, meta: TXT.progTitre + ' · ' + TXT.rdv(t.n), ico: 'th_' + t.slug, mots: 'programme ' + t.lib }))
    .concat(p.journees.map((j) => ({ type: 'page', titre: j.titre, lien: lienJour(j.date), meta: TXT.progTitre + ' · ' + jourLong(j.date) + (j.partenaire ? ' · ' + j.partenaire : ''), ico: 'calendrier', mots: 'journee programme ' + (j.partenaire || '') })));
}

let promRecherche = null, moduleRecherche = null;

function sourcesIndex() {
  const d = new Date();
  const v = d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + pad(d.getUTCHours());
  const gabarit = (g) => String(g || '').replace('{lang}', LANG).replace('{v}', v);
  return [gabarit(ctx.indexUrl), gabarit(ctx.indexRepli)].filter(Boolean);
}
function chargerRecherche() {
  if (!promRecherche) {
    promRecherche = chargerProgramme().catch(() => null).then(() => {
      moduleRecherche = monterRecherche({
        R, LANG, TXT, ICO, CLASSES, get ACCES() { return ACCES; },
         
        donnees: () => ({ J, RUBS }),
        esc, lien, cible, externe, wix, idMedia, ilYa, compteHTML, alpinaHTML,
        leger: () => etat.leger,
        sources: sourcesIndex(),
        extras: () => pagesProgramme(),
        raccourcis: () => raccourcisMoment(),
        tuiles: () => tuilesRubriques(),
        themes: () => themesRecherche(),
        flamme: FLAMME,
        cleMemoire: 'rdrRechercheV1:' + LANG,
        surRubrique: (cle) => {
          const rub = RUBS.find((x) => x.cle === cle);
          if (!rub || !rub.panneau) return;
          if (format() === 'pc') ouvrirLarge(cle, true, etat.compacte ? 'compacte' : 'entete');
          else if (plein) {
            const champ = plein.querySelector('#gl-p-q');
            if (champ && moduleRecherche) moduleRecherche.vider(champ);
            plein.classList.remove('en-recherche');
            if (format() === 'tab') choisirTab(cle); else if (etat.rub !== cle) basculerRub(cle);
          }
        },
        bloquer: (oui) => document.documentElement.classList.toggle('gl-bloque', oui || etat.plein)
      });
      return moduleRecherche;
    });
  }
  return promRecherche;
}

const phaseRecherche = () => { const p = phaseMenu(); return p ? (p.moment === 'entete-course' || p.moment === 'menu-guadeloupe' || p.moment === 'fin-course' ? 'course' : 'depart') : ''; };
const menuGuadeloupe = () => MENU.some((r) => r.cle === 'guadeloupe');
function lienCourse(u) {
  const c = RUBS.find((r) => r.cle === 'course');
  const l = c && c.liens.find((x) => x.lien === u);
  return l && !l.bientot && (!l.bientotAvant || momentPasse(l.bientotAvant)) ? { l, c } : null;
}
function raccourcisCourse(ph) {
  const r = [];
  const ajouter = (u, ico) => { const x = lienCourse(u); if (x) r.push({ titre: x.l.libelle, lien: x.l.lien, meta: x.c.libelle, ico }); };
   
  if (ph === 'course' && apresCourse()) { ajouter('/classement', 'classement'); ajouter('/cartographie', 'carte'); }
  else if (ph === 'course') { ajouter('/cartographie', 'carte'); ajouter('/classement', 'classement'); if (!menuGuadeloupe()) ajouter('/suivre-le-depart', 'voile'); }
  else { ajouter('/suivre-le-depart', 'voile'); ajouter('/cartographie', 'carte'); }
  return r;
}

function raccourcisMoment() {
  const ph = phaseRecherche();
  if (ph) {
    const l = raccourcisCourse(ph);
    const p = resumeProg;
    if (ph === 'depart' && p && p.etat === 'pendant' && l.length < 3) {
      const n = p.temps.mode === 'vedettes' ? p.temps.items.filter((a) => a.vedette).length : 0;
      l.push({ titre: n ? TXT.aujourdhuiVillage(n) : TXT.aujourdhuiProgramme, lien: lienJour(p.jour), meta: TXT.progDuJour, ico: 'calendrier' });
    }
    const gua = ph === 'course' && RUBS.find((r) => r.cle === 'guadeloupe');
    const prog = gua && gua.liens.find((x) => x.lien === '/programmation');
    if (prog) l.push({ titre: prog.libelle, lien: prog.lien, meta: gua.libelle, ico: 'calendrier' });
    if (R.espace) l.push({ titre: R.espace.libelle, lien: R.espace.lien, meta: TXT.espaceMeta, ico: 'skipper' });
    return l.slice(0, 4);
  }
  const l = [];
  const p = resumeProg;
  if (p && p.etat === 'avant') l.push({ titre: TXT.ouvreDansCourt(p.joursAvant), lien: '/programmation', meta: TXT.progTitre + ' · ' + jourLong(p.ouverture), ico: 'calendrier' });
  else if (p && p.etat === 'pendant') {
    const n = p.temps.mode === 'vedettes' ? p.temps.items.filter((a) => a.vedette).length : 0;
    l.push({ titre: n ? TXT.aujourdhuiVillage(n) : TXT.aujourdhuiProgramme, lien: lienJour(p.jour), meta: TXT.progDuJour, ico: 'calendrier' });
  }
  const village = RUBS.find((r) => r.cle === 'village');
  const page = (u) => village && village.liens.find((x) => x.lien === u);
  const carte = page('/carte-village-saint-malo'), venue = page('/se-rendre-au-village');
  if (carte) l.push({ titre: TXT.carte, lien: carte.lien, meta: village.libelle, ico: 'carte' });
  if (venue) l.push({ titre: venue.libelle, lien: venue.lien, meta: village.libelle, ico: 'itineraire' });
  if (R.espace) l.push({ titre: R.espace.libelle, lien: R.espace.lien, meta: TXT.espaceMeta, ico: 'skipper' });
  return l;
}

function tuilesRubriques() {
  const image = (cle) => {
    const r = RUBS.find((x) => x.cle === cle);
    if (!r) return null;
    if (cle === 'actualites') return r.cartes[0] && r.cartes[0].image;
    if (cle === 'skippers') return r.cartes[0] && r.cartes[0].image;
    

    if (cle === 'programme') {
      const cleImage = (x) => idMedia(x) || String(x || '');
      const l = course(), deja = l && l.image ? cleImage(l.image) : '';
      const v = resumeProg && resumeProg.temps.items.concat(resumeProg.aVenir).find((a) => a.photo && idMedia(a.photo) && idMedia(a.photo) !== deja);
      if (v) return idMedia(v.photo);
      const autre = photosProg.find((p) => p !== deja);
      if (autre) return autre;
      const c = r.cartes.find((x) => x.image && cleImage(x.image) !== deja);
      return c ? c.image : null;
    }
    const c = r.cartes.find((x) => x.image);
    return c ? c.image : null;
  };
  const ph = phaseRecherche();
   
  const course = () => { const x = (ph === 'course' && lienCourse('/cartographie')) || lienCourse('/suivre-le-depart') || lienCourse('/cartographie'); return x ? x.l : null; };
  const sous = (r) => {
    if (r.cle === 'programme' && resumeProg) return resumeProg.etat === 'avant' ? TXT.ouvreDansCourt(resumeProg.joursAvant) : resumeProg.etat === 'pendant' ? TXT.ouvert(jourLong(resumeProg.fermeture)).replace(/\.$/, '') : '';
    if (r.cle === 'village' || r.cle === 'guadeloupe') return typeof r.dates === 'string' ? r.dates : '';
    if (r.cle === 'course') { const l = course(); return (l && l.sous) || ''; }
    return '';
  };
  const imageDe = (cle) => { if (cle === 'course') { const l = course(); return l && l.image ? idMedia(l.image) : image(cle); } return image(cle); };
  const teintes = { actualites: '#1f6f7a', programme: '#8a5d12', skippers: '#2d5f86', village: '#006F7B', 'a-propos': '#1f6f7a', engagements: '#0c7a6a', course: '#16355D', guadeloupe: '#0c7a6a' };
  

   
  const ordre = apresCourse() ? ['course', 'actualites', 'skippers', 'a-propos', 'engagements']
    : ph === 'course' && menuGuadeloupe() ? ['course', 'guadeloupe', 'actualites', 'skippers', 'a-propos', 'engagements']
    : ph ? ['course', 'programme', 'actualites', 'skippers', 'village', 'engagements']
    : ['programme', 'village', 'actualites', 'skippers', 'a-propos', 'engagements'];
  return ordre.map((cle) => RUBS.find((x) => x.cle === cle)).filter(Boolean).map((r, i) => ({
    cle: r.cle, num: r.num, titre: r.libelle, image: imageDe(r.cle), al: r.cle === 'skippers' ? 't' : 'c', sous: sous(r), grand: i < 2, t1: teintes[r.cle]
  }));
}
 
const themesRecherche = () => !menuGuadeloupe() && !apresCourse();
 
function ouvrirRecherche(texte) {
  if (format() === 'pc') { fermerLarge(); chargerRecherche().then((rc) => rc.ouvrirPalette(texte || '')); }
  else ouvrirPlein(null, true);
}
document.addEventListener('keydown', (e) => {
  const t = e.target;
  const saisie = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey) && !e.altKey) { e.preventDefault(); ouvrirRecherche(); }
  else if (e.key === '/' && !saisie && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); ouvrirRecherche(); }
});

let heureParis = null, enCourseVu = null;
function basculer() {
  MENU = menuDuMoment();
  RUBS = modele();
  ACCES = accesDuMoment();
  if (etat.large) fermerLarge();
  if (plein && !etat.plein) { plein.remove(); plein = null; }
  rendreEntete();
  if (moduleRecherche) moduleRecherche.reconstruire();
}
function tic() {
  const cb = cleBascules();
  if (basculesVues !== null && cb !== basculesVues) { basculesVues = cb; basculer(); return; }
  basculesVues = cb;
   
   
  const fige = compteFige();
  const ecart = fige !== null ? fige : Date.now() - cibleDepart(), enCourse = ecart >= 0;
  const s = Math.floor(Math.abs(ecart) / 1000), jours = Math.floor(s / 86400);
  const v = { j: fige !== null ? String(jours) : pad(jours, 2), J: fige !== null ? jours + (LANG === 'en' ? ' D' : ' J') : (LANG === 'en' ? 'D' : 'J') + (enCourse ? '+' : '-') + jours, h: pad(Math.floor(s % 86400 / 3600)), m: pad(Math.floor(s % 3600 / 60)), s: pad(s % 60) };
  document.querySelectorAll('[data-compte] b[data-u]').forEach((b) => { const x = v[b.dataset.u]; if (b.textContent !== x) b.textContent = x; });
  if (fige === null && enCourse !== enCourseVu) {
    enCourseVu = enCourse;
    document.querySelectorAll('[data-cpt-lib]').forEach((e) => { const x = enCourse ? TXT.apres[e.dataset.cptLib] : e.dataset.cptAvant; if (e.textContent !== x) e.textContent = x; });
    document.querySelectorAll('[data-cpt-aria]').forEach((e) => e.setAttribute('aria-label', enCourse ? TXT.apres.aria : e.dataset.cptAria));
  }
  const aiguilles = document.querySelectorAll('.gl-cadran img[data-aiguille]');
  if (!aiguilles.length || etat.leger) return;
  let h = 0, m = 0, sec = 0;
  try {
    heureParis = heureParis || new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Paris', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const p = heureParis.formatToParts(new Date());
    const g = (k) => Number((p.find((x) => x.type === k) || {}).value || 0);
    h = g('hour') % 12; m = g('minute'); sec = g('second');
  } catch (e) { const d = new Date(); h = d.getHours() % 12; m = d.getMinutes(); sec = d.getSeconds(); }
  const angle = { h: h * 30 + m * 0.5, m: m * 6 + sec * 0.1, s: sec * 6 };
  aiguilles.forEach((im) => { im.style.transform = 'rotate(' + angle[im.dataset.aiguille] + 'deg)'; });
}
setInterval(() => { if (!document.hidden) tic(); }, 1000);

const ROT_MS = 4500, ROT_PAS = 150;
let etatRot = 0, rotEcoule = 0, rotVisible = true, rotObs = null, pauseToucher = 0;
function observerRotation() {
  const d = racine.querySelector('.gl-droite');
  if (!d || typeof IntersectionObserver !== 'function') return;
  if (rotObs) rotObs.disconnect();
  rotObs = new IntersectionObserver((e) => { rotVisible = e.some((x) => x.isIntersecting); });
  rotObs.observe(d);
}
function majJaugeRot() {
  const b = racine.querySelector('.gl-rot i.est-la b');
  if (b) b.style.transform = 'scaleX(' + Math.min(1, rotEcoule / ROT_MS).toFixed(3) + ')';
}
function tournerZone() {
  const e = racine.querySelectorAll('.gl-etat');
  if (e.length < 2) return;
  etatRot = (etatRot + 1) % e.length;
  e.forEach((x, i) => {
    const oui = i === etatRot, etait = x.classList.contains('est-la');
    x.classList.toggle('est-la', oui);
    x.classList.toggle('est-sortie', etait && !oui);
    x.inert = !oui;
    if (oui) x.removeAttribute('aria-hidden'); else x.setAttribute('aria-hidden', 'true');
  });
  setTimeout(() => racine.querySelectorAll('.gl-etat.est-sortie').forEach((x) => x.classList.remove('est-sortie')), 700);
  racine.querySelectorAll('.gl-rot i').forEach((x, i) => { x.classList.toggle('est-la', i === etatRot); const b = x.querySelector('b'); if (b) b.style.transform = ''; });
  rotEcoule = 0;
}
setInterval(() => {
  const d = racine.querySelector('.gl-droite');
  const pause = document.hidden || etat.large || etat.plein || pauseRot || Date.now() < pauseToucher || !rotVisible || !d || !d.getClientRects().length;
  if (d) d.classList.toggle('est-pause', pause);
  if (pause) return;
  rotEcoule += ROT_PAS;
  if (rotEcoule >= ROT_MS) tournerZone(); else majJaugeRot();
}, ROT_PAS);

const BANDE_MS = Math.max(6000, Number((R.bandeau || {}).tourneMs) || 12000);
let bandeEcoule = 0;
setInterval(() => {
  

  const b = R.bandeau || {};
  const messages = messagesBandeau(b);
  const cle = messages.join('\n');
  if (cle !== bandeauCle) {
    bandeauCle = cle;
    const p = racine.querySelector('.gl-dates');
    if (p) { p.innerHTML = bandeHTML(messages); bandeEcoule = 0; }
  }
  const l = [...racine.querySelectorAll('.gl-dates .gl-date')];
  if (l.length < 2 || document.hidden || etat.large || etat.plein) return;
  bandeEcoule += 1000;
  if (bandeEcoule < BANDE_MS) return;
  bandeEcoule = 0;
  const j = (l.findIndex((x) => x.classList.contains('est-la')) + 1) % l.length;
  l.forEach((x, k) => { x.classList.toggle('est-la', k === j); if (k === j) x.removeAttribute('aria-hidden'); else x.setAttribute('aria-hidden', 'true'); x.querySelectorAll('a').forEach((a) => (k === j ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1'))); });
}, 1000);

const connexion = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
function detecter() {
  const r = [];
  const c = connexion;
  if (c) {
    if (c.saveData) r.push('saveData');
    if (/^(slow-2g|2g|3g)$/.test(c.effectiveType || '')) r.push('effectiveType ' + c.effectiveType);
    if (typeof c.downlink === 'number' && c.downlink > 0 && c.downlink < 1) r.push('downlink ' + c.downlink);
    if (typeof c.rtt === 'number' && c.rtt > 400) r.push('rtt ' + c.rtt);
  }
  try { if (matchMedia('(prefers-reduced-data: reduce)').matches) r.push('prefers-reduced-data'); } catch (e) {   }
  return r;
}

function temoin() {
  let fini = false;
  const fin = (arrivee) => {
    if (fini) return;
    fini = true;
    if (!arrivee) { etat.raisons.push('témoin > 1,5 s'); etat.detecte = true; appliquerMode(); }
  };
  const im = new Image();
  im.onload = () => fin(true);
  im.onerror = () => fin(true);
  setTimeout(() => fin(false), 1500);
  im.src = R.espace.icone;
}
function appliquerMode() {
  etat.leger = etat.force === 'oui' || (etat.force === 'auto' && etat.detecte);
  document.documentElement.classList.toggle('gl-leger', etat.leger);
  if (!etat.leger) {
    chargerImages(racine.querySelector('.gl-bande'));
    if (tel) chargerImages(tel.element);
    if (large && etat.large) chargerImages(large.querySelector('#gl-p-' + etat.large));
    if (plein) { plein.querySelectorAll('.gl-region:not([hidden])').forEach(chargerImages); if (etat.plein) chargerImages(plein.querySelector('.gl-fin')); }
    tic();
  }
  if (moduleRecherche) moduleRecherche.rafraichir();
  if (resumeProg) remplirProgramme();
}
if (connexion && connexion.addEventListener) connexion.addEventListener('change', () => { etat.raisons = detecter(); etat.detecte = etat.raisons.length > 0; appliquerMode(); });

document.addEventListener('click', (e) => {
  const b = e.target && e.target.closest && e.target.closest('.gl-langue-btn');
  if (b && racine.contains(b)) { e.preventDefault(); ouvrirLangue(!langueOuverte(), false); }
}, true);
document.addEventListener('focusout', (e) => {
  if (!langueOuverte() || !racine.contains(e.target)) return;
  const zone = racine.querySelector('.gl-langue');
  if (zone && e.relatedTarget && !zone.contains(e.relatedTarget)) ouvrirLangue(false, false);
}, true);
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Escape' || e.key === 'Esc') && langueOuverte()) { ouvrirLangue(false, true); return; }
  if (e.key === 'Escape' || e.key === 'Esc') {
    if (moduleRecherche && moduleRecherche.paletteOuverte()) return;
    if (etat.plein) fermerPlein(true);
    else if (etat.large) fermerLarge(true);
  } else if (e.key === 'Tab' && etat.plein) piege(e, plein, tel && format() === 'tel' ? tel.focusables() : null);
});
document.addEventListener('pointerdown', (e) => {
  if (langueOuverte()) { const zone = racine.querySelector('.gl-langue'); if (zone && !zone.contains(e.target)) ouvrirLangue(false, false); }
  if (!etat.large) return;
  if (!(racine.contains(e.target) || portail.contains(e.target))) fermerLarge();
}, true);
let formatCourant = format();
function surFormat() {
  const f = format();
  if (f === formatCourant) return;
  formatCourant = f;
  if (f !== 'tel') chargerFormat(racine);
  if (f === 'pc') fermerPlein(false); else { fermerLarge(); if (moduleRecherche) moduleRecherche.fermerPalette(false); }
  surDefilement(true);
  if (!plein) return;
  placerRegions();
  if (!etat.plein) return;
  if (f === 'tab') choisirTab(clePanneau(etat.rub || etat.tab || cleActive()));
  else etat.rub = etat.tab;
}
mqTel.addEventListener('change', surFormat);
mqTab.addEventListener('change', surFormat);

const INTRO_MS = 6 * 3600 * 1000;
function introDecision() {
  let d = window.__rdrIntro;
  if (d) return d;
  const f = new URLSearchParams(location.search).get('intro');
  let jouer = true;
  try {
    const t = Number(localStorage.getItem('rdrIntroV1') || 0);
    jouer = !t || Date.now() - t > INTRO_MS;
    if (f !== 'oui' && f !== 'non') localStorage.setItem('rdrIntroV1', String(Date.now()));
  } catch (e) {   }
  try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) jouer = false; } catch (e) {   }
  if (f === 'oui') jouer = true; else if (f === 'non') jouer = false;
  return (window.__rdrIntro = { jouer, vu: {} });
}
function introPour(qui) {
  const d = introDecision();
  if (!d.jouer || d.vu[qui]) return false;
  d.vu[qui] = true;
  return true;
}
introDecision();
let introAttente = !!ctx.hero && introPour('entete');
let tIntro = null;
function poserAttenteIntro() {
  if (!introAttente) return;
  racine.classList.add('gl-intro-attente');
  if (tel && tel.element) tel.element.classList.add('gt-intro-attente');
}
function jouerEntree() {
  if (!introAttente) return;
  introAttente = false;
  clearTimeout(tIntro);
  removeEventListener('scroll', jouerEntree);
  const els = [[racine, 'gl'], [tel && tel.element, 'gt']].filter((x) => x[0]);
  els.forEach(([el, p]) => { el.classList.remove(p + '-intro-attente'); el.classList.add(p + '-intro-joue'); });
  setTimeout(() => els.forEach(([el, p]) => el.classList.remove(p + '-intro-joue')), 1800);
}
if (introAttente) {
  const etape = () => (window.__rdrIntro && window.__rdrIntro.etape) || '';
  addEventListener('rdr-intro', (e) => {
    const et = (e && e.detail && e.detail.etape) || '';
    if (et === 'debut') { clearTimeout(tIntro); tIntro = setTimeout(jouerEntree, 6000); }
    else if (et === 'bascule') jouerEntree();
  });
  addEventListener('scroll', jouerEntree, { passive: true });
   
  const deja = etape();
  tIntro = setTimeout(jouerEntree, deja === 'bascule' ? 60 : deja === 'debut' ? 6000 : 1600);
}

const mouvementReduit = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
let douceAttente = !!ctx.hero && !introAttente && !mouvementReduit();
let tDouce = null;
function poserAttenteDouce() {
  if (!douceAttente) return;
  racine.classList.add('gl-douce-attente');
  if (tel && tel.element) tel.element.classList.add('gt-douce-attente');
}
function jouerDouce() {
  if (!douceAttente) return;
  douceAttente = false;
  clearTimeout(tDouce);
  const els = [[racine, 'gl'], [tel && tel.element, 'gt']].filter((x) => x[0]);
  els.forEach(([el, p]) => { el.classList.remove(p + '-douce-attente'); el.classList.add(p + '-douce-joue'); });
  setTimeout(() => els.forEach(([el, p]) => el.classList.remove(p + '-douce-joue')), 900);
}
if (douceAttente) {
  addEventListener('rdr-intro', (e) => { if (e && e.detail && e.detail.etape === 'douce') jouerDouce(); });
  const deja = (window.__rdrIntro && window.__rdrIntro.etape) || '';
  tDouce = setTimeout(jouerDouce, deja === 'douce' || deja === 'bascule' ? 30 : 700);
}

 
etat.raisons = detecter();
etat.detecte = etat.raisons.length > 0;
document.documentElement.classList.toggle('gl-leger', etat.force === 'oui' || (etat.force === 'auto' && etat.detecte));
etat.leger = document.documentElement.classList.contains('gl-leger');
tel = creerTelephone({
  R, T, LANG, esc, lien, urlLangue, montreHTML, nouvelOnglet, chargerImages, chargerFormat, drapeaux: { fr: ICO.fr, en: ICO.en },
  libCompte, libAttrs, ariaCompte, departDonne, srcJeu, animeAttr,
   
  cartoPastille: () => {
    if (apresCourse()) return null;
    const x = boutonsDuMoment().find((b) => b.l.bouton === 'cartographie' && b.ouvert);
    return x && chemin(x.l.lien) !== etat.chemin ? { lien: lien(x.l.lien), libelle: x.l.libelle, sous: TXT.cartoPastille, image: x.l.pastille || '' } : null;
  },
  leger: () => etat.leger,
  surMenu: () => (etat.plein ? fermerPlein(true) : ouvrirPlein())
});
rendreEntete();
temoin();
appliquerMode();
animerJeuPlusTard();

const CLES_PROGRAMME = ['type', 'jour', 'heure', 'lieu', 'cat'];
function surFiltreIci(e) {
  const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a || !(a.closest('rdr-entete') || a.closest('#rdr-entete-portail'))) return;
  const prog = document.querySelector('rdr-programme');
  if (!prog) return;
  let u;
  try { u = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
  if (u.origin !== location.origin || !CLES_PROGRAMME.some((k) => u.searchParams.has(k))) return;
  const ici = (p) => (p.replace(/\/+$/, '') || '/').replace(/^\/en(?=\/|$)/, '') || '/';
  if (ici(u.pathname) !== ici(location.pathname)) return;
  e.preventDefault();
  e.stopPropagation();
  CLES_PROGRAMME.forEach((k) => {
    const v = u.searchParams.get(k);
    prog.removeAttribute(k);
    if (v) prog.setAttribute(k, v.slice(0, 80));
  });
  try { history.replaceState(history.state, '', u.pathname + u.search); } catch (err) {   }
  if (etat.large) fermerLarge();
  if (etat.plein) fermerPlein(false);
  if (moduleRecherche && moduleRecherche.paletteOuverte()) moduleRecherche.fermerPalette(false);
  const barre = format() === 'tel' ? 64 : 76;
  const y = prog.getBoundingClientRect().top + window.scrollY - barre;
  window.scrollTo({ top: Math.max(0, y), behavior: reduit() ? 'auto' : 'smooth' });
}
document.addEventListener('click', surFiltreIci, true);

(() => {
  const P = Element.prototype;
  const natif = P.scrollIntoView;
  if (!natif || natif.rdrVignette) return;
  const defilable = (el) => {
    for (let e = el.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      const s = getComputedStyle(e);
      if ((e.scrollWidth > e.clientWidth + 1 && /auto|scroll/.test(s.overflowX)) || (e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(s.overflowY))) return e;
    }
    return null;
  };
  const vignette = function (o) {
    if (!(this.matches && this.matches('[data-hook="gallery-thumbnail-button"]'))) return natif.apply(this, arguments);
    const bande = defilable(this);
    if (!bande) return;
    const b = bande.getBoundingClientRect(), v = this.getBoundingClientRect();
    const ecart = (debut, fin, bDebut, bFin) => (debut < bDebut ? debut - bDebut : fin > bFin ? fin - bFin : 0);
    const left = ecart(v.left, v.right, b.left, b.right), top = ecart(v.top, v.bottom, b.top, b.bottom);
    if (left || top) bande.scrollBy({ left, top, behavior: (o && o.behavior) === 'smooth' ? 'smooth' : 'auto' });
  };
  vignette.rdrVignette = true;
  P.scrollIntoView = vignette;
})();

return {
  etat, tel, ouvrirLarge, fermerLarge, ouvrirPlein, fermerPlein, ouvrirRecherche, basculerRub,
  

  programmeFrais(jeu) {
    resumeProg = resumer(jeu, maintenantParis());
    photosProg = photosDe(jeu);
    if (!promProg) promProg = Promise.resolve(resumeProg);
    remplirProgramme();
  },
  get recherche() { return moduleRecherche; },
   
  attacher(nouvelle) {
    if (!nouvelle || nouvelle === racine) return;
    fermerLarge();
    racine = nouvelle;
    rendreEntete();
    appliquerMode();
  },
  

  donnees() {
    J = ctx.donnees();
    RUBS = modele();
    if (large && !etat.large) { large.remove(); large = null; }
    if (plein && !etat.plein) { plein.remove(); plein = null; }
    if (moduleRecherche) moduleRecherche.reconstruire();
  }
};
}

return { creerEnteteD };
})();

const __chasse = (function () {
const CLE = 'rdrChasseTymalV1';
const CLE_JEU = 'rdrChasseTymalJeuV1:';
const CLE_APERCU = 'rdrChasseTymalApercuV1';
const CLE_ETAT = 'rdrChasseTymalEtatV1';
const ETAT_MS = 12 * 3600 * 1000;
const JEU_MS = 30 * 60 * 1000;

const RELANCES_MS = [0, 1500, 3500, 6000, 10000, 15000];
const ENVOI_ABANDON_MS = 20000;
const LARGEUR_BORDS = 1180;
const BADGE = 'chasse-tymal';
const COULEURS = { 1: '#5DBFC0', 2: '#56BCF6', 3: '#FCF150', 4: '#EFA253' };

const TEXTES = {
  fr: {
    lieux: { 1: 'Accueil', 2: 'Skippers', 3: 'Se rendre au village', 4: 'Bateaux' },
    trouve: 'Trouvé <em>!</em>', guillemets: ['«\u00a0', '\u00a0»'],
    premier: '<b>Vous avez trouvé TyMAL !</b> Trois autres se cachent sur le site : chaque trouvaille donne l’indice de la suivante.',
    numero: (n, r) => '<b>TyMAL numéro ' + n + ' !</b> ' + (r === 1 ? 'Plus qu’un à dénicher.' : 'Encore ' + r + ' à dénicher.'),
    prochain: 'Prochain indice', commencer: 'Pour commencer',
    creer: 'Créer mon Espace Rhum', garder: 'et garder mes trouvailles', recevoir: 'et récupérer mon badge exclusif',
    continuer: 'Continuer la chasse', voirChasse: 'Voir ma chasse dans mon Espace', voirBadge: 'Voir mon badge',
    fermer: 'Fermer', plusTard: 'Plus tard',
    bandeau: (r) => (r === 0 ? '🎉 Les quatre TyMAL sont trouvés !' : '👀 Vous avez trouvé TyMAL ! ' + (r === 1 ? 'Plus qu’un.' : 'Il en reste ' + r + '.')),
    finSur: 'Chasse terminée', finTitre: 'Les quatre <em>TyMAL !</em>', ruban: 'Chasseur de TyMAL',
    finMembre: '<b>Félicitations, vous avez reçu votre badge !</b> «\u00a0Chasseur de TyMAL\u00a0» est disponible dans votre Espace Rhum.',
    finVisiteur: '<b>Félicitations, vous avez trouvé les quatre TyMAL !</b> Créez votre Espace Rhum pour récupérer votre badge exclusif «\u00a0Chasseur de TyMAL\u00a0»\u00a0: vos quatre trouvailles vous y attendent.',
    carnetSur: 'Ma chasse à TyMAL', surQuatre: (n) => n + ' <em>sur 4</em>', termine: 'Chasse <em>terminée</em>',
    carnetVide: '<b>Quatre TyMAL se cachent sur le site.</b> Chaque trouvaille donne l’indice de la suivante, et les quatre valent un badge dans votre Espace Rhum.',
    carnetFini: 'Vous avez déniché les quatre. Le badge <b>Chasseur de TyMAL</b> est à vous.',
    carnetCours: (r) => 'La chasse continue : ' + (r === 1 ? 'un TyMAL vous échappe encore.' : r + ' TyMAL vous échappent encore.'),
    tournee: 'Et le vrai TyMAL ? Suivez sa tournée', fanion: (n, lieu) => n + '/4, ' + lieu,
    trouveA: 'trouvé', aTrouver: 'à trouver', tymal: 'TyMAL'
  },
  en: {
    lieux: { 1: 'Home', 2: 'Skippers', 3: 'Getting to the village', 4: 'Boats' },
    trouve: 'Found<em>!</em>', guillemets: ['“', '”'],
    premier: '<b>You found TyMAL!</b> Three more are hiding on the site: each find gives the clue to the next.',
    numero: (n, r) => '<b>TyMAL number ' + n + '!</b> ' + (r === 1 ? 'Just one left to find.' : r + ' more to find.'),
    prochain: 'Next clue', commencer: 'To start',
    creer: 'Create my Espace Rhum', garder: 'and keep my finds', recevoir: 'and claim my exclusive badge',
    continuer: 'Keep hunting', voirChasse: 'See my hunt in my Espace', voirBadge: 'See my badge',
    fermer: 'Close', plusTard: 'Later',
    bandeau: (r) => (r === 0 ? '🎉 All four TyMALs found!' : '👀 You found TyMAL! ' + (r === 1 ? 'Just one left.' : r + ' left.')),
    finSur: 'Hunt complete', finTitre: 'All four <em>TyMALs!</em>', ruban: 'TyMAL Hunter',
    finMembre: '<b>Congratulations, you have earned your badge!</b> “TyMAL Hunter” is waiting in your Espace Rhum.',
    finVisiteur: '<b>Congratulations, you found all four TyMALs!</b> Create your Espace Rhum to claim your exclusive “TyMAL Hunter” badge: your four finds are waiting for you there.',
    carnetSur: 'My TyMAL hunt', surQuatre: (n) => n + ' <em>of 4</em>', termine: 'Hunt <em>complete</em>',
    carnetVide: '<b>Four TyMALs are hiding on the site.</b> Each find gives the clue to the next, and all four earn a badge in your Espace Rhum.',
    carnetFini: 'You tracked down all four. The <b>TyMAL Hunter</b> badge is yours.',
    carnetCours: (r) => 'The hunt goes on: ' + (r === 1 ? 'one TyMAL still eludes you.' : r + ' TyMALs still elude you.'),
    tournee: 'And the real TyMAL? Follow his tour', fanion: (n, lieu) => n + '/4, ' + lieu,
    trouveA: 'found', aTrouver: 'to find', tymal: 'TyMAL'
  }
};

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lireJSON = (v, d) => { if (!v) return d; try { return JSON.parse(v); } catch (e) { return d; } };
const lireLocal = (k, d) => { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const ecrireLocal = (k, v) => { try { if (v == null) window.localStorage.removeItem(k); else window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {   } };
const nums = (v) => (Array.isArray(v) ? [...new Set(v.map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 4))].sort((a, b) => a - b) : []);
const reduit = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const jeuValide = (j) => !!(j && Array.isArray(j.cachettes) && j.cachettes.length === 4 && j.cachettes.every((c) => c && c.visuel && c.visuel.id));

let E = null;

function brancherChasse(o) {
  if (E) { E.o = o; return E.api; }
  E = { o, jeu: null, jeuFrais: false, attenteJeu: null, membre: null, envoi: null, etat: null, boite: null, bords: null, connexion: null, debut: Date.now() };
  const memo = lireLocal(CLE, {}) || {};
  E.trouves = nums(memo.trouves);
  E.envoyes = nums(memo.envoyes).filter((n) => E.trouves.includes(n));
  lireApercu();
  const cache = lireLocal(CLE_JEU + langue(), null);
  if (cache && jeuValide(cache.v)) { E.jeu = cache.v; E.jeuFrais = Date.now() - (cache.t || 0) < JEU_MS; }
  if (!E.jeuFrais) demanderJeu();
  document.addEventListener('click', surClicHub, true);
  

  ['pointerover', 'focusin', 'touchstart'].forEach((t) => document.addEventListener(t, (e) => {
    const h = e.target && e.target.closest ? e.target.closest(HUB) : null;
    if (h) lienHub(h);
  }, { capture: true, passive: true }));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const h = e.target && e.target.closest ? e.target.closest(HUB) : null;
    if (h && ouvert()) { e.preventDefault(); h.click(); }
  }, true);
  document.addEventListener('er-chasse', () => { if (ouvert()) ouvrir('carnet'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && E.boite) fermerBoite(); });
  let tRedim = null;
  window.addEventListener('resize', () => { clearTimeout(tRedim); tRedim = setTimeout(bordsAccueil, 250); }, { passive: true });
  E.api = { ouvert, trouve, trouves: () => E.trouves.slice(), fusionner, indice: indiceDe, lieu: (n) => T().lieux[n] || '', attraper, carnet: () => ouvrir('carnet'), image, lang: langue };
  window.__rdrChasse = E.api;
  notifier();
  return E.api;
}

 
function attributChasse(nom, val) {
  if (!E || !val) return;
  if (nom === 'chasse') {
    const j = lireJSON(val, null);
    if (!jeuValide(j) || (j.lang && j.lang !== langue())) return;
    E.jeu = j; E.jeuFrais = true;
    if (E.attenteJeu) { E.attenteJeu.forEach(clearTimeout); E.attenteJeu = null; }
    ecrireLocal(CLE_JEU + langue(), { t: Date.now(), v: j });
    notifier();
    demanderEtat();
  } else if (nom === 'chasse-membre') {
    E.membre = val === 'oui';
    if (E.membre) { synchroniser(); demanderEtat(); }
  } else if (nom === 'chasse-retour') {
    const r = lireJSON(val, null);
    if (r && E.etat && r.id === E.etat.id) etatRecu(r); else retour(r);
  }
}

function langue() { return E && E.o && E.o.lang() === 'en' ? 'en' : 'fr'; }
function T() { return TEXTES[langue()]; }
function hote() { const h = E && E.o && E.o.hote(); return h && h.isConnected ? h : null; }
function emettre(type, detail) { const h = hote(); if (h) h.dispatchEvent(new CustomEvent(type, { detail, bubbles: false })); }
function lireApercu() {
  let q = '';
  try { q = new URLSearchParams(window.location.search).get('chasse') || ''; } catch (e) { q = ''; }
  if (q === 'apercu') ecrireLocal(CLE_APERCU, 1);
  if (q === 'fin') ecrireLocal(CLE_APERCU, null);
  E.apercu = lireLocal(CLE_APERCU, null) === 1;
}
function ouvert() { return !!(E && jeuValide(E.jeu) && (E.jeu.ouvert === true || E.apercu)); }

function surAccueil() { return !!(E && E.o.hero() && (typeof E.o.chemin !== 'function' || E.o.chemin() === '/')); }
function trouve(n) { return !!E && E.trouves.includes(Number(n)); }

function suivante(n) {
  const depart = Number(n) || 0;
  for (let k = 1; k <= 4; k++) { const c = ((depart - 1 + k + 4) % 4) + 1; if (!trouve(c)) return c; }
  return null;
}
 
function fusionner(liste) {
  const l = nums(liste);
  const t = nums(E.trouves.concat(l)), env = nums(E.envoyes.concat(l));
  if (t.length === E.trouves.length && env.length === E.envoyes.length) return false;
  E.trouves = t; E.envoyes = env;
  sauver();
  notifier();
  return true;
}
function sauver() { ecrireLocal(CLE, { trouves: E.trouves, envoyes: E.envoyes }); }
function cachette(n) { return (E.jeu && E.jeu.cachettes || []).find((c) => c && c.n === Number(n)) || null; }
function urlMedia(m, l, h) {
  if (!m || !m.id || !/^[\w.~%-]+$/.test(m.id)) return '';
  return 'https://static.wixstatic.com/media/' + m.id + '/v1/fit/w_' + Math.round(l) + ',h_' + Math.round(h || l) + ',q_90,enc_auto/' + m.id;
}
function image(n, quoi, l, h) {
  if (n === 'badge') return urlMedia(E && E.jeu && E.jeu.badge, l, h);
  const c = cachette(n);
  return c ? urlMedia(c[quoi || 'visuel'], l, h) : '';
}

function demanderJeu() {
  if (E.attenteJeu) return;
  const id = 'lire-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
  E.attenteJeu = RELANCES_MS.map((ms) => setTimeout(() => { if (!E.jeuFrais) emettre('chasse-lire', { id, lang: langue() }); }, ms));
}

const HUB = '.gl-tymal, .gl-tymal-p, .gt-ty';
function lienHub(el) {
  if (ouvert()) {
    if (!el.hasAttribute('href')) return;
    el.setAttribute('data-rch-href', el.getAttribute('href'));
    el.removeAttribute('href');
    el.setAttribute('role', 'button');
    if (el.getAttribute('tabindex') !== '-1') el.setAttribute('tabindex', '0');
  } else if (el.hasAttribute('data-rch-href')) {
    el.setAttribute('href', el.getAttribute('data-rch-href'));
    el.removeAttribute('data-rch-href');
    el.removeAttribute('role');
  }
}

function notifier() {
  document.querySelectorAll(HUB).forEach(lienHub);
  const racine = document.documentElement;
   
  const montrer = ouvert() && E.trouves.length > 0 && E.trouves.length < 4;
  if (montrer) { racine.setAttribute('data-rch', String(E.trouves.length)); racine.style.setProperty('--rch-n', '"' + E.trouves.length + '/4"'); }
  else racine.removeAttribute('data-rch');
  bordsAccueil();
  try { window.dispatchEvent(new CustomEvent('rdr-chasse', { detail: { ouvert: ouvert(), trouves: E.trouves.slice() } })); } catch (e) {   }
}

 
function surClicHub(e) {
  const t = e.target && e.target.closest ? e.target.closest(HUB) : null;
  if (!t || !ouvert()) return;
  e.preventDefault();
  e.stopPropagation();
  if (t.classList.contains('gl-tymal') && surAccueil() && !trouve(1)) { attraper(1, t); return; }
  ouvrir('carnet');
}

 
function bordsAccueil() {
  const voulu = !!(E && ouvert() && surAccueil() && !trouve(1) && window.innerWidth <= LARGEUR_BORDS);
  if (!voulu) {
    if (E && E.bords) { clearTimeout(E.bords.t); E.bords.els.forEach((b) => b.remove()); E.bords = null; }
    return;
  }
  if (E.bords) return;
  const pose = image(1, 'pose', 200, 200);
  if (!pose) return;
  const els = ['d', 'g'].map((cote) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'rch-bord rch-bord--' + cote;
    b.setAttribute('aria-label', T().tymal);
    b.innerHTML = '<span class="rch-bord-qui"><img src="' + esc(pose) + '" alt="" draggable="false" decoding="async"></span>';
    b.addEventListener('click', (ev) => {
      if (!b.classList.contains('rch-guette')) { onde(ev.clientX, ev.clientY); return; }
      b.classList.add('rch-attrape');
      attraper(1, b);
    });
    document.body.appendChild(b);
    return b;
  });
  E.bords = { els, k: 0, t: null };
  

  const guetter = () => {
    if (!E.bords) return;
    

    const attente = (E.membre === null && Date.now() - E.debut < 8000) || (E.etat && E.etat.enCours);
     
    const visible = surAccueil() && window.scrollY < window.innerHeight * 0.55 && document.visibilityState !== 'hidden' && !E.boite && !attente;
    if (visible) {
      const b = E.bords.els[E.bords.k++ % 2];
      b.classList.add('rch-guette');
      setTimeout(() => { if (!b.classList.contains('rch-attrape')) b.classList.remove('rch-guette'); }, 1500);
    }
    E.bords.t = setTimeout(guetter, 3400);
  };
  E.bords.t = setTimeout(guetter, 3800);
}
function onde(x, y) {
  const o = document.createElement('span');
  o.className = 'rch-onde';
  o.style.left = (x - 20) + 'px'; o.style.top = (y - 20) + 'px';
  document.body.appendChild(o);
  setTimeout(() => o.remove(), 700);
}

 
function attraper(n, cible) {
  n = Number(n);
  if (!ouvert() || !cachette(n)) return false;
  if (trouve(n)) { ouvrir('carnet'); return true; }
  E.trouves = nums(E.trouves.concat(n));
  sauver();
  if (cible && cible.animate && !reduit()) {
    try { cible.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25) rotate(-8deg)' }, { transform: 'scale(1) rotate(0)' }], { duration: 480, easing: 'cubic-bezier(.2,1.35,.4,1)' }); } catch (e) {   }
  }
  const reste = 4 - E.trouves.length;
  bandeau(T().bandeau(reste), image(n, 'visuel', 80, 100));
  setTimeout(() => ouvrir(reste === 0 ? 'fin' : 'trouve', n), 900);
  notifier();
  synchroniser();
  return true;
}
function bandeau(texte, img) {
  const t = document.createElement('div');
  t.className = 'rch-bandeau';
  t.setAttribute('role', 'status');
  t.innerHTML = (img ? '<img src="' + esc(img) + '" alt="">' : '') + '<span>' + esc(texte) + '</span>';
  document.body.appendChild(t);
  requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('rch-vu')));
  setTimeout(() => { t.classList.remove('rch-vu'); setTimeout(() => t.remove(), 600); }, 3200);
}

 
function synchroniser() {
  if (E.membre !== true || !ouvert() || E.envoi) return;
  if (!E.trouves.some((n) => !E.envoyes.includes(n))) return;
  const id = 'trouve-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
  const trouves = E.trouves.slice();
  E.envoi = { id, minuteurs: RELANCES_MS.map((ms) => setTimeout(() => emettre('chasse-trouve', { id, trouves }), ms)) };
  E.envoi.minuteurs.push(setTimeout(() => { E.envoi = null; }, ENVOI_ABANDON_MS));
}
function retour(r) {
  if (!r || !E.envoi || r.id !== E.envoi.id) return;
  E.envoi.minuteurs.forEach(clearTimeout);
  E.envoi = null;
  if (r.visiteur) { E.membre = false; return; }
  if (!r.ok) return;
   
  E.envoyes = nums(r.trouves);
  E.trouves = nums(E.trouves.concat(r.trouves));
  sauver();
  if (r.nouveau) {
    window.__rdrDeblocagesEnAttente = [BADGE];
    window.dispatchEvent(new CustomEvent('rdr-badges-debloques', { detail: { keys: [BADGE] } }));
  }
  notifier();
  synchroniser();
}

 
function demanderEtat() {
  if (E.membre !== true || !ouvert() || E.trouves.length >= 4 || E.etat) return;
  const der = lireLocal(CLE_ETAT, null);
  if (der && Date.now() - (Number(der.t) || 0) < ETAT_MS) return;
  const id = 'etat-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
  E.etat = { id, enCours: true, minuteurs: RELANCES_MS.map((ms) => setTimeout(() => emettre('chasse-etat', { id }), ms)) };
  E.etat.minuteurs.push(setTimeout(() => { if (E.etat && E.etat.enCours) { E.etat.enCours = false; bordsAccueil(); } }, ENVOI_ABANDON_MS));
}
function etatRecu(r) {
  E.etat.minuteurs.forEach(clearTimeout);
  E.etat.enCours = false;
  if (r.visiteur) { E.membre = false; return; }
  if (!r.ok) return;
  ecrireLocal(CLE_ETAT, { t: Date.now() });
  if (!fusionner(r.trouves)) notifier();
  synchroniser();
}

 
const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const BOUTEILLE = '<svg class="rch-bouteille" viewBox="0 0 40 40" aria-hidden="true"><g transform="rotate(-35 20 20)"><rect x="14" y="4" width="12" height="6" rx="2" fill="#b98b4a"/><path d="M15 10h10v4c4 2 6 6 6 11v9a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3v-9c0-5 2-9 6-11z" fill="#5DBFC0" opacity=".85"/><rect x="13" y="20" width="14" height="10" rx="1.5" fill="#F7F1E1" stroke="#a07a2c" stroke-width="1"/><path d="M16 23h8M16 26h6" stroke="#a07a2c" stroke-width="1.2" stroke-linecap="round"/></g></svg>';
function telephone() { return window.innerWidth <= LARGEUR_BORDS; }
function indiceDe(n) {
  const c = cachette(n);
  if (!c) return '';
  return (telephone() && c.indiceTelephone) ? c.indiceTelephone : c.indice;
}
function carnetHTML(neuf) {
  const t = T();
  return '<div class="rch-carnet">' + [1, 2, 3, 4].map((k) => {
    const pris = trouve(k);
    return '<span class="rch-fanion' + (pris ? ' rch-pris' : '') + (k === neuf ? ' rch-neuf' : '') + '" style="--rch-c:' + COULEURS[k] + '" role="img" aria-label="' + esc(t.fanion(k, t.lieux[k]) + ', ' + (pris ? t.trouveA : t.aTrouver)) + '">' +
      '<img src="' + esc(image(k, 'visuel', 96, 120)) + '" alt="" decoding="async"><span>' + k + '/4</span></span>';
  }).join('') + '</div>';
}
function etincelles(c) {
  let h = '';
  for (let i = 0; i < 12; i++) h += '<i class="rch-etincelle" style="--rch-a:' + (i * 30) + 'deg;--rch-c:' + [c, '#FCF150', '#fff'][i % 3] + ';animation-delay:' + (0.25 + (i % 3) * 0.05) + 's"></i>';
  return h;
}
function bouton(cls, html, attrs) { return '<button type="button" class="rch-btn ' + cls + '"' + (attrs || '') + '>' + html + '</button>'; }
function lienBouton(cls, html, href) { return '<a class="rch-btn ' + cls + '" href="' + esc(href) + '">' + html + '</a>'; }

function ouvrir(type, n) {
  if (!ouvert()) return;
  fermerBoite(true);
  const t = T();
  const membre = E.membre === true;
   
  const espace = E.o.lien('/mon-espace-rhum') + '#chasse-tymal';
  let dansEspace = false;
  try { dansEspace = /\/mon-espace-rhum(\/|$)/.test(window.location.pathname); } catch (e) { dansEspace = false; }
  const dernier = n || (E.trouves.length ? E.trouves[E.trouves.length - 1] : 0);
  const suiv = suivante(dernier);
  const indice = suiv ? '<div class="rch-indice">' + BOUTEILLE + '<small>' + esc(type === 'carnet' && !E.trouves.length ? t.commencer : t.prochain) + '</small><p>' + t.guillemets[0] + esc(indiceDe(suiv)) + t.guillemets[1] + '</p></div>' : '';
  let corps = '';
  if (type === 'trouve') {
    const r = 4 - E.trouves.length;
    corps = '<p class="rch-sur">' + esc(t.lieux[n]) + '</p><h4 class="rch-titre" id="rch-titre">' + t.trouve + '</h4>' +
      '<div class="rch-scene">' + etincelles(COULEURS[n]) + '<img class="rch-pop" src="' + esc(image(n, 'visuel', 340, 420)) + '" alt=""></div>' +
      '<p class="rch-message">' + (E.trouves.length === 1 ? t.premier : t.numero(n, r)) + '</p>' +
      carnetHTML(n) + indice +
      '<div class="rch-actions">' + (membre
        ? bouton('rch-plein', esc(t.continuer), ' data-rch-fermer') + (dansEspace ? '' : lienBouton('rch-ligne', esc(t.voirChasse), espace))
        : bouton('rch-plein', esc(t.creer) + ' <small>' + esc(t.garder) + '</small>', ' data-rch-connexion') + bouton('rch-ligne', esc(t.continuer), ' data-rch-fermer')) + '</div>';
  } else if (type === 'fin') {
    let confettis = '';
    for (let i = 0; i < 28; i++) confettis += '<i class="rch-confetti" style="left:' + (4 + i * 3.4) + '%;background:' + ['#FCF150', '#5DBFC0', '#EFA253', '#56BCF6', '#fff'][i % 5] + ';--rch-dx:' + ((i % 7) - 3) * 18 + 'px;--rch-r:' + (i * 47) + 'deg;animation-delay:' + (i % 6) * 0.08 + 's"></i>';
    corps = '<span class="rch-confettis" aria-hidden="true">' + confettis + '</span><p class="rch-sur">' + esc(t.finSur) + '</p><h4 class="rch-titre" id="rch-titre">' + t.finTitre + '</h4>' +
      '<div class="rch-medaille"><span class="rch-disque"></span><img src="' + esc(image('badge', null, 260, 320)) + '" alt=""><span class="rch-ruban">' + esc(t.ruban) + '</span></div>' +
      '<p class="rch-message rch-message--fin">' + (membre ? t.finMembre : t.finVisiteur) + '</p>' +
      carnetHTML(n) +
      '<div class="rch-actions">' + (membre
        ? (dansEspace ? bouton('rch-plein', esc(t.fermer), ' data-rch-fermer') : lienBouton('rch-plein', esc(t.voirBadge), espace) + bouton('rch-ligne', esc(t.fermer), ' data-rch-fermer'))
        : bouton('rch-plein', esc(t.creer) + ' <small>' + esc(t.recevoir) + '</small>', ' data-rch-connexion') + bouton('rch-ligne', esc(t.plusTard), ' data-rch-fermer')) + '</div>';
  } else {
    const nb = E.trouves.length;
    const fini = nb === 4;
    const pop = fini || !nb ? image('badge', null, 340, 420) : image(dernier, 'visuel', 340, 420);
    corps = '<p class="rch-sur">' + esc(t.carnetSur) + '</p><h4 class="rch-titre" id="rch-titre">' + (fini ? t.termine : t.surQuatre(nb)) + '</h4>' +
      '<div class="rch-scene"><img class="rch-pop" src="' + esc(pop) + '" alt=""></div>' +
      '<p class="rch-message">' + (!nb ? t.carnetVide : fini ? t.carnetFini : esc(t.carnetCours(4 - nb))) + '</p>' +
      carnetHTML() + indice +
      '<div class="rch-actions">' + bouton('rch-plein', esc(fini ? t.fermer : t.continuer), ' data-rch-fermer') + '</div>' +
      (E.o.tournee() ? '<a class="rch-tournee" href="' + esc(E.o.lien(E.o.tournee())) + '">' + esc(t.tournee) + '</a>' : '');
  }
  const voile = document.createElement('div');
  voile.className = 'rch-voile';
  voile.innerHTML = '<div class="rch-boite" role="dialog" aria-modal="true" aria-labelledby="rch-titre"><button type="button" class="rch-fermer" data-rch-fermer aria-label="' + esc(t.fermer) + '">' + X + '</button>' + corps + '</div>';
  voile.addEventListener('click', (e) => {
    if (e.target === voile || (e.target.closest && e.target.closest('[data-rch-fermer]'))) { fermerBoite(); return; }
    if (e.target.closest && e.target.closest('[data-rch-connexion]')) connexion();
  });
  document.body.appendChild(voile);
  E.boite = { voile, focus: document.activeElement };
  requestAnimationFrame(() => requestAnimationFrame(() => voile.classList.add('rch-vu')));
  const f = voile.querySelector('.rch-fermer');
  if (f) f.focus({ preventScroll: true });
}
function fermerBoite(aussitot) {
  if (!E.boite) return;
  const { voile, focus } = E.boite;
  E.boite = null;
  if (aussitot) voile.remove();
  else { voile.classList.remove('rch-vu'); setTimeout(() => voile.remove(), 300); }
  if (focus && focus.focus && document.body.contains(focus)) { try { focus.focus({ preventScroll: true }); } catch (e) {   } }
}

function connexion() {
  const id = 'connexion-' + Date.now();
  const trouves = E.trouves.slice();
  [0, 800].forEach((ms) => setTimeout(() => emettre('chasse-connexion', { id, trouves }), ms));
}

return { brancherChasse, attributChasse };
})();

const __rdr_entete = (function () {
const { creerEnteteD } = __synthese;
const { brancherChasse, attributChasse } = __chasse;

const MEMOIRE = 'rdrEnteteV2:';
const MEMOIRE_MS = 12 * 60 * 60 * 1000;
const INDEX_URL = 'https://cdn.jsdelivr.net/gh/WapitixAgency/rdr-elements@main/recherche/{lang}.json?v={v}';
const INDEX_REPLI = '/_functions/indexRecherche?lang={lang}';

const PROGRAMME_RELANCES_MS = [0, 1500, 3500, 6000];
const PROGRAMME_ABANDON_MS = 10000;
const TEMOIN_PREMIER_MS = 1000;
const TEMOIN_PAS_MS = 2000;
const TEMOIN_ENVOIS = 5;
const NOTIFS_GUET_MS = 15000;
const NOTIFS_EVENEMENTS = ['notify-seen', 'notify-dismiss', 'notify-refresh', 'notify-aller', 'notify-espace'];
const DONNEES = ['reglages', 'menus', 'posts', 'skippers', 'moments'];

const REPLI_MS = 6000;
 
const REPLI_ENTETE = {"fr":{"logo":{"src":"https://static.wixstatic.com/shapes/7bb303_520140cd1a1e4d5faab4c5ab489ab525.svg","alt":"Route du Rhum - Destination Guadeloupe, accueil","lien":"/"},"tymal":{"src":"https://static.wixstatic.com/media/df962b_cf41fe2686eb41ec932e3e5d61f0d24b~mv2.png/v1/fit/w_144,h_144,q_90,enc_auto/tymal-drapeau.png","alt":"Où est TyMAL ?","lien":"/carte-tournee"},"decor":"https://static.wixstatic.com/shapes/7bb303_c1b3d51fab384b809f90afc6ace55017.svg","reseaux":[{"nom":"Instagram","lien":"https://www.instagram.com/route_du_rhum/","icone":"https://static.wixstatic.com/media/11062b_603340b7bcb14e7785c7b65b233cd9f9~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/instagram.png"},{"nom":"TikTok","lien":"https://www.tiktok.com/@routedurhum2026.officiel","icone":"https://static.wixstatic.com/media/11062b_7edd292d29b34c309100535a26dc5033~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/tiktok.png"},{"nom":"YouTube","lien":"https://www.youtube.com/channel/UC0h7XNXNzA8D7RlobIRa-3A","icone":"https://static.wixstatic.com/media/11062b_c67939a99eaf442d95d3f851857ceedf~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/youtube.png"},{"nom":"Facebook","lien":"https://www.facebook.com/routedurhum.officiel/","icone":"https://static.wixstatic.com/media/11062b_f4e3e7f537ff4762a1914aa14e3e36b9~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/facebook.png"},{"nom":"LinkedIn","lien":"https://www.linkedin.com/company/route-du-rhum-destination-guadeloupe/posts/?feedView=all","icone":"https://static.wixstatic.com/media/11062b_7dcffe5daf2944b7be0a46ac6d472634~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/linkedin.png"},{"nom":"WhatsApp","lien":"https://whatsapp.com/channel/0029Vb7OFTzFMqrWW5ygvS3Y","icone":"https://static.wixstatic.com/media/11062b_dc9641e157b2422b9f6a74d9b2b07f84~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/whatsapp.png"}],"liensHaut":[{"libelle":"Boutique officielle","lien":"https://www.armorlux.com/collections/evenements-route-du-rhum-893","horsBarre":true},{"libelle":"Plateforme hospitalités","lien":"https://hospitalites.routedurhum.com/","logo":"https://static.wixstatic.com/shapes/7bb303_520140cd1a1e4d5faab4c5ab489ab525.svg","jusqua":"entete-depart"},{"libelle":"Cartographie","libelleCourt":"Carto","lien":"/cartographie","bouton":"cartographie","des":"entete-depart","ouvre":"ouverture-cartographie","pastille":"https://static.wixstatic.com/media/df962b_15636b14c2244117b3e924669b0f9626~mv2.webp/v1/fill/w_340,h_130,al_c,q_80,enc_auto/carto.webp"},{"libelle":"Classement","lien":"/classement","bouton":"classement","des":"entete-depart","ouvre":"ouverture-classement","sansHeure":true}],"espace":{"libelle":"MON ESPACE RHUM","lien":"/mon-espace-rhum","icone":"https://static.wixstatic.com/media/df962b_9899a4ded6d847fa85b36d59cbc4970d~mv2.png/v1/fit/w_52,h_60,q_90,enc_auto/tymal-espace.png"},"langues":[{"code":"fr","libelle":"FR"},{"code":"en","libelle":"EN"}],"partenaires":[{"alt":"Région Guadeloupe","src":"https://static.wixstatic.com/shapes/7bb303_111278f6c3d04aba8928603603e98dd3.svg","lien":"/nos-partenaires/région-guadeloupe"},{"alt":"Ville de Saint-Malo","src":"https://static.wixstatic.com/shapes/7bb303_19873fa1fb0b4c38b46fba7fc42bd65c.svg","lien":"/nos-partenaires/ville-de-saint-malo"},{"alt":"Région Bretagne","src":"https://static.wixstatic.com/shapes/7bb303_1deca51fd5b24e8caf66f08299c80596.svg","lien":"/nos-partenaires/région-bretagne"}],"boutique":[{"libelle":"La boutique officielle","alt":"Armor-lux","image":"https://static.wixstatic.com/shapes/7bb303_21ae0cc60b7a437aa94c34869c6f7249.svg","lien":"https://www.armorlux.com/collections/evenements-route-du-rhum-893"},{"libelle":"Jouer","libelleTiroir":"Jouer au jeu officiel","alt":"Virtual Regatta","image":"https://static.wixstatic.com/shapes/7bb303_64349a3f1ecc401fa8e35ff86d41fec3.svg","imageAnimee":"https://static.wixstatic.com/media/df962b_406d472ee2f64729ab06b6548881b482~mv2.gif","lien":"https://click.virtualregatta.com/?li=5811","lienTiroir":"https://vroffshore-rdr.onelink.me/VErI/imrxcign"}],"bandeau":{"texte":"*Village* à partir du 20 octobre à Saint-Malo *|* du 5 novembre en Guadeloupe","autres":["*Départ* le {depart}"],"tourneMs":12000,"cible":"2026-11-01T12:02:00Z","fin":{"dureeMs":566860000},"phases":[{"moment":"ouverture-village","des":"2026-10-20T10:00:00Z","texte":"*Village* ouvert à Saint-Malo jusqu'au {depart-date} *|* du 5 novembre en Guadeloupe"},{"moment":"depart","des":"2026-11-01T12:02:00Z","texte":"*Villages* en Guadeloupe du 5 novembre","autres":[]},{"moment":"entete-depart","texte":{"texte":"*Départ* {depart-quand} *|* en direct sur le site","lien":"/suivre-le-depart"},"autres":["*Village* ouvert à Saint-Malo jusqu'au {depart-date}"]},{"moment":"direct-youtube","si":"entete-depart","des":"2026-11-01T11:45:00Z","texte":{"texte":"*En direct* le départ {depart-quand}","lien":"/"},"autres":[]},{"moment":"depart","si":"entete-depart","des":"2026-11-01T12:02:00Z","texte":{"texte":"*En course* suivez la flotte sur la cartographie","lien":"/cartographie"},"autres":[{"texte":"*Classement* les six classes à chaque pointage","lien":"/classement","si":"ouverture-classement"},"*Villages* en Guadeloupe à partir du 5 novembre"]},{"moment":"ouverture-suivre-arrivees","si":"entete-depart","texte":{"texte":"*Arrivées* en Guadeloupe *|* comment les suivre","lien":"/suivre-les-arrivees"},"autres":[{"texte":"*En course* suivez la flotte sur la cartographie","lien":"/cartographie"},{"texte":"*Classement* les six classes à chaque pointage","lien":"/classement","si":"ouverture-classement"},"*Villages* en Guadeloupe jusqu'au 18 novembre"]},{"moment":"fin-course","si":"entete-depart","texte":"*Prochaine édition* en 2030","autres":[]}]},"alpina":{"lien":"https://alpinawatches.com/fr-fr","logo":"https://static.wixstatic.com/media/547c0f_cbdfe343eff64cfbb1c0730dfc2cd96e~mv2.webp/v1/fit/w_180,h_44,q_90,enc_auto/alpina.webp","logoSombre":"https://static.wixstatic.com/shapes/df962b_d14e86b1c01c4c4dba7401e7d15a8d1a.svg","alt":"Alpina Watches"},"textes":{"menu":"Menu","fermer":"Fermer le menu","langue":"Langue","plus":"Plus de pages","principal":"Menu principal","services":"Boutique et hospitalités","reseaux":"Réseaux sociaux","compte":"Compte à rebours jusqu'au départ"}},"en":{"logo":{"src":"https://static.wixstatic.com/shapes/7bb303_520140cd1a1e4d5faab4c5ab489ab525.svg","alt":"Route du Rhum - Destination Guadeloupe, home","lien":"/"},"tymal":{"src":"https://static.wixstatic.com/media/df962b_cf41fe2686eb41ec932e3e5d61f0d24b~mv2.png/v1/fit/w_144,h_144,q_90,enc_auto/tymal-drapeau.png","alt":"Where is TyMAL?","lien":"/carte-tournee"},"decor":"https://static.wixstatic.com/shapes/7bb303_c1b3d51fab384b809f90afc6ace55017.svg","reseaux":[{"nom":"Instagram","lien":"https://www.instagram.com/route_du_rhum/","icone":"https://static.wixstatic.com/media/11062b_603340b7bcb14e7785c7b65b233cd9f9~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/instagram.png"},{"nom":"TikTok","lien":"https://www.tiktok.com/@routedurhum2026.officiel","icone":"https://static.wixstatic.com/media/11062b_7edd292d29b34c309100535a26dc5033~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/tiktok.png"},{"nom":"YouTube","lien":"https://www.youtube.com/channel/UC0h7XNXNzA8D7RlobIRa-3A","icone":"https://static.wixstatic.com/media/11062b_c67939a99eaf442d95d3f851857ceedf~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/youtube.png"},{"nom":"Facebook","lien":"https://www.facebook.com/routedurhum.officiel/","icone":"https://static.wixstatic.com/media/11062b_f4e3e7f537ff4762a1914aa14e3e36b9~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/facebook.png"},{"nom":"LinkedIn","lien":"https://www.linkedin.com/company/route-du-rhum-destination-guadeloupe/posts/?feedView=all","icone":"https://static.wixstatic.com/media/11062b_7dcffe5daf2944b7be0a46ac6d472634~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/linkedin.png"},{"nom":"WhatsApp","lien":"https://whatsapp.com/channel/0029Vb7OFTzFMqrWW5ygvS3Y","icone":"https://static.wixstatic.com/media/11062b_dc9641e157b2422b9f6a74d9b2b07f84~mv2.png/v1/fill/w_36,h_36,al_c,q_90,enc_auto/whatsapp.png"}],"liensHaut":[{"libelle":"Official store","lien":"https://www.armorlux.com/en/collections/en-events-route-du-rhum","horsBarre":true},{"libelle":"Hospitalities platform","lien":"https://hospitalites.routedurhum.com/","logo":"https://static.wixstatic.com/shapes/7bb303_520140cd1a1e4d5faab4c5ab489ab525.svg","jusqua":"entete-depart"},{"libelle":"Race tracker","libelleCourt":"Tracker","lien":"/cartographie","bouton":"cartographie","des":"entete-depart","ouvre":"ouverture-cartographie","pastille":"https://static.wixstatic.com/media/df962b_15636b14c2244117b3e924669b0f9626~mv2.webp/v1/fill/w_340,h_130,al_c,q_80,enc_auto/carto.webp"},{"libelle":"Rankings","lien":"/classement","bouton":"classement","des":"entete-depart","ouvre":"ouverture-classement","sansHeure":true}],"espace":{"libelle":"MY ESPACE RHUM","lien":"/mon-espace-rhum","icone":"https://static.wixstatic.com/media/df962b_9899a4ded6d847fa85b36d59cbc4970d~mv2.png/v1/fit/w_52,h_60,q_90,enc_auto/tymal-espace.png"},"langues":[{"code":"fr","libelle":"FR"},{"code":"en","libelle":"EN"}],"partenaires":[{"alt":"Région Guadeloupe","src":"https://static.wixstatic.com/shapes/7bb303_111278f6c3d04aba8928603603e98dd3.svg","lien":"/nos-partenaires/région-guadeloupe"},{"alt":"Ville de Saint-Malo","src":"https://static.wixstatic.com/shapes/7bb303_19873fa1fb0b4c38b46fba7fc42bd65c.svg","lien":"/nos-partenaires/ville-de-saint-malo"},{"alt":"Région Bretagne","src":"https://static.wixstatic.com/shapes/7bb303_1deca51fd5b24e8caf66f08299c80596.svg","lien":"/nos-partenaires/région-bretagne"}],"boutique":[{"libelle":"The official store","alt":"Armor-lux","image":"https://static.wixstatic.com/shapes/7bb303_21ae0cc60b7a437aa94c34869c6f7249.svg","lien":"https://www.armorlux.com/en/collections/en-events-route-du-rhum"},{"libelle":"Play","libelleTiroir":"Play the official game","alt":"Virtual Regatta","image":"https://static.wixstatic.com/shapes/7bb303_64349a3f1ecc401fa8e35ff86d41fec3.svg","lien":"https://click.virtualregatta.com/?li=5811","lienTiroir":"https://vroffshore-rdr.onelink.me/VErI/imrxcign"}],"bandeau":{"texte":"*Village* from October 20 in Saint-Malo *|* from November 5 in Guadeloupe","autres":["*Race start* on {depart}"],"tourneMs":12000,"cible":"2026-11-01T12:02:00Z","fin":{"dureeMs":566860000},"phases":[{"moment":"ouverture-village","des":"2026-10-20T10:00:00Z","texte":"*Village* open in Saint-Malo until {depart-date} *|* from 5 November in Guadeloupe"},{"moment":"depart","des":"2026-11-01T12:02:00Z","texte":"*Villages* in Guadeloupe from 5 November","autres":[]},{"moment":"entete-depart","texte":{"texte":"*Race start* {depart-quand} *|* live on this site","lien":"/suivre-le-depart"},"autres":["*Village* open in Saint-Malo until {depart-date}"]},{"moment":"direct-youtube","si":"entete-depart","des":"2026-11-01T11:45:00Z","texte":{"texte":"*Live* the race start {depart-quand}","lien":"/"},"autres":[]},{"moment":"depart","si":"entete-depart","des":"2026-11-01T12:02:00Z","texte":{"texte":"*Racing* follow the fleet on the race tracker","lien":"/cartographie"},"autres":[{"texte":"*Rankings* all six classes at every position report","lien":"/classement","si":"ouverture-classement"},"*Villages* in Guadeloupe from 5 November"]},{"moment":"ouverture-suivre-arrivees","si":"entete-depart","texte":{"texte":"*Finishes* in Guadeloupe *|* how to follow them","lien":"/suivre-les-arrivees"},"autres":[{"texte":"*Racing* follow the fleet on the race tracker","lien":"/cartographie"},{"texte":"*Rankings* all six classes at every position report","lien":"/classement","si":"ouverture-classement"},"*Villages* in Guadeloupe until 18 November"]},{"moment":"fin-course","si":"entete-depart","texte":"*Next edition* in 2030","autres":[]}]},"alpina":{"lien":"https://alpinawatches.com/en-gb","logo":"https://static.wixstatic.com/media/547c0f_cbdfe343eff64cfbb1c0730dfc2cd96e~mv2.webp/v1/fit/w_180,h_44,q_90,enc_auto/alpina.webp","logoSombre":"https://static.wixstatic.com/shapes/df962b_d14e86b1c01c4c4dba7401e7d15a8d1a.svg","alt":"Alpina Watches"},"textes":{"menu":"Menu","fermer":"Close the menu","langue":"Language","plus":"More pages","principal":"Main menu","services":"Store and hospitalities","reseaux":"Social media","compte":"Countdown to the start"}}};
 
let repliActif = false;

let reglagesApp = null;

const estObjet = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
function remplacerEnPlace(cible, source) {
  Object.keys(cible).forEach((k) => { if (!(k in source)) delete cible[k]; });
  Object.keys(source).forEach((k) => {
    if (estObjet(cible[k]) && estObjet(source[k])) remplacerEnPlace(cible[k], source[k]);
    else cible[k] = source[k];
  });
}

const lireJSON = (v, repli) => { if (!v) return repli; try { return JSON.parse(v); } catch (e) { return repli; } };
function navigateurCourt() {
  const ua = String(navigator.userAgent || '');
  const mobile = /iPhone|iPad|Android|Mobile/i.test(ua) ? '-mobile' : '';
  if (/Firefox\//.test(ua)) return 'firefox' + mobile;
  if (/Edg\//.test(ua)) return 'edge' + mobile;
  if (/Chrome\/|CriOS\//.test(ua)) return 'chrome' + mobile;
  if (/Safari\//.test(ua)) return 'safari' + mobile;
  return 'autre' + mobile;
}

function cheminCourant(base) {
  let p = '/';
  try { p = decodeURI(window.location.pathname || '/'); } catch (e) { p = window.location.pathname || '/'; }
  const b = String(base || '').replace(/^https?:\/\/[^/]+/i, '');
  if (b && (p === b || p.indexOf(b + '/') === 0)) p = p.slice(b.length);
  p = p.replace(/\/+$/, '') || '/';
  return p.replace(/^\/en(?=\/|$)/, '') || '/';
}

const memAttente = {};
let memPlanifiee = false;
function memLire(lang) {
  let m = null;
  try {
    m = JSON.parse(window.localStorage.getItem(MEMOIRE + lang) || 'null');
    if (!m || typeof m !== 'object' || Date.now() - (m.t || 0) >= MEMOIRE_MS) m = null;
  } catch (e) { m = null; }
  const a = memAttente[lang];
  return a ? Object.assign(m || {}, a) : m;
}
function memEcrire(lang, champ, val) {
  (memAttente[lang] = memAttente[lang] || {})[champ] = val;
  if (memPlanifiee) return;
  memPlanifiee = true;
  Promise.resolve().then(() => {
    memPlanifiee = false;
    Object.keys(memAttente).forEach((l) => {
      const a = memAttente[l];
      delete memAttente[l];
      try {
        const m = memLire(l) || {};
        Object.assign(m, a); m.t = Date.now();
        window.localStorage.setItem(MEMOIRE + l, JSON.stringify(m));
      } catch (e) {   }
    });
  });
}

function accueilIci() {
  try { return !!document.querySelector('rdr-accueil-apercu'); } catch (e) { return false; }
}
function heroIci(el) {
  return el.getAttribute('hero') === 'dessus' || accueilIci();
}
function injecterStyle() {
  if (document.getElementById('rdr-entete-css')) return;
  const s = document.createElement('style');
  s.id = 'rdr-entete-css';
  s.textContent = CSS_ENTETE;
  (document.head || document.documentElement).appendChild(s);
}
function portail() {
  let p = document.getElementById('rdr-entete-portail');
  if (!p) {
    p = document.createElement('div');
    p.id = 'rdr-entete-portail';
    document.body.appendChild(p);
  }
  return p;
}

const brut = { reglages: null, menus: null, posts: null, skippers: null, moments: null, programme: null };

let momentsVus = { brut: undefined, val: null };
function moments() {
  if (brut.moments !== momentsVus.brut) {
    const m = lireJSON(brut.moments, null);
    momentsVus = { brut: brut.moments, val: m && typeof m === 'object' && !Array.isArray(m) ? m : null };
  }
  return momentsVus.val;
}

let app = null, courant = null, lang = /^\/en(\/|$)/.test(location.pathname) ? 'en' : 'fr', base = '', hero = false;
let attenteProgramme = null;

let chasseMoteur = null;
const chasseEnAttente = {};
function lienSite(u) {
  const c = lang === 'en' && !/^\/en(\/|$|\?)/.test(u) ? '/en' + (u === '/' ? '' : u) : u;
  return (base || '') + (base && c === '/' ? '' : c);
}
function demarrerChasse() {
  if (chasseMoteur) return;
  chasseMoteur = brancherChasse({
    hote: () => courant,
    lang: () => lang,
    hero: () => hero,
    chemin: () => cheminCourant(base),
    lien: lienSite,
    tournee: () => { const r = lireJSON(brut.reglages, null); return (r && r.tymal && r.tymal.lien) || ''; }
  });
  Object.keys(chasseEnAttente).forEach((k) => { attributChasse(k, chasseEnAttente[k]); delete chasseEnAttente[k]; });
}

function donnees() {
  const posts = lireJSON(brut.posts, []);
  const menus = lireJSON(brut.menus, {}) || {};
  const sk = lireJSON(brut.skippers, null);
  if (Array.isArray(sk) && sk.length) menus.skippers = Object.assign({}, menus.skippers || {}, { skippers: sk });
  return { posts: Array.isArray(posts) ? posts : [], menus };
}
function autreLangue(code) {
  const alt = document.querySelector('link[rel="alternate"][hreflang^="' + code + '"]') || (code === 'fr' ? document.querySelector('link[rel="alternate"][hreflang="x-default"]') : null);
  if (alt && alt.getAttribute('href')) return alt.getAttribute('href');
  const p = cheminCourant(base);
  const chemin = code === 'en' ? '/en' + (p === '/' ? '' : p) : p;
  return (base || '') + (base && chemin === '/' ? '' : chemin);
}

let rafraichissement = null;
function demanderProgramme() {
  return PROGRAMME_RELANCES_MS.map((ms) => setTimeout(() => {
    if (courant && courant.isConnected) courant.dispatchEvent(new CustomEvent('entete-programme', { detail: { lang }, bubbles: false }));
  }, ms));
}
function programme() {
  const deja = lireJSON(brut.programme, null);
  if (deja && Array.isArray(deja.animations)) return Promise.resolve(deja);
  const m = memLire(lang);
  const memo = m ? lireJSON(m.programme, null) : null;
  if (memo && Array.isArray(memo.animations)) {
    brut.programme = m.programme;
    if (!rafraichissement) rafraichissement = demanderProgramme();
    return Promise.resolve(memo);
  }
  if (attenteProgramme) return attenteProgramme.promesse;
  const a = {};
  a.promesse = new Promise((res, rej) => { a.res = res; a.rej = rej; });
  a.minuteurs = demanderProgramme();
  a.minuteurs.push(setTimeout(() => { attenteProgramme = null; a.rej(new Error('programme non reçu')); }, PROGRAMME_ABANDON_MS));
  attenteProgramme = a;
  return a.promesse;
}
function programmeArrive(val) {
  const avant = brut.programme;
  brut.programme = val;
  const p = lireJSON(val, null);
  if (p && Array.isArray(p.animations)) memEcrire(lang, 'programme', val);
  if (rafraichissement) { rafraichissement.forEach(clearTimeout); rafraichissement = null; }
   
  if (!attenteProgramme && p && Array.isArray(p.animations) && val !== avant && app && app.programmeFrais) { app.programmeFrais(p); return; }
  if (!attenteProgramme || !p || !Array.isArray(p.animations)) return;
  const a = attenteProgramme;
  attenteProgramme = null;
  a.minuteurs.forEach(clearTimeout);
  a.res(p);
}

class RdrEntete extends HTMLElement {
  static get observedAttributes() { return ['lang', 'base', 'hero', 'reglages', 'menus', 'posts', 'skippers', 'moments', 'programme', 'temoin', 'notifications', 'chasse', 'chasse-membre', 'chasse-retour']; }

  attributeChangedCallback(nom, avant, val) {
    if (nom.indexOf('chasse') === 0) {
      if (!val || val === avant) return;
      if (chasseMoteur) attributChasse(nom, val); else chasseEnAttente[nom] = val;
      return;
    }
    if (nom === 'temoin') { if (avant !== val) this._temoin(val); return; }
    if (nom === 'notifications') { if (val && avant !== val) this._remettreNotifications(val); return; }
    if (avant === val || val === null) return;    
    if (nom === 'programme') { programmeArrive(val); return; }
    if (nom === 'lang') { lang = val === 'en' ? 'en' : 'fr'; return; }
    if (nom === 'hero') {
      if (val !== 'dessus') return;
      hero = true;
      

      if (this._racine && courant === this && this._racine.id !== 'rdr-entete-dessus' && accueilIci()) {
        this._racine = this._placer(true);
        if (app) app.attacher(this._racine);
      }
      return;
    }
    if (nom === 'base') { base = val.replace(/\/+$/, ''); return; }
    if (val === brut[nom]) return;
    brut[nom] = val;
    memEcrire(lang, nom, val);
     
    if (nom === 'moments') return;
    if (nom === 'reglages' && repliActif) { this._quitterRepli(val); return; }
    if (!this.isConnected) return;
    if (!app) this._demarrer();
    else if (nom !== 'reglages') app.donnees();
  }

  connectedCallback() {
    courant = this;
    injecterStyle();
    lang = this.getAttribute('lang') === 'en' ? 'en' : (this.getAttribute('lang') ? 'fr' : lang);
    base = (this.getAttribute('base') || base || '').replace(/\/+$/, '');
     
    const m = memLire(lang) || {};
    DONNEES.forEach((k) => {
      const v = this.getAttribute(k);
      if (v) { brut[k] = v; memEcrire(lang, k, v); } else if (!brut[k] && m[k]) brut[k] = m[k];
    });
    const prog = this.getAttribute('programme'); if (prog) programmeArrive(prog);
    hero = heroIci(this);
    this._racine = this._placer(hero);
    this._demarrer();
    this._armerRepli();
    demarrerChasse();
    this._brancherRelaisNotifications();
    const temoin = this.getAttribute('temoin'); if (temoin) this._temoin(temoin);
    const notifs = this.getAttribute('notifications'); if (notifs) this._remettreNotifications(notifs);
  }

  

  _placer(dessus) {
    const html = document.documentElement;
    let racine = null;
    if (dessus) {
      racine = document.getElementById('rdr-entete-dessus');
      if (!racine) {
        racine = document.createElement('div');
        racine.id = 'rdr-entete-dessus';
        racine.className = 'gl gl--dessus';
        document.body.insertBefore(racine, document.body.firstChild);
      }
      const dedans = this.querySelector(':scope > .gl');
      if (dedans) dedans.remove();
      this.classList.add('est-dessus');
      html.setAttribute('data-rdr-entete', 'dessus');
      return racine;
    }
    const dessusAvant = document.getElementById('rdr-entete-dessus');
    if (dessusAvant) dessusAvant.remove();
    if (html.getAttribute('data-rdr-entete') === 'dessus') html.removeAttribute('data-rdr-entete');
    this.classList.remove('est-dessus');
    racine = this.querySelector(':scope > .gl');
    if (!racine) {
      this.innerHTML = '<div class="gl" id="gl-entete"></div>';
      racine = this.firstElementChild;
    }
    return racine;
  }

  disconnectedCallback() {
    this._debrancherRelaisNotifications();
    clearTimeout(this._temoinMinuteur); this._temoinMinuteur = null;
    clearTimeout(this._tRepli); this._tRepli = null;
    if (courant === this) courant = null;
    

  }

  

  _armerRepli() {
    if (app || lireJSON(brut.reglages, null) || this._tRepli) return;
    let depuis = 0;
    try { depuis = performance.now(); } catch (e) { depuis = 0; }
    const ms = depuis < 15000 ? Math.max(500, REPLI_MS - depuis) : REPLI_MS;
    this._tRepli = setTimeout(() => {
      this._tRepli = null;
      if (app || lireJSON(brut.reglages, null) || !this.isConnected || courant !== this) return;
      const r = REPLI_ENTETE[lang] || REPLI_ENTETE.fr;
      if (!r) return;
      repliActif = true;
      this._demarrer(JSON.parse(JSON.stringify(r)));
    }, ms);
  }
  

  _quitterRepli(val) {
    repliActif = false;
    const neuf = lireJSON(val, null);
    if (!app || !reglagesApp || !neuf || JSON.stringify(neuf) === JSON.stringify(reglagesApp)) return;
    remplacerEnPlace(reglagesApp, neuf);
    const ancienne = this._racine;
    if (!ancienne || !ancienne.parentNode) return;
    const neuve = document.createElement('div');
    neuve.className = ancienne.className;
    if (ancienne.id) neuve.id = ancienne.id;
    ancienne.parentNode.replaceChild(neuve, ancienne);
    this._racine = neuve;
    app.attacher(neuve);
  }

  _demarrer(repli) {
    if (!this._racine) return;
    

    if (app) { app.attacher(this._racine); return; }
    const r = repli || lireJSON(brut.reglages, null);
    if (!r) return;
    reglagesApp = r;
    app = creerEnteteD({
      lang, base, hero, reglages: r,
      racine: this._racine,
      portail: portail(),
      chemin: () => cheminCourant(base),
      autreLangue,
      donnees,
      moments,
      programme,
      indexUrl: INDEX_URL,
      indexRepli: INDEX_REPLI
    });
    window.__rdrEntete = app;
  }

  

  _temoin(val) {
    clearTimeout(this._temoinMinuteur); this._temoinMinuteur = null;
    if (val === 'ecrit') { window.__rdrTemoinEcrit = true; return; }
    if (val !== 'membre' || window.__rdrTemoinEcrit) return;
    let envois = 0;
    const envoyer = () => {
      this._temoinMinuteur = null;
      if (!this.isConnected || window.__rdrTemoinEcrit || this.getAttribute('temoin') !== 'membre') return;
      const detail = { octet: 0, transfert: 0, navigateur: navigateurCourt() };
      try {
        const nav = (performance.getEntriesByType('navigation') || [])[0];
        if (nav) { detail.octet = Math.round(nav.responseStart || 0); detail.transfert = nav.transferSize || 0; }
      } catch (e) {   }
      this.dispatchEvent(new CustomEvent('navigation-temoin', { detail, bubbles: false }));
      if (++envois < TEMOIN_ENVOIS) this._temoinMinuteur = setTimeout(envoyer, TEMOIN_PAS_MS);
    };
    this._temoinMinuteur = setTimeout(envoyer, TEMOIN_PREMIER_MS);
  }

  

  _remettreNotifications(json) {
    clearTimeout(this._guetNotifs); this._guetNotifs = null;
    if (json === window.__rdrNotifsRemises) return;
    const module = document.querySelector('rdr-notify');
    if (module) {
      window.__rdrNotifsRemises = json;
      try { module.setAttribute('payload', json); } catch (e) {   }
      return;
    }
    if (!this._guetNotifsDebut) this._guetNotifsDebut = Date.now();
    if (Date.now() - this._guetNotifsDebut > NOTIFS_GUET_MS) return;
    this._guetNotifs = setTimeout(() => this._remettreNotifications(json), 400);
  }
  _brancherRelaisNotifications() {
    if (this._relaisNotifs) return;
    this._relaisNotifs = (e) => {
      if (!e || !e.target || e.target.tagName !== 'RDR-NOTIFY') return;
      this.dispatchEvent(new CustomEvent('rn-' + e.type, { bubbles: false, detail: e.detail || {} }));
    };
    NOTIFS_EVENEMENTS.forEach((t) => document.addEventListener(t, this._relaisNotifs));
  }
  _debrancherRelaisNotifications() {
    if (this._relaisNotifs) { NOTIFS_EVENEMENTS.forEach((t) => document.removeEventListener(t, this._relaisNotifs)); this._relaisNotifs = null; }
    clearTimeout(this._guetNotifs); this._guetNotifs = null;
  }
}

window.customElements.define('rdr-entete', RdrEntete);

return {  };
})();
})();
})();
