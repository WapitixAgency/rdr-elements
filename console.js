/* rdr-elements console | source route-du-rhum 0e7a85b | rdr-console.js */
try{(window.RDR_ELEMENTS=window.RDR_ELEMENTS||{})["console"]="0e7a85b";performance.mark("rdr-elements:console")}catch(e){}
;(function(){
(function () {
  'use strict';

  var STYLE_ID = 'rdrc-styles';

   
  var CLASS_COLORS = {
    'Ultim': '#429991', 'Ocean Fifty': '#72b9f1', 'Class40': '#7e93ef',
    'IMOCA': '#76bcbe', 'Vintage Mono': '#d9c93a', 'Vintage Multi': '#f19f39'
  };

   
  var INSTA_COMPTE = 'route_du_rhum';
  var INSTA_FOLLOWERS_URL = 'https://www.instagram.com/' + INSTA_COMPTE + '/followers/';

  


  var VIEWS = [
    { id: 'audience', label: 'Audience' },
    { id: 'contenu',  label: 'Contenu' },
    { id: 'trafic',   label: 'Trafic' },
    { id: 'profils',  label: 'Profils' },
    { id: 'insta',    label: 'Instagram' },
    { id: 'village',  label: 'Village' },
    { id: 'vainqueurs', label: 'Vainqueurs' },
    { id: 'jeux',     label: 'Jeux concours', groupe: true }
  ];

  



  var JEUX = [
    { id: 'justetemps', nom: 'Le Juste Temps', panneau: '_justeTempsHtml' },
    { id: 'mobilite',   nom: 'Challenge Mobilité', panneau: '_mobiliteHtml' },
    { id: 'photo',      nom: 'Challenge photo', panneau: '_photoHtml' },
    { id: 'roue',       nom: 'Jeu de la roue', panneau: '_roueHtml' }
  ];
  function jeuDe(id) {
    for (var i = 0; i < JEUX.length; i++) if (JEUX[i].id === id) return JEUX[i];
    return null;
  }
  

  var ALIAS_VUES = {
    'le-juste-temps': 'justetemps', 'juste-temps': 'justetemps',
    'challenge-mobilite': 'mobilite', 'concours-photo': 'photo', 'challenge-photo': 'photo', 'jeu-de-la-roue': 'roue'
  };
  function vueCanonique(v, dernierJeu) {
    var x = String(v || '');
    if (Object.prototype.hasOwnProperty.call(ALIAS_VUES, x)) x = ALIAS_VUES[x];
    if (x === 'jeux') x = jeuDe(dernierJeu) ? dernierJeu : JEUX[0].id;
    return x;
  }
  

  var CLE_DERNIER_JEU = 'rdrcDernierJeu';
  function lireDernierJeu() {
    try { var v = window.localStorage.getItem(CLE_DERNIER_JEU); return jeuDe(v) ? v : ''; } catch (e) { return ''; }
  }
  function garderDernierJeu(id) {
    try { window.localStorage.setItem(CLE_DERNIER_JEU, id); } catch (e) {   }
  }
  function survolPossible() {
    try { return window.matchMedia('(hover: hover) and (pointer: fine)').matches; } catch (e) { return false; }
  }

  



  var JT_REPERES_2022 = {
    'Ultim': 6 * 86400 + 19 * 3600 + 47 * 60, 'Ocean Fifty': 10 * 86400 + 21 * 3600 + 35 * 60,
    'IMOCA': 11 * 86400 + 17 * 3600 + 36 * 60, 'Class40': 14 * 86400 + 3 * 3600 + 8 * 60,
    'Vintage Mono': 16 * 86400 + 13 * 3600 + 57 * 60, 'Vintage Multi': 16 * 86400 + 6 * 3600 + 37 * 60
  };

   
  var CANAL_LABELS = {
    organic_search: 'Recherche Google', direct: 'Accès direct', social: 'Réseaux sociaux',
    referral: 'Sites référents', email_marketing: 'E-mailing', paid: 'Publicité', paid_ads: 'Publicité',
    wix_automations: 'Automatisations Wix', ai_platform: 'Assistants IA', inconnu: 'Non identifié'
  };
  var APPAREIL_LABELS = { mobile: 'Mobile', desktop: 'Ordinateur', tablet: 'Tablette', inconnu: 'Inconnu' };
   
  var ROBOT_LABELS = {
    chatgptUtilisateur: 'ChatGPT, pour répondre à une question', perplexityUtilisateur: 'Perplexity, pour répondre à une question',
    openaiRecherche: 'OpenAI, index de recherche', openaiEntrainement: 'OpenAI, entraînement',
    claudeEntrainement: 'Claude, entraînement', perplexityEntrainement: 'Perplexity, entraînement',
    amazonEntrainement: 'Amazon, entraînement', metaEntrainement: 'Meta, entraînement',
    googleEntrainement: 'Google Gemini, entraînement'
  };

   
   
   
   
   
   
  var RDR_LOGO = 'https://static.wixstatic.com/shapes/7bb303_520140cd1a1e4d5faab4c5ab489ab525.svg';

  var CSS = [
    


    'rdr-console{',
    '--navy:#0A1A35;--teal:#00676E;--teal-soft:#E4F0F0;--line:#E1E6EE;--line-2:#EEF2F7;',
    '--ink:#16233A;--ink-2:#45536E;--ink-3:#7B8AA0;--bg:#EEF2F7;',
    '--ok:#1E8E5A;--no:#C0392B;--warn:#B3541E;--amber:#F19F39;--teal-lite:#5DBFC0;',
    "--body:'Montserrat',system-ui,-apple-system,sans-serif;",
    "--display:'Varien',Georgia,serif;",
    




    'display:block;font-family:var(--body);color:var(--ink);font-size:13px;',
    'padding:0 clamp(8px,2vw,24px)}',
    'rdr-console *{box-sizing:border-box}',

    










    '.rdrc-app{background:#fff;border:1px solid #D7DEE9;border-radius:14px;overflow:hidden;',
    'max-width:1180px;margin-inline:auto;',
    'box-shadow:0 1px 2px rgba(10,26,53,.05),0 10px 30px -12px rgba(10,26,53,.22)}',

    

    '.rdrc-bar{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:13px 18px;',
    'background:var(--navy);border-bottom:2px solid var(--amber)}',
    '.rdrc-brand{display:flex;align-items:center;gap:12px;min-width:0;flex:1}',
    


    '.rdrc-logo{flex:0 0 auto;width:52px;height:52px;border-radius:12px 3px 12px 3px;display:block;object-fit:contain}',
    '.rdrc-mark{flex:0 0 auto;width:52px;height:52px;border-radius:12px 3px 12px 3px;background:#12294A;color:var(--amber);',
    'display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;letter-spacing:.04em}',
    '.rdrc-kick{font-size:9px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--teal-lite);margin:0 0 3px}',
    '.rdrc-brand-t{font-family:var(--display);font-style:italic;text-transform:uppercase;font-size:20px;',
    'line-height:1;letter-spacing:.005em;color:#fff;margin:0;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}',
    '.rdrc-brand-sep{color:rgba(255,255,255,.28);font-style:normal}',
    '.rdrc-brand-dest{color:var(--amber)}',
    '.rdrc-bar-r{display:flex;align-items:center;gap:10px;flex:0 0 auto}',
    '.rdrc-stamp{font-size:11px;color:rgba(255,255,255,.55);font-weight:600}',
    

    '.rdrc-stamp.is-perime{display:inline-flex;align-items:center;gap:6px;color:#FFCF6B;font-weight:700}',
    '.rdrc-stamp.is-perime svg{width:14px;height:14px;flex:0 0 auto}',

     
    '.rdrc-alerte{display:flex;align-items:flex-start;gap:11px;margin:0 0 14px;padding:12px 15px;',
    'background:#FFF6E6;border:1px solid #F0D398;border-radius:10px;font-size:12px;line-height:1.55;color:var(--ink-2)}',
    '.rdrc-alerte b{color:var(--navy);display:block}',
    '.rdrc-alerte b:not(:first-child){display:inline}',
    '.rdrc-alerte-ic{flex:0 0 auto;color:var(--warn)}',
    '.rdrc-alerte-ic svg{width:17px;height:17px;display:block}',
    '.rdrc-alerte.is-depasse{background:#FCEDEB;border-color:#F2C4BE}',
    '.rdrc-alerte.is-depasse .rdrc-alerte-ic{color:var(--no)}',
     
    '.rdrc-refresh{border:1px solid rgba(255,255,255,.22);background:transparent;color:rgba(255,255,255,.88);',
    'font:inherit;font-size:12px;font-weight:700;padding:7px 13px;border-radius:9px;cursor:pointer}',
    '.rdrc-refresh:hover{background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.4)}',
    '.rdrc-refresh:disabled{opacity:.4;cursor:default}',
    '.rdrc-refresh:focus-visible,.rdrc-export:focus-visible{outline:2px solid var(--amber);outline-offset:2px}',

    







    '.rdrc-nav{display:flex;gap:2px;padding:0 10px;border-bottom:1px solid var(--line);background:var(--bg);',
    'overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none}',
    '.rdrc-nav::-webkit-scrollbar{display:none}',
    '.rdrc-tab{position:relative;border:0;background:none;font:inherit;font-size:12.5px;font-weight:700;color:var(--ink-3);',
    'padding:11px 14px 10px;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:7px;',
    'border-bottom:2px solid transparent;margin-bottom:-1px}',
    '.rdrc-tab:hover{color:var(--navy)}',
    '.rdrc-tab[aria-selected="true"]{color:var(--navy);border-bottom-color:var(--teal)}',
    '.rdrc-tab[disabled]{opacity:.45;cursor:default}',
    '.rdrc-tab:focus-visible{outline:2px solid var(--teal);outline-offset:-2px}',
    '.rdrc-badge{font-size:10px;font-weight:800;line-height:1;padding:3px 6px;border-radius:999px;background:var(--no);color:#fff}',
    '.rdrc-badge[data-zero="1"]{background:var(--line);color:var(--ink-3)}',

    




    '.rdrc-navwrap{position:relative}',
    '.rdrc-caret{width:12px;height:12px;flex:0 0 auto;transition:transform .15s ease}',
    '.rdrc-tab[aria-expanded="true"] .rdrc-caret{transform:rotate(180deg)}',
    '.rdrc-tab[aria-expanded="true"]{color:var(--navy)}',
    '.rdrc-menu{position:absolute;top:calc(100% - 3px);left:0;z-index:30;min-width:260px;padding:6px;display:grid;gap:2px;',
    'background:#fff;border:1px solid #D7DEE9;border-radius:12px 3px 12px 3px;box-shadow:0 16px 36px -14px rgba(10,26,53,.4)}',
    '.rdrc-menu[hidden]{display:none}',
    '.rdrc-menu-k{margin:4px 10px 6px;font-size:9.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3)}',
    '.rdrc-menu-i{appearance:none;-webkit-appearance:none;border:0;background:none;font:inherit;font-size:13px;font-weight:700;color:var(--ink-2);',
    'text-align:left;cursor:pointer;padding:10px 12px;border-radius:8px 2px 8px 2px;display:flex;align-items:center;justify-content:space-between;gap:14px}',
    '.rdrc-menu-i:hover{background:var(--bg);color:var(--navy)}',
    '.rdrc-menu-i:focus-visible{outline:2px solid var(--teal);outline-offset:-2px;background:var(--bg);color:var(--navy)}',
    '.rdrc-menu-i[aria-current="true"]{background:var(--teal-soft);color:var(--navy)}',
    '.rdrc-menu-i small{font-size:10px;font-weight:700;color:var(--ink-3);white-space:nowrap}',
    '.rdrc-jeu-tete{display:flex;align-items:flex-end;justify-content:space-between;gap:12px 18px;flex-wrap:wrap;margin:0 0 16px}',
    '.rdrc-jeu-k{margin:0 0 4px;font-size:9.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--teal)}',
    '.rdrc-jeu-t{margin:0;font-family:var(--display);font-style:italic;font-weight:400;text-transform:uppercase;font-size:24px;line-height:1.05;color:var(--navy)}',
    '.rdrc-jeu-tete .rdrc-sub{margin:0}',

    

    '.rdrc-body{padding:18px;background:var(--bg)}',
    '.rdrc-state{padding:44px 18px;text-align:center;color:var(--ink-3);font-size:13px}',
    '.rdrc-state b{display:block;color:var(--navy);font-size:15px;margin-bottom:5px}',
    '.rdrc-err{padding:14px 16px;color:var(--no);font-size:13px;font-weight:600;background:#FCEDEB;',
    'border:1px solid #F2C4BE;border-radius:10px}',

     
    '.rdrc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}',
    '.rdrc-card{background:#fff;border:1px solid #DCE3ED;border-radius:12px;padding:14px 15px 15px;min-width:0;',
    'box-shadow:0 1px 2px rgba(10,26,53,.05)}',
    '.rdrc-card--wide{grid-column:1 / -1}',
    '.rdrc-card-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 0 12px}',
    '.rdrc-card-t{font-size:12.5px;font-weight:800;color:var(--navy);margin:0}',
    '.rdrc-card-s{font-size:10.5px;color:var(--ink-3);font-weight:600;text-align:right}',

     
    



    '.rdrc-kpis{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-bottom:16px}',
    '.rdrc-kpi{position:relative;overflow:hidden;border:1px solid #DCE3ED;border-radius:12px 3px 12px 3px;',
    'padding:13px 14px 12px;min-width:0;background:#fff;box-shadow:0 1px 2px rgba(10,26,53,.05)}',
    '.rdrc-kpi::before{content:"";position:absolute;inset:0 0 auto 0;height:3px;background:var(--teal);opacity:.55}',
    '.rdrc-kpi-l{font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3);margin:0 0 7px}',
    '.rdrc-kpi-line{display:flex;align-items:baseline;gap:3px}',
    '.rdrc-kpi-v{font-size:27px;font-weight:800;color:var(--navy);line-height:1;font-variant-numeric:tabular-nums;letter-spacing:-.02em}',
    '.rdrc-kpi-u{font-size:12px;font-weight:700;color:var(--ink-3)}',
    '.rdrc-kpi-sub{font-size:10.5px;color:var(--ink-3);font-weight:600;margin-top:6px;line-height:1.4}',
    '.rdrc-kpi-sub b{color:var(--teal)}',
    '.rdrc-kpi--lead{background:var(--navy);border-color:var(--navy)}',
    '.rdrc-kpi--lead::before{background:#FCF150;opacity:1}',
    '.rdrc-kpi--lead .rdrc-kpi-l{color:rgba(255,255,255,.62)}',
    '.rdrc-kpi--lead .rdrc-kpi-v{color:#fff}',
    '.rdrc-kpi--lead .rdrc-kpi-u{color:rgba(255,255,255,.55)}',
    '.rdrc-kpi--lead .rdrc-kpi-sub{color:rgba(255,255,255,.7)}',
    '.rdrc-kpi--lead .rdrc-kpi-sub b{color:#FCF150}',
    '.rdrc-kpi--alert::before{background:var(--no);opacity:1}',
    '.rdrc-kpi--alert .rdrc-kpi-v{color:var(--no)}',

     
    '.rdrc-hb{display:flex;flex-direction:column;gap:1px}',
    '.rdrc-hb-row{display:grid;grid-template-columns:minmax(78px,auto) 1fr auto;align-items:center;gap:10px;',
    'padding:5px 7px;border-radius:7px 2px 7px 2px}',
    '.rdrc-hb-row:nth-child(odd){background:var(--bg)}',
    '.rdrc-hb-row.is-lead{background:var(--teal-soft)}',
    '.rdrc-hb-row.is-lead .rdrc-hb-l,.rdrc-hb-row.is-lead .rdrc-hb-v{color:var(--navy);font-weight:800}',
    '.rdrc-hb-l{font-size:11.5px;font-weight:700;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.rdrc-hb-t{height:8px;border-radius:4px;background:rgba(10,26,53,.07);overflow:hidden;min-width:0}',
    '.rdrc-hb-f{height:100%;border-radius:4px;background:var(--teal);display:block}',
    '.rdrc-hb-v{font-size:11.5px;font-weight:800;color:var(--navy);font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.rdrc-hb-v i{font-style:normal;font-weight:600;color:var(--ink-3);margin-left:5px}',
    '.rdrc-hb-row.is-zero .rdrc-hb-l,.rdrc-hb-row.is-zero .rdrc-hb-v{color:var(--ink-3);font-weight:600}',

     
    '.rdrc-chart{width:100%;height:auto;display:block;overflow:visible}',
    '.rdrc-chart .grid{stroke:rgba(10,26,53,.09);stroke-width:1}',
    '.rdrc-chart .axis{font-size:8px;font-weight:700;fill:var(--ink-3);font-family:var(--body)}',
    '.rdrc-chart .bar{fill:var(--teal)}',
    '.rdrc-chart .bar-peak{fill:var(--navy)}',
    '.rdrc-chart .bar-empty{fill:rgba(10,26,53,.08)}',
    '.rdrc-chart .lbl{font-size:8.5px;font-weight:700;fill:var(--ink-3);font-family:var(--body)}',
    '.rdrc-chart .lbl-last{fill:var(--navy);font-weight:800}',
    '.rdrc-chart .val{font-size:9px;font-weight:800;fill:var(--ink-2);font-family:var(--body)}',
    '.rdrc-chart .val-peak{fill:var(--navy)}',
    '.rdrc-chart .area{fill:url(#rdrcArea)}',
    '.rdrc-chart .line{fill:none;stroke:var(--teal);stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}',
    '.rdrc-chart .dot{fill:var(--teal)}',
    '.rdrc-chart .dot-ghost{fill:transparent}',
    '.rdrc-chart .dot-last{fill:var(--navy);stroke:#fff;stroke-width:2.4}',

    


    '.rdrc-seg-row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin:0 0 14px}',
    '.rdrc-seg{display:inline-flex;gap:2px;padding:3px;background:rgba(10,26,53,.07);border-radius:999px}',
    '.rdrc-seg button{appearance:none;-webkit-appearance:none;border:0;background:transparent;font:700 12.5px/1 var(--body);' +
      'color:var(--ink-2);padding:9px 15px;border-radius:999px;cursor:pointer;letter-spacing:.02em;transition:background .15s,color .15s}',
    '.rdrc-seg button:hover:not([aria-pressed="true"]){background:rgba(255,255,255,.7);color:var(--navy)}',
    '.rdrc-seg button[aria-pressed="true"]{background:var(--navy);color:#fff;box-shadow:0 3px 8px -3px rgba(10,26,53,.55)}',
    '.rdrc-seg button:focus-visible{outline:2px solid var(--teal);outline-offset:2px}',
    '.rdrc-seg-note{font:600 12px/1.45 var(--body);color:var(--ink-3);margin:0;max-width:46ch}',

    


    '.rdrc-tell{background:var(--navy);border-radius:16px;padding:20px 22px;margin:0 0 14px}',
    '.rdrc-tell-h{display:flex;align-items:center;gap:9px;margin:0 0 13px}',
    '.rdrc-tell-h svg{width:17px;height:17px;flex:none;color:#E0A83B}',
    '.rdrc-tell-h span{font:800 11px/1 var(--body);letter-spacing:.15em;text-transform:uppercase;color:#E0A83B}',
    '.rdrc-tell ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}',
    '.rdrc-tell li{font:500 14.5px/1.55 var(--body);color:rgba(255,255,255,.9);padding-left:19px;position:relative}',
    '.rdrc-tell li::before{content:"";position:absolute;left:0;top:.62em;width:7px;height:7px;border-radius:50%;background:#E0A83B}',
    '.rdrc-tell b{font-weight:800;color:#fff}',

     
    '.rdrc-card-ic{flex:0 0 auto;width:26px;height:26px;border-radius:8px 3px 8px 3px;background:var(--navy);',
    'color:#FCF150;display:grid;place-items:center}',
    '.rdrc-card-ic svg{width:14px;height:14px}',

     
    '.rdrc-sub{display:inline-flex;gap:4px;padding:4px;margin-bottom:16px;background:#E3E9F1;',
    'border:1px solid var(--line);border-radius:10px}',
    '.rdrc-subtab{border:0;background:none;font:inherit;font-size:12px;font-weight:700;color:var(--ink-3);',
    'padding:7px 13px;border-radius:8px;cursor:pointer;display:inline-flex;align-items:center;gap:7px}',
    '.rdrc-subtab:hover{color:var(--navy)}',
    '.rdrc-subtab[aria-selected="true"]{background:var(--navy);color:#fff;box-shadow:0 2px 6px rgba(10,26,53,.28)}',
    '.rdrc-subtab:focus-visible{outline:2px solid var(--teal);outline-offset:-2px}',
    '.rdrc-subn{font-size:10px;font-weight:800;line-height:1;padding:3px 6px;border-radius:999px;',
    'background:rgba(10,26,53,.08);color:var(--ink-2)}',
    '.rdrc-subtab[aria-selected="true"] .rdrc-subn{background:rgba(255,255,255,.22);color:#fff}',
    '.rdrc-tick{flex:0 0 auto;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;',
    'background:rgba(30,142,90,.12);color:var(--ok)}',
    '.rdrc-tick svg{width:12px;height:12px}',

     
    '.rdrc-export{display:inline-flex;align-items:center;gap:7px;border:1px solid rgba(255,255,255,.22);background:transparent;',
    'color:rgba(255,255,255,.88);font:inherit;font-size:12px;font-weight:700;padding:7px 13px;border-radius:9px;cursor:pointer}',
    '.rdrc-export:hover{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.4);color:#fff}',
    '.rdrc-export svg{width:14px;height:14px}',
    '.rdrc-export:disabled{opacity:.35;cursor:default}',
    '.rdrc-export:disabled:hover{background:transparent;border-color:rgba(255,255,255,.22);color:rgba(255,255,255,.88)}',

     
    '.rdrc-ring{display:flex;align-items:center;gap:14px}',
    '.rdrc-ring svg{flex:0 0 auto}',
    '.rdrc-ring-bg{fill:none;stroke:rgba(10,26,53,.09);stroke-width:9}',
    '.rdrc-ring-fg{fill:none;stroke:var(--teal);stroke-width:9;stroke-linecap:round;transform:rotate(-90deg);transform-origin:50% 50%}',
    '.rdrc-ring-n{font-size:19px;font-weight:800;fill:var(--navy);font-family:var(--body);font-variant-numeric:tabular-nums}',
    '.rdrc-ring-t{font-size:12px;color:var(--ink-2);line-height:1.45;font-weight:600}',

     
    '.rdrc-split{display:flex;height:26px;border-radius:7px;overflow:hidden;background:var(--line-2)}',
    '.rdrc-split span{display:flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:800;color:#fff}',
    '.rdrc-split-lg{display:flex;justify-content:space-between;margin-top:8px;font-size:11px;font-weight:700;color:var(--ink-2)}',
    '.rdrc-split-lg i{font-style:normal;display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:5px}',

     
    'font-size:12.5px;line-height:1.55;color:var(--ink-2)}',
    'font-size:12px;font-weight:700;padding:8px 14px;border-radius:9px;cursor:pointer}',

    

    '.rdrc-funnel{display:flex;align-items:center;gap:14px;flex-wrap:wrap;',
    'padding:14px 16px;background:var(--teal-soft);border-radius:10px 3px 10px 3px}',
    '.rdrc-funnel-step{display:flex;flex-direction:column;gap:2px;min-width:0}',
    '.rdrc-funnel-step b{font-size:26px;font-weight:800;color:var(--navy);line-height:1;font-variant-numeric:tabular-nums}',
    '.rdrc-funnel-step span{font-size:11px;font-weight:600;color:var(--ink-2)}',
    '.rdrc-funnel-step.is-end b{color:var(--teal)}',
    '.rdrc-funnel-arrow{flex:0 0 auto;color:var(--ink-3)}',
    '.rdrc-funnel-arrow svg{width:18px;height:18px;display:block}',
    '.rdrc-funnel-rate{margin-left:auto;flex:0 0 auto;font-size:13px;font-weight:800;color:#fff;',
    'background:var(--teal);padding:6px 12px;border-radius:999px;font-variant-numeric:tabular-nums}',

     
    '.rdrc-flow{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:1px}',
    '.rdrc-flow li{display:flex;align-items:center;gap:9px;padding:7px 9px;border-radius:7px 2px 7px 2px;',
    'font-size:12px;font-weight:700;color:var(--ink-2)}',
    '.rdrc-flow li:nth-child(odd){background:var(--bg)}',
    '.rdrc-flow li svg{width:14px;height:14px;flex:0 0 auto;color:var(--ink-3)}',
    '.rdrc-flow li span:last-of-type{color:var(--teal);font-weight:800}',
    '.rdrc-flow li b{margin-left:auto;color:var(--navy);font-weight:800;font-variant-numeric:tabular-nums}',

     
    

    '.rdrc-arts{display:flex;flex-direction:column;gap:1px}',
    '.rdrc-art{display:grid;grid-template-columns:26px minmax(0,1fr) 62px 62px 52px;align-items:center;gap:10px;',
    'padding:7px 8px;border-radius:7px 2px 7px 2px;font-size:12px}',
    '.rdrc-art:nth-child(odd){background:var(--bg)}',
    '.rdrc-art.is-lead{background:var(--teal-soft)}',
    '.rdrc-art-r{font-size:11px;font-weight:800;color:var(--ink-3);text-align:center}',
    '.rdrc-art.is-lead .rdrc-art-r{color:var(--teal)}',
    '.rdrc-art-t{font-weight:700;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.rdrc-art.is-lead .rdrc-art-t{color:var(--navy);font-weight:800}',
    



    '.rdrc-art--libre{align-items:start;padding-top:12px;padding-bottom:12px}',
    '.rdrc-art--libre .rdrc-art-t{white-space:normal;overflow:visible;text-overflow:clip;line-height:1.5}',
    '.rdrc-art--libre .rdrc-art-s{align-self:start}',
    '.rdrc-art-v,.rdrc-art-l,.rdrc-art-s{text-align:right;font-weight:800;color:var(--navy);',
    'font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.rdrc-art-l,.rdrc-art-s{color:var(--ink-2);font-weight:700}',
    '.rdrc-art i{display:block;font-style:normal;font-size:9px;font-weight:600;color:var(--ink-3);',
    'text-transform:uppercase;letter-spacing:.06em;margin-top:1px}',
    '@media(max-width:640px){.rdrc-art{grid-template-columns:22px minmax(0,1fr) 54px}',
    '.rdrc-art-l,.rdrc-art-s{display:none}}',

     
    '.rdrc-note-act{display:block;margin-top:11px}',
    '.rdrc-goto{border:1px solid var(--line);background:#fff;color:var(--navy);font:inherit;',
    'font-size:12px;font-weight:700;padding:8px 14px;border-radius:9px;cursor:pointer}',
    '.rdrc-goto:hover{background:var(--navy);border-color:var(--navy);color:#fff}',
    '.rdrc-goto:disabled{opacity:.5;cursor:default}',
    '.rdrc-goto:focus-visible{outline:2px solid var(--teal);outline-offset:2px}',

    '.rdrc-note{margin:14px 0 0;padding:11px 13px;background:#fff;border:1px solid #DCE3ED;',
    'border-radius:10px;font-size:11.5px;line-height:1.5;color:var(--ink-2)}',
    '.rdrc-note b{color:var(--navy)}',

     
    '.rdrc-help{margin:0 0 12px;font-size:11.5px;line-height:1.5;color:var(--ink-3)}',

     
    '.rdrc-methode{margin:0 0 14px;padding:13px 15px;background:#fff;border:1px solid #DCE3ED;',
    'border-left:3px solid var(--teal);border-radius:10px}',
    '.rdrc-methode-t{margin:0 0 8px;font-size:11px;font-weight:800;letter-spacing:.1em;',
    'text-transform:uppercase;color:var(--teal)}',
    '.rdrc-methode-l{margin:0;padding-left:18px;font-size:12px;line-height:1.7;color:var(--ink-2)}',
    '.rdrc-methode-l b{color:var(--navy)}',
    '.rdrc-methode-l a{color:var(--navy);font-weight:700}',
    '.rdrc-methode-l a svg{width:11px;height:11px;margin-left:3px;vertical-align:-1px}',
    '.rdrc-methode-n{margin:10px 0 0;font-size:11px;line-height:1.5;color:var(--ink-3)}',

     
    '.rdrc-pseudo-line{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.rdrc-copy{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--line);background:#fff;',
    'color:var(--ink-3);font:inherit;font-size:10.5px;font-weight:700;padding:4px 9px;border-radius:999px;cursor:pointer}',
    '.rdrc-copy svg{width:12px;height:12px}',
    '.rdrc-copy:hover{color:var(--navy);border-color:var(--ink-3)}',
    '.rdrc-copy:focus-visible{outline:2px solid var(--teal);outline-offset:2px}',
    '.rdrc-copy.is-done{color:var(--ok);border-color:rgba(30,142,90,.45);background:rgba(30,142,90,.08)}',
    '.rdrc-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}',
    '.rdrc-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 16px;background:#fff;' + 'border:1px solid #DCE3ED;border-radius:12px 3px 12px 3px;box-shadow:0 1px 2px rgba(10,26,53,.05);' + 'transition:box-shadow .16s ease,border-color .16s ease}',
    '.rdrc-row:hover{border-color:#C3CFDF;box-shadow:0 3px 10px rgba(10,26,53,.09)}',
    '.rdrc-who{flex:1 1 210px;min-width:0}',
    '.rdrc-pseudo{display:inline-flex;align-items:center;gap:7px;font-size:14px;font-weight:800;color:var(--navy);',
    'text-decoration:none;word-break:break-all}',
    '.rdrc-pseudo:hover{color:var(--teal);text-decoration:underline}',
    '.rdrc-pseudo svg{width:12px;height:12px;flex:0 0 auto;opacity:.6}',
    '.rdrc-meta{font-size:11px;color:var(--ink-3);font-weight:600;margin-top:3px}',
    '.rdrc-warn{color:var(--warn)}',
    '.rdrc-acts{flex:0 0 auto;display:flex;gap:8px}',
    '.rdrc-btn{border:1px solid var(--line);background:#fff;font:inherit;font-size:12px;font-weight:800;',
    'padding:8px 14px;border-radius:9px;cursor:pointer}',
    '.rdrc-ok{border-color:var(--ok);color:var(--ok)}.rdrc-ok:hover{background:var(--ok);color:#fff}',
    '.rdrc-no{border-color:var(--no);color:var(--no)}.rdrc-no:hover{background:var(--no);color:#fff}',
    '.rdrc-btn:disabled{opacity:.45;cursor:default}',
    '.rdrc-btn:disabled:hover{background:#fff;color:inherit}',

    






    '.rdrc-toast{display:flex;align-items:flex-start;gap:10px;margin:0;padding:11px 15px;',
    'border-bottom:1px solid var(--line);font-size:12.5px;line-height:1.5;font-weight:600;',
    'background:#E8F5EE;color:#14603D}',
    '.rdrc-toast.is-err{background:#FCEDEB;color:#8E2B20}',
    '.rdrc-toast-ic{flex:0 0 auto;margin-top:1px}',
    '.rdrc-toast-ic svg{width:16px;height:16px;display:block}',
    '.rdrc-toast-x{margin-left:auto;flex:0 0 auto;border:0;background:none;font:inherit;font-size:15px;',
    'line-height:1;color:inherit;opacity:.55;cursor:pointer;padding:2px 3px}',
    '.rdrc-toast-x:hover{opacity:1}',
    '.rdrc-toast-x:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:4px}',

    '@media(max-width:900px){.rdrc-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}',
    '.rdrc-grid{grid-template-columns:minmax(0,1fr)}}',
     
    '.rdrc-jours{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}',
    '.rdrc-jour{appearance:none;border:1px solid var(--line);background:#fff;border-radius:10px;padding:7px 9px;min-width:64px;',
    'font:700 11.5px/1.2 var(--body);color:var(--ink-2);cursor:pointer;text-align:center;display:grid;gap:3px}',
    '.rdrc-jour small{font:600 10px/1 var(--body);color:var(--ink-3)}',
    '.rdrc-jour[aria-pressed="true"]{background:var(--navy);border-color:var(--navy);color:#fff}',
    '.rdrc-jour[aria-pressed="true"] small{color:rgba(255,255,255,.7)}',
    '.rdrc-jour[data-tire="1"]{border-color:var(--ok)}',
    '.rdrc-jour[data-tire="1"] small{color:var(--ok)}',
    '.rdrc-jour[aria-pressed="true"][data-tire="1"] small{color:#8CE0B5}',
    '.rdrc-mob{display:grid;grid-template-columns:42px minmax(0,1.4fr) minmax(0,1fr) 96px auto;align-items:center;gap:10px;',
    'padding:9px 10px;border:1px solid var(--line-2);border-radius:10px;background:#fff;margin:0 0 6px;font-size:12.5px}',
    '.rdrc-mob-id{font:800 10px/1.2 var(--body);color:var(--ink-3);letter-spacing:.04em}',
    '.rdrc-mob-nom{font-weight:700;color:var(--ink)}.rdrc-mob-nom small{display:block;font-weight:500;color:var(--ink-3);font-size:11px;margin-top:2px}',
    '.rdrc-mob-mode{color:var(--ink-2)}.rdrc-mob-mode a{color:var(--teal);font-weight:700;text-decoration:underline;text-underline-offset:2px;display:block;font-size:11.5px;margin-top:2px}',
    '.rdrc-mob-st{font:800 10px/1 var(--body);letter-spacing:.06em;text-transform:uppercase;padding:6px 8px;border-radius:999px;text-align:center;white-space:nowrap}',
    '.rdrc-mob-st[data-s="À vérifier"]{background:#FFF1DA;color:var(--warn)}',
    '.rdrc-mob-st[data-s="Validé"]{background:#E1F5EA;color:var(--ok)}',
    '.rdrc-mob-st[data-s="Refusé"]{background:#FBE3E0;color:var(--no)}',
    '.rdrc-mob-st[data-s="Exclue"]{background:#EEF2F7;color:var(--ink-3)}',
    '.rdrc-mob-acts{display:flex;gap:6px;justify-content:flex-end}.rdrc-mob-acts .rdrc-btn{padding:6px 10px;font-size:11px}',
     
    '.rdrc-vq{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px;margin-top:14px}',
    '.rdrc-vq-carte--grand{grid-column:1/-1;border-color:#E8C935;box-shadow:inset 0 3px 0 #FCF150}',
    '.rdrc-vq-ok{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:6px 0 2px;font-size:15px}',
    '.rdrc-vq-bat{font-size:12px;font-weight:600;color:#5B6B82}',
    '.rdrc-vq-pastille{padding:3px 8px;border-radius:999px;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}',
    '.rdrc-vq-pastille[data-s="valide"]{background:#DDF3E4;color:#17663A}.rdrc-vq-pastille[data-s="propose"]{background:#FFF4CC;color:#7A5A00}',
    '.rdrc-vq-meta{margin:0;font-size:12px;color:#5B6B82}.rdrc-vq-attente{margin:6px 0 0;font-size:13px;color:#5B6B82}',
    '.rdrc-vq-ecart{margin:8px 0 0;padding:8px 10px;border-radius:8px;background:#FFF1E6;color:#8A3B00;font-size:12px;font-weight:600}',
    '.rdrc-vq-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.rdrc-vq-acts .rdrc-btn.rdrc-go{border-color:var(--navy);background:var(--navy);color:#fff}',
    '.rdrc-vq-choix{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px;margin-top:12px;padding-top:12px;border-top:1px dashed #DCE3ED}',
    '.rdrc-vq-choix label{display:flex;flex-direction:column;gap:4px;flex:1 1 220px;font-size:12px;color:#5B6B82}.rdrc-vq-choix select{width:100%}',
    '.rdrc-vq-intro{margin-top:0}',
    '.rdrc-vq-sel{display:block;width:100%;height:40px;padding:0 10px;border:1px solid #C9D3E1;border-radius:8px;background:#fff;color:#16263F;font:inherit;font-size:13px}',
    '.rdrc-mob[data-gagnant="1"]{border-color:var(--amber);background:#FFFBEE}',
    '.rdrc-mob-trophee{color:var(--amber);font-weight:800;font-size:11px}',
    '.rdrc-tirage{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:14px;border:1px solid var(--line);border-radius:12px;background:#fff}',
    '.rdrc-tirage-t{flex:1 1 220px;font-size:13px;color:var(--ink-2)}.rdrc-tirage-t b{color:var(--ink)}',
    '.rdrc-tirage .rdrc-btn.rdrc-go{border-color:var(--navy);background:var(--navy);color:#fff}',
    '.rdrc-tirage .rdrc-btn.rdrc-go:hover{background:#12294A}',
    '.rdrc-gagnant{padding:14px;border-radius:12px;background:#FFFBEE;border:1px solid var(--amber)}',
    '.rdrc-gagnant b{font-size:15px;color:var(--ink)}.rdrc-gagnant p{margin:6px 0 0;font-size:12.5px;color:var(--ink-2)}',
    '.rdrc-gagnant .rdrc-mob-acts{justify-content:flex-start;margin-top:10px}',
    '@media(max-width:760px){.rdrc-mob{grid-template-columns:minmax(0,1fr) auto}.rdrc-mob-id,.rdrc-mob-mode{grid-column:1/-1}}',
     
    '.rdrc-mob-q{flex:1 1 100%;font-size:12.5px;color:var(--ink);font-weight:600}',
    '.rdrc-mob-equipe{display:inline-block;margin-left:4px;padding:2px 6px;border-radius:999px;background:#EEF2F7;color:var(--ink-3);font:800 9.5px/1.2 var(--body);letter-spacing:.06em;text-transform:uppercase;vertical-align:1px}',
    '.rdrc-mob-avis{margin:0 0 10px;padding:10px 12px;border-radius:10px;font-size:12.5px;line-height:1.45;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}',
    '.rdrc-mob-avis[data-ton="alerte"]{background:#FFF1DA;color:var(--warn)}',
    '.rdrc-mob-avis[data-ton="info"]{background:var(--line-2);color:var(--ink-2)}',
    '.rdrc-lots{display:grid;gap:10px;margin:12px 0 0}',
    '.rdrc-lot{border:1px solid var(--line);border-radius:12px;background:#fff;overflow:hidden}',
    '.rdrc-lot-h{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:9px 12px;background:var(--line-2)}',
    '.rdrc-lot-t{flex:1 1 260px;font-weight:700;font-size:12.5px;color:var(--ink);line-height:1.35}',
    '.rdrc-lot-n{font:800 11px/1 var(--body);color:var(--ink-3);white-space:nowrap}',
    '.rdrc-lot-a{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.rdrc-lot-a .rdrc-btn{padding:6px 10px;font-size:11px}',
    '.rdrc-lot-a .rdrc-btn.rdrc-go{border-color:var(--navy);background:var(--navy);color:#fff}',
    '.rdrc-place{display:grid;grid-template-columns:22px minmax(0,1fr) auto;align-items:center;gap:6px 10px;padding:8px 12px;border-top:1px solid var(--line-2);font-size:12.5px}',
    '.rdrc-place-n{font:800 11px/1 var(--body);color:var(--ink-3);text-align:center}',
    '.rdrc-place-g b{color:var(--ink)}.rdrc-place-g small{display:block;color:var(--ink-3);font-size:11px;margin-top:2px}',
    '.rdrc-place-vide{color:var(--ink-3);font-style:italic}',
    '.rdrc-place[data-statut="attribuee"]{background:#FFFBEE}',
    '.rdrc-place[data-statut="a-retirer"]{background:#FBE3E0}',
    '.rdrc-place-r{grid-column:2/-1;display:flex;flex-wrap:wrap;align-items:center;gap:6px}.rdrc-place-r .rdrc-btn{padding:6px 10px;font-size:11px}',
    '.rdrc-place-r .rdrc-btn.rdrc-go{border-color:var(--navy);background:var(--navy);color:#fff}',
    '@media(max-width:760px){.rdrc-place{grid-template-columns:22px minmax(0,1fr)}.rdrc-place .rdrc-mob-acts{grid-column:2/-1;justify-content:flex-start}}',
    

    '.rdrc-mob-outils{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 10px}',
    '.rdrc-mob-outils select,.rdrc-mob-outils input{font:600 12.5px/1.2 var(--body);color:var(--ink);border:1px solid var(--line);border-radius:9px;padding:8px 10px;background:#fff;min-height:36px;max-width:100%}',
    '.rdrc-mob-outils input{flex:1 1 240px;min-width:0}',
    '.rdrc-mob-outils select:focus-visible,.rdrc-mob-outils input:focus-visible{outline:2px solid var(--teal);outline-offset:1px}',
    '.rdrc-mob-compte{font-size:12px;color:var(--ink-3);margin:0 0 8px}',
    '.rdrc-mob-jourv{display:block;font:800 10.5px/1.2 var(--body);color:var(--teal);letter-spacing:.02em;margin:0 0 2px}',
    '.rdrc-mob-chaine{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:14px 16px;margin:0 0 14px;border-radius:12px;background:var(--navy);color:#fff}',
    '.rdrc-mob-chaine p{margin:0;flex:1 1 260px;font-size:13px;line-height:1.45;color:rgba(255,255,255,.82)}.rdrc-mob-chaine p b{color:#fff}',
    '.rdrc-mob-chaine .rdrc-btn{background:var(--amber);border-color:var(--amber);color:var(--navy);padding:11px 18px;font-size:13px}',
    '.rdrc-mob-chaine .rdrc-btn:hover{background:#FFB65C;color:var(--navy)}',
    '.rdrc-mob-plus{display:flex;justify-content:center;margin:10px 0 0}',
    '.rdrc-ch{--navy:#0A1A35;--teal:#00676E;--teal-soft:#E4F0F0;--line:#E1E6EE;--line-2:#EEF2F7;--ink:#16233A;--ink-2:#45536E;--ink-3:#7B8AA0;',
    '--ok:#1E8E5A;--no:#C0392B;--warn:#B3541E;--amber:#F19F39;--teal-lite:#5DBFC0;' + "--body:'Montserrat',system-ui,-apple-system,sans-serif;",
    'position:fixed;inset:0;z-index:2147483100;display:flex;flex-direction:column;background:var(--navy);font-family:var(--body);color:var(--ink);font-size:13px}',
    '.rdrc-ch *{box-sizing:border-box}',
    '.rdrc-ch-h{flex:0 0 auto;display:flex;align-items:center;gap:10px 16px;padding:10px clamp(12px,2vw,24px);color:#fff}',
    '.rdrc-ch-t{font:800 10.5px/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--teal-lite);white-space:nowrap}',
    '.rdrc-ch-n{font:800 15px/1.2 var(--body);white-space:nowrap}.rdrc-ch-n small{font-weight:600;font-size:12px;color:rgba(255,255,255,.65);margin-left:6px}',
    '.rdrc-ch-barre{flex:1 1 120px;height:6px;border-radius:99px;background:rgba(255,255,255,.16);overflow:hidden}',
    '.rdrc-ch-barre i{display:block;height:100%;background:var(--amber);transition:width .2s}',
    '.rdrc-ch-x{appearance:none;border:1px solid rgba(255,255,255,.35);background:none;color:#fff;border-radius:9px;padding:8px 12px;font:700 12px/1 var(--body);cursor:pointer;white-space:nowrap}',
    '.rdrc-ch-x:hover{background:rgba(255,255,255,.1)}.rdrc-ch-x:focus-visible{outline:2px solid var(--amber);outline-offset:2px}',
    '.rdrc-ch-c{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) clamp(300px,27vw,400px)}',
    '.rdrc-ch-vue{position:relative;min-height:0;background:#18263F;overflow:hidden}',
    '.rdrc-ch-f{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:12px}',
    '.rdrc-ch-f[data-etat="cache"]{visibility:hidden;pointer-events:none}',
    '.rdrc-ch-f img{display:block;max-width:100%;max-height:100%;object-fit:contain;cursor:zoom-in;transition:transform .15s;background:#fff}',
    '.rdrc-ch-f.is-zoom{overflow:auto;align-items:flex-start;justify-content:flex-start}',
    '.rdrc-ch-f.is-zoom img{max-width:none;max-height:none;cursor:zoom-out}',
    '.rdrc-ch-f iframe{display:block;width:100%;height:100%;border:0;border-radius:6px;background:#fff}',
    '.rdrc-ch-f-vide{color:rgba(255,255,255,.75);font-size:14px;text-align:center;max-width:340px;line-height:1.5}',
    '.rdrc-ch-out{position:absolute;left:12px;bottom:12px;z-index:2;display:flex;flex-wrap:wrap;gap:6px}',
    '.rdrc-ch-out button,.rdrc-ch-out a{appearance:none;border:0;border-radius:8px;background:rgba(10,26,53,.82);color:#fff;font:700 11.5px/1 var(--body);padding:8px 10px;cursor:pointer;text-decoration:none}',
    '.rdrc-ch-out button:hover,.rdrc-ch-out a:hover{background:var(--navy)}',
    '.rdrc-ch-p{min-height:0;overflow:auto;background:#fff;display:flex;flex-direction:column;padding:18px clamp(14px,1.4vw,20px)}',
    '.rdrc-ch-id{font:800 11px/1.2 var(--body);color:var(--ink-3);letter-spacing:.05em;display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.rdrc-ch-nom{font:800 clamp(17px,1.5vw,21px)/1.2 var(--body);color:var(--ink);margin:6px 0 0;overflow-wrap:anywhere}',
    '.rdrc-ch-dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 12px;margin:14px 0;font-size:13px}',
    '.rdrc-ch-dl dt{color:var(--ink-3);font-weight:600}.rdrc-ch-dl dd{margin:0;font-weight:700;color:var(--ink);overflow-wrap:anywhere}',
    '.rdrc-ch-dl dd small{display:block;font-weight:500;color:var(--ink-3);font-size:11.5px;margin-top:1px}',
    '.rdrc-ch-regle{background:var(--teal-soft);border-radius:10px;padding:10px 12px;font-size:12.5px;line-height:1.45;color:var(--ink-2)}',
    '.rdrc-ch-regle b{display:block;color:var(--teal);font-size:10px;letter-spacing:.1em;text-transform:uppercase;margin:0 0 4px}',
    '.rdrc-ch-avis{margin:0 0 10px;padding:9px 11px;border-radius:9px;background:#FBE3E0;color:var(--no);font-size:12.5px;line-height:1.4;font-weight:600}',
    '.rdrc-ch-acts{margin-top:auto;padding-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.rdrc-ch-b{appearance:none;border:2px solid transparent;border-radius:12px;padding:13px 8px;font:800 15px/1.1 var(--body);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px}',
    '.rdrc-ch-b kbd{font:700 10.5px/1 var(--body);opacity:.72}',
    '.rdrc-ch-b:focus-visible{outline:3px solid var(--amber);outline-offset:2px}',
    '.rdrc-ch-b[data-v="Validé"]{grid-column:1/-1;background:var(--ok);color:#fff;padding:18px 8px;font-size:17px}',
    '.rdrc-ch-b[data-v="Validé"]:hover{background:#17784B}',
    '.rdrc-ch-b[data-v="Refusé"]{background:#FBE3E0;color:var(--no);border-color:#F2C2BC}',
    '.rdrc-ch-b[data-v="Exclue"]{background:var(--line-2);color:var(--ink-2);border-color:var(--line)}',
    '.rdrc-ch-b[data-v="Refusé"][data-arme="1"]{background:var(--no);color:#fff;border-color:var(--no)}',
    '.rdrc-ch-b[data-v="Exclue"][data-arme="1"]{background:var(--ink-2);color:#fff;border-color:var(--ink-2)}',
    '.rdrc-ch-b[data-v="passer"]{grid-column:1/-1;flex-direction:row;justify-content:center;gap:8px;background:#fff;border-color:var(--line);color:var(--ink-2);padding:10px 8px;font-size:13px}',
    '.rdrc-ch-q{grid-column:1/-1;margin:0;font-size:12.5px;font-weight:700;color:var(--no)}',
    '.rdrc-ch-pied{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 10px;margin-top:2px}',
    '.rdrc-ch-annul{appearance:none;background:none;border:0;padding:6px 0;font:700 12px/1.2 var(--body);color:var(--teal);text-decoration:underline;text-underline-offset:2px;cursor:pointer}',
    '.rdrc-ch-annul:disabled{color:var(--ink-3);text-decoration:none;cursor:default}',
    '.rdrc-ch-touches{font-size:11px;color:var(--ink-3)}',
    '.rdrc-ch-fin{grid-column:1/-1;display:flex;align-items:center;justify-content:center;background:var(--line-2);padding:24px;min-height:0;overflow:auto}',
    '.rdrc-ch-fin-c{background:#fff;border-radius:16px;padding:28px;max-width:520px;width:100%;text-align:center}',
    '.rdrc-ch-fin-c h2{font:800 22px/1.2 var(--body);color:var(--ink);margin:0 0 10px}.rdrc-ch-fin-c p{margin:0 0 16px;color:var(--ink-2);font-size:14px;line-height:1.5}',
    '.rdrc-ch-fin-a{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}',
    '.rdrc-ch-fin-a .rdrc-ch-b{padding:12px 18px;font-size:14px}',
    '.rdrc-ch-fin-a .rdrc-ch-b[data-v="fermer"]{background:var(--navy);color:#fff}',
    '.rdrc-ch-fin-a .rdrc-ch-b[data-v="revoir"]{background:#fff;border-color:var(--line);color:var(--ink)}',
    '@media(max-height:780px){.rdrc-ch-h{padding-top:7px;padding-bottom:7px}.rdrc-ch-p{padding-top:12px;padding-bottom:12px}.rdrc-ch-dl{margin:10px 0;gap:4px 10px;font-size:12.5px}',
    '.rdrc-ch-b{padding:10px 8px}.rdrc-ch-b[data-v="Validé"]{padding:13px 8px}.rdrc-ch-regle{padding:8px 10px;font-size:12px}}',
    '@media(max-width:860px){.rdrc-ch-c{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(220px,1fr) auto}.rdrc-ch-p{max-height:58vh}.rdrc-ch-touches{display:none}}',

    




    '.rdrc-jt-tete{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 12px}',
    '.rdrc-jt-statut{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:800;background:var(--line-2);color:var(--ink-2)}',
    '.rdrc-jt-statut::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;flex:0 0 auto}',
    '.rdrc-jt-statut[data-s="ouvert"]{background:#E1F5EA;color:var(--ok)}',
    '.rdrc-jt-statut[data-s="alerte"]{background:#FFF1DA;color:var(--warn)}',
    '.rdrc-jt-tete small{font-size:11.5px;font-weight:600;color:var(--ink-3)}',
    '.rdrc-jt-etat{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0}',
    '.rdrc-jt-f{background:var(--bg);border-radius:10px 3px 10px 3px;padding:10px 12px;min-width:0;margin:0}',
    '.rdrc-jt-f dt{font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3);margin:0 0 5px}',
    '.rdrc-jt-f dd{margin:0;font-size:12.5px;font-weight:700;color:var(--navy);line-height:1.4}',
    '.rdrc-jt-f dd small{display:block;font-size:11px;font-weight:600;color:var(--ink-3);margin-top:2px}',
    '.rdrc-jt-f a{color:var(--teal);font-weight:800}',
    '.rdrc-jt-f[data-s="retenue"] dd{color:var(--ok)}',
    '.rdrc-jt-f[data-s="illisible"]{background:#FCEDEB}',
    '.rdrc-jt-defil{overflow:auto;max-height:min(70vh,620px);border:1px solid var(--line-2);border-radius:10px;background:#fff}',
    '.rdrc-jt-defil--libre{max-height:none}',
    '.rdrc-jt-t{width:100%;border-collapse:separate;border-spacing:0;font-size:11.5px;font-variant-numeric:tabular-nums}',
    '.rdrc-jt-t th{position:sticky;top:0;z-index:1;background:#F4F7FB;text-align:left;font-size:9.5px;font-weight:800;letter-spacing:.06em;',
    'text-transform:uppercase;color:var(--ink-3);padding:8px 9px;border-bottom:1px solid var(--line);white-space:nowrap}',
    '.rdrc-jt-t td{padding:7px 9px;border-bottom:1px solid var(--line-2);color:var(--ink-2);white-space:nowrap;vertical-align:middle}',
    '.rdrc-jt-t tbody tr:last-child td{border-bottom:0}',
    '.rdrc-jt-t tbody tr:nth-child(even) td{background:#FAFBFD}',
    '.rdrc-jt-t .rdrc-jt-num{text-align:right}',
    '.rdrc-jt-t .rdrc-jt-nom{font-weight:800;color:var(--navy);white-space:normal;min-width:200px}',
    '.rdrc-jt-nom small{display:block;font-weight:600;color:var(--ink-3);font-size:11px;margin-top:1px;overflow-wrap:anywhere}',
    '.rdrc-jt-t th.rdrc-jt-cl{white-space:normal}',
    '.rdrc-jt-mod{display:block;font-size:9px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--warn);margin-top:2px}',
    '.rdrc-jt-t .rdrc-jt-vide{color:var(--ink-3)}',
    '.rdrc-jt-pt{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px}',
    '.rdrc-jt-tag{display:inline-block;margin-left:6px;padding:2px 7px;border-radius:999px;font-size:9.5px;font-weight:800;letter-spacing:.06em;',
    'text-transform:uppercase;background:#E8EEF7;color:var(--ink-2);vertical-align:1px}',
    '.rdrc-jt-tag--mod{background:#FFF1DA;color:var(--warn)}',
    '.rdrc-jt-tag--ex{background:#FCEDEB;color:var(--no)}',
    '.rdrc-jt-outils{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 12px}',
    '.rdrc-jt-cherche{flex:1 1 260px;max-width:380px;font:inherit;font-size:12.5px;padding:8px 12px;border:1px solid var(--line);border-radius:9px;background:#fff;color:var(--ink)}',
    '.rdrc-jt-cherche:focus-visible{outline:2px solid var(--teal);outline-offset:1px}',
    '.rdrc-ro-p{margin:0 0 10px;font-size:12.5px;line-height:1.5;color:var(--ink-2)}',
    '.rdrc-ro-lien{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 10px}',
    '.rdrc-ro-lien .rdrc-jt-cherche{max-width:none;font-family:ui-monospace,Consolas,monospace;font-size:11.5px}',
    '.rdrc-ro-lien .rdrc-btn{text-decoration:none;padding:8px 12px}',
    '.rdrc-ro-filtres{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}',
    '.rdrc-ro-filtre{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border:1px solid var(--line);border-radius:999px;background:#fff;font:inherit;font-size:11.5px;font-weight:700;color:var(--ink-2);cursor:pointer}',
    '.rdrc-ro-filtre span{font-size:10.5px;color:var(--ink-3)}',
    '.rdrc-ro-filtre[aria-pressed="true"]{background:#0E1B3A;border-color:#0E1B3A;color:#fff}',
    '.rdrc-ro-filtre[aria-pressed="true"] span{color:#FCF150}',
    '.rdrc-ro-filtre:focus-visible{outline:2px solid var(--teal);outline-offset:1px}',
    '.rdrc-ro-num{font:800 12px/1 ui-monospace,Consolas,monospace;letter-spacing:.06em}',
    '.rdrc-ro-qui small,.rdrc-ro-mode small,.rdrc-ro-quand{display:block;margin-top:2px;font-size:10.5px;color:var(--ink-3);white-space:normal}',
    '.rdrc-ro-hist{margin-top:4px;font-size:10.5px;color:var(--ink-3)}',
    '.rdrc-ro-hist summary{cursor:pointer;font-weight:600;color:var(--ink-2)}',
    '.rdrc-ro-hist ol{margin:4px 0 0;padding:0 0 0 14px;white-space:normal}',
    '.rdrc-ro-hist li{margin:1px 0}',
    '.rdrc-ro-mode small{max-width:240px}',
    '.rdrc-ro-st{display:inline-block;font:800 10px/1 var(--body);letter-spacing:.06em;text-transform:uppercase;padding:6px 8px;border-radius:999px;white-space:nowrap;background:#FFF1DA;color:var(--warn)}',
    '.rdrc-ro-st[data-s="contacte"]{background:#E6F0FB;color:#1F5FA8}',
    '.rdrc-ro-st[data-s="remis"],.rdrc-ro-st[data-s="expedie"]{background:#E1F5EA;color:var(--ok)}',
    '.rdrc-ro-st[data-s="sans-suite"]{background:#EEF2F7;color:var(--ink-3)}',
    '.rdrc-ro-t td{vertical-align:top}',
    '.rdrc-ro-vide{margin:12px 0 0;font-size:12px;color:var(--ink-3)}',
    '.rdrc-jt-compte{font-size:11.5px;font-weight:700;color:var(--ink-3)}',
    '.rdrc-jt-sous{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:18px 0 8px;font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--navy)}',
    '.rdrc-jt-sous span{font-size:11px;font-weight:600;letter-spacing:0;text-transform:none;color:var(--ink-3)}',
    '.rdrc-jt-leg{display:flex;gap:16px;flex-wrap:wrap;margin-top:6px;font-size:11px;font-weight:700;color:var(--ink-2)}',
    '.rdrc-jt-leg i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:5px;vertical-align:-1px}',
    '.rdrc-jt-histo{display:block;width:170px;height:32px;overflow:visible}',
    '.rdrc-jt-deux{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px;align-items:start}',
    '.rdrc-jt-regle{margin:0;padding-left:18px;font-size:12px;line-height:1.6;color:var(--ink-2)}',
    '.rdrc-jt-regle li+li{margin-top:5px}',
    '.rdrc-jt-regle b{color:var(--navy)}',
    '.rdrc-jt-h{margin:0 0 8px;font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--teal)}',
    '.rdrc-jt-gagnants{display:grid;gap:10px;margin:0 0 14px}',
    '@media(max-width:900px){.rdrc-jt-deux{grid-template-columns:minmax(0,1fr)}}',
    



    '.rdrc-jr .rdrc-jt-t td{vertical-align:top;white-space:normal}',
    '.rdrc-jr .rdrc-jt-t .rdrc-jt-nom{min-width:110px}',
    '.rdrc-jr-st{display:inline-block;font:800 10px/1 var(--body);letter-spacing:.06em;text-transform:uppercase;padding:6px 8px;border-radius:999px;white-space:nowrap;background:var(--line-2);color:var(--ink-3)}',
    '.rdrc-jr-st[data-s="confirmee"]{background:#E1F5EA;color:var(--ok)}',
    '.rdrc-jr-st[data-s="non-retenue"]{background:#FFF1DA;color:var(--warn)}',
    '.rdrc-jr-st[data-s="illisible"]{background:#FBE3E0;color:var(--no)}',
    '.rdrc-jr-petit{display:block;margin-top:2px;font-size:10.5px;font-weight:600;color:var(--ink-3);overflow-wrap:anywhere}',
    '.rdrc-jr-acts{display:flex;flex-wrap:wrap;gap:6px}',
    '.rdrc-jr-acts .rdrc-btn{padding:6px 10px;font-size:11px;white-space:nowrap}',
    '.rdrc-jr .rdrc-btn.rdrc-go{border-color:var(--navy);background:var(--navy);color:#fff}',
    '.rdrc-jr .rdrc-btn.rdrc-go:hover{background:#12294A}',
    '.rdrc-jr .rdrc-btn:focus-visible{outline:2px solid var(--teal);outline-offset:2px}',
    '.rdrc-jr-form{margin:14px 0 0;padding:14px 15px;border:1px solid var(--line);border-left:3px solid var(--navy);border-radius:10px;background:#FAFBFD}',
    '.rdrc-jr-form-t{margin:0 0 10px;font-size:13px;font-weight:800;color:var(--navy)}',
    '.rdrc-jr-form-t small{display:block;margin-top:3px;font-size:11.5px;font-weight:600;color:var(--ink-3)}',
    '.rdrc-jr-champs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px 12px;max-width:780px}',
    '.rdrc-jr-c{display:flex;flex-direction:column;gap:4px;min-width:0;margin:0;padding:0;border:0;font-size:11px;font-weight:800;color:var(--ink-2)}',
    '.rdrc-jr-c--large{grid-column:1/-1}',
    '.rdrc-jr-c input,.rdrc-jr-c select{font:600 13px/1.2 var(--body);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:8px 10px;background:#fff;min-height:36px;width:100%;box-sizing:border-box}',
    '.rdrc-jr-c input:focus-visible,.rdrc-jr-c select:focus-visible{outline:2px solid var(--teal);outline-offset:1px}',
    '.rdrc-jr-c[data-err] input,.rdrc-jr-c[data-err] select{border-color:var(--no)}',
    '.rdrc-jr-err{font-size:11px;font-weight:700;color:var(--no)}',
    '.rdrc-jr-temps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;max-width:480px}',
    '.rdrc-jr .rdrc-jt-t .rdrc-btn{padding:5px 10px;font-size:11px}',
    '.rdrc-jr-temps label{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;color:var(--ink-3)}',
    '.rdrc-jr-temps input{min-width:0}',
    '.rdrc-jr-boutons{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0 0}',
    '.rdrc-jr-recap{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 14px;margin:0;font-size:12.5px}',
    '.rdrc-jr-recap dt{color:var(--ink-3);font-weight:700}',
    '.rdrc-jr-recap dd{margin:0;font-weight:700;color:var(--ink);overflow-wrap:anywhere}',
    '.rdrc-jr-recap dd small{display:block;font-weight:600;color:var(--ink-3);font-size:11px;margin-top:2px}',
    '.rdrc-jr-avis{margin:10px 0 0;padding:9px 11px;border-radius:9px;font-size:12px;line-height:1.45;font-weight:600;background:#FFF1DA;color:var(--warn)}',
    '.rdrc-jr-avis[data-ton="err"]{background:#FBE3E0;color:var(--no)}',
    '.rdrc-jr-avis[data-ton="info"]{background:var(--line-2);color:var(--ink-2)}',
    '.rdrc-jr-choix{display:grid;gap:6px;margin:0 0 10px}',
    '.rdrc-jr-choix label{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:#fff;font-size:12.5px;font-weight:700;color:var(--ink);cursor:pointer}',
    '.rdrc-jr-choix label small{font-weight:600;color:var(--ink-3)}',
    '.rdrc-jr-journal{margin:14px 0 0;font-size:12px;color:var(--ink-2)}',
    '.rdrc-jr-journal summary{cursor:pointer;font-weight:800;color:var(--navy)}',
    '.rdrc-jr-journal ol{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px;max-height:min(50vh,420px);overflow:auto}',
    '.rdrc-jr-journal li{padding:8px 10px;border:1px solid var(--line-2);border-radius:8px;background:#fff;line-height:1.45}',
    '.rdrc-jr-journal li b{color:var(--navy)}',
    '.rdrc-jr-journal li small{display:block;color:var(--ink-3);font-size:11px}',
    '.rdrc-jr-valide{margin:0 0 12px;padding:12px 14px;border-radius:12px;background:#E8F5EE;border:1px solid rgba(30,142,90,.45);font-size:12.5px;color:#14603D;line-height:1.5}',
    '.rdrc-jr-valide b{color:#0E4A2F}',
    '.rdrc-jr-valide .rdrc-jr-acts{margin-top:8px}',
    '.rdrc-jr-bloc{margin:0 0 12px}',
    '.rdrc-jr-ecartes{margin:12px 0 0;padding:0;display:grid;gap:6px}',
    '.rdrc-jr-ecartes li{list-style:none;display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:8px 10px;border:1px solid var(--line-2);border-radius:8px;background:#fff;font-size:12px}',
    '.rdrc-jr-ecartes li > span{flex:1 1 260px;min-width:0}',

    


    





    '.rdrc-ph-l{display:grid;gap:14px;margin:0 0 16px}',
    '.rdrc-ph{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,340px);background:#fff;border:1px solid #DCE3ED;',
    'border-radius:14px 3px 14px 3px;overflow:hidden;box-shadow:0 1px 2px rgba(10,26,53,.05)}',
    '.rdrc-ph-img{display:flex;align-items:center;justify-content:center;min-height:240px;background:#0A1A35}',
    '.rdrc-ph-img a{display:flex;align-items:center;justify-content:center;width:100%;height:100%}',
    '.rdrc-ph-img img{display:block;max-width:100%;max-height:min(62vh,560px);width:auto;height:auto;object-fit:contain}',
    '.rdrc-ph-info{display:flex;flex-direction:column;gap:10px;padding:16px 16px 15px;min-width:0}',
    '.rdrc-ph-qui{margin:0;font-size:15px;font-weight:800;color:var(--navy);line-height:1.3;overflow-wrap:anywhere}',
    '.rdrc-ph-qui small{display:block;margin-top:2px;font-size:10.5px;font-weight:700;color:var(--ink-3)}',
    '.rdrc-ph-tags{display:flex;flex-wrap:wrap;gap:6px}',
    '.rdrc-ph-tag{padding:3px 8px;border-radius:999px;font-size:9.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;background:#E8EEF7;color:var(--ink-2)}',
    '.rdrc-ph-tag--essai{background:#E4F0F0;color:var(--teal)}',
    '.rdrc-ph-tag--redepot{background:#FFF1DA;color:var(--warn)}',
    '.rdrc-ph-meta{margin:0;font-size:11.5px;font-weight:600;color:var(--ink-3)}',
    '.rdrc-ph-leg{margin:0;padding:9px 11px;border-left:3px solid var(--teal-lite);background:var(--bg);border-radius:0 8px 8px 0;',
    'font-size:13px;font-style:italic;line-height:1.45;color:var(--ink);overflow-wrap:anywhere}',
    '.rdrc-ph-leg.is-vide{font-style:normal;color:var(--ink-3);border-left-color:var(--line)}',
    '.rdrc-ph-alerte{display:flex;gap:9px;align-items:flex-start;padding:10px 11px;background:#FFF6E6;border:1px solid #F0D398;border-radius:9px;',
    'font-size:12px;line-height:1.5;color:var(--ink-2)}',
    '.rdrc-ph-alerte svg{flex:0 0 auto;width:16px;height:16px;color:var(--warn);margin-top:1px}',
    '.rdrc-ph-alerte b{color:var(--navy)}',
    '.rdrc-ph-acts{display:flex;flex-wrap:wrap;gap:8px}',
    '.rdrc-ph-acts .rdrc-btn{flex:1 1 auto;padding:10px 14px;font-size:12.5px;white-space:nowrap}',
    '.rdrc-ph-form{display:grid;gap:8px;margin:0;padding:12px;border:1px solid var(--line);border-radius:10px;background:#FBFCFE}',
    '.rdrc-ph-form legend{padding:0 4px;font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}',
    '.rdrc-ph-motif{display:flex;align-items:flex-start;gap:8px;font-size:12.5px;line-height:1.4;color:var(--ink-2);cursor:pointer}',
    '.rdrc-ph-motif input{margin:2px 0 0;flex:0 0 auto;accent-color:var(--no)}',
    '.rdrc-ph-autre{width:100%;font:inherit;font-size:12.5px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:#fff;color:var(--ink)}',
    '.rdrc-ph-autre:focus-visible{outline:2px solid var(--teal);outline-offset:1px}',
    '.rdrc-ph-note{margin:0;font-size:11px;line-height:1.45;color:var(--ink-3)}',
    '.rdrc-btn.rdrc-go-no{border-color:var(--no);background:var(--no);color:#fff}',
    '.rdrc-btn.rdrc-go-no:hover{background:#A33025}',
    '.rdrc-ph-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}',
    '.rdrc-ph-v{display:flex;flex-direction:column;background:#fff;border:1px solid #DCE3ED;border-radius:12px 3px 12px 3px;overflow:hidden;min-width:0}',
    '.rdrc-ph-v img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#0A1A35}',
    '.rdrc-ph-v-c{display:flex;flex-direction:column;gap:4px;padding:10px 11px 11px;min-width:0;flex:1}',
    '.rdrc-ph-v-c b{font-size:12.5px;color:var(--navy);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.rdrc-ph-v-c i{font-size:11.5px;color:var(--ink-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.rdrc-ph-v-n{display:flex;gap:12px;font-size:11.5px;font-weight:800;color:var(--ink-2);font-variant-numeric:tabular-nums}',
    '.rdrc-ph-v .rdrc-btn{margin-top:auto;padding:6px 10px;font-size:11px}',
    '.rdrc-ph-retrait{display:grid;grid-template-columns:120px minmax(0,1fr);gap:14px;align-items:start;margin:0 0 14px;padding:14px;',
    'background:#fff;border:1px solid #F2C4BE;border-left:4px solid var(--no);border-radius:12px}',
    '.rdrc-ph-retrait img{display:block;width:120px;aspect-ratio:4/3;object-fit:cover;border-radius:8px;background:#0A1A35}',
    '.rdrc-ph-retrait h3{margin:0 0 8px;font-size:13.5px;font-weight:800;color:var(--navy)}',
    '.rdrc-ph-pages{display:flex;align-items:center;justify-content:center;gap:12px;margin:14px 0 0;font-size:12px;font-weight:700;color:var(--ink-3)}',
    '.rdrc-ph-tete{list-style:none;margin:0;padding:0;display:grid;gap:4px}',
    '.rdrc-ph-tete li{display:grid;grid-template-columns:26px minmax(0,1fr) auto;gap:10px;align-items:center;padding:7px 9px;border-radius:8px 2px 8px 2px;font-size:12.5px}',
    '.rdrc-ph-tete li:nth-child(odd){background:var(--bg)}',
    '.rdrc-ph-tete b{font-weight:800;color:var(--navy);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.rdrc-ph-tete span{font-weight:800;color:var(--ink-3);text-align:center}',
    '.rdrc-ph-tete em{font-style:normal;font-weight:800;color:var(--ink-2);font-variant-numeric:tabular-nums;white-space:nowrap}',
    '@media(max-width:760px){.rdrc-ph{grid-template-columns:minmax(0,1fr)}.rdrc-ph-img{min-height:180px}',
    '.rdrc-ph-retrait{grid-template-columns:minmax(0,1fr)}}',
     
    '.rdrc-tr-hote{display:block}',
    '@media print{body *{visibility:hidden!important}rdr-console,rdr-console *{visibility:visible!important}',
    'rdr-console{position:absolute;left:0;top:0;width:100%}rdr-console .rdrc-tabs,rdr-console .rdrc-bar-r{display:none!important}}',
    '@media(max-width:560px){.rdrc-body{padding:13px}.rdrc-row{align-items:flex-start}',
    '.rdrc-acts{width:100%}.rdrc-btn{flex:1}.rdrc-bar-r{width:100%;justify-content:space-between}}'
  ].join('');

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = CSS;
    document.head.appendChild(s);
  }

   
   
   
  var TRAFIC_CSS = ":host{display:block;\n--navy:#0A1A35;--teal:#00676E;--teal-soft:#E4F0F0;--line:#E1E6EE;--line-2:#EEF2F7;\n--ink:#16233A;--ink-2:#45536E;--ink-3:#7B8AA0;--bg:#EEF2F7;--jaune:#FCF150;\n--amber:#F19F39;--teal-lite:#5DBFC0;--c22:#D9822B;--c18:#8A97AB;--ok:#1E8E5A;--warn:#B3541E;\n--body:'Montserrat',system-ui,-apple-system,sans-serif;--display:'Varien',Georgia,serif;\n}\n*{box-sizing:border-box}\n.page{padding:clamp(10px,2.4vw,28px) clamp(8px,2vw,24px) 40px}\n.app{background:#fff;border:1px solid #D7DEE9;border-radius:14px;overflow:hidden;max-width:1180px;margin-inline:auto;\nbox-shadow:0 1px 2px rgba(10,26,53,.05),0 10px 30px -12px rgba(10,26,53,.22)}\n.bar{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:13px 18px;background:var(--navy);border-bottom:2px solid var(--amber)}\n.brand{display:flex;align-items:center;gap:12px;min-width:0;flex:1}\n.logo{flex:0 0 auto;width:52px;height:52px;border-radius:12px 3px 12px 3px;display:block;object-fit:contain}\n.kick{font-size:9px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--teal-lite);margin:0 0 3px}\n.brand-t{font-family:var(--display);font-style:italic;font-weight:400;text-transform:uppercase;font-size:20px;line-height:1;color:#fff;margin:0;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}\n.brand-t .sep{color:rgba(255,255,255,.28);font-style:normal}\n.brand-t .dest{color:var(--amber)}\n.bar-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.stamp{font-size:11px;color:rgba(255,255,255,.62);font-weight:600;margin-right:4px}\n.btn{border:1px solid rgba(255,255,255,.22);background:transparent;color:rgba(255,255,255,.9);font:inherit;font-size:12px;font-weight:700;\npadding:7px 12px;border-radius:9px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}\n.btn:hover{background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.4)}\n.btn svg{width:14px;height:14px}\n.btn--clair{border-color:#C9D3E1;color:var(--navy);background:#fff}\n.btn--clair:hover{background:var(--navy);color:#fff;border-color:var(--navy)}\n.tabs{display:flex;gap:2px;padding:0 12px;border-bottom:1px solid var(--line);background:#fff;overflow-x:auto;scrollbar-width:none}\n.tab{position:relative;border:0;background:none;font:inherit;font-size:12.5px;font-weight:700;color:var(--ink-3);padding:13px 12px 12px;cursor:pointer;white-space:nowrap}\n.tab.is-on{color:var(--navy)}\n.tab.is-on::after{content:\"\";position:absolute;left:10px;right:10px;bottom:-1px;height:3px;border-radius:3px 3px 0 0;background:var(--teal)}\n.tab .neuf{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:999px;background:var(--jaune);color:var(--navy);font-size:9px;font-weight:800;letter-spacing:.06em;vertical-align:1px}\n.corps{display:flex;flex-direction:column;gap:20px}\n.carte{background:#fff;border:1px solid #DCE3ED;border-radius:14px;padding:22px 24px 24px;min-width:0;box-shadow:0 1px 2px rgba(10,26,53,.05)}\n.grille{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}\n.sur{margin:0 0 6px;font-size:10.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--teal)}\nh2{margin:0;font-size:17px;font-weight:800;color:var(--navy);letter-spacing:-.01em}\n.chapo{margin:8px 0 0;font-size:13px;line-height:1.65;color:var(--ink-2);max-width:82ch}\n.chapo b,.txt b{color:var(--navy)}\n.entete{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:18px}\n.txt{font-size:13px;line-height:1.65;color:var(--ink-2);margin:0 0 12px}\n.petit{font-size:11.5px;line-height:1.55;color:var(--ink-3);margin:12px 0 0}\n.intro{background:#fff;border:1px solid #DCE3ED;border-left:3px solid var(--teal);border-radius:12px;padding:16px 20px}\n.intro p{margin:0;font-size:13px;line-height:1.65;color:var(--ink-2);max-width:96ch}\n.intro b{color:var(--navy)}\n.carte.hero{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:0;padding:0;overflow:hidden}\n.hero-g{background:var(--navy);color:#fff;padding:26px 28px 24px;position:relative}\n.hero-g::before{content:\"\";position:absolute;inset:0 0 auto 0;height:4px;background:var(--jaune)}\n.hero-g .sur{color:var(--teal-lite)}\n.hero-n{margin:8px 0 0;font-size:clamp(40px,5vw,58px);font-weight:800;line-height:1;letter-spacing:-.03em;font-variant-numeric:tabular-nums;white-space:nowrap}\n.hero-n small{font-size:.36em;font-weight:700;letter-spacing:0;color:rgba(255,255,255,.7);margin-left:8px}\n.hero-s{margin:12px 0 0;font-size:13.5px;line-height:1.55;color:rgba(255,255,255,.82)}\n.hero-s b{color:var(--jaune)}\n.badge{display:inline-flex;align-items:center;gap:6px;margin-top:16px;padding:5px 11px;border-radius:999px;background:rgba(252,241,80,.14);color:var(--jaune);font-size:11px;font-weight:800;letter-spacing:.04em}\n.hero-d{padding:26px 28px 24px}\n.gens{display:flex;gap:6px;margin:12px 0 16px;flex-wrap:nowrap}\n.gens svg{width:clamp(22px,3vw,34px);height:auto;flex:0 0 auto}\n.gens-l{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}\n.gens-l li{display:grid;grid-template-columns:14px 1fr;gap:10px;font-size:13px;line-height:1.5;color:var(--ink-2)}\n.gens-l b{color:var(--navy);font-size:15px}\n.pt{width:12px;height:12px;border-radius:3px;margin-top:4px}\n.pt-mes{background:var(--navy)} .pt-inv{background:repeating-linear-gradient(135deg,var(--teal) 0 3px,#7FC1C4 3px 6px)}\n.hero-bas{grid-column:1 / -1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line)}\n.hb{padding:18px 24px;min-width:0}\n.hb + .hb{border-left:1px solid var(--line)}\n.hero-v{margin:6px 0 0;font-size:15px;font-weight:700;color:#fff}\n.hero-v small{font-size:12px;font-weight:600;color:rgba(255,255,255,.65)}\n.def{grid-column:1 / -1;margin:0;padding:12px 24px 16px;border-top:1px solid var(--line);font-size:11.5px;line-height:1.55;color:var(--ink-3)}\n.def b{color:var(--navy)}\n.hb b{display:block;font-size:24px;font-weight:800;color:var(--navy);letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}\n.hb span{display:block;margin-top:5px;font-size:12px;line-height:1.5;color:var(--ink-3);font-weight:600}\n.hb span em{font-style:normal;color:var(--teal);font-weight:800}\n.bil-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0 0 18px}\n.bil-t{background:var(--line-2);border-radius:12px;padding:16px 18px;min-width:0}\n.bil-t b{display:block;font-size:26px;font-weight:800;color:var(--navy);letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}\n.bil-t span{display:block;margin-top:6px;font-size:12px;line-height:1.5;color:var(--ink-3);font-weight:600}\n.bil-t span em{font-style:normal;color:var(--teal);font-weight:800;white-space:nowrap}\n.bil-t.bil-fort{background:var(--navy)}\n.bil-t.bil-fort b{color:#fff}\n.bil-t.bil-fort span{color:rgba(255,255,255,.72)}\n.bil-t.bil-fort span em{color:var(--jaune)}\n.bil-tab td:first-child,.bil-tab th:first-child{text-align:left}\n.bil-tab td:first-child b{display:block;color:var(--navy)}\n.bil-tab td:first-child small{display:block;font-size:10.5px;color:var(--ink-3);font-weight:600;margin-top:1px}\n.bil-tab tr.bil-tot td{background:var(--teal-soft);color:var(--navy);font-weight:800}\n.bil-rec{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:16px}\n.bil-r{border:1px solid var(--line);border-radius:12px;padding:14px 16px;min-width:0}\n.bil-r .sur{margin:0 0 4px}\n.bil-r b{display:block;font-size:21px;font-weight:800;color:var(--navy);letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}\n.bil-r span{display:block;margin-top:4px;font-size:12px;line-height:1.5;color:var(--ink-3);font-weight:600}\n.cmp{display:flex;flex-direction:column;gap:12px}\n.cmp-g{margin:14px 0 0;font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--navy)}\n.cmp-g:first-child{margin-top:0}\n.moment sup{font-size:.75em;line-height:0}\n.cmp-h,.cmp-r{display:grid;grid-template-columns:minmax(150px,1.1fr) repeat(3,minmax(0,1fr)) minmax(170px,1.15fr);gap:14px;align-items:stretch}\n.cmp-h{padding:0 16px;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3)}\n.cmp-h .e26{color:var(--teal)} .cmp-h .e22{color:var(--c22)} .cmp-h .e18{color:var(--c18)}\n.cmp-r{padding:16px;border:1px solid var(--line);border-radius:12px;background:#fff}\n.cmp-r.is-avenir{background:#FAFBFD}\n.moment b{display:block;font-size:13.5px;font-weight:800;color:var(--navy);line-height:1.35}\n.moment span{display:block;margin-top:4px;font-size:11px;font-weight:700;color:var(--ink-3)}\n.cel{min-width:0}\n.cel .v{display:block;font-size:20px;font-weight:800;color:var(--navy);letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}\n.cel.e26 .v{color:var(--teal)}\n.cel .v.vide{font-size:13px;font-weight:700;color:#B4BECC;letter-spacing:0}\n.cel .d{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;font-size:11.5px;font-weight:700;color:var(--ink-2)}\n.cel .n{display:block;margin-top:5px;font-size:11px;line-height:1.45;color:var(--ink-3);font-weight:600}\n.cel .v .u{font-size:12px;font-weight:700;letter-spacing:0;color:var(--ink-3)}\n.cel .n2{margin-top:3px}.cel .n2 b{color:var(--navy);font-weight:800}\n.jr{display:inline-block;padding:2px 7px;border-radius:999px;font-size:9.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase}\n.jr-sem{background:var(--line-2);color:var(--ink-3)}\n.jr-we{background:#FFF3C4;color:#8A6A00}\n.jr-fe{background:#F3E8FF;color:#6B3FA0}\n.jr-ex{background:#FDE7DA;color:var(--warn)}\n.verdict{display:flex;flex-direction:column;justify-content:center;gap:6px;padding-left:14px;border-left:1px solid var(--line)}\n.vd{display:inline-flex;align-self:flex-start;align-items:center;gap:6px;padding:5px 10px;border-radius:8px;font-size:12px;font-weight:800;line-height:1.3}\n.vd-ok{background:#E3F4EA;color:var(--ok)} .vd-egal{background:var(--teal-soft);color:var(--teal)} .vd-bas{background:#FCEDEB;color:#C0392B}\n.vd-attente{background:var(--line-2);color:var(--ink-3)} .vd-prud{background:#FFF3C4;color:#8A6A00}\n.verdict p{margin:0;font-size:11.5px;line-height:1.5;color:var(--ink-3)}\n.effet{display:flex;gap:16px;align-items:center;margin-top:18px;padding:14px 16px;border-radius:12px;background:var(--bg)}\n.effet-b{display:flex;align-items:flex-end;gap:6px;height:54px;flex:0 0 auto}\n.effet-b i{display:block;width:16px;border-radius:3px 3px 0 0;background:#C9D3E1}\n.effet-b i.we{background:var(--teal)}\n.effet p{margin:0;font-size:12.5px;line-height:1.6;color:var(--ink-2)}\n.effet b{color:var(--navy)}\n.seg{display:inline-flex;border:1px solid #C9D3E1;border-radius:9px;overflow:hidden}\n.seg button{border:0;background:#fff;font:inherit;font-size:12px;font-weight:700;color:var(--ink-2);padding:8px 13px;cursor:pointer;white-space:nowrap}\n.seg button + button{border-left:1px solid #C9D3E1}\n.seg button.is-on{background:var(--navy);color:#fff}\n.legende{display:flex;flex-wrap:wrap;gap:8px 20px;margin:0 0 10px;font-size:12px;font-weight:700;color:var(--ink-2)}\n.legende span{display:inline-flex;align-items:center;gap:8px}\n.legende i{display:inline-block;width:24px;height:10px;border-radius:2px}\n.l-est{background:linear-gradient(var(--teal),var(--teal)) center/100% 3px no-repeat,rgba(0,103,110,.16)}\n.l-mes{background:linear-gradient(90deg,var(--navy) 55%,transparent 0) 0 50%/7px 2px repeat-x}\n.l-22{background:linear-gradient(var(--c22),var(--c22)) center/100% 3px no-repeat}\n.l-18{background:linear-gradient(var(--c18),var(--c18)) center/100% 3px no-repeat}\n.l-we{width:10px!important;height:10px!important;background:var(--ink-2);transform:rotate(45deg) scale(.8)}\n.graphe{position:relative}\n.graphe svg{display:block;width:100%;overflow:visible}\n.axe{font-size:10.5px;font-weight:700;fill:var(--ink-3);font-family:var(--body)}\n.axe-d{font-size:9.5px;font-weight:600;fill:#A2AEBF;font-family:var(--body)}\n.phase{font-size:9.5px;font-weight:800;letter-spacing:.12em;fill:#9AA7B9;font-family:var(--body);text-transform:uppercase}\n.pin text{font-size:10px;font-weight:800;fill:#fff;font-family:var(--body);pointer-events:none}\n.pin{cursor:pointer}\n.bulle{position:absolute;z-index:3;pointer-events:none;background:var(--navy);color:#fff;border-radius:10px 3px 10px 3px;padding:10px 12px;\nfont-size:11.5px;line-height:1.55;box-shadow:0 8px 24px -8px rgba(10,26,53,.5);width:270px;opacity:0;transition:opacity .12s}\n.bulle.is-on{opacity:1}\n.bulle b{color:var(--jaune)}\n.bulle .r{display:flex;gap:8px;align-items:baseline;margin-top:3px}\n.bulle .r i{flex:0 0 auto;width:8px;height:8px;border-radius:50%;transform:translateY(-1px)}\n.reperes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 28px;margin:18px 0 0;padding:18px 0 0;border-top:1px solid var(--line-2);list-style:none}\n.reperes li{display:grid;grid-template-columns:24px 1fr;gap:12px;align-items:start;padding:8px 10px;border-radius:9px 3px 9px 3px;font-size:12.5px;line-height:1.55;color:var(--ink-2)}\n.reperes li.is-on{background:var(--teal-soft)}\n.reperes .nn{width:22px;height:22px;border-radius:50%;color:#fff;font-size:10.5px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-top:1px}\n.reperes b{color:var(--navy)}\n.reperes small{display:block;font-size:10px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3);margin-bottom:2px}\n.chiffres{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:4px 0 0}\n.chiffre{background:var(--bg);border-radius:10px 3px 10px 3px;padding:12px 14px}\n.chiffre b{display:block;font-size:22px;font-weight:800;color:var(--navy);font-variant-numeric:tabular-nums}\n.chiffre span{display:block;font-size:11.5px;line-height:1.5;font-weight:600;color:var(--ink-3);margin-top:3px}\n.sous-t{margin:20px 0 8px;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--teal)}\n.tableau{overflow-x:auto;margin:0 -24px;padding:0 24px}\ntable{width:100%;border-collapse:collapse;font-size:12px;font-variant-numeric:tabular-nums}\nth{font-size:9.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3);text-align:right;padding:9px 10px;border-bottom:1px solid var(--line);white-space:nowrap;vertical-align:bottom}\nth:first-child,td:first-child,th.g{text-align:left}\ntd{padding:9px 10px;border-bottom:1px solid var(--line-2);text-align:right;color:var(--ink-2);white-space:nowrap}\ntd.quoi{white-space:normal;min-width:240px;text-align:left;color:var(--ink-3);font-size:11.5px;line-height:1.45}\ntr.we td{background:#FFFCEB}\ntr.is-j td{background:#FFF6B8}\ntr.avenir td{color:#B4BECC}\ntd.est{font-weight:800;color:var(--teal)}\ntd .j{display:inline-block;min-width:36px;font-weight:800;color:var(--navy)}\ntd .dd{color:#A2AEBF}\ntbody tr:hover td{background:var(--teal-soft)}\n.pays-l{display:grid;grid-template-columns:minmax(90px,1.1fr) 1fr auto auto;gap:7px 12px;align-items:center;font-size:12px}\n.pays-l .h{font-size:9.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}\n.pays-l .h.r,.pays-l .v{text-align:right;font-variant-numeric:tabular-nums}\n.pays-l .p{font-weight:700;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.pays-l .t{height:9px;border-radius:5px;background:rgba(10,26,53,.07);overflow:hidden;display:flex}\n.pays-l .t i{display:block;height:100%;background:var(--navy)}\n.pays-l .t u{display:block;height:100%;background:repeating-linear-gradient(135deg,var(--teal) 0 4px,#7FC1C4 4px 8px)}\n.pays-l .v{color:var(--ink-3);font-weight:600}\n.pays-l .v.e{color:var(--teal);font-weight:800}\n.pages-l{display:grid;grid-template-columns:minmax(130px,1fr) minmax(0,2.4fr) auto auto auto;gap:9px 16px;align-items:center;font-size:12.5px}\n.pages-l .h{font-size:9.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}\n.pages-l .h.r,.pages-l .v{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}\n.pages-l .p{font-weight:700;color:var(--ink-2)}\n.pages-l .p.hors{color:var(--ink-3);font-weight:600}\n.pages-l .t{position:relative;height:12px;border-radius:6px;background:rgba(10,26,53,.06);overflow:hidden}\n.pages-l .t i{position:absolute;left:0;top:0;bottom:0;background:repeating-linear-gradient(135deg,var(--teal) 0 4px,#7FC1C4 4px 8px);border-radius:6px}\n.pages-l .t b{position:absolute;left:0;top:0;bottom:0;background:var(--navy);border-radius:6px}\n.pages-l .v{color:var(--ink-3);font-weight:600}\n.pages-l .v.o{color:var(--teal);font-weight:800}\n.pages-l .v.x{color:var(--navy);font-weight:800}\n.pages-l .v.x.hors{color:#B4BECC}\n.pages-tot{display:flex;gap:28px;flex-wrap:wrap;margin:0 0 16px;padding:14px 16px;border-radius:12px;background:var(--bg)}\n.pages-tot div b{display:block;font-size:22px;font-weight:800;color:var(--navy);font-variant-numeric:tabular-nums}\n.pages-tot div span{display:block;font-size:11.5px;color:var(--ink-3);font-weight:600;margin-top:2px}\n.note{margin:0;padding:14px 18px;background:#fff;border:1px solid #DCE3ED;border-radius:12px;font-size:12px;line-height:1.6;color:var(--ink-2)}\n.note b{color:var(--navy)}\n.maquette{max-width:1180px;margin:12px auto 0;font-size:11px;color:var(--ink-3);text-align:center}\n.imprime{display:none}\n@media (max-width:1060px){\n.cmp-h{display:none}\n.cmp-r{grid-template-columns:repeat(3,minmax(0,1fr))}\n.moment{grid-column:1 / -1}\n.verdict{grid-column:1 / -1;padding:12px 0 0;border-left:0;border-top:1px solid var(--line)}\n.cel::before{content:attr(data-an);display:block;font-size:10px;font-weight:800;letter-spacing:.12em;margin-bottom:4px}\n.cel.e26::before{color:var(--teal)} .cel.e22::before{color:var(--c22)} .cel.e18::before{color:var(--c18)}\n}\n@media (max-width:860px){\n.grille,.reperes{grid-template-columns:minmax(0,1fr)}\n.carte.hero{grid-template-columns:minmax(0,1fr)}\n.hero-bas{grid-template-columns:minmax(0,1fr)}\n.hb + .hb{border-left:0;border-top:1px solid var(--line)}\n.bil-g{grid-template-columns:repeat(2,minmax(0,1fr))}\n.bil-rec{grid-template-columns:minmax(0,1fr)}\n}\n@media (max-width:520px){\n.corps{gap:14px}\n.carte{padding:18px 16px 20px}\n.tableau{margin:0 -16px;padding:0 16px}\n.hero-g,.hero-d{padding:22px 18px}\n.hb{padding:14px 18px}\n.bil-g{gap:8px}\n.bil-t{padding:13px 12px}\n.bil-t b{font-size:19px}\n.brand-t{font-size:16px}\n.bar-r{width:100%}\n.cmp-r{grid-template-columns:minmax(0,1fr)}\n.seg{width:100%} .seg button{flex:1;white-space:normal}\n.effet{flex-direction:column;align-items:flex-start}\n.pages-l{grid-template-columns:minmax(0,1fr) auto auto}\n.pages-l .t,.pages-l .rap,.pages-l .h:nth-child(2){display:none}\n}\n@media print{\nhtml,body{background:#fff}\n.page{padding:0}\n.app{box-shadow:none;border:0;max-width:none}\n.tabs,.bar-r .btn,.seg,.maquette,.no-print{display:none!important}\n.corps{gap:14px}\n.grille,.reperes{grid-template-columns:repeat(2,minmax(0,1fr))}\n.carte.hero{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)}\n.hero-bas{grid-template-columns:repeat(3,minmax(0,1fr))}\n.hb + .hb{border-left:1px solid var(--line);border-top:0}\n.bil-g{grid-template-columns:repeat(4,minmax(0,1fr))}\n.bil-rec{grid-template-columns:repeat(3,minmax(0,1fr))}\n.bil-carte{break-inside:avoid}\n.cmp-h{display:grid}\n.cmp-r{grid-template-columns:minmax(150px,1.1fr) repeat(3,minmax(0,1fr)) minmax(170px,1.15fr)}\n.moment,.verdict{grid-column:auto} .verdict{padding:0 0 0 14px;border-left:1px solid var(--line);border-top:0}\n.cel::before{display:none}\n.carte,.intro,.note{box-shadow:none}\n.hero,.cmp-r,.graphe,.grille .carte,.reperes li,tr,.intro,.note,.effet{break-inside:avoid}\n.imprime{display:block;font-size:10px;color:var(--ink-3);margin:0}\n.tableau{overflow:visible} td.quoi{min-width:0}\n*{-webkit-print-color-adjust:exact;print-color-adjust:exact}\n}\n.tr-outils{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 16px}\n.tr-outils span{font-size:12px;font-weight:700;color:var(--ink-3)}\n.tr-outils div{display:flex;gap:8px;flex-wrap:wrap}\n@media print{.tr-outils{display:none!important}}";
  var TRAFIC_GABARIT = "<div class=\"tr-outils\"><span id=\"tampon\"></span><div><button class=\"btn btn--clair\" type=\"button\" id=\"exportPdf\">Rapport PDF</button><button class=\"btn btn--clair\" type=\"button\" id=\"exportCsv\">Données CSV</button></div></div><p class=\"imprime\" id=\"enteteImpression\"></p>\n<section class=\"intro\">\n<p class=\"sur\">Le trafic réel du site</p>\n<p>Le site respecte strictement les règles de la CNIL : <b>aucun visiteur n'est mesuré sans son accord</b>. Wix et Google ne comptent donc que ceux qui acceptent les cookies. Ceux qui les refusent, ne répondent pas au bandeau ou bloquent les statistiques visitent bien le site, sans laisser de trace dans les statistiques. Pour les retrouver, on croise chaque jour les statistiques avec <b>deux compteurs sans cookie</b> qui voient tout le monde : les journaux de Wix, qui notent chaque page ouverte sur tout le site, et la carte du village, qui compte chacune de ses ouvertures.</p>\n</section>\n<section class=\"carte hero\" aria-labelledby=\"heroT\">\n<div class=\"hero-g\">\n<p class=\"sur\" id=\"heroT\"></p>\n<p class=\"hero-n\" id=\"heroN\"></p>\n<p class=\"hero-v\" id=\"heroV\"></p>\n<p class=\"hero-s\" id=\"heroS\"></p>\n<span class=\"badge\" id=\"heroBadge\"></span>\n</div>\n<div class=\"hero-d\">\n<p class=\"sur\">Sur 10 visiteurs du site</p>\n<div class=\"gens\" id=\"gens\"></div>\n<ul class=\"gens-l\" id=\"gensL\"></ul>\n</div>\n<div class=\"hero-bas\" id=\"heroBas\"></div>\n</section>\n<section class=\"carte bil-carte\" aria-labelledby=\"bilT\">\n<div class=\"entete\"><div>\n<p class=\"sur\">Le bilan de l'édition</p>\n<h2 id=\"bilT\">La Route du Rhum 2026 en chiffres</h2>\n<p class=\"chapo\" id=\"bilS\"></p>\n</div>\n<button class=\"btn btn--clair no-print\" type=\"button\" id=\"exportRapport\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><path d=\"M14 3v6h6M9 14h6M9 18h4\"/></svg>Ouvrir le rapport pour la direction</button></div>\n<div class=\"bil-g\" id=\"bilG\"></div>\n<div class=\"tableau\"><table class=\"bil-tab\" id=\"bilTab\"></table></div>\n<div class=\"bil-rec\" id=\"bilRec\"></div>\n</section>\n<section class=\"carte\">\n<div class=\"entete\"><div>\n<p class=\"sur\">Comparer ce qui est comparable</p>\n<h2>2026 face à 2022 et 2018, à jours comparables</h2>\n<p class=\"chapo\">Les trois villages se terminent un dimanche, le jour où le départ était prévu : <b>le 01/11/2026, le 06/11/2022 et le 04/11/2018</b>. On les aligne sur ce dimanche, ce qui fait tomber chaque jour sur le même jour de la semaine dans les trois éditions. En 2022, le départ a été reporté de ce dimanche au mercredi 09/11 : les jours de course se comparent donc à partir du départ réel. Les chiffres de 2026 sont les visiteurs réels estimés ; ceux de 2018 et 2022, des statistiques générales de fréquentation.</p>\n</div></div>\n<div class=\"cmp\" id=\"cmp\"></div>\n</section>\n<section class=\"carte\">\n<div class=\"entete\">\n<div>\n<p class=\"sur\">Jour par jour</p>\n<h2>Les trois éditions autour du départ</h2>\n<p class=\"chapo\">Le village s’aligne sur le dimanche où le départ était prévu (les jours tombent sur le même jour de la semaine dans les trois éditions) ; le départ et la course, sur le départ réel. Les losanges sont les samedis et dimanches. Survoler une journée pour le détail, un repère pour son explication.</p>\n</div>\n<div class=\"seg\" role=\"tablist\" aria-label=\"Période du graphique\">\n<button type=\"button\" data-vue=\"avant\" class=\"is-on\">Le village, jour par jour</button>\n<button type=\"button\" data-vue=\"course\">Le départ et la course</button>\n</div>\n</div>\n<div class=\"legende\">\n<span><i class=\"l-est\"></i>2026, visiteurs réels estimés</span>\n<span><i class=\"l-mes\"></i>2026, comptés par les statistiques (« cookies acceptés »)</span>\n<span><i class=\"l-22\"></i><span id=\"leg22\">2022</span></span>\n<span><i class=\"l-18\"></i>2018</span>\n<span><i class=\"l-we\"></i>samedi ou dimanche</span>\n</div>\n<div class=\"graphe\" id=\"graphe\"><div class=\"bulle\" id=\"bulle\"></div></div>\n<ol class=\"reperes\" id=\"reperes\"></ol>\n</section>\n<section class=\"carte\">\n<div class=\"entete\"><div>\n<p class=\"sur\">Les pages ouvertes</p>\n<h2>Toutes les pages ouvertes, sans cookie</h2>\n<p class=\"chapo\" id=\"pagesS\"></p>\n</div></div>\n<div class=\"pages-l\" id=\"pages\"></div>\n<p class=\"petit\">La liste des skippers, la programmation et quelques autres pages ne servent pas au calcul : les statistiques y comptent une page vue à chaque filtre choisi, et l'Espace Rhum est surtout ouvert par des membres connectés.</p>\n</section>\n<div class=\"grille\">\n<section class=\"carte\">\n<p class=\"sur\">La méthode</p>\n<h2>Comment on estime le trafic réel</h2>\n<p class=\"txt\" style=\"margin-top:12px\">Chaque jour, les deux compteurs sans cookie (les journaux de Wix et la carte du village) sont comparés aux pages vues que les statistiques comptent sur les mêmes pages. <b>Le rapport donne le nombre de vrais visiteurs pour un visiteur compté</b>, appliqué ensuite à tout le site.</p>\n<div id=\"facteurs\"></div>\n<p class=\"petit\" id=\"facteursTxt\"></p>\n<p class=\"txt\" style=\"margin:14px 0 0\">La carte est le compteur le plus <b>prudent</b> : une carte quittée avant d'avoir fini de s'afficher n'est pas comptée. Les journaux comptent toutes les pages ouvertes, y compris celles quittées aussitôt et quelques robots. Le vrai trafic se situe entre les deux.</p>\n</section>\n<section class=\"carte\">\n<p class=\"sur\">Les angles morts</p>\n<h2>Ce que les statistiques ne voient pas</h2>\n<p class=\"txt\" style=\"margin-top:12px\">La part invisible n'est pas la même partout. Sur ordinateur, les bloqueurs de publicité s'ajoutent au refus des cookies.</p>\n<div class=\"chiffres\" id=\"appareils\"></div>\n<p class=\"sous-t\">Les réponses des assistants d'IA</p>\n<p class=\"txt\" id=\"iaTxt\"></p>\n<div id=\"iaGraphe\"></div>\n<p class=\"petit\">Google (ses résumés en tête des résultats) et Gemini répondent aussi avec les informations du site, sans visite et sans trace mesurable : ces réponses ne sont pas comptées ici.</p>\n</section>\n</div>\n<section class=\"carte\">\n<div class=\"entete\">\n<div>\n<p class=\"sur\">Le détail</p>\n<h2>Chaque jour, face au même moment en 2022 et 2018</h2>\n<p class=\"chapo\">Les week-ends sont surlignés. La ligne jaune est le jour du départ.</p>\n</div>\n<button class=\"btn btn--clair no-print\" type=\"button\" id=\"exportCsv2\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3v12m0 0-4-4m4 4 4-4M4 17v3h16v-3\"/></svg>Télécharger le tableau</button>\n</div>\n<div class=\"tableau\"><table id=\"table\"></table></div>\n</section>\n<div class=\"grille\">\n<section class=\"carte\">\n<p class=\"sur\">La provenance</p>\n<h2>D'où viennent les visiteurs</h2>\n<p class=\"chapo\" id=\"paysS\" style=\"margin-bottom:16px\"></p>\n<div class=\"pays-l\" id=\"pays\"></div>\n<p class=\"petit\">Un visiteur sans cookie ne laisse ni pays ni source : on le répartit comme les visiteurs comptés (partie hachurée). Ce que la mesure sans cookie sait de lui, c'est qu'il est un peu plus souvent sur ordinateur.</p>\n</section>\n<section class=\"carte\">\n<p class=\"sur\">Les éditions précédentes</p>\n<h2>Lire les chiffres de 2018 et 2022</h2>\n<p class=\"txt\" style=\"margin-top:12px\"><b>Les villages</b> : 12 jours en 2018 (du mercredi 24/10 au dimanche 04/11, départ ce dimanche) ; 13 jours en 2022 (du mardi 25/10 au dimanche 06/11, départ reporté au mercredi 09/11) ; 13 jours en 2026 (du mardi 20/10 au dimanche 01/11, départ ce dimanche, ouverture repoussée le 21/10 et village fermé le 23/10 par la tempête).</p>\n<p class=\"txt\">Ce sont les chiffres de l'ancien site, transmis par OC Sport, du dernier jeudi du village au cinquième jour de course pour 2018, et du dernier jour du village à la course pour 2022 : <b>les jours du village 2022 restent à demander</b>. <b>Ce sont des statistiques générales de fréquentation, pas les seuls visiteurs qui acceptaient les cookies</b> : sinon, 2026 serait de 20 à 40 % en dessous de 2018 et 2022, ce que dément l'affluence record du village. On les compare donc au trafic réel estimé de 2026 (OC Sport pourra le confirmer).</p>\n<p class=\"txt\">Le calendrier change tout. Le dimanche 06/11/2022, dernier jour du village, n'a fait que 58 973 visiteurs parce que la course n'est pas partie : le départ du mercredi en a fait 709 903. En 2026, le dernier jour du village est aussi le jour du départ, comme en 2018, et un dimanche de Toussaint.</p>\n<p class=\"txt\">La semaine compte aussi : sur le village 2026, <span id=\"effetTxt\"></span></p>\n<p class=\"txt\" style=\"margin:0\">La flotte aussi : 138 bateaux en 2022, 116 à 118 en 2026.</p>\n</section>\n</div>\n<p class=\"note\"><b>Ce que dit cet onglet, et ce qu'il ne dit pas.</b> Les chiffres « comptés » sont ceux de Google Analytics, avec cookie (Wix donne les mêmes à 7 à 9 % près, sauf le 31/10 et le 01/11, où il en a perdu). Le trafic réel est une estimation, avec sa fourchette. <span id=\"sources\"></span></p><p class=\"petit\" style=\"text-align:center;margin-top:16px\">Chiffres arrêtés au <span id=\"majTxt\"></span>, mis à jour chaque matin.</p>";
  function traficRemplir(hote, D, O) {
    var R = hote.shadowRoot || hote.attachShadow({ mode: 'open' });
    R.innerHTML = '<style>' + TRAFIC_CSS + '</style><div class="corps">' + TRAFIC_GABARIT + '</div>';
    var DEPART = '2026-11-01';
    var FACTEUR_DEPUIS = '2026-10-15';    
    var VILLAGE = '2026-10-20';
    var HIST = {
      2022: { depart: '2022-11-09', jours: { '2022-11-06': 58973, '2022-11-07': 40436, '2022-11-08': 75500, '2022-11-09': 709903,
        '2022-11-10': 954300, '2022-11-11': 827795, '2022-11-12': 718650, '2022-11-13': 720803 } },
      2018: { depart: '2018-11-04', jours: { '2018-11-01': 32348, '2018-11-02': 37518, '2018-11-03': 59448, '2018-11-04': 324125,
        '2018-11-05': 499207, '2018-11-06': 481133, '2018-11-07': 386215, '2018-11-08': 311322, '2018-11-09': 282793 } }
    };
    var FERIES = { '2018-11-01': 'Toussaint', '2022-11-11': 'Armistice', '2026-11-01': 'Toussaint', '2026-11-11': 'Armistice' };
    var COUL = { 2026: '#00676E', 2022: '#D9822B', 2018: '#8A97AB' };
    var NOTES26 = {
      '2026-10-20': 'Ouverture du village',
      '2026-10-21': 'Tempête, ouverture repoussée à 14 h 30',
      '2026-10-23': 'Village fermé toute la journée (tempête)',
      '2026-10-25': 'Premier dimanche du village',
      '2026-10-30': 'Menu du départ et cartographie ouverts, direct de France 3 sur l’accueil le soir',
      '2026-10-31': 'Veille du départ',
      '2026-11-01': 'Départ à 13 h 02'
    };
    var NOTES_H = {
      '2022-11-06': 'dimanche du départ prévu, reporté de trois jours', '2022-11-08': 'veille du départ', '2022-11-09': 'départ', '2022-11-10': 'pic de l’édition',
      '2018-11-01': 'Toussaint', '2018-11-02': 'pont de la Toussaint', '2018-11-03': 'veille du départ', '2018-11-04': 'départ', '2018-11-05': 'pic de l’édition'
    };

     
    function t0(iso) { return Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)); }
    function ecart(a, b) { return Math.round((t0(a) - t0(b)) / 864e5); }
    function plus(iso, n) { return new Date(t0(iso) + n * 864e5).toISOString().slice(0, 10); }
    var SEM = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
    var SEM_L = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    function js(iso) { return new Date(t0(iso)).getUTCDay(); }
    function sem(iso) { return SEM[js(iso)]; }
    function weekend(iso) { var w = js(iso); return w === 0 || w === 6; }
    function court(iso) { return iso.slice(8, 10) + '/' + iso.slice(5, 7); }
    function jm(iso) { return (+iso.slice(8, 10) === 1 ? '1<sup>er</sup>' : +iso.slice(8, 10)) + ' ' + MOIS[+iso.slice(5, 7) - 1]; }
    function long(iso) { return SEM_L[js(iso)] + ' ' + (+iso.slice(8, 10) === 1 ? '1er' : +iso.slice(8, 10)) + ' ' + MOIS[+iso.slice(5, 7) - 1]; }
    function lJ(J) { return J === 0 ? 'J' : 'J' + (J > 0 ? '+' : '-') + Math.abs(J); }
    function nf(n) { return Math.round(n).toLocaleString('fr-FR'); }
    function arr(n) { return n >= 10000 ? Math.round(n / 100) * 100 : Math.round(n); }
    function fx(x) { return x.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function pc(x) { var v = Math.round(x * 100); return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + ' %'; }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function chip(iso, extra) {
      if (extra) return '<span class="jr jr-ex">' + esc(extra) + '</span>';
      if (FERIES[iso]) return '<span class="jr jr-fe">' + FERIES[iso] + '</span>';
      return weekend(iso) ? '<span class="jr jr-we">week-end</span>' : '<span class="jr jr-sem">semaine</span>';
    }

     
    

    var J26 = {};
    




    


    function baseDe(r) { var ga = r.gu > 0; return { v: ga ? r.gu : r.v, s: ga ? (r.gse || r.s) : r.s, ga: ga, perte: ga && r.gu > r.v * 1.1 }; }
    var VALIDES = [];
    function facteurs(r) {
      var fc = r.j >= FACTEUR_DEPUIS && r.fc >= 1 ? r.fc : null;
      var fj = r.fj >= 1 && !(r.po != null && r.pv > 0 && r.po < r.pv) ? r.fj : null;
      var med = function (k) { var a = VALIDES.slice(-7).map(function (v) { return v[k]; }).filter(function (x) { return x > 0; }).sort(function (p, q) { return p - q; }); return a.length ? a[a.length >> 1] : null; };
      var repli = false, mesure = r.fc != null || r.fj != null;
      if (mesure) VALIDES.push({ fc: fc, fj: fj });
      if (mesure && fc == null && r.j >= FACTEUR_DEPUIS) { fc = med('fc'); repli = repli || fc != null; }
      if (r.fj != null && fj == null) { fj = med('fj'); repli = repli || fj != null; }
      return { fc: fc, fj: fj, repli: repli };
    }
    (D.jours || []).forEach(function (r) {
      var u = facteurs(r), B = baseDe(r), f = [u.fc, u.fj].filter(function (x) { return x > 0; });
      var lo = f.length ? Math.min.apply(null, f) : null, hi = f.length ? Math.max.apply(null, f) : null;
      var x = J26[r.j] = { j: r.j, mes: B.v, sessions: B.s, baseGA: B.ga, perteWix: B.perte, vues: r.pv, fb: lo, fh: hi, fc: u.fc, fj: u.fj, repli: u.repli,
        bas: lo ? B.v * lo : null, haut: hi ? B.v * hi : null, gpt: r.gpt, ia: r.ia, co: r.co, gc: r.gc, app: r.app, gaApp: r.gaApp, en: r.en,
        po: r.po, poEn: r.poEn, pic: r.pic };
      x.mil = lo ? (x.bas + x.haut) / 2 : null;
        x.sBas = lo ? B.s * lo : null; x.sHaut = hi ? B.s * hi : null; x.sMil = lo ? (x.sBas + x.sHaut) / 2 : null;
    });
    var MAJ = D.maj, L = J26[MAJ], JMAJ = ecart(MAJ, DEPART);
    function jour26(J) { return J26[plus(DEPART, J)] || null; }
    function hist(an, J) { var h = HIST[an], d = plus(h.depart, J); return { d: d, v: h.jours[d] == null ? null : h.jours[d] }; }
    


    var VILLAGES = { 2026: { debut: '2026-10-20', fin: '2026-11-01' }, 2022: { debut: '2022-10-25', fin: '2022-11-06' }, 2018: { debut: '2018-10-24', fin: '2018-11-04' } };
    function histV(an, K) { var d = plus(VILLAGES[an].fin, K), v = HIST[an].jours[d]; return { d: d, v: v == null ? null : v, n: ecart(d, VILLAGES[an].debut) + 1 }; }
     
    function histT(an, J) { return J < 0 ? histV(an, J) : hist(an, J); }

    R.getElementById('tampon').textContent = 'Chiffres du ' + sem(MAJ) + ' ' + court(MAJ) + ' (' + lJ(JMAJ) + ')';
    R.getElementById('majTxt').textContent = long(MAJ) + ' 2026';
    R.getElementById('enteteImpression').textContent = 'Route du Rhum 2026, rapport trafic. Chiffres arrêtés au ' + long(MAJ) + ' 2026 (' + lJ(JMAJ) + '), édité le ' + new Date().toLocaleDateString('fr-FR') + '.';

     
    var cumul = { mes: 0, bas: 0, haut: 0, ses: 0, vBas: 0, vHaut: 0, gpt: 0, mob: 0, bur: 0, gaMob: 0, gaBur: 0 };
    Object.keys(J26).forEach(function (k) {
      var r = J26[k]; if (k < VILLAGE || r.bas == null) return;
      cumul.mes += r.mes; cumul.bas += r.bas; cumul.haut += r.haut; cumul.gpt += r.gpt;
      cumul.ses += r.sessions; cumul.vBas += r.sessions * r.fb; cumul.vHaut += r.sessions * r.fh;
      if (r.app) { cumul.mob += r.app.mobile; cumul.bur += r.app.bureau; }
      if (r.gaApp) { cumul.gaMob += r.gaApp.mobile || 0; cumul.gaBur += r.gaApp.desktop || 0; }
    });
    var facteurMoyen = (cumul.bas + cumul.haut) / 2 / cumul.mes;
    var gpt0 = J26['2026-10-08'] ? J26['2026-10-08'].gpt : null;
    var record = Object.keys(J26).every(function (k) { return J26[k].mes <= L.mes; });

     
    function effet(jour) {
      var r = [];
      Object.keys(J26).forEach(function (d) {
        if (d < VILLAGE || js(d) !== jour) return;
        var av = [], ap = [];
        for (var k = 1; k <= 6 && (av.length < 2 || ap.length < 2); k++) {
          var a = plus(d, -k), b = plus(d, k);
          if (av.length < 2 && !weekend(a) && J26[a] && a >= VILLAGE) av.push(J26[a].mes);
          if (ap.length < 2 && !weekend(b) && J26[b]) ap.push(J26[b].mes);
        }
        if (av.length === 2 && ap.length === 2) r.push(J26[d].mes / ((av[0] + av[1] + ap[0] + ap[1]) / 4));
      });
      return r.length ? { r: r.reduce(function (s, x) { return s + x; }, 0) / r.length, n: r.length } : null;
    }
    var EDIM = effet(0), ESAM = effet(6);

     
    (function () {
      var partMes = L.mes / L.mil, n = Math.round(partMes * 10);
      R.getElementById('heroT').textContent = 'Le vrai trafic, ' + long(MAJ);
      R.getElementById('heroN').innerHTML = '≈ ' + nf(arr(L.sMil)) + '<small>connexions</small>';
      R.getElementById('heroS').innerHTML = 'entre <b>' + nf(arr(L.sBas)) + '</b> et <b>' + nf(arr(L.sHaut)) + '</b> connexions, alors que ' + (L.baseGA ? 'Google Analytics' : 'Wix') + ' n’en compte que ' + nf(L.sessions) + ' avec cookie : environ un visiteur sur deux accepte les cookies.';
      R.getElementById('heroV').innerHTML = 'et ≈ ' + nf(arr(L.mil)) + ' visiteurs uniques, dont ' + nf(L.mes) + ' comptés avec cookie <small>(une même personne peut se connecter plusieurs fois)</small>';
      R.getElementById('heroBadge').textContent = record ? 'Le record de l’édition jusqu’ici' : JMAJ > 0 ? JMAJ + (JMAJ === 1 ? 'er' : 'e') + ' jour de course' : JMAJ === 0 ? 'Le jour du départ' : lJ(JMAJ) + ' avant le départ';
      var homme = function (vu) {
        return '<svg viewBox="0 0 24 40" aria-hidden="true"><circle cx="12" cy="7" r="6" fill="' + (vu ? '#0A1A35' : 'url(#hg)') + '"' + (vu ? '' : ' stroke="#00676E" stroke-width="1.4"') + '/>' +
          '<path d="M2 38V24c0-6 4.5-10 10-10s10 4 10 10v14z" fill="' + (vu ? '#0A1A35' : 'url(#hg)') + '"' + (vu ? '' : ' stroke="#00676E" stroke-width="1.4"') + '/></svg>';
      };
      var defs = '<svg width="0" height="0" style="position:absolute"><defs><pattern id="hg" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#E4F0F0"/><line x1="0" y1="0" x2="0" y2="5" stroke="#00676E" stroke-width="1.6"/></pattern></defs></svg>';
      var g = defs; for (var i = 0; i < 10; i++) g += homme(i < n);
      R.getElementById('gens').innerHTML = g;
      R.getElementById('gensL').innerHTML =
        '<li><i class="pt pt-mes"></i><span><b>' + n + '</b> acceptent les cookies. Wix et Google les comptent : ' + nf(L.mes) + ' ce jour-là.</span></li>' +
        '<li><i class="pt pt-inv"></i><span><b>' + (10 - n) + '</b> refusent les cookies, ignorent le bandeau ou bloquent les statistiques. Invisibles pour les statistiques : environ ' + nf(arr(L.mil - L.mes)) + '.</span></li>';
      var definition = '<p class="def"><b>Visiteur ou visite ?</b> Un visiteur est une personne, que les statistiques ne reconnaissent d’une page à l’autre que grâce aux cookies. Une visite est un passage sur le site : une même personne peut en faire plusieurs. Sans cookie, on compte des pages ouvertes et des visites, jamais des personnes : les visiteurs réels sont estimés, et sur plusieurs jours on additionne les visites.</p>';
      R.getElementById('heroBas').innerHTML =
        '<div class="hb"><b>≈ ' + nf(Math.round((cumul.vBas + cumul.vHaut) / 2 / 1000) * 1000) + '</b><span>visites (connexions) depuis l’ouverture du village le 20/10, dont <em>' + nf(cumul.ses) + '</em> comptées (« cookies acceptés »)</span></div>' +
        (L.po ? '<div class="hb"><b>' + nf(L.po) + '</b><span>pages ouvertes le ' + court(MAJ) + ', jusqu’à <em>' + nf(L.pic.pages) + ' à la minute</em> (' + L.pic.heure.replace(':', ' h ') + ')</span></div>'
          : '<div class="hb"><b>×' + fx(L.mil / L.mes) + '</b><span>vrais visiteurs pour un visiteur compté le ' + court(MAJ) + '</span></div>') +
        '<div class="hb"><b>' + nf(L.gpt) + '</b><span>réponses données par ChatGPT avec le site le ' + court(MAJ) + (gpt0 ? ', <em>' + (Math.round(L.gpt / gpt0 * 10) / 10).toLocaleString('fr-FR') + ' fois plus</em> que le 08/10' : '') + '</span></div>' + definition;
    })();

     
    



    var DEBUT_SAISON = '2026-05-25', DEBUT_MESURE = '2026-10-01', FIN_COURSE = '2026-12-03', FIN_RAPPORT = '2026-12-20', MAJ_R = MAJ < FIN_RAPPORT ? MAJ : FIN_RAPPORT;
    var AVANT_SAISON = (D.avant || []).filter(function (r) { return r.j >= DEBUT_SAISON && r.j < DEBUT_MESURE; });
    function periode(de, a) {
      var p = { jours: 0, sBas: 0, sHaut: 0, ses: 0, po: 0, poEn: 0, poJours: 0, gpt: 0, ia: 0 };
      Object.keys(J26).forEach(function (d) {
        var r = J26[d]; if (d < de || d > a || d > MAJ_R) return;
        p.jours++;
        if (r.sBas != null) { p.sBas += r.sBas; p.sHaut += r.sHaut; }
        p.ses += r.sessions || 0; p.gpt += r.gpt || 0; p.ia += r.ia || 0;
        if (r.po != null) { p.po += r.po; p.poEn += r.poEn || 0; p.poJours++; }
      });
      p.sMil = (p.sBas + p.sHaut) / 2;
      return p;
    }
    var PRE_SAISON = { jours: AVANT_SAISON.length, sBas: 0, sHaut: 0, sMil: 0, ses: 0, pv: 0, po: 0, poEn: 0, poJours: 0, gpt: 0, ia: 0 };
    AVANT_SAISON.forEach(function (r) { PRE_SAISON.ses += r.s || 0; PRE_SAISON.pv += r.pv || 0; PRE_SAISON.gpt += r.gpt || 0; });
    var finC = MAJ_R < FIN_COURSE ? MAJ_R : FIN_COURSE;
    var BILAN = [
      { cle: 'mai', nom: 'De mai à septembre', quand: 'du 25/05 au 30/09, visites avec cookie seulement', compte: true, p: PRE_SAISON },
      { cle: 'avant', nom: 'Avant le village', quand: 'du 01/10 au 19/10', p: periode(DEBUT_MESURE, plus(VILLAGE, -1)) },
      { cle: 'village', nom: 'Le village', quand: 'du 20/10 au 31/10', p: periode(VILLAGE, plus(DEPART, -1)) },
      { cle: 'depart', nom: 'Le jour du départ', quand: 'le 01/11', p: periode(DEPART, DEPART) },
      { cle: 'course', nom: 'La course', quand: 'du 02/11 au ' + court(finC) + (finC === FIN_COURSE ? ', fermeture de la ligne d’arrivée' : ''), p: periode(plus(DEPART, 1), FIN_COURSE) },
      { cle: 'apres', nom: 'Après la course', quand: 'du ' + court(plus(FIN_COURSE, 1)) + ' au ' + court(MAJ_R), p: periode(plus(FIN_COURSE, 1), FIN_RAPPORT) },
      { cle: 'tout', nom: 'Toute la période mesurée', quand: 'du 01/10 au ' + court(MAJ_R), p: periode(DEBUT_MESURE, FIN_RAPPORT), tot: true }
    ].filter(function (x) { return x.p.jours > 0 || x.cle !== 'apres'; });
    var ligneBilan = function (cle) { return BILAN.filter(function (x) { return x.cle === cle; })[0]; };
    var BIL = ligneBilan('tout').p, BIL_V = ligneBilan('village').p;
    var RECORDS = (function () {
      var fort = null, fortV = null, pic = null;
      Object.keys(J26).forEach(function (d) {
        var r = J26[d]; if (d < VILLAGE) return;
        if (r.sMil != null && (!fort || r.sMil > fort.sMil)) fort = r;
        if (d < DEPART && r.sMil != null && (!fortV || r.sMil > fortV.sMil)) fortV = r;
        if (r.pic && (!pic || r.pic.pages > pic.pic.pages)) pic = r;
      });
      return { fort: fort, fortV: fortV, pic: pic };
    })();
    (function () {
      var b = BIL, partEn = b.po ? b.poEn / b.po : 0, uneSur = b.ses ? Math.round(b.sMil / b.ses) : null;
      R.getElementById('bilS').innerHTML = 'Tout ce que le site a mesuré du 01/10 au ' + long(MAJ_R) + ', additionné jour par jour. De mai à septembre, seules les visites avec cookie sont comptées, et rien n’est conservé avant le 25/05. Les jours de plus forte affluence, les journaux de Wix ont noté moins de pages que Google Analytics n’a compté de visites, si bien que les pages ouvertes sont un minimum' +
        '. Les connexions sont estimées, visiteurs sans cookie compris ; les pages ouvertes sont comptées sans cookie ; les visites comptées sont celles des statistiques, avec cookie.';
      R.getElementById('bilG').innerHTML =
        '<div class="bil-t bil-fort"><b>≈ ' + nf(arr(b.sMil)) + '</b><span>connexions en ' + b.jours + ' jours, entre <em>' + nf(arr(b.sBas)) + '</em> et <em>' + nf(arr(b.sHaut)) + '</em></span></div>' +
        '<div class="bil-t"><b>' + nf(b.po) + '</b><span>pages ouvertes, comptées sans cookie, dont <em>' + nf(b.poEn) + '</em> en anglais (' + Math.round(partEn * 100) + '\u202f%)</span></div>' +
        '<div class="bil-t"><b>' + nf(b.ses) + '</b><span>visites comptées avec cookie' + (uneSur > 1 ? ', environ <em>une sur ' + (['', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'][uneSur] || uneSur) + '</em>' : '') + '</span></div>' +
        '<div class="bil-t"><b>' + nf(b.gpt) + '</b><span>réponses de ChatGPT avec le site, et <em>' + nf(b.ia) + '</em> visites venues d’une IA</span></div>';
      var t = '<thead><tr><th>Période</th><th>Jours</th><th>Connexions</th><th>Par jour</th><th>Pages ouvertes</th><th>Dont en anglais</th><th>Visites comptées</th><th>Réponses de ChatGPT</th></tr></thead><tbody>';
      BILAN.forEach(function (x) {
        var p = x.p;
        t += '<tr' + (x.tot ? ' class="bil-tot"' : '') + '><td><b>' + x.nom + '</b><small>' + x.quand + '</small></td><td>' + p.jours + '</td>' +
          '<td>' + (x.compte ? 'non mesurées' : p.sMil ? '≈ ' + nf(arr(p.sMil)) : '—') + '</td><td>' + (p.sMil && p.jours ? '≈ ' + nf(arr(p.sMil / p.jours)) : '—') + '</td>' +
          '<td>' + (p.poJours ? nf(p.po) : '—') + '</td><td>' + (p.poJours ? nf(p.poEn) : '—') + '</td><td>' + nf(p.ses) + '</td><td>' + nf(p.gpt) + '</td></tr>';
      });
      R.getElementById('bilTab').innerHTML = t + '</tbody>';
      var RC = RECORDS, rec = '';
      if (RC.fort) rec += '<div class="bil-r"><p class="sur">Le jour le plus fort</p><b>≈ ' + nf(arr(RC.fort.sMil)) + '</b><span>connexions, ' + long(RC.fort.j) + '</span></div>';
      if (RC.fortV) rec += '<div class="bil-r"><p class="sur">Le plus fort du village</p><b>≈ ' + nf(arr(RC.fortV.sMil)) + '</b><span>connexions, ' + long(RC.fortV.j) + '</span></div>';
      if (RC.pic) rec += '<div class="bil-r"><p class="sur">Le pic à la minute</p><b>' + nf(RC.pic.pic.pages) + '</b><span>pages ouvertes en une minute, ' + long(RC.pic.j) + ' à ' + RC.pic.pic.heure.replace(':', ' h ') + '</span></div>';
      R.getElementById('bilRec').innerHTML = rec;
    })();

     
    

    (function () {
      function verdict(r, ref, an) {
        if (!r || r.mil == null || ref == null) return '';
        var e = r.mil / ref - 1, eb = r.bas / ref - 1, eh = r.haut / ref - 1, cls, t;
        if (eb >= 0) { cls = 'vd-ok'; t = 'Visiteurs : au-dessus de ' + an + ' (' + pc(e) + ')'; }
        else if (eh < 0) { cls = 'vd-bas'; t = 'Visiteurs : en dessous de ' + an + ' (' + pc(e) + ')'; }
        else { cls = 'vd-egal'; t = 'Visiteurs : au niveau de ' + an + ' (' + pc(e) + ')'; }
        return '<span class="vd ' + cls + '">' + t + '</span>';
      }
      function cel26(r, d, note) {
        var tete = '<div class="cel e26" data-an="2026"><span class="d">' + sem(d) + ' ' + court(d) + ' ' + chip(d) + '</span>';
        if (!r || r.mil == null) return tete + '<span class="v vide">à venir</span>' + (note ? '<span class="n">' + esc(note) + '</span>' : '') + '</div>';
        return tete + '<span class="v">\u2248\u00a0' + nf(arr(r.sMil)) + '<small class="u"> connexions</small></span><span class="n">de ' + nf(arr(r.sBas)) + ' à ' + nf(arr(r.sHaut)) + ', dont ' + nf(r.sessions) + ' comptées avec cookie' + (r.perteWix ? ' (Wix en a perdu ce jour-là)' : '') + '</span>' +
            '<span class="n n2"><b>\u2248\u00a0' + nf(arr(r.mil)) + ' visiteurs uniques</b>, dont ' + nf(r.mes) + ' comptés avec cookie (environ un sur deux accepte)' + (r.repli ? ' ; mesure du jour incomplète, redressé avec les jours d\u2019avant' : '') + (note ? ' ; ' + esc(note) : '') + '</span></div>';
      }
      function celH(an, d, extra, note, vide) {
        var v = HIST[an].jours[d];
        return '<div class="cel e' + String(an).slice(2) + '" data-an="' + an + '"><span class="d">' + sem(d) + ' ' + court(d) + ' ' + chip(d, extra) + '</span>' +
          (v == null ? '<span class="v vide">' + (vide || 'non connu') + '</span>' : '<span class="v">' + nf(v) + '<small class="u"> visiteurs</small></span>') + (note ? '<span class="n">' + note + '</span>' : '') + '</div>';
      }
      function ligne(moment, sous, c26, c22, c18, vd, lecture, avenir) {
        return '<div class="cmp-r' + (avenir ? ' is-avenir' : '') + '"><div class="moment"><b>' + moment + '</b><span>' + sous + '</span></div>' + c26 + c22 + c18 +
          '<div class="verdict">' + vd + (lecture ? '<p>' + lecture + '</p>' : '') + '</div></div>';
      }
      var attente22 = '<span class="vd vd-attente">2022 : chiffre à demander</span>';
      var h = '<p class="cmp-g">Les derniers jours du village, alignés sur le dimanche où le départ était prévu</p>' +
        '<div class="cmp-h"><span>Le moment</span><span class="e26">2026</span><span class="e22">2022</span><span class="e18">2018</span><span>La lecture</span></div>';
      var VEILLES = [
        [-3, 'Le jeudi avant le départ', 'En 2018, c\u2019était la Toussaint, un jour férié.'],
        [-2, 'Le vendredi avant le départ', 'En 2018, le vendredi du pont de la Toussaint.'],
        [-1, 'Le samedi, veille du départ', 'La veille du départ en 2018 comme en 2026 ; en 2022, la veille du départ prévu.']
      ];
      VEILLES.forEach(function (x) {
        var d26 = plus(VILLAGES[2026].fin, x[0]), r = J26[d26], a = histV(2022, x[0]), b = histV(2018, x[0]);
        var vd = (r && r.mil != null) ? verdict(r, b.v, '2018') + (a.v != null ? verdict(r, a.v, '2022') : attente22) : '<span class="vd vd-attente">À venir</span>';
        h += ligne(x[1], (ecart(d26, VILLAGES[2026].debut) + 1) + '<sup>e</sup> jour du village en 2026 et 2022, ' + b.n + '<sup>e</sup> en 2018',
          cel26(r, d26), celH(2022, a.d, null, null, 'non transmis'), celH(2018, b.d, b.d === '2018-11-02' ? 'pont de la Toussaint' : null), vd, x[2], !(r && r.mil != null));
      });
      var dD = VILLAGES[2026].fin, rD = J26[dD];
      h += '<p class="cmp-g">Le dimanche du départ prévu, dernier jour du village</p>';
      h += ligne('Le dimanche du départ', '13<sup>e</sup> jour du village en 2026 et 2022, 12<sup>e</sup> en 2018',
        cel26(rD, dD, 'départ à 13 h 02'),
        celH(2022, '2022-11-06', 'départ reporté', 'le village ferme, la course ne part pas ; elle part le mer. 09/11 : <b>709\u00a0903</b>'),
        celH(2018, '2018-11-04', 'départ', 'la course part à la fin du village'),
        rD && rD.mil != null ? verdict(rD, 324125, '2018') : '<span class="vd vd-attente">À venir, dimanche 13 h 02</span>',
        'Le seul jour commun aux trois éditions. 2018 et 2026 partent ce dimanche, 2022 a attendu trois jours : le repère est 2018. Le chiffre de 2022 montre ce que pèse le village seul, sans le départ.', !(rD && rD.mil != null));
      h += '<p class="cmp-g">Les jours de course, alignés sur le départ réel</p>';
      [[1, 'Le lendemain du départ', 'Le jour le plus fort en 2018 comme en 2022.'], [2, 'Le surlendemain', 'En 2022, le vendredi 11/11, jour férié (Armistice).']].forEach(function (x) {
        var d = plus(DEPART, x[0]), r = J26[d], a = hist(2022, x[0]), b = hist(2018, x[0]);
        h += ligne(x[1], lJ(x[0]), cel26(r, d), celH(2022, a.d), celH(2018, b.d),
          r && r.mil != null ? verdict(r, b.v, '2018') + verdict(r, a.v, '2022') : '<span class="vd vd-attente">À venir</span>', x[2], !(r && r.mil != null));
      });
      R.getElementById('cmp').innerHTML = h;

      if (EDIM && false) {
        var barres = [1, 1, 1, 1, 1, ESAM ? ESAM.r : 1, EDIM.r].map(function (x, i) { return '<i class="' + (i >= 5 ? 'we' : '') + '" style="height:' + Math.round(40 * x) + 'px" title="' + ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'][i] + '"></i>'; }).join('');
        R.getElementById('effet').innerHTML = '<div class="effet-b" aria-hidden="true">' + barres + '</div><p><b>L’effet du jour de la semaine, mesuré sur le village.</b> Un dimanche attire ' + pc(EDIM.r - 1) +
          ' de visiteurs par rapport aux jours de semaine qui l’entourent' + (ESAM ? ', un samedi ' + (Math.abs(ESAM.r - 1) < 0.05 ? 'autant qu’un jour de semaine' : pc(ESAM.r - 1)) : '') +
          '. Mesuré sur ' + (EDIM.n === 1 ? 'le seul week-end complet du village jusqu’ici (24 et 25/10)' : EDIM.n + ' week-ends') + ', à confirmer avec le suivant.</p>';
      }
    })();

    if (EDIM) R.getElementById('effetTxt').textContent = 'un dimanche attire environ ' + pc(EDIM.r - 1).replace('+', '') + ' de visiteurs de plus qu’un jour de semaine' + (ESAM && Math.abs(ESAM.r - 1) < 0.05 ? ', un samedi autant qu’un jour de semaine' : '') + ' (mesuré sur ' + (EDIM.n === 1 ? 'un seul week-end' : EDIM.n + ' week-ends') + ').';

     
    var REPERES = [];
    function rep(an, d, titre, texte) { REPERES.push({ an: an, d: d, J: ecart(d, an === 2026 ? DEPART : HIST[an].depart), K: ecart(d, VILLAGES[an].fin), titre: titre, texte: texte }); }
    (function () {
      var r;
      if ((r = J26['2026-10-20']) && r.mil != null) rep(2026, '2026-10-20', 'Ouverture du village', 'Environ ' + nf(arr(r.mil)) + ' visiteurs réels : le site change d’échelle d’un coup.');
      if ((r = J26['2026-10-21'])) rep(2026, '2026-10-21', 'Tempête, ouverture repoussée à 14 h 30', 'Le site monte quand même : on vient vérifier si le village ouvre.');
      if ((r = J26['2026-10-23'])) rep(2026, '2026-10-23', 'Village fermé toute la journée', 'Tempête. Le site ne baisse pas pour autant, il dépasse même la veille.');
      if (false) rep(2026, '2026-10-25', 'Premier dimanche du village', 'Environ ' + nf(arr(r.mil)) + ' visiteurs réels, ' + pc((EDIM ? EDIM.r : 1) - 1) + ' par rapport aux jours de semaine voisins.');
      if (record && L.mil != null) rep(2026, MAJ, 'Record de l’édition', 'Environ ' + nf(arr(L.mil)) + ' visiteurs réels (' + nf(arr(L.bas)) + ' à ' + nf(arr(L.haut)) + ').');
      rep(2026, '2026-11-01', 'Départ à 13 h 02', 'Un dimanche de Toussaint, comme le départ de 2018 un dimanche.');
      rep(2022, '2022-11-06', 'Le dimanche du départ prévu', 'Dimanche 06/11/2022, le départ devait être donné ; il est reporté de trois jours. Village plein, tout le monde vient aux nouvelles.');
      rep(2022, '2022-11-09', 'Départ de 2022', 'Un mercredi, après trois jours d’attente.');
      rep(2018, '2018-11-01', 'Toussaint 2018', 'Jeudi 01/11/2018, jour férié, puis le pont du vendredi.');
      rep(2018, '2018-11-04', 'Départ de 2018', 'Un dimanche, comme en 2026.');
    })();
    REPERES.forEach(function (p, i) { p.n = i + 1; });
    R.getElementById('reperes').innerHTML = REPERES.map(function (p) {
      return '<li data-n="' + p.n + '"><span class="nn" style="background:' + COUL[p.an] + '">' + p.n + '</span><span><small>' + p.an + ' · ' + lJ(p.J) + ' · ' + sem(p.d) + ' ' + court(p.d) +
        '</small><b>' + esc(p.titre) + '.</b> ' + esc(p.texte) + '</span></li>';
    }).join('');

     
     
    var JFIN = Math.max(5, JMAJ);
    var VUES = { avant: { de: -12, a: -1 }, course: { de: -3, a: JFIN } };
    var vue = (O && O.vue) || 'avant';
    R.querySelectorAll('.seg button').forEach(function (x) { x.classList.toggle('is-on', x.getAttribute('data-vue') === vue); });
    function pas(max) {
      var p = Math.pow(10, Math.floor(Math.log10(max / 5))), c = [1, 2, 2.5, 5, 10];
      for (var i = 0; i < c.length; i++) if (max / (c[i] * p) <= 5) return c[i] * p;
      return 10 * p;
    }
    function chemin(pts) {
      var d = '', ouvert = false;
      pts.forEach(function (p) { if (!p) { ouvert = false; return; } d += (ouvert ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); ouvert = true; });
      return d;
    }
    function point(x, y, couleur, we, creux, rayon) {
      var r = rayon || (creux ? 4 : 3.6);
      if (we) return '<rect x="' + (x - r - 1) + '" y="' + (y - r - 1) + '" width="' + (2 * r + 2) + '" height="' + (2 * r + 2) + '" transform="rotate(45 ' + x + ' ' + y + ')" fill="' + (creux ? '#fff' : couleur) + '" stroke="' + couleur + '" stroke-width="2"/>';
      return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (creux ? '#fff' : couleur) + '" stroke="' + couleur + '" stroke-width="2"/>';
    }
    function dessiner() {
      var boite = R.getElementById('graphe'), W = boite.clientWidth, petit = W < 560, H = petit ? 270 : 360;
      if (W < 120) return;
      var m = { g: petit ? 46 : 62, d: 16, h: 34, b: 46 };
      var v = VUES[vue], Js = [];
      for (var J = v.de; J <= v.a; J++) Js.push(J);
       
      var parVillage = vue === 'avant', H22 = function (J) { return parVillage ? histV(2022, J) : hist(2022, J); }, H18 = function (J) { return parVillage ? histV(2018, J) : hist(2018, J); };
      var lignes = Js.map(function (J) { return { J: J, d: plus(DEPART, J), r: jour26(J), h22: H22(J), h18: H18(J) }; });
      R.getElementById('leg22').textContent = parVillage && lignes.every(function (l) { return l.h22.v == null; }) ? '2022 (jours du village non transmis)' : '2022';
      var max = 0;
      lignes.forEach(function (l) { [l.r && l.r.haut, l.r && l.r.mes, l.h22.v, l.h18.v].forEach(function (x) { if (x > max) max = x; }); });
      var st = pas(max * 1.05), haut = Math.ceil(max * 1.05 / st) * st;
      var X = function (J) { return m.g + (J - v.de) / (v.a - v.de) * (W - m.g - m.d); };
      var Y = function (x) { return m.h + (1 - x / haut) * (H - m.h - m.b); };
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" height="' + H + '" role="img" aria-label="Visiteurs par jour en 2026, 2022 et 2018">';
      s += '<defs><pattern id="hach" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="rgba(0,103,110,.09)"/><line x1="0" y1="0" x2="0" y2="6" stroke="rgba(0,103,110,.2)" stroke-width="2"/></pattern></defs>';
      var demi = (X(v.de + 1) - X(v.de)) / 2;
      (parVillage ? [{ de: -12, a: -1, t: 'Le village, jusqu’à la veille du dimanche du départ' }] : [{ de: -13, a: -1, t: 'Le village' }, { de: 0, a: 0, t: 'Départ' }, { de: 1, a: JFIN, t: 'La course' }]).forEach(function (p) {
        var a = Math.max(p.de, v.de), b = Math.min(p.a, v.a); if (a > b) return;
        var x1 = Math.max(m.g, X(a) - demi), x2 = Math.min(W - m.d, X(b) + demi);
        if (p.t === 'Départ') s += '<rect x="' + x1 + '" y="' + m.h + '" width="' + (x2 - x1) + '" height="' + (H - m.h - m.b) + '" fill="#FCF150" opacity=".3"/>';
        s += '<text class="phase" x="' + ((x1 + x2) / 2) + '" y="' + (m.h - 14) + '" text-anchor="middle">' + p.t + '</text>';
        s += '<line x1="' + (x1 + 4) + '" x2="' + (x2 - 4) + '" y1="' + (m.h - 8) + '" y2="' + (m.h - 8) + '" stroke="#D5DCE6" stroke-width="2" stroke-linecap="round"/>';
      });
      for (var g = 0; g <= haut + 1; g += st) {
        s += '<line x1="' + m.g + '" x2="' + (W - m.d) + '" y1="' + Y(g) + '" y2="' + Y(g) + '" stroke="' + (g ? '#EEF2F7' : '#C9D3E1') + '"/>';
        s += '<text class="axe" x="' + (m.g - 8) + '" y="' + (Y(g) + 3.5) + '" text-anchor="end">' + (g >= 1e6 ? (g / 1e6).toLocaleString('fr-FR') + ' M' : nf(g)) + '</text>';
      }
      var pasX = petit && Js.length > 9 ? 2 : 1, compact = (W - m.g - m.d) / (Js.length - 1) * pasX < 60;
      Js.forEach(function (J, i) {
        if (i % pasX && J !== 0) return;
        var d = plus(DEPART, J);
        s += '<text class="axe" x="' + X(J) + '" y="' + (H - m.b + 17) + '" text-anchor="middle">' + (parVillage ? (compact ? '' : 'jour ') + (ecart(d, VILLAGES[2026].debut) + 1) : lJ(J)) + '</text>';
        s += '<text class="axe-d" x="' + X(J) + '" y="' + (H - m.b + 31) + '" text-anchor="middle"' + (weekend(d) ? ' style="fill:#8A6A00;font-weight:800"' : '') + '>' + (compact ? court(d) : sem(d) + ' ' + court(d)) + '</text>';
      });
      var bande = lignes.filter(function (l) { return l.r && l.r.bas != null; });
      if (bande.length) {
        var dd = bande.map(function (l, i) { return (i ? 'L' : 'M') + X(l.J).toFixed(1) + ',' + Y(l.r.haut).toFixed(1); }).join('') +
          bande.slice().reverse().map(function (l) { return 'L' + X(l.J).toFixed(1) + ',' + Y(l.r.bas).toFixed(1); }).join('') + 'Z';
        s += '<path d="' + dd + '" fill="url(#hach)"/>';
      }
      s += '<path d="' + chemin(lignes.map(function (l) { return l.r ? [X(l.J), Y(l.r.mes)] : null; })) + '" fill="none" stroke="#0A1A35" stroke-width="1.6" stroke-dasharray="5 4"/>';
      [[2022, 'h22'], [2018, 'h18']].forEach(function (a) {
        s += '<path d="' + chemin(lignes.map(function (l) { return l[a[1]].v != null ? [X(l.J), Y(l[a[1]].v)] : null; })) + '" fill="none" stroke="' + COUL[a[0]] + '" stroke-width="2.6" stroke-linejoin="round"/>';
      });
      s += '<path d="' + chemin(lignes.map(function (l) { return l.r && l.r.mil != null ? [X(l.J), Y(l.r.mil)] : null; })) + '" fill="none" stroke="' + COUL[2026] + '" stroke-width="3.4" stroke-linejoin="round"/>';
      lignes.forEach(function (l) {
        if (l.r) s += point(X(l.J), Y(l.r.mes), '#0A1A35', weekend(l.d), false, 2.4);
        if (l.h22.v != null) s += point(X(l.J), Y(l.h22.v), COUL[2022], weekend(l.h22.d), false);
        if (l.h18.v != null) s += point(X(l.J), Y(l.h18.v), COUL[2018], weekend(l.h18.d), false);
        if (l.r && l.r.mil != null) s += point(X(l.J), Y(l.r.mil), COUL[2026], weekend(l.d), true);
      });
      var decal = { 2026: -11, 2022: 0, 2018: 11 };
      REPERES.forEach(function (p) {
        var pJ = parVillage ? p.K : p.J;
        if (pJ < v.de || pJ > v.a) return;
        var y0, y, avenir = false, x = X(pJ) + decal[p.an];
        if (p.an === 2026) { var r = jour26(pJ); if (r) y0 = r.mil != null ? Y(r.haut) : Y(r.mes); else avenir = true; }
        else { var hv = (p.an === 2022 ? H22 : H18)(pJ).v; if (hv != null) y0 = Y(hv); else avenir = true; }
        if (avenir) { y0 = H - m.b; y = m.h + 12; }
        else y = p.an === 2018 ? Math.min(H - m.b - 12, y0 + 24) : Math.max(m.h + 2, y0 - 24);
        s += '<g class="pin" data-n="' + p.n + '"><line x1="' + X(pJ) + '" y1="' + y0 + '" x2="' + x + '" y2="' + (y < y0 ? y + 9 : y - 9) + '" stroke="' + COUL[p.an] + '" stroke-width="1.2"' + (avenir ? ' stroke-dasharray="2 3"' : '') + '/>' +
          '<circle cx="' + x + '" cy="' + y + '" r="9.5" fill="' + COUL[p.an] + '" stroke="#fff" stroke-width="1.5"/><text x="' + x + '" y="' + (y + 3.5) + '" text-anchor="middle">' + p.n + '</text></g>';
      });
      var larg = (W - m.g - m.d) / (Js.length - 1 || 1);
      Js.forEach(function (J) { s += '<rect class="zone" data-j="' + J + '" x="' + (X(J) - larg / 2) + '" y="' + m.h + '" width="' + larg + '" height="' + (H - m.h - m.b) + '" fill="transparent"/>'; });
      s += '</svg>';
      var bulle = R.getElementById('bulle');
      boite.innerHTML = s; boite.appendChild(bulle);
      boite.querySelectorAll('.zone').forEach(function (z) {
        var J = +z.getAttribute('data-j');
        z.addEventListener('mouseenter', function () { montrer(J, X(J), W, parVillage); });
        z.addEventListener('mouseleave', function () { bulle.classList.remove('is-on'); });
      });
      boite.querySelectorAll('.pin').forEach(function (g) {
        var n = g.getAttribute('data-n');
        g.addEventListener('mouseenter', function () { surligner(n); });
        g.addEventListener('mouseleave', function () { surligner(null); });
        g.addEventListener('click', function () { var li = R.querySelector('.reperes li[data-n="' + n + '"]'); if (li) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); surligner(n); });
      });
    }
    function surligner(n) { R.querySelectorAll('.reperes li').forEach(function (li) { li.classList.toggle('is-on', li.getAttribute('data-n') === n); }); }
    function montrer(J, x, W, parVillage) {
      var r = jour26(J), d26 = plus(DEPART, J), a = parVillage ? histV(2022, J) : hist(2022, J), b = parVillage ? histV(2018, J) : hist(2018, J), bulle = R.getElementById('bulle');
      var lib = function (d, n) { return sem(d) + ' ' + court(d) + (FERIES[d] ? ' (' + FERIES[d] + ')' : '') + (n ? ', jour ' + n + ' du village' : ''); };
      var n26 = parVillage ? ecart(d26, VILLAGES[2026].debut) + 1 : null;
      var l26 = r ? (r.mil != null ? '<b>≈ ' + nf(arr(r.mil)) + '</b> réels, dont ' + nf(r.mes) + ' « cookies acceptés »' : nf(r.mes) + ' « cookies acceptés »') : (d26 > MAJ ? 'à venir' : 'non mesuré');
      bulle.innerHTML = '<div style="font-weight:800;margin-bottom:2px">' + (parVillage ? 'Jour ' + n26 + ' du village' : lJ(J)) + (NOTES26[d26] ? ' · ' + esc(NOTES26[d26]) : '') + '</div>' +
        '<div class="r"><i style="background:' + COUL[2026] + '"></i><span>2026, ' + lib(d26) + ' : ' + l26 + '</span></div>' +
        '<div class="r"><i style="background:' + COUL[2022] + '"></i><span>2022, ' + lib(a.d, a.n) + ' : ' + (a.v == null ? (parVillage ? 'non transmis' : 'non connu') : nf(a.v)) + '</span></div>' +
        '<div class="r"><i style="background:' + COUL[2018] + '"></i><span>2018, ' + lib(b.d, b.n) + ' : ' + (b.v == null ? 'non connu' : nf(b.v)) + '</span></div>';
      var gx = x + 16; if (gx + 270 > W) gx = x - 270 - 16;
      bulle.style.left = Math.max(0, gx) + 'px'; bulle.style.top = '40px';
      bulle.classList.add('is-on');
    }
    R.querySelectorAll('.seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        vue = b.getAttribute('data-vue'); if (O && O.onVue) O.onVue(vue);
        R.querySelectorAll('.seg button').forEach(function (x) { x.classList.toggle('is-on', x === b); });
        dessiner();
      });
    });

     
    function dessinerPetits() {
      var jours = Object.keys(J26).sort().filter(function (k) { return J26[k].fb != null && k >= VILLAGE; });
      var box = R.getElementById('facteurs'), W = box.clientWidth, H = 150, m = { g: 34, d: 6, h: 12, b: 24 };
      if (W < 120) return;
      var bas = 1, hautF = Math.max(2.2, Math.ceil(Math.max.apply(null, jours.map(function (k) { return J26[k].fh; })) * 5) / 5 + 0.1);
      var X = function (i) { return m.g + (i + .5) / jours.length * (W - m.g - m.d); }, Y = function (f) { return m.h + (1 - (f - bas) / (hautF - bas)) * (H - m.h - m.b); };
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" height="' + H + '" style="width:100%;display:block">';
      [1, 1.5, 2].forEach(function (f) { s += '<line x1="' + m.g + '" x2="' + (W - m.d) + '" y1="' + Y(f) + '" y2="' + Y(f) + '" stroke="' + (f === 1 ? '#C9D3E1' : '#EEF2F7') + '"' + (f === 1 ? ' stroke-dasharray="3 3"' : '') + '/><text class="axe" x="' + (m.g - 6) + '" y="' + (Y(f) + 3.5) + '" text-anchor="end">×' + String(f).replace('.', ',') + '</text>'; });
      var bw = Math.max(6, Math.min(18, (W - m.g - m.d) / jours.length - 8));
      jours.forEach(function (k, i) {
        var r = J26[k];
        s += '<rect x="' + (X(i) - bw / 2) + '" y="' + Y(r.fh) + '" width="' + bw + '" height="' + Math.max(3, Y(r.fb) - Y(r.fh)) + '" rx="3" fill="' + (weekend(k) ? '#D4A20B' : COUL[2026]) + '"><title>' + sem(k) + ' ' + court(k) + ' : carte ×' + (r.fc ? fx(r.fc) : '?') + ', journaux ×' + (r.fj ? fx(r.fj) : '?') + '</title></rect>';
        s += '<text class="axe-d" x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + court(k) + '</text>';
      });
      s += '<text class="axe-d" x="' + (W - m.d) + '" y="' + (Y(1) - 5) + '" text-anchor="end">×1 : si tout le monde acceptait les cookies</text></svg>';
      box.innerHTML = s;
      var fv = jours.map(function (k) { return J26[k]; });
      var fmin = Math.min.apply(null, fv.map(function (r) { return r.fb; })), fmax = Math.max.apply(null, fv.map(function (r) { return r.fh; }));
      R.getElementById('facteursTxt').innerHTML = 'Depuis l’ouverture du village, il y a chaque jour <b>entre ' + fx(fmin) + ' et ' + fx(fmax) + ' vrais visiteurs pour un visiteur compté</b>. Chaque barre va du compteur de la carte (en bas) aux journaux de Wix (en haut) ; en jaune, les week-ends.';

      var ij = Object.keys(J26).sort(), bx = R.getElementById('iaGraphe'), W2 = bx.clientWidth, H2 = 84, maxG = Math.max.apply(null, ij.map(function (k) { return J26[k].gpt; }));
      if (W2 < 120) return;
      var X2 = function (i) { return 4 + i / (ij.length - 1) * (W2 - 8); }, Y2 = function (n) { return 8 + (1 - n / maxG) * (H2 - 26); };
      var p = ij.map(function (k, i) { return (i ? 'L' : 'M') + X2(i).toFixed(1) + ',' + Y2(J26[k].gpt).toFixed(1); }).join('');
      bx.innerHTML = '<svg viewBox="0 0 ' + W2 + ' ' + H2 + '" height="' + H2 + '" style="width:100%;display:block"><path d="' + p + 'L' + X2(ij.length - 1) + ',' + (H2 - 18) + 'L' + X2(0) + ',' + (H2 - 18) + 'Z" fill="rgba(0,103,110,.10)"/><path d="' + p + '" fill="none" stroke="' + COUL[2026] + '" stroke-width="2.4"/>' +
        '<text class="axe-d" x="4" y="' + (H2 - 3) + '">' + court(ij[0]) + ' : ' + nf(J26[ij[0]].gpt) + ' par jour</text><text class="axe-d" x="' + (W2 - 4) + '" y="' + (H2 - 3) + '" text-anchor="end">' + court(ij[ij.length - 1]) + ' : ' + nf(J26[ij[ij.length - 1]].gpt) + '</text></svg>';
    }

     
    (function () {
      var fMob = cumul.gaMob ? cumul.mob / cumul.gaMob : null, fBur = cumul.gaBur ? cumul.bur / cumul.gaBur : null;
      R.getElementById('appareils').innerHTML =
        '<div class="chiffre"><b>×' + fx(fMob) + '</b><span>au téléphone : pour un visiteur compté, ' + fx(fMob) + ' vrais visiteurs (d’après le compteur de la carte)</span></div>' +
        '<div class="chiffre"><b>×' + fx(fBur) + '</b><span>sur ordinateur, avec les bloqueurs de publicité (village, 20/10 au ' + court(MAJ) + ')</span></div>';
      R.getElementById('iaTxt').innerHTML = 'Quand quelqu’un demande à ChatGPT l’heure du départ ou les horaires du village, ChatGPT lit une page du site pour lui répondre, et la personne n’a plus besoin de venir. <b>' + nf(L.gpt) + ' réponses de ce genre le ' + court(MAJ) + '</b>, l’équivalent de ' +
        (Math.round(L.gpt / L.mil * 1000) / 10).toLocaleString('fr-FR') + ' % des visiteurs réels, et ' + nf(cumul.gpt) + ' depuis l’ouverture du village. Seules ' + nf(L.ia) + ' personnes ont cliqué ce jour-là vers le site depuis une IA.';
    })();

     
    (function () {
      var P = D.pages || [];
      if (!P.length || !L.po) { R.getElementById('pagesS').textContent = 'Les journaux de ce jour ne sont pas encore archivés.'; return; }
      var max = Math.max.apply(null, P.map(function (p) { return Math.max(p[1], p[2]); }));
      R.getElementById('pagesS').innerHTML = 'Le ' + long(MAJ) + ', les journaux de Wix ont noté <b>' + nf(L.po) + ' pages ouvertes</b>' + (L.poEn ? ', dont ' + nf(L.poEn) + ' en anglais' : '') +
        '. Sur les pages comparables, c’est <b>' + fx(L.fj) + ' fois</b> ce que les statistiques comptent. En hachuré, les pages ouvertes ; en marine, celles que voient les statistiques (« cookies acceptés »).';
      R.getElementById('pages').innerHTML = '<span class="h">Page</span><span class="h"></span><span class="h r">Ouvertes</span><span class="h r">Comptées</span><span class="h r rap">Rapport</span>' +
        P.slice().sort(function (a, b) { return b[1] - a[1]; }).map(function (p) {
          var hors = !p[3];
          return '<span class="p' + (hors ? ' hors' : '') + '">' + esc(p[0]) + '</span><span class="t"><i style="width:' + (p[1] / max * 100) + '%"></i><b style="width:' + (Math.min(p[2], p[1]) / max * 100) + '%"></b></span>' +
            '<span class="v o">' + nf(p[1]) + '</span><span class="v">' + nf(p[2]) + '</span><span class="v x rap' + (hors ? ' hors' : '') + '">' + (p[2] ? '×' + fx(p[1] / p[2]) : '') + '</span>';
        }).join('');
    })();

     
    var LIGNES = [];
    for (var J = -13; J <= JFIN; J++) {
      var d = plus(DEPART, J), r = J26[d] || null, a = histT(2022, J), b = histT(2018, J);
      LIGNES.push({ J: J, d: d, r: r, a: a, b: b, note: [NOTES26[d], NOTES_H[a.d] ? '2022 : ' + NOTES_H[a.d] : '', NOTES_H[b.d] ? '2018 : ' + NOTES_H[b.d] : '',
        J === 0 ? '2022 : le dimanche 06/11, dernier jour du village, départ reporté, 58 973' : ''].filter(Boolean).join(' · ') });
    }
    function hcel(x) { return x.v != null ? nf(x.v) + ' <span class="dd">' + sem(x.d) + ' ' + court(x.d) + '</span>' : '<span style="color:#C3CBD7">' + (x.n ? 'non transmis' : 'non connu') + ' <span class="dd">' + sem(x.d) + ' ' + court(x.d) + '</span></span>'; }
    R.getElementById('table').innerHTML =
      '<thead><tr><th>Jour 2026</th><th>Comptés<br>(« cookies acceptés »)</th><th>Vrais visiteurs<br>pour un compté</th><th>Réels estimés</th><th>2022<br>même jour</th><th>2018<br>même jour</th><th class="g">Ce qui s’est passé</th></tr></thead><tbody>' +
      LIGNES.map(function (l) {
        var r = l.r, avenir = l.d > MAJ;
        return '<tr class="' + (l.J === 0 ? 'is-j ' : weekend(l.d) ? 'we ' : '') + (avenir ? 'avenir' : '') + '"><td><span class="j">' + lJ(l.J) + '</span>' + sem(l.d) + ' ' + court(l.d) + '</td>' +
          '<td>' + (r ? nf(r.mes) : avenir ? 'à venir' : '') + '</td>' +
          '<td>' + (r && r.fb ? '×' + fx(r.fb) + (r.fh !== r.fb ? ' à ' + fx(r.fh) : '') : '') + '</td>' +
          '<td class="est">' + (r && r.bas != null ? nf(arr(r.bas)) + (arr(r.haut) !== arr(r.bas) ? ' à ' + nf(arr(r.haut)) : '') : '') + '</td>' +
          '<td>' + hcel(l.a) + '</td><td>' + hcel(l.b) + '</td><td class="quoi">' + esc(l.note) + '</td></tr>';
      }).join('') + '</tbody>';

     
    (function () {
      var NOMS = { France: 'France', Belgium: 'Belgique', Germany: 'Allemagne', Switzerland: 'Suisse', Guadeloupe: 'Guadeloupe', 'United Kingdom': 'Royaume-Uni',
        Italy: 'Italie', 'United States': 'États-Unis', Canada: 'Canada', Spain: 'Espagne', Netherlands: 'Pays-Bas', Martinique: 'Martinique', Réunion: 'La Réunion', Indonesia: 'Indonésie' };
      var P = (D.pays || []).slice(0, 10), max = P.length ? P[0][1] * facteurMoyen : 1;
      R.getElementById('paysS').textContent = 'Visites du 20/10 au ' + court(MAJ) + ', comptées par les statistiques (« cookies acceptés ») et estimées.';
      R.getElementById('pays').innerHTML = '<span class="h">Pays</span><span></span><span class="h r">Comptées</span><span class="h r">Estimées</span>' +
        P.map(function (p) {
          var e = p[1] * facteurMoyen;
          return '<span class="p">' + esc(NOMS[p[0]] || p[0]) + '</span><span class="t"><i style="width:' + (p[1] / max * 100) + '%"></i><u style="width:' + ((e - p[1]) / max * 100) + '%"></u></span>' +
            '<span class="v">' + nf(p[1]) + '</span><span class="v e">' + nf(arr(e)) + '</span>';
        }).join('');
    })();

    R.getElementById('sources').textContent = 'Sources : Wix Analytics, Google Analytics 4, journaux de Wix (pages ouvertes, archivées chaque nuit), mesure anonyme de la carte du village ; 2018 et 2022, chiffres de l’ancien site transmis par OC Sport.';

     
    

    function rapportHtml() {
      var JOURS = Object.keys(J26).filter(function (d) { return d >= DEBUT_MESURE && d <= MAJ_R; }).sort();
      var B = BIL, REC = RECORDS, NB = 9;
      var WAPIA_CLAIR = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Wapia\" viewBox=\"0 0 1490.13 348.09\"><title>Wapia</title><path fill=\"#efa253\" d=\"M322.217 278.642c-15.74 26.816-45.226 38.079-75.489 34.554-25.342-2.951-48.534-15.046-68.23-30.988-3.624-2.932-4.39-7.096-2.301-10.78 1.639-2.891 6.239-6.331 9.905-3.62 27.219 20.125 62.081 37.91 95.222 24.582 27.362-11.003 40.052-40.889 28.518-68.482-9.964-23.838-36.559-36.639-62.078-32.767-15.892 2.411-28.846 9.184-41.72 18.609-26.972 19.746-52.702 40.942-81.069 58.508-22.633 14.016-48.937 18.63-74.04 12.722C19.357 273.549-.876 247.543.03 214.985c.231-8.328 2.784-16.36 9.667-21.553 6.267-5.579 15.192-7.394 23.517-4.46 66.514 45.006 110.646-17.204 169.819-51.706 31.007-18.08 67.044-18.838 97.886-.335 2.378 1.427 6.19 1.925 8.832.842 7.132-2.921 6.107-25.95-6.924-40.546-25.938-29.057-69.049-21.704-99.205-.013l-70.951 51.034c-20.072 14.437-44.452 23.458-68.575 20.811-34.868-3.827-60.622-29.151-62.861-63.057-2.243-33.987 21.055-63.955 55.169-70.564 33.41-6.472 63.617 9.348 89.843 29.332 3.544 2.701 4.492 7.122 3.334 11.043-.824 2.787-5.462 7.309-9.343 4.738-23.051-15.272-47.863-32.28-76.373-28.784-26.057 3.194-45.329 23.974-45.261 50.066.068 26.398 19.629 46.813 46.535 49.604 21.29 2.208 41.666-5.499 59.316-18.192l73.912-53.153c43.246-28.262 100.422-27.341 125.556 17.21 7.838 13.894 10.49 30.951 3.568 45.75-6.142 13.13-22.883 16.065-35.232 8.975-28.322-16.261-58.732-14.774-86.113 3.371l-61.695 43.514c-34.697 24.473-78.807 32.583-114.361 8.376-2.936-1.999-6.259-2.897-9.269-1.141-2.767 1.614-3.409 4.978-3.534 8.026-1.152 28.135 17.62 48.346 45.493 51.482 19.262 2.167 38.942-2.978 55.99-13.819 24.64-15.67 47.13-33.795 70.527-51.281 12.76-9.535 25.413-17.54 40.194-22.734 34.945-12.279 73.685-.3 92.756 32.064 12.019 20.396 12.161 47.987-.03 68.757\"/><path fill=\"#16121b\" d=\"M431.627 196.564a35 35 0 0 0 .008 1.478c.005-.438.002-1.04-.008-1.478M550.498 77.909c26.348-22.498 43.35-4.103 47.555 13.103l39.441 122.567c3.746 11.64 14.091 42.812 18.578 27.342l33.412-115.182a1 1 0 0 1 .031-.092c3.453-9.209 3.393-17.833 1.007-26.916-.492-1.871-.531-3.844-.063-5.722 3.293-13.218 16.867-21.261 28.869-22.964a1.564 1.564 0 0 1 1.784 1.457c1.117 18.015-12.883 28.962-19.52 42.78q-.047.096-.081.197c-16.713 48.569-28.112 98.585-43.261 147.496-2.591 8.365-5.95 13.656-13.117 17.572-6.029 3.295-10.689 3.225-17.25 3.334-31.701.526-31.5-26.639-43.108-57.823-11.764-31.605-17.67-61.929-31.279-94.547-12.331 41.661-23.265 81.133-33.873 121.879-1.756 6.746-4.681 13.395-9.034 18.884-2.873 3.623-6.512 6.716-10.781 8.492-4.164 1.731-8.745 2.153-13.251 2.328-6.851.265-13.93-.043-20.174-2.874-3.035-1.376-5.834-3.356-7.896-5.973-1.653-2.098-2.786-4.535-3.906-6.943-.893-1.921-1.78-3.848-2.944-5.634a4.3 4.3 0 0 1-.586-1.341c-.753-3.087-1.935-6.045-3.072-9.012-1.058-2.759-1.165-5.965-2.165-8.79-9.124-25.763-18.238-51.534-26.777-77.498-4.821-14.662-8.736-29.554-14.736-43.883-2.03-4.849-3.88-9.771-5.389-14.807-1.578-5.266-3.524-11.162-2.303-16.755 1.199-5.495 5.352-9.969 10.157-12.892 5.902-3.59 13.437-6.373 20.368-6.564 6.162-.17 12.492 1.64 17.171 5.654 3.985 3.42 6.567 8.202 8.448 13.105 3.146 8.205 5.666 16.724 8.519 25.041l12.21 35.596 13.345 38.905 11.261 32.827 5.956 17.365.284.826c2.795 7.339 8.041 7.371 10.302-.313 0 0 15.474-53.587 18.467-63.957l5.967-24.435c3.318-13.587 10.618-31.028 8.84-36.917-2.433-8.061-9.902-19.692 2.594-34.916m527.374 185.861c-31.82 13.83-66.16-7.73-72.49-38.92l-3.86-19.02c-.47-1.69-.83-4.14-1.04-5.89-.16-1.26-.22-2.52-.21-3.8.27-18.09-2.07-59.95 4.5-75.85.38-.92.68-1.87.97-2.82 4.06-13.65 13.13-26.17 25.64-32.25 94.83-41.04 106.05 153.49 46.49 178.55m12.98-194.76c-34.16-7.28-71.8 3.43-88.35 38.08l-.74-24.87-.4-13.69c-22.13 1.44-54.27 12.21-54.24 38.44.22 56 .23 186.05-1 240.75 25.99 2.85 53.958-10.658 55.23-37.62.99-20.995.09-52.03.91-73.16 20.97 42.55 70.57 49.47 108.9 32.36 88.15-37.42 71.51-180.46-20.31-200.29m240.805 183.399c12.327 19.548 43.987 20.409 61.364 5.851 13.535-11.34 22.197-26.271 22.281-44.052l.368-77.935c-21.602 20.642-47.8 27.38-68.566 41.186-24.727 16.439-32.457 47.976-15.447 74.95m13.365 31.072c-27.217.716-61.433-7.548-73.178-34.531-12.878-29.589 2.064-58.635 32.504-69.786l65.791-24.103c26.98-9.884 56.988-29.157 47.451-59.437-3.925-12.461-15.74-20.465-29.859-22.307-26.311-3.432-35.354 23.842-42.637 44.598-6.954 19.818-25.9 31.824-46.528 27.607-6.164-1.261-11.415-5.067-13.765-9.411-3.405-6.291-3.456-12.782-1.397-19.246 9.84-30.878 72.389-47.949 94.532-49.776 39.664-3.272 89.655 26.956 89.818 66.511l.524 127.13 1.477 6.703c6.987 3.253 13.419-.4 20.379-3.508-3.266 20.449-34.527 21.276-47.04 17.482-17.321-5.254-27.581-22.165-26.008-43.343-13.04 29.013-40.298 44.582-72.064 45.417m-567.156-31.072c12.327 19.548 43.987 20.409 61.364 5.851 13.535-11.34 22.197-26.271 22.281-44.052l.368-77.935c-21.602 20.642-47.8 27.38-68.566 41.186-24.727 16.439-32.457 47.976-15.447 74.95m13.365 31.072c-27.217.716-61.433-7.548-73.177-34.531-12.879-29.589 2.063-58.635 32.503-69.786l65.791-24.103c26.98-9.884 56.988-29.157 47.451-59.437-3.925-12.461-15.74-20.465-29.859-22.307-26.311-3.432-35.354 23.842-42.637 44.598-6.954 19.818-25.9 31.824-46.528 27.607-6.164-1.261-11.415-5.067-13.765-9.411-3.405-6.291-3.456-12.782-1.397-19.246 9.84-30.878 72.389-47.949 94.532-49.776 39.665-3.272 89.655 26.956 89.818 66.511l.524 127.13 1.477 6.703c6.987 3.253 13.419-.4 20.379-3.508-3.266 20.449-34.527 21.276-47.04 17.482-17.321-5.254-27.581-22.165-26.008-43.343-13.04 29.013-40.298 44.582-72.064 45.417m456.326-38.949c-.005 26.273-28.443 37.752-54.836 34.448l.217-170.147c.028-21.681 31.635-39.341 54.654-37.914z\"/><path fill=\"#efa253\" d=\"M1225.323 55.836c-14.364 1.916-26.963-8.647-29.803-21.63-3.116-14.243 3.811-28.092 18.173-32.825 15.799-5.207 31.812 4.886 35.202 20.552 3.443 15.911-6.329 31.603-23.572 33.903\"/></svg>");
      var WAPIA_SOMBRE = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Wapia\" viewBox=\"0 0 1490.13 348.09\"><title>Wapia</title><path fill=\"#efa253\" d=\"M322.217 278.642c-15.74 26.816-45.226 38.079-75.489 34.554-25.342-2.951-48.534-15.046-68.23-30.988-3.624-2.932-4.39-7.096-2.301-10.78 1.639-2.891 6.239-6.331 9.905-3.62 27.219 20.125 62.081 37.91 95.222 24.582 27.362-11.003 40.052-40.889 28.518-68.482-9.964-23.838-36.559-36.639-62.078-32.767-15.892 2.411-28.846 9.184-41.72 18.609-26.972 19.746-52.702 40.942-81.069 58.508-22.633 14.016-48.937 18.63-74.04 12.722C19.357 273.549-.876 247.543.03 214.985c.231-8.328 2.784-16.36 9.667-21.553 6.267-5.579 15.192-7.394 23.517-4.46 66.514 45.006 110.646-17.204 169.819-51.706 31.007-18.08 67.044-18.838 97.886-.335 2.378 1.427 6.19 1.925 8.832.842 7.132-2.921 6.107-25.95-6.924-40.546-25.938-29.057-69.049-21.704-99.205-.013l-70.951 51.034c-20.072 14.437-44.452 23.458-68.575 20.811-34.868-3.827-60.622-29.151-62.861-63.057-2.243-33.987 21.055-63.955 55.169-70.564 33.41-6.472 63.617 9.348 89.843 29.332 3.544 2.701 4.492 7.122 3.334 11.043-.824 2.787-5.462 7.309-9.343 4.738-23.051-15.272-47.863-32.28-76.373-28.784-26.057 3.194-45.329 23.974-45.261 50.066.068 26.398 19.629 46.813 46.535 49.604 21.29 2.208 41.666-5.499 59.316-18.192l73.912-53.153c43.246-28.262 100.422-27.341 125.556 17.21 7.838 13.894 10.49 30.951 3.568 45.75-6.142 13.13-22.883 16.065-35.232 8.975-28.322-16.261-58.732-14.774-86.113 3.371l-61.695 43.514c-34.697 24.473-78.807 32.583-114.361 8.376-2.936-1.999-6.259-2.897-9.269-1.141-2.767 1.614-3.409 4.978-3.534 8.026-1.152 28.135 17.62 48.346 45.493 51.482 19.262 2.167 38.942-2.978 55.99-13.819 24.64-15.67 47.13-33.795 70.527-51.281 12.76-9.535 25.413-17.54 40.194-22.734 34.945-12.279 73.685-.3 92.756 32.064 12.019 20.396 12.161 47.987-.03 68.757\"/><path fill=\"#ecdcca\" d=\"M431.627 196.564a35 35 0 0 0 .008 1.478c.005-.438.002-1.04-.008-1.478M550.498 77.909c26.348-22.498 43.35-4.103 47.555 13.103l39.441 122.567c3.746 11.64 14.091 42.812 18.578 27.342l33.412-115.182a1 1 0 0 1 .031-.092c3.453-9.209 3.393-17.833 1.007-26.916-.492-1.871-.531-3.844-.063-5.722 3.293-13.218 16.867-21.261 28.869-22.964a1.564 1.564 0 0 1 1.784 1.457c1.117 18.015-12.883 28.962-19.52 42.78q-.047.096-.081.197c-16.713 48.569-28.112 98.585-43.261 147.496-2.591 8.365-5.95 13.656-13.117 17.572-6.029 3.295-10.689 3.225-17.25 3.334-31.701.526-31.5-26.639-43.108-57.823-11.764-31.605-17.67-61.929-31.279-94.547-12.331 41.661-23.265 81.133-33.873 121.879-1.756 6.746-4.681 13.395-9.034 18.884-2.873 3.623-6.512 6.716-10.781 8.492-4.164 1.731-8.745 2.153-13.251 2.328-6.851.265-13.93-.043-20.174-2.874-3.035-1.376-5.834-3.356-7.896-5.973-1.653-2.098-2.786-4.535-3.906-6.943-.893-1.921-1.78-3.848-2.944-5.634a4.3 4.3 0 0 1-.586-1.341c-.753-3.087-1.935-6.045-3.072-9.012-1.058-2.759-1.165-5.965-2.165-8.79-9.124-25.763-18.238-51.534-26.777-77.498-4.821-14.662-8.736-29.554-14.736-43.883-2.03-4.849-3.88-9.771-5.389-14.807-1.578-5.266-3.524-11.162-2.303-16.755 1.199-5.495 5.352-9.969 10.157-12.892 5.902-3.59 13.437-6.373 20.368-6.564 6.162-.17 12.492 1.64 17.171 5.654 3.985 3.42 6.567 8.202 8.448 13.105 3.146 8.205 5.666 16.724 8.519 25.041l12.21 35.596 13.345 38.905 11.261 32.827 5.956 17.365.284.826c2.795 7.339 8.041 7.371 10.302-.313 0 0 15.474-53.587 18.467-63.957l5.967-24.435c3.318-13.587 10.618-31.028 8.84-36.917-2.433-8.061-9.902-19.692 2.594-34.916m527.374 185.861c-31.82 13.83-66.16-7.73-72.49-38.92l-3.86-19.02c-.47-1.69-.83-4.14-1.04-5.89-.16-1.26-.22-2.52-.21-3.8.27-18.09-2.07-59.95 4.5-75.85.38-.92.68-1.87.97-2.82 4.06-13.65 13.13-26.17 25.64-32.25 94.83-41.04 106.05 153.49 46.49 178.55m12.98-194.76c-34.16-7.28-71.8 3.43-88.35 38.08l-.74-24.87-.4-13.69c-22.13 1.44-54.27 12.21-54.24 38.44.22 56 .23 186.05-1 240.75 25.99 2.85 53.958-10.658 55.23-37.62.99-20.995.09-52.03.91-73.16 20.97 42.55 70.57 49.47 108.9 32.36 88.15-37.42 71.51-180.46-20.31-200.29m240.805 183.399c12.327 19.548 43.987 20.409 61.364 5.851 13.535-11.34 22.197-26.271 22.281-44.052l.368-77.935c-21.602 20.642-47.8 27.38-68.566 41.186-24.727 16.439-32.457 47.976-15.447 74.95m13.365 31.072c-27.217.716-61.433-7.548-73.178-34.531-12.878-29.589 2.064-58.635 32.504-69.786l65.791-24.103c26.98-9.884 56.988-29.157 47.451-59.437-3.925-12.461-15.74-20.465-29.859-22.307-26.311-3.432-35.354 23.842-42.637 44.598-6.954 19.818-25.9 31.824-46.528 27.607-6.164-1.261-11.415-5.067-13.765-9.411-3.405-6.291-3.456-12.782-1.397-19.246 9.84-30.878 72.389-47.949 94.532-49.776 39.664-3.272 89.655 26.956 89.818 66.511l.524 127.13 1.477 6.703c6.987 3.253 13.419-.4 20.379-3.508-3.266 20.449-34.527 21.276-47.04 17.482-17.321-5.254-27.581-22.165-26.008-43.343-13.04 29.013-40.298 44.582-72.064 45.417m-567.156-31.072c12.327 19.548 43.987 20.409 61.364 5.851 13.535-11.34 22.197-26.271 22.281-44.052l.368-77.935c-21.602 20.642-47.8 27.38-68.566 41.186-24.727 16.439-32.457 47.976-15.447 74.95m13.365 31.072c-27.217.716-61.433-7.548-73.177-34.531-12.879-29.589 2.063-58.635 32.503-69.786l65.791-24.103c26.98-9.884 56.988-29.157 47.451-59.437-3.925-12.461-15.74-20.465-29.859-22.307-26.311-3.432-35.354 23.842-42.637 44.598-6.954 19.818-25.9 31.824-46.528 27.607-6.164-1.261-11.415-5.067-13.765-9.411-3.405-6.291-3.456-12.782-1.397-19.246 9.84-30.878 72.389-47.949 94.532-49.776 39.665-3.272 89.655 26.956 89.818 66.511l.524 127.13 1.477 6.703c6.987 3.253 13.419-.4 20.379-3.508-3.266 20.449-34.527 21.276-47.04 17.482-17.321-5.254-27.581-22.165-26.008-43.343-13.04 29.013-40.298 44.582-72.064 45.417m456.326-38.949c-.005 26.273-28.443 37.752-54.836 34.448l.217-170.147c.028-21.681 31.635-39.341 54.654-37.914z\"/><path fill=\"#efa253\" d=\"M1225.323 55.836c-14.364 1.916-26.963-8.647-29.803-21.63-3.116-14.243 3.811-28.092 18.173-32.825 15.799-5.207 31.812 4.886 35.202 20.552 3.443 15.911-6.329 31.603-23.572 33.903\"/></svg>");
      



      var PANNES = [{ j: '2026-11-01', de: '16:52', a: '18:28' }, { j: '2026-11-01', de: '18:49', a: '19:29' }];
      var PANNE_PAGES = 74300, PANNE_PART = 0.31;
      var V = function (s) { return String(s).replace(/[\u202f\u00a0 ]/g, '<i class="sp"></i>'); };
      var mio = function (n) { return (Math.round(n / 1e5) / 10).toLocaleString('fr-FR'); };
      var fois = function (x) { return (Math.round(x * 10) / 10).toLocaleString('fr-FR'); };
      var MOTS = ['', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];
      var UNITES = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
       
      var sous100 = function (n) {
        if (n <= 16) return UNITES[n];
        if (n < 20) return 'dix-' + UNITES[n - 10];
        var d = Math.floor(n / 10), u = n % 10;
        if (d === 7 || d === 9) { var r = 10 + u; return (d === 7 ? 'soixante' : 'quatre-vingt') + (d === 7 && u === 1 ? ' et ' : '-') + (r <= 16 ? UNITES[r] : 'dix-' + UNITES[r - 10]); }
        var mot = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante', 8: 'quatre-vingt' }[d];
        if (u === 0) return d === 8 ? 'quatre-vingts' : mot;
        return mot + (u === 1 && d !== 8 ? ' et un' : '-' + UNITES[u]);
      };
      var lettres = function (n) {
        if (n < 100) return sous100(n);
        if (n < 1000) { var c = Math.floor(n / 100), r = n % 100, cent = (c === 1 ? 'cent' : UNITES[c] + ' cent') + (r === 0 && c > 1 ? 's' : ''); return r ? cent + ' ' + sous100(r) : cent; }
        return String(n);
      };
      var NJ = lettres(JOURS.length), NJM = NJ.charAt(0).toUpperCase() + NJ.slice(1);
      var LOGO = 'https://static.wixstatic.com/shapes/7bb303_520140cd1a1e4d5faab4c5ab489ab525.svg';
      var NOMS = { France: 'France', Belgium: 'Belgique', Germany: 'Allemagne', Switzerland: 'Suisse', Guadeloupe: 'Guadeloupe', 'United Kingdom': 'Royaume-Uni',
        Italy: 'Italie', 'United States': 'États-Unis', Canada: 'Canada', Spain: 'Espagne', Netherlands: 'Pays-Bas', Martinique: 'Martinique', Réunion: 'La Réunion', '(other)': 'Autres pays' };
      var REPERES = { '2026-10-01': 'Début de la mesure complète', '2026-12-03': 'Fermeture de la ligne d’arrivée', '2026-10-20': 'Ouverture du village', '2026-10-23': 'Tempête', '2026-10-30': 'Cartographie en ligne', '2026-11-01': 'Départ' };

       
      var CMP = [{ J: 0, nom: 'Jour du départ' }, { J: 1, nom: 'Lendemain' }, { J: 2, nom: 'Surlendemain' }, { J: 3, nom: 'J+3' }, { J: 4, nom: 'J+4' }, { J: 5, nom: 'J+5' }].map(function (m) {
        var r = J26[plus(DEPART, m.J)];
        return { nom: m.nom, J: m.J, r: r, v22: hist(2022, m.J).v, v18: hist(2018, m.J).v };
      }).filter(function (c) { return c.r && c.r.mil != null && c.r.j <= MAJ && c.v22 && c.v18; });
      var T = CMP.reduce(function (s, c) { s.a += c.r.mil; s.lo += c.r.bas; s.hi += c.r.haut; s.b += c.v22; s.c += c.v18; return s; }, { a: 0, lo: 0, hi: 0, b: 0, c: 0 });
      var LEND = CMP.filter(function (c) { return c.J === 1; })[0];
      var x22 = T.b ? T.a / T.b : null, x18 = T.c ? T.a / T.c : null;

       
      var PAYS = D.pays || [], FR = PAYS.filter(function (p) { return p[0] === 'France'; })[0];
      var intl = FR && B.ses ? 1 - FR[1] / B.ses : null;
      var ETR = PAYS.filter(function (p) { return p[0] !== 'France' && p[0] !== '(other)'; }).slice(0, 8);

       
      var TOUS = Object.keys(J26).sort().filter(function (d) { return d <= MAJ; });
      var IA0 = J26[DEBUT_MESURE] ? J26[DEBUT_MESURE].ia : null, IAMAX = null;
      TOUS.forEach(function (d) { var r = J26[d]; if (r.ia != null && (!IAMAX || r.ia > IAMAX.ia)) IAMAX = r; });

       
      function trace(w, h, coul, epais) {
        var v = JOURS.map(function (d) { return Math.sqrt(J26[d].sMil || 0); }), m = Math.max.apply(null, v) || 1, n = v.length;
        var pts = v.map(function (x, i) { return [w * 0.02 + i / (n - 1) * w * 0.93, h - x / m * h]; });
        var p = 'M' + pts.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L');
        var marques = JOURS.map(function (d, i) { return REPERES[d] ? '<circle cx="' + pts[i][0].toFixed(1) + '" cy="' + pts[i][1].toFixed(1) + '" r="' + (epais * 1.9) + '" fill="' + coul + '"/>' : ''; }).join('');
        return { d: p, pts: pts, marques: marques };
      }
      function barresJours() {
        var W = 960, n = JOURS.length, g = W / n, H = g < 44 ? 100 : 200, max = Math.max.apply(null, JOURS.map(function (d) { return J26[d].sMil || 0; }));
        

        var etroit = g < 44, rangRep = 0;
        var s = '<svg class="r-graphe" viewBox="0 -26 ' + W + ' ' + (H + 84 + (etroit ? 18 : 0)) + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">';
        [0.25, 0.5, 0.75, 1].forEach(function (k) { var y = H - H * k; s += '<line x1="0" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="#E1E6EE" stroke-width="1"/><text x="0" y="' + (y - 5) + '" class="r-ax">' + mio(max * k) + ' M</text>'; });
        JOURS.forEach(function (d, i) {
          var r = J26[d], v = r.sMil || 0, h = v / max * H, x = i * g + g * 0.16, w = g * 0.68, fort = REC.fort && d === REC.fort.j;
          var c = d < DEPART ? '#5DBFC0' : d === DEPART ? '#00676E' : d > FIN_COURSE ? '#8A97AB' : '#0A1A35';
          s += '<rect x="' + x.toFixed(1) + '" y="' + (H - h).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + Math.max(h, 1.5).toFixed(1) + '" rx="3" fill="' + (fort ? '#FCF150' : c) + '"' + (fort ? ' stroke="#0A1A35" stroke-width="1.5"' : '') + '/>';
          var valeur = d >= plus(DEPART, -1) && (!etroit || d === plus(DEPART, -1) || d === DEPART || fort || i === n - 1);
          if (valeur) s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - h - 8).toFixed(1) + '" class="r-val" text-anchor="' + (etroit && (i === n - 1 || d === plus(DEPART, -1) || d === DEPART) ? 'end' : 'middle') + '">' + (v >= 1e6 ? mio(v) + ' M' : nf(arr(v / 1000)) + ' k') + '</text>';
          s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H + 18) + '" class="r-jr" text-anchor="middle">' + +d.slice(8, 10) + '</text>';
          if (REPERES[d]) s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H + 40 + (etroit ? (rangRep++ % 2) * 18 : 0)) + '" class="r-rep" text-anchor="' + (i < 2 ? 'start' : i > n - 3 ? 'end' : 'middle') + '">' + esc(REPERES[d]) + '</text>';
        });
        var avantDep = JOURS.filter(function (d) { return d < DEPART; }), nz = avantDep.length - 3;
        if (etroit && nz >= 10) {
          var zx = 64, zw = nz * g - zx, zh = 60, zy = 6, zg = zw / avantDep.length, zmax = Math.max.apply(null, avantDep.map(function (d) { return J26[d].sMil || 0; })) || 1;
          s += '<rect x="' + (zx - 8) + '" y="' + (zy - 20) + '" width="' + (zw + 16) + '" height="' + (zh + 28) + '" rx="4" fill="#fff" stroke="#E1E6EE"/>' +
            '<text x="' + zx + '" y="' + (zy - 6) + '" class="r-ax">Avant le départ, à son échelle (' + nf(arr(zmax)) + ' au plus fort)</text>';
          avantDep.forEach(function (d, i) { var h = (J26[d].sMil || 0) / zmax * zh; s += '<rect x="' + (zx + i * zg + zg * 0.18).toFixed(1) + '" y="' + (zy + zh - h).toFixed(1) + '" width="' + (zg * 0.64).toFixed(1) + '" height="' + Math.max(h, 1).toFixed(1) + '" rx="1.5" fill="' + (d >= VILLAGE ? '#5DBFC0' : '#A9DADB') + '"/>'; });
        }
        return s + '</svg>';
      }
      function barresCmp() {
        var W = 560, H = 330, g = W / Math.max(CMP.length, 1), max = Math.max.apply(null, CMP.map(function (c) { return Math.max(c.r.haut, c.v22, c.v18); }));
        var s = '<svg class="r-graphe" viewBox="0 -28 ' + W + ' ' + (H + 70) + '" aria-hidden="true">', vals = '';
        CMP.forEach(function (c, i) {
          var x0 = i * g + g * 0.12, bw = g * 0.76 / 3;
          [[c.v18, '#8A97AB', '2018'], [c.v22, '#D9822B', '2022'], [c.r.mil, '#00676E', '2026']].forEach(function (b, k) {
            var h = b[0] / max * H, x = x0 + k * bw;
            s += '<rect x="' + (x + 3).toFixed(1) + '" y="' + (H - h).toFixed(1) + '" width="' + (bw - 6).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="3" fill="' + b[1] + '"/>';
              vals += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + ((k === 2 ? H - c.r.haut / max * H : H - h) - 9).toFixed(1) + '" class="r-val' + (k === 2 ? ' r-val--26' : '') + '" text-anchor="middle">' + (b[0] >= 1e6 ? mio(b[0]) + ' M' : nf(Math.round(b[0] / 1000)) + ' k') + '</text>';
            if (k === 2) { var y1 = H - c.r.haut / max * H, y2 = H - c.r.bas / max * H, cx = x + bw / 2; s += '<path d="M' + cx + ' ' + y1 + 'V' + y2 + 'M' + (cx - 6) + ' ' + y1 + 'h12M' + (cx - 6) + ' ' + y2 + 'h12" stroke="#0A1A35" stroke-width="1.4" opacity=".55"/>'; }
          });
          s += '<text x="' + (x0 + bw * 1.5).toFixed(1) + '" y="' + (H + 24) + '" class="r-jr r-jr--fort" text-anchor="middle">' + c.nom + '</text>';
        });
        return s + vals + '</svg>';
      }
      function courbeIa() {
        var W = 560, H = 280, n = TOUS.length, max = Math.max.apply(null, TOUS.map(function (d) { return J26[d].ia || 0; })) || 1;
        var pts = TOUS.map(function (d, i) { return [i / (n - 1) * W, H - (J26[d].ia || 0) / max * H]; });
        var s = '<svg class="r-graphe" viewBox="0 -14 ' + W + ' ' + (H + 44) + '" aria-hidden="true">' +
          '<path d="M0 ' + H + ' L' + pts.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L') + ' L' + W + ' ' + H + 'Z" fill="#E4F0F0"/>' +
          '<path d="M' + pts.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L') + '" fill="none" stroke="#00676E" stroke-width="2.5" stroke-linejoin="round"/>';
        if (IAMAX) { var im = TOUS.indexOf(IAMAX.j); s += '<text x="' + (pts[im][0] - 10).toFixed(1) + '" y="' + (pts[im][1] + 4).toFixed(1) + '" class="r-val" text-anchor="end">' + nf(IAMAX.ia) + ' le ' + court(IAMAX.j) + '</text>'; }
        [TOUS[0], VILLAGE, DEPART].forEach(function (d) { var i = TOUS.indexOf(d); if (i < 0) return; s += '<text x="' + pts[i][0].toFixed(1) + '" y="' + (H + 20) + '" class="r-jr" text-anchor="' + (i === 0 ? 'start' : 'middle') + '">' + court(d) + '</text>'; });
        return s + '</svg>';
      }

      function planche(n, titre, corps, cls) {
        return '<section class="pl' + (cls ? ' ' + cls : '') + '">' + (titre ? '<header class="pl-h"><h2>' + titre + '</h2><img src="' + LOGO + '" alt=""></header>' : '') + '<div class="pl-c">' + corps + '</div>' +
          '<footer class="pl-f"><span>Route du Rhum - Destination Guadeloupe 2026, audience du site officiel au ' + long(MAJ_R) + '<br>* Chiffres établis sur la base des données mises à notre disposition.</span>' +
          '<span class="pl-w">Rapport généré par<img src="' + WAPIA_CLAIR + '" alt="Wapia"><b>' + n + ' / ' + NB + '</b></span></footer></section>';
      }
      var tr = trace(1000, 230, '#FCF150', 3);
      var posX = function (d) { var i = JOURS.indexOf(d); return i < 0 ? null : tr.pts[i][0] / 10; };
      var pages = [];

       
      pages.push('<section class="pl pl-couv">' +
        '<div class="cv-haut"><img src="' + LOGO + '" alt="Route du Rhum - Destination Guadeloupe"><p>Audience du site officiel<br><b>routedurhum.com</b><br>du ' + jm(DEBUT_SAISON) + ' au ' + jm(MAJ_R) + ' 2026</p></div>' +
        '<div class="cv-titre">' +
        '<h1><span>' + V(mio(B.sMil)) + '</span>millions de connexions<sup>*</sup><em class="cv-quand">en ' + NJ + ' jours, du ' + jm(JOURS[0]) + ' au ' + jm(JOURS[JOURS.length - 1]) + '</em></h1>' +
        '<p class="cv-sous">' + mio(B.po) + ' millions de pages ouvertes' + (x22 ? ', ' + fois(x22) + ' fois l’audience de 2022 aux mêmes jours de course' : '') + '.</p></div>' +
        '<svg class="cv-trace" viewBox="0 -12 1000 254" preserveAspectRatio="none" aria-hidden="true"><path d="' + tr.d + ' L' + tr.pts[tr.pts.length - 1][0].toFixed(1) + ' 242 L' + tr.pts[0][0].toFixed(1) + ' 242Z" fill="rgba(93,191,192,.13)"/><path d="' + tr.d + '" fill="none" stroke="#FCF150" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' + tr.marques + '</svg>' +
        '<div class="cv-bas">' + [[JOURS[0], 'Début de la mesure complète', 'start'], [VILLAGE, 'Ouverture du village', 'end'], [REC.fort && REC.fort.j, 'Record de l’édition, ≈\u00a0' + (REC.fort ? mio(REC.fort.sMil) : '') + ' M', 'start']].map(function (m) { var x = m[0] && posX(m[0]); return x == null ? '' : '<span class="cv-' + m[2] + '" style="left:' + x.toFixed(2) + '%">' + m[1] + '<small>' + long(m[0]) + '</small></span>'; }).join('') + '</div>' +
        '<div class="cv-pied"><img src="' + WAPIA_SOMBRE + '" alt="Wapia"><p>Rapport généré par Wapia, agence du site officiel.<br>* Connexions estimées du ' + jm(DEBUT_MESURE) + ' au ' + jm(MAJ_R) + ', visiteurs sans cookie compris. De mai à septembre, seules les ' + nf(PRE_SAISON.ses) + ' visites avec cookie sont comptées (planche 4), et rien n’est conservé avant le 25 mai. Chiffres établis sur la base des données mises à notre disposition (statistiques du site, journaux de Wix, chiffres des éditions 2018 et 2022 transmis par OC Sport).</p></div></section>');

       
      var faits = [
        ['≈ ' + mio(B.sMil) + ' M', 'connexions en ' + B.jours + ' jours, entre ' + mio(B.sBas) + ' et ' + mio(B.sHaut) + ' millions selon la mesure retenue.'],
        [mio(B.po) + ' M', 'pages ouvertes, comptées une à une par les journaux de Wix, sans aucune estimation.'],
        REC.fort ? ['≈ ' + mio(REC.fort.sMil) + ' M', 'connexions le ' + long(REC.fort.j) + ', la plus forte journée de l’édition.'] : null,
        LEND ? ['×' + fois(LEND.r.mil / LEND.v22), 'l’audience de 2022 au lendemain du départ, le jour le plus fort de chaque édition, et ×' + fois(LEND.r.mil / LEND.v18) + ' celle de 2018.'] : null,
        intl != null ? [Math.round(intl * 100) + ' %', 'des visites viennent de l’extérieur de la France, d’abord d’Allemagne, de Belgique, d’Italie et de Suisse.'] : null,
        REC.pic ? [nf(REC.pic.pic.pages), 'pages ouvertes en une seule minute, le ' + long(REC.pic.j) + ' à ' + REC.pic.pic.heure.replace(':', ' h ') + ', pendant le départ.'] : null
      ].filter(Boolean);
      pages.push(planche(2, 'L’essentiel',
        '<div class="es"><div class="es-g"><p class="es-chapo">Du ' + jm(DEBUT_SAISON) + ' au ' + jm(MAJ_R) + ', le site officiel a accueilli un public sans précédent pour la Route du Rhum, mesuré entièrement depuis le 1<sup>er</sup> octobre, soit ' + NJ + ' jours, et déjà en forte croissance au printemps et pendant l’été.</p>' +
        '<p class="es-txt">Les chiffres qui suivent comptent aussi les visiteurs qui refusent les cookies, environ un sur deux, invisibles pour les statistiques classiques. Chaque estimation est donnée avec sa fourchette, et la méthode est détaillée en fin de document.</p></div>' +
        '<div class="es-d">' + faits.map(function (f) { return '<div class="fait"><b>' + V(f[0]) + '</b><p>' + f[1] + '</p></div>'; }).join('') + '</div></div>'));

       
      var titre3 = x22 >= 2 ? 'Plus de ' + MOTS[Math.min(10, Math.floor(x22))] + ' fois l’audience de 2022' : x22 >= 1 ? 'Au-dessus de 2022' : 'Face à 2018 et 2022';
      pages.push(planche(3, titre3,
        '<div class="cmp2"><div class="cmp2-g">' + barresCmp() +
        '<p class="leg"><i style="background:#8A97AB"></i>2018 <i style="background:#D9822B"></i>2022 <i style="background:#00676E"></i>2026, avec sa fourchette</p></div>' +
        '<div class="cmp2-d"><p class="cmp2-lead">Sur les ' + MOTS[CMP.length] + ' premiers jours de course, le site réunit <b>≈\u00a0' + mio(T.a) + ' millions de visiteurs</b>, contre ' + mio(T.b) + ' million' + (T.b >= 2e6 ? 's' : '') + ' en 2022 et ' + mio(T.c) + ' million' + (T.c >= 2e6 ? 's' : '') + ' en 2018.</p>' +
        '<div class="mult"><div><b>×' + V(fois(x22)) + '</b><span>par rapport à 2022</span></div><div><b>×' + V(fois(x18)) + '</b><span>par rapport à 2018</span></div></div>' +
        '<p class="petit2">Les trois éditions sont alignées sur leur jour de départ. Les chiffres de 2018 et 2022 sont ceux de l’ancien site, transmis par OC Sport. Ceux de 2026 sont des visiteurs estimés, cookies refusés compris, au milieu de leur fourchette.</p></div></div>'));

       
      var SEMS = [], MOIS_SAISON = [], GA_AVANT = D.avantGa || {};
      AVANT_SAISON.forEach(function (r) {
        var k = Math.floor(ecart(r.j, DEBUT_SAISON) / 7), s = SEMS[k] = SEMS[k] || { debut: r.j, jours: 0, ses: 0 };
        s.jours++; s.ses += r.s || 0;
        var m = MOIS_SAISON.length && MOIS_SAISON[MOIS_SAISON.length - 1].m === r.j.slice(0, 7) ? MOIS_SAISON[MOIS_SAISON.length - 1] : null;
        if (!m) { m = { m: r.j.slice(0, 7), de: r.j, a: r.j, jours: 0, ses: 0, pv: 0 }; MOIS_SAISON.push(m); }
        m.a = r.j; m.jours++; m.ses += r.s || 0; m.pv += r.pv || 0;
      });
      SEMS.forEach(function (s) { s.parJour = s.ses / s.jours; });
      function barresSemaines() {
        var W = 560, H = 170, n = SEMS.length, g = W / n, max = Math.max.apply(null, SEMS.map(function (s) { return s.parJour; })) || 1, haut = null;
        SEMS.forEach(function (s) { if (!haut || s.parJour > haut.parJour) haut = s; });
        var s = '<svg class="r-graphe" viewBox="0 -26 ' + W + ' ' + (H + 60) + '" aria-hidden="true">', vus = {};
        [0.5, 1].forEach(function (k) { var y = H - H * k; s += '<line x1="0" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="#E1E6EE" stroke-width="1"/><text x="0" y="' + (y - 5) + '" class="r-ax">' + nf(max * k) + ' par jour</text>'; });
        SEMS.forEach(function (w, i) {
          var h = w.parJour / max * H, x = i * g + g * 0.14, bw = g * 0.72, fin = i === n - 1;
          s += '<rect x="' + x.toFixed(1) + '" y="' + (H - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(h, 1.5).toFixed(1) + '" rx="2" fill="#5DBFC0"/>';
          if (i === 0 || fin || w === haut) s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - h - 7).toFixed(1) + '" class="r-val" text-anchor="' + (fin ? 'end' : i === 0 ? 'start' : 'middle') + '">' + nf(w.parJour) + '</text>';
          var mo = w.debut.slice(5, 7); if (!vus[mo]) { vus[mo] = 1; s += '<text x="' + x.toFixed(1) + '" y="' + (H + 18) + '" class="r-jr" text-anchor="start">' + MOIS[+mo - 1] + '</text>'; }
        });
        return s + '</svg>';
      }
      var finDeMois = function (iso) { return plus(iso, 1).slice(5, 7) !== iso.slice(5, 7); };
      var nomMois = function (m) { var nm = MOIS[+m.m.slice(5, 7) - 1]; return nm.charAt(0).toUpperCase() + nm.slice(1) + (m.de.slice(8) !== '01' ? ' <small>à partir du ' + jm(m.de) + '</small>' : !finDeMois(m.a) ? ' <small>jusqu’au ' + jm(m.a) + '</small>' : ''); };
      var gaMois = MOIS_SAISON.filter(function (m) { return GA_AVANT[m.m] != null; });
      var S0 = SEMS[0], S1 = SEMS[SEMS.length - 1];
      var tabSaison = '<table class="r-tab"><thead><tr><th></th><th>Jours</th><th>Visites comptées</th><th>Par jour</th><th>Pages vues comptées</th></tr></thead><tbody>' +
        MOIS_SAISON.map(function (m) { return '<tr><td>' + nomMois(m) + '</td><td>' + m.jours + '</td><td>' + nf(m.ses) + '</td><td>' + nf(m.ses / m.jours) + '</td><td>' + nf(m.pv) + '</td></tr>'; }).join('') +
        '<tr class="tot"><td>De mai à septembre <small>du 25/05 au 30/09</small></td><td>' + PRE_SAISON.jours + '</td><td>' + nf(PRE_SAISON.ses) + '</td><td>' + nf(PRE_SAISON.ses / Math.max(PRE_SAISON.jours, 1)) + '</td><td>' + nf(PRE_SAISON.pv) + '</td></tr></tbody></table>';
      pages.push(planche(4, 'De mai à septembre, une audience qui se construit',
        '<p class="chapo2">Du 25 mai au 30 septembre, seules les visites des personnes qui acceptent les cookies sont conservées. En octobre, premier mois où l’on sait le mesurer, cela faisait environ une visite sur deux. Ces chiffres sont donc des minimums, donnés tels quels, sans estimation. Avant le 25 mai, aucune mesure n’a été conservée.</p>' +
        '<div class="cmp2"><div class="cmp2-g">' + barresSemaines() + '<p class="leg"><i style="background:#5DBFC0"></i>Visites comptées avec cookie, par jour, en moyenne sur chaque semaine</p></div>' +
        '<div class="cmp2-d"><p class="gros">' + V(nf(PRE_SAISON.ses)) + '</p><p class="cmp2-lead">visites comptées en ' + PRE_SAISON.jours + ' jours' + (S0 && S1 ? ', de <b>' + nf(S0.parJour) + ' par jour</b> la semaine du ' + jm(S0.debut) + ' à <b>' + nf(S1.parJour) + ' par jour</b> à la fin de septembre' : '') + '.</p>' +
        (gaMois.length ? '<p class="petit2">Google Analytics, en place depuis le 30 juillet, compte des ordres de grandeur proches, avec ' + gaMois.map(function (m) { return nf(GA_AVANT[m.m]) + ' visites en ' + MOIS[+m.m.slice(5, 7) - 1]; }).join(' et ') + '.</p>' : '') +
        '</div></div>' + tabSaison));

       
      var tab = '<table class="r-tab"><thead><tr><th></th><th>Jours</th><th>Connexions</th><th>Par jour</th><th>Pages ouvertes</th><th>Visites comptées</th></tr></thead><tbody>' +
        BILAN.map(function (x) { var p = x.p; return '<tr' + (x.tot ? ' class="tot"' : '') + '><td>' + x.nom + ' <small>' + x.quand + '</small></td><td>' + p.jours + '</td><td>' + (x.compte ? 'non mesurées' : '≈ ' + nf(arr(p.sMil))) + '</td><td>' + (x.compte ? '' : '≈ ' + nf(arr(p.sMil / Math.max(p.jours, 1)))) + '</td><td>' + (x.compte ? '' : nf(p.po)) + '</td><td>' + nf(p.ses) + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<p class="petit2" style="margin-top:2mm">Les jours de plus forte affluence, les journaux de Wix ont noté moins de pages que Google Analytics n’a compté de visites, si bien que les pages ouvertes sont ici un minimum.</p>';
      pages.push(planche(5, NJM + ' jours, du ' + jm(JOURS[0]) + ' au ' + jm(JOURS[JOURS.length - 1]),
        '<p class="chapo2">Connexions chaque jour, mesurées en entier depuis le 1<sup>er</sup> octobre. Le village installe l’audience, puis le départ la fait changer d’échelle' + (REC.fortV && REC.fort ? ', de ' + nf(arr(REC.fortV.sMil)) + ' connexions le jour le plus fort du village à ' + mio(REC.fort.sMil) + ' millions le ' + long(REC.fort.j) + '.' : '.') + '</p>' +
        barresJours() + '<p class="leg"><i style="background:#5DBFC0"></i>Avant le départ <i style="background:#00676E"></i>Départ <i style="background:#0A1A35"></i>Course ' + (JOURS[JOURS.length - 1] > FIN_COURSE ? '<i style="background:#8A97AB"></i>Après la course ' : '') + '<i style="background:#FCF150;outline:1px solid #0A1A35"></i>Record</p>' + tab));

       
      var maxE = ETR.length ? ETR[0][1] : 1;
      pages.push(planche(6, 'Une audience bien au-delà de la France',
        '<div class="cmp2"><div class="cmp2-d">' + (intl != null ? '<p class="gros">' + V(Math.round(intl * 100) + ' %') + '</p><p class="cmp2-lead">des visites viennent de l’extérieur de la France, soit environ <b>' + mio((B.ses - FR[1]) * facteurMoyen) + ' million' + ((B.ses - FR[1]) * facteurMoyen >= 2e6 ? 's' : '') + ' de visites</b> depuis le 1<sup>er</sup> octobre.</p>' : '') +
        '<p class="cmp2-lead">' + nf(B.poEn) + ' pages ont été lues sur le site en anglais, ' + Math.round(B.poEn / B.po * 100) + ' % des pages ouvertes.</p>' +
        '<p class="petit2">Pays mesurés par Google Analytics sur les visites comptées, puis étendus aux visiteurs sans cookie dans les mêmes proportions. La Guadeloupe est comptée à part de la France.</p></div>' +
        '<div class="cmp2-g"><div class="pays2">' + ETR.map(function (p) { return '<span class="pn">' + esc(NOMS[p[0]] || p[0]) + '</span><span class="pb"><i style="width:' + (p[1] / maxE * 100).toFixed(1) + '%"></i></span><span class="pv">≈ ' + nf(arr(p[1] * facteurMoyen)) + '</span>'; }).join('') + '</div></div></div>'));

       
      pages.push(planche(7, 'Les assistants d’IA envoient des visiteurs au site',
        '<div class="cmp2 cmp2--ia"><div class="cmp2-d"><p class="gros">' + V(nf(B.ia)) + '</p><p class="cmp2-lead">visites envoyées par ChatGPT, Perplexity, Gemini et les autres assistants depuis le 1<sup>er</sup> octobre' + (IA0 && IAMAX ? ', de ' + nf(IA0) + ' le premier jour à ' + nf(IAMAX.ia) + ' le ' + long(IAMAX.j) : '') + '.</p>' +
        '<p class="cmp2-lead">ChatGPT a donné <b>' + nf(B.gpt) + ' réponses</b> appuyées sur le site pendant la même période.</p>' +
        '<p class="petit2">Une part croissante du public pose ses questions à un assistant plutôt qu’à un moteur de recherche. Un site clair, à jour et bien structuré est la source qu’ils citent.</p></div>' +
        '<div class="cmp2-g">' + courbeIa() + '<p class="leg">Visites venues d’un assistant d’IA, chaque jour depuis le ' + long(TOUS[0]) + '</p></div></div>'));

       
      var minutes = function (h) { return +h.slice(0, 2) * 60 + +h.slice(3, 5); };
      var arret = PANNES.filter(function (p) { return p.j >= VILLAGE && p.j <= MAJ_R; }).reduce(function (s, p) { return s + minutes(p.a) - minutes(p.de); }, 0);
      var dispo = 1 - arret / ((ecart(MAJ_R, VILLAGE) + 1) * 1440);
      var moyV = BIL_V.jours ? BIL_V.sMil / BIL_V.jours : 0, bond = REC.fort && moyV ? Math.round(REC.fort.sMil / moyV) : null;
      var hm = function (m) { var h = Math.max(1, Math.round(m / 60)); return h === 1 ? 'une heure' : MOTS[h] + ' heures'; };
      pages.push(planche(8, 'Un site disponible tout au long de l’édition',
        '<div class="fiab"><div class="fiab-h"><p class="gros">' + V((Math.round(dispo * 1000) / 10).toLocaleString('fr-FR') + ' %') + '</p>' +
        '<div><p class="cmp2-lead">du temps, le site est resté en ligne et utilisable, du ' + long(VILLAGE) + ' au ' + long(MAJ_R) + (bond ? ', alors que l’affluence a été multipliée par ' + bond + ' entre une journée de village et le record de l’édition' : '') + '.</p>' +
        '<p class="petit2">Disponibilité mesurée par la fonction de santé du site, contrôlée en continu, et par les journaux de Wix, qui notent chaque page ouverte.</p></div></div>' +
        '<div class="inc"><p class="inc-t">Les incidents de l’édition, et ce qu’ils ont appris</p><div class="inc-g">' +
        '<div><p class="inc-j">Dimanche 1er novembre, jour du départ</p><dl>' +
        '<dt>Ce qui s’est passé</dt><dd>En fin d’après-midi, au plus fort de l’affluence, la navigation a été perturbée pendant environ ' + hm(arret) + ' pour environ ' + Math.round(PANNE_PART * 10) * 10 + '\u00a0% des visiteurs présents. Le site a été rétabli en moins d’une heure quarante-cinq, puis stabilisé dans la soirée.</dd>' +
        '<dt>La cause</dt><dd>Une mise à jour publiée en pleine affluence a redémarré tous les serveurs du site, qui ont saturé sous le pic.</dd>' +
        '<dt>La correction</dt><dd>Dès les premiers ralentissements, nos dispositifs de secours, hébergés hors des serveurs de Wix, ont été activés puis étendus aux pages essentielles, ce qui a rétabli le site pendant la relance progressive des serveurs.</dd>' +
        '<dt>Le renforcement</dt><dd>Une copie statique de l’ensemble des contenus publics du site, régénérée automatiquement toutes les cinq minutes, prend désormais le relais instantanément en cas d’incident, avec les contenus les plus récents. Les mises à jour se font de nuit, par paliers.</dd></dl></div>' +
        '<div><p class="inc-j">Du lundi 2 au mardi 3 novembre</p><dl>' +
        '<dt>Ce qui s’est passé</dt><dd>Quelques réseaux d’entreprise ont été bloqués à l’entrée du site, sans effet mesurable sur son audience.</dd>' +
        '<dt>La cause</dt><dd>Une protection automatique contre les robots, activée sur le pare-feu Cloudflare du nom de domaine, géré par le groupe Le Télégramme, en dehors du site et de Wix.</dd>' +
        '<dt>La correction</dt><dd>La règle a été ajustée avec le groupe Le Télégramme le 3 novembre en fin d’après-midi.</dd></dl></div>' +
        '</div></div></div>'));

       
      pages.push(planche(9, 'Comment ces chiffres sont mesurés',
        '<div class="meth"><div><h3>Le respect du choix des visiteurs</h3><p>Le site applique strictement les règles de la CNIL. Aucun visiteur n’est mesuré sans son accord, si bien que Google Analytics et Wix ne comptent que ceux qui acceptent les cookies, environ la moitié.</p>' +
        '<h3>Deux compteurs sans cookie</h3><p>Les journaux de Wix notent chaque page ouverte, sans rien savoir du visiteur. La carte du village compte chacune de ses ouvertures. Comparés chaque jour aux statistiques, ils donnent la part invisible du public.</p></div>' +
        '<div><h3>Des estimations prudentes</h3><p>Les connexions et les visiteurs sont estimés avec une fourchette, du compteur le plus prudent au plus large. Les grands chiffres de ce document en prennent le milieu. Les pages ouvertes, elles, sont un compte exact.</p>' +
        '<h3>Les mots</h3><p><b>Une connexion</b> est une visite du site, une même personne pouvant en faire plusieurs. <b>Un visiteur</b> est une personne, comptée une fois par jour. <b>Une page ouverte</b> est un affichage d’une page du site.</p></div>' +
        '<div><h3>Trois périodes de mesure</h3><p>Avant le 25 mai, aucune mesure n’a été conservée. De mai à septembre, seules les visites avec cookie sont comptées, par Wix Analytics, et par Google Analytics depuis le 30 juillet. Depuis le 1<sup>er</sup> octobre, les journaux de Wix, archivés chaque nuit, complètent la mesure.</p>' +
        '<h3>Les sources</h3><p>Google Analytics 4 et Wix Analytics pour les visites comptées, les journaux de Wix, la mesure anonyme de la carte du village. Pour 2018 et 2022, les chiffres de l’ancien site transmis par OC Sport.</p>' +
        '<p class="sign">Rapport établi par Wapia, agence du site officiel, le ' + new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '. Chiffres arrêtés au ' + long(MAJ_R) + ' 2026.</p></div></div>'));

      var css = '@page{size:A4 landscape;margin:0}*{box-sizing:border-box}' +
        'html{background:#4A5568}body{margin:0;font-family:Montserrat,system-ui,sans-serif;color:#16233A;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
        '.outils{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:center;gap:14px;padding:12px;background:#0A1A35;color:#fff;font-size:13px}' +
        '.outils button{font:inherit;font-weight:800;border:0;border-radius:9px;padding:10px 18px;background:#FCF150;color:#0A1A35;cursor:pointer}.outils span{opacity:.75}' +
        '.pl{width:297mm;height:210mm;margin:8mm auto;position:relative;overflow:hidden;background:#fff;padding:14mm 16mm 16mm;box-shadow:0 8px 30px rgba(0,0,0,.35);display:flex;flex-direction:column}' +
        '.pl-h{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin-bottom:9mm}.pl-h img{width:15mm;height:15mm}' +
        '.pl-couv h1 span,.fait b,.gros,.mult b{font-family:Varien,Georgia,serif;font-style:italic;font-weight:400;letter-spacing:.01em;white-space:nowrap}.sp{display:inline-block;width:.24em}' +
        '.pl-couv h1,.pl-h h2{margin:0;color:#0A1A35;font-weight:800;letter-spacing:-.015em}.pl-h h2{font-size:24pt;line-height:1.15;max-width:235mm}' +
        '.pl-c{flex:1;display:flex;flex-direction:column;justify-content:center;padding-bottom:6mm}' +
        '.pl-f{position:absolute;left:16mm;right:16mm;bottom:6mm;display:flex;justify-content:space-between;align-items:flex-end;gap:10mm;font-size:7pt;line-height:1.5;color:#7B8AA0;border-top:1px solid #E1E6EE;padding-top:2.2mm}' +
        '.pl-w{display:flex;align-items:center;gap:2mm;white-space:nowrap}.pl-w img{height:4.2mm;width:auto}.pl-w b{margin-left:4mm;font-weight:700;color:#45536E}' +
        '.inc{border-left:3px solid #00676E;background:#F3F7FA;padding:4.5mm 6mm;border-radius:0 3mm 3mm 0}.inc-t{margin:0 0 1mm;font-size:12pt;font-weight:800;color:#0A1A35}.inc p{margin:0 0 3mm;font-size:10.5pt;line-height:1.65;color:#45536E}.inc p:last-child{margin:0}.inc p.inc-j{margin:4mm 0 1.5mm;font-size:10pt;font-weight:800;color:#0A1A35}.fiab{display:flex;flex-direction:column;gap:4mm}.fiab-h{display:grid;grid-template-columns:auto 1fr;gap:12mm;align-items:center}.fiab-h .gros{margin:0;font-size:54pt}.fiab-h .cmp2-lead{margin-bottom:2mm}.inc-g{display:grid;grid-template-columns:1.35fr 1fr;gap:9mm}.inc dl{margin:0;display:grid;grid-template-columns:27mm 1fr;column-gap:4mm;row-gap:1.6mm}.inc dt{font-size:8pt;font-weight:800;color:#00676E;padding-top:.4mm}.inc dd{margin:0;font-size:9pt;line-height:1.55;color:#45536E}' +
        '.pl-couv{background:#0A1A35;color:#fff;padding:16mm 18mm}.pl-couv .cv-haut{display:flex;align-items:center;gap:6mm}.cv-haut img{width:22mm;height:22mm}' +
        '.cv-haut p{margin:0;font-size:11pt;line-height:1.45;color:#5DBFC0}.cv-haut b{color:#fff;font-weight:700}' +
        '.cv-titre{margin-top:14mm;position:relative;z-index:1}.cv-per{margin:0 0 4mm;font-size:12pt;font-weight:600;color:#5DBFC0}' +
        '.pl-couv h1{color:#fff;font-size:26pt;line-height:1.1}.pl-couv h1 span{display:block;font-size:112pt;line-height:.95;color:#FCF150;margin-bottom:4mm}' +
        '.cv-sous{margin:6mm 0 0;font-size:13pt;line-height:1.5;color:rgba(255,255,255,.82);max-width:190mm}' +
        '.cv-trace{position:absolute;left:0;right:0;bottom:37mm;width:100%;height:32mm}' +
        '.cv-bas{position:absolute;left:0;right:0;bottom:25mm;height:10mm}.cv-bas span{position:absolute;top:0;font-size:8.5pt;font-weight:700;color:#5DBFC0;white-space:nowrap;transform:translateX(-50%);text-align:center}' +
        '.cv-bas .cv-start{transform:none;text-align:left}.cv-bas .cv-end{transform:translateX(-100%);text-align:right}.cv-bas small{display:block;font-weight:500;color:rgba(255,255,255,.55);margin-top:.8mm}' +
        '.cv-pied{position:absolute;left:18mm;right:18mm;bottom:6mm;display:flex;align-items:center;gap:6mm}.cv-pied img{height:7mm;width:auto;flex:0 0 auto}.cv-pied p{margin:0;font-size:7.5pt;line-height:1.5;color:rgba(255,255,255,.55)}' +
        '.pl-couv h1 sup{font-size:.6em;color:#5DBFC0;margin-left:.5mm}.cv-quand{display:block;margin-top:3mm;font-size:15pt;font-style:normal;font-weight:600;color:#5DBFC0;letter-spacing:0}.cv-quand sup,.pl-h h2 sup{font-size:.6em;margin-left:0;color:inherit}' +
        '.es{display:grid;grid-template-columns:78mm 1fr;gap:14mm;flex:1}.es-chapo{margin:0;font-size:15pt;line-height:1.45;font-weight:600;color:#0A1A35}.es-txt{font-size:9.5pt;line-height:1.65;color:#45536E;margin:6mm 0 0}' +
        '.es-d{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;column-gap:12mm;align-content:start}' +
        '.fait{border-top:2px solid #0A1A35;padding:4mm 0 5mm}.fait b{display:block;font-size:34pt;line-height:1;color:#00676E}.fait p{margin:2.5mm 0 0;font-size:9.5pt;line-height:1.5;color:#45536E}' +
        '.cmp2{display:grid;grid-template-columns:1.25fr 1fr;gap:14mm;align-items:center}.cmp2-g{min-width:0}.cmp2--ia{grid-template-columns:1fr 1.25fr}' +
        '.r-graphe{display:block;width:100%;height:auto}.r-ax{font-size:11px;fill:#7B8AA0;font-family:Montserrat}.r-val{font-size:12px;font-weight:800;fill:#0A1A35;font-family:Montserrat}.r-val--26{font-size:14px;fill:#00676E}' +
        '.r-jr{font-size:11px;font-weight:600;fill:#7B8AA0;font-family:Montserrat}.r-jr--fort{font-size:13px;font-weight:800;fill:#0A1A35}.r-rep{font-size:11px;font-weight:700;fill:#00676E;font-family:Montserrat}' +
        '.leg{margin:3mm 0 0;font-size:8.5pt;color:#45536E;display:flex;align-items:center;gap:2mm;flex-wrap:wrap}.leg i{display:inline-block;width:3mm;height:3mm;border-radius:1mm;margin-left:3mm}.leg i:first-child{margin-left:0}' +
        '.cmp2-lead{margin:0 0 5mm;font-size:12pt;line-height:1.55;color:#16233A}.cmp2-lead b{color:#00676E}' +
        '.mult{display:grid;grid-template-columns:1fr 1fr;gap:6mm;margin:2mm 0 7mm}.mult div{border-top:2px solid #0A1A35;padding-top:3mm}.mult b{display:block;font-size:46pt;line-height:1;color:#00676E}.mult span{font-size:9pt;font-weight:600;color:#45536E}' +
        '.petit2{margin:0;font-size:8.5pt;line-height:1.6;color:#7B8AA0}.gros{font-size:76pt;line-height:1;color:#00676E;margin:0 0 4mm}' +
        '.chapo2{margin:-3mm 0 6mm;font-size:11pt;line-height:1.55;color:#45536E;max-width:220mm}' +
        '.r-tab{width:100%;border-collapse:collapse;margin-top:6mm;font-size:9pt;font-variant-numeric:tabular-nums}.r-tab th{font-size:7.5pt;font-weight:700;color:#7B8AA0;text-align:right;padding:1.5mm 2mm;border-bottom:1px solid #E1E6EE}' +
        '.r-tab td{padding:1.3mm 2mm;text-align:right;border-bottom:1px solid #EEF2F7;color:#45536E}.r-tab td:first-child{text-align:left;font-weight:700;color:#0A1A35}.r-tab small{font-weight:500;color:#7B8AA0;margin-left:1.5mm}' +
        '.r-tab tr.tot td{background:#E4F0F0;color:#0A1A35;font-weight:800}' +
        '.pays2{display:grid;grid-template-columns:34mm 1fr 30mm;align-items:center;row-gap:5.5mm;column-gap:4mm}.pn{font-size:12pt;font-weight:700;color:#0A1A35}' +
        '.pb{height:7mm;background:#EEF2F7;border-radius:1.5mm;overflow:hidden}.pb i{display:block;height:100%;background:#00676E;border-radius:1.5mm}.pv{font-size:11.5pt;font-weight:700;text-align:right;font-variant-numeric:tabular-nums;color:#45536E}' +
        '.meth{display:grid;grid-template-columns:repeat(3,1fr);gap:12mm}.meth h3{margin:0 0 2.5mm;font-size:12.5pt;font-weight:800;color:#00676E}.meth p{margin:0 0 8mm;font-size:10.5pt;line-height:1.7;color:#45536E}' +
        '.sign{border-top:2px solid #0A1A35;padding-top:3mm;color:#0A1A35!important;font-weight:600}' +
        '@media print{html{background:none}.outils{display:none}.pl{margin:0;box-shadow:none;break-after:page}}';
      var titre = 'Route du Rhum 2026, audience du site au ' + court(MAJ);
      return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>' + titre + '</title>' +
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap">' +
        '<style>@font-face{font-family:Varien;src:url(https://cdn.jsdelivr.net/gh/WapitixAgency/fonts/Varien-Italic.woff2) format("woff2");font-style:italic;font-display:block}' + css + '</style></head><body>' +
        '<div class="outils"><button type="button" onclick="window.print()">Enregistrer en PDF</button><span>Dans la fenêtre qui s’ouvre, choisir « Enregistrer au format PDF », format A4 paysage.</span></div>' +
        pages.join('') + '</body></html>';
    }
    function rapport() {
      var w = window.open('', '_blank');
      if (!w) { window.print(); return; }
      w.document.open(); w.document.write(rapportHtml()); w.document.close();
    }

     
    function csv() {
      var t = [['Bilan 2026, du 25/05 au ' + court(MAJ_R), 'Période', 'Jours', 'Connexions estimées', 'Connexions estimées (bas)', 'Connexions estimées (haut)', 'Connexions par jour',
        'Pages ouvertes sans cookie (journaux Wix)', 'Dont en anglais', 'Visites comptées (cookies acceptés)', 'Réponses de ChatGPT avec le site', 'Visites venues d’une IA']];
      BILAN.forEach(function (x) {
        var p = x.p;
        if (x.compte) { t.push([x.nom, x.quand, p.jours, '', '', '', '', '', '', p.ses, p.gpt, '']); return; }
        t.push([x.nom, x.quand, p.jours, Math.round(p.sMil), Math.round(p.sBas), Math.round(p.sHaut), p.jours ? Math.round(p.sMil / p.jours) : '', p.poJours ? p.po : '', p.poJours ? p.poEn : '', p.ses, p.gpt, p.ia]);
      });
      if (RECORDS.fort) t.push(['Le jour le plus fort', RECORDS.fort.j, '', Math.round(RECORDS.fort.sMil)]);
      if (RECORDS.fortV) t.push(['Le plus fort du village', RECORDS.fortV.j, '', Math.round(RECORDS.fortV.sMil)]);
      if (RECORDS.pic) t.push(['Le pic à la minute', RECORDS.pic.j + ' ' + RECORDS.pic.pic.heure, '', '', '', '', '', RECORDS.pic.pic.pages]);
      t.push([]);
      t.push(['Jour', 'Jour de la semaine', 'J', 'Visiteurs comptés (cookies acceptés)', 'Sessions comptées', 'Pages vues comptées', 'Pages ouvertes sans cookie (journaux Wix)',
        'Vrais visiteurs pour un compté, carte', 'Vrais visiteurs pour un compté, journaux',
        'Visiteurs réels estimés (bas)', 'Visiteurs réels estimés (haut)', 'Connexions estimées (bas)', 'Connexions estimées (haut)', 'Ouvertures de la carte sans cookie', 'Pages vues de la carte comptées', 'Réponses de ChatGPT avec le site',
        'Visites venues d’une IA', '2022 même moment (date)', '2022 jour de la semaine', '2022 visiteurs', '2018 même moment (date)', '2018 jour de la semaine', '2018 visiteurs', 'Ce qui s’est passé']);
      AVANT_SAISON.forEach(function (r) {
        t.push([r.j, SEM_L[js(r.j)], lJ(ecart(r.j, DEPART)), r.v, r.s, r.pv, '', '', '', '', '', '', '', '', '', r.gpt == null ? '' : r.gpt, '', '', '', '', '', '', '', 'De mai à septembre, visites comptées par Wix, avec cookie seulement']);
      });
      Object.keys(J26).sort().forEach(function (d) {
        var r = J26[d], J = ecart(d, DEPART), a = histT(2022, J), b = histT(2018, J);
        t.push([d, SEM_L[js(d)], lJ(J), r.mes, r.sessions, r.vues, r.po == null ? '' : r.po, r.fc == null ? '' : fx(r.fc), r.fj == null ? '' : fx(r.fj), r.bas == null ? '' : Math.round(r.bas), r.haut == null ? '' : Math.round(r.haut),
          r.sBas == null ? '' : Math.round(r.sBas), r.sHaut == null ? '' : Math.round(r.sHaut),
          r.co == null ? '' : r.co, r.gc, r.gpt, r.ia, a.d, SEM_L[js(a.d)], a.v == null ? '' : a.v, b.d, SEM_L[js(b.d)], b.v == null ? '' : b.v, NOTES26[d] || '']);
      });
      var texte = '﻿' + t.map(function (l) { return l.map(function (c) { c = String(c); return /[;"\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(';'); }).join('\r\n');
      var lien = document.createElement('a');
      lien.href = URL.createObjectURL(new Blob([texte], { type: 'text/csv;charset=utf-8' }));
      lien.download = 'route-du-rhum-trafic-' + MAJ + '.csv';
      document.body.appendChild(lien); lien.click(); setTimeout(function () { URL.revokeObjectURL(lien.href); lien.remove(); }, 500);
    }
    R.getElementById('exportCsv').addEventListener('click', csv);
    R.getElementById('exportCsv2').addEventListener('click', csv);
    R.getElementById('exportPdf').addEventListener('click', rapport);
    R.getElementById('exportRapport').addEventListener('click', rapport);
    window.addEventListener('beforeprint', function () { dessiner(); dessinerPetits(); });

    var attente, largeur = 0;
    function redessiner() { clearTimeout(attente); attente = setTimeout(function () { dessiner(); dessinerPetits(); }, 80); }
    if (window.ResizeObserver) new window.ResizeObserver(function (e) { var w = Math.round(e[0].contentRect.width); if (w !== largeur) { largeur = w; redessiner(); } }).observe(R.getElementById('graphe'));
    else window.addEventListener('resize', redessiner);
    dessiner(); dessinerPetits();
  }
   

  var ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ESCAPES[c]; });
  }

   
  function since(iso) {
    if (!iso) return '';
    var ms = Date.now() - new Date(iso).getTime();
    if (!isFinite(ms) || ms < 0) return '';
    var h = Math.floor(ms / 3600000);
    if (h < 1) return "il y a moins d'une heure";
    if (h < 24) return 'il y a ' + h + ' h';
    return 'il y a ' + Math.floor(h / 24) + ' j';
  }

  function nfmt(n) {
    var v = Number(n) || 0;
    return v.toLocaleString('fr-FR');
  }

  






  function photoListe(x) {
    if (Array.isArray(x)) return x;
    if (x && Array.isArray(x.photos)) return x.photos;
    if (x && Array.isArray(x.items)) return x.items;
    return [];
  }
  function photoImg(img, l, h, mode) {
    var s = String(img || '').trim();
    var m = s.match(/^wix:image:\/\/v1\/([^/#]+)/);
    var base = m ? 'https://static.wixstatic.com/media/' + m[1]
      : /^https:\/\/static\.wixstatic\.com\/media\/[^/]+$/.test(s) ? s
      : (/^[\w-]+~mv2\.[a-z0-9]{2,5}$/i.test(s) || /^[\w-]{6,}\.[a-z0-9]{2,5}$/i.test(s)) ? 'https://static.wixstatic.com/media/' + s : '';
    if (!base) return '';
    return base + '/v1/' + (mode || 'fit') + '/w_' + l + ',h_' + h + ',q_85,enc_auto/photo.jpg';
  }
  



  var PHOTO_MOTIFS_DEFAUT = [
    'Photo floue ou de trop faible qualité',
    'Photo sans lien avec la Route du Rhum',
    'Contenu inapproprié',
    'Personne reconnaissable sans son accord',
    'Photo qui ne semble pas être la tienne',
    'Texte, cadre ou logo ajouté sur la photo'
  ];
   
   
   
   
   
  function pct(part, whole) {
    var w = Number(whole) || 0;
    if (!w) return 0;
    return Math.min(100, Math.round((Number(part) || 0) / w * 100));
  }
  function dayMonth(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.getDate() + '/' + (d.getMonth() + 1);
  }

  var ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  var ICON_EXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';

   
   
   
   
  var IC = {
    badge:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><polyline points="8.2 13.9 7 22 12 19 17 22 15.8 13.9"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/></svg>',
    trend:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/></svg>',
    boat:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18l-2 3H5z"/><path d="M12 3v12"/><path d="M12 5 5 15h14z"/></svg>',
    pulse:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2 12 7 12 10 4 14 20 17 12 22 12"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
    clock:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    leaf:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/></svg>',
    down:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><polyline points="7 11 12 16 17 11"/><path d="M4 20h16"/></svg>',
    pin:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    train:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14"/><circle cx="8.5" cy="13" r="1"/><circle cx="15.5" cy="13" r="1"/><path d="m7 21 2-3M17 21l-2-3"/></svg>',
    swap:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 8 16 13"/><path d="M21 8H8a5 5 0 0 0-5 5"/><polyline points="8 21 3 16 8 11"/><path d="M3 16h13a5 5 0 0 0 5-5"/></svg>',
    alerte: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
    copy:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    valide: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="8 12.5 11 15.5 16 9"/></svg>',
     
    flag:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/></svg>'
  };

   
   
   
   
   
  function barsH(rows, opts) {
    var o = opts || {};
    var max = 0;
    rows.forEach(function (r) { if (r.count > max) max = r.count; });
    var whole = o.whole || 0;
    return '<div class="rdrc-hb">' + rows.map(function (r, i) {
      var w = max ? Math.max(r.count ? 3 : 0, Math.round(r.count / max * 100)) : 0;
      var lead = i === 0 && r.count > 0;
      var color = r.color || (lead ? 'var(--navy)' : 'var(--teal)');
      var share = whole ? '<i>' + pct(r.count, whole) + '&nbsp;%</i>' : '';
      var cls = 'rdrc-hb-row' + (r.count ? '' : ' is-zero') + (lead ? ' is-lead' : '');
      return '<div class="' + cls + '">' +
          '<span class="rdrc-hb-l">' + esc(r.label) + '</span>' +
          '<span class="rdrc-hb-t"><span class="rdrc-hb-f" style="width:' + w + '%;background:' + esc(color) + '"></span></span>' +
          '<span class="rdrc-hb-v">' + nfmt(r.count) + share + '</span>' +
        '</div>';
    }).join('') + '</div>';
  }

   
   
   
  function areaChart(points, opts) {
    var o = opts || {};
    var n = points.length;
    if (!n) return '';
    var W = 460, H = 168, padB = 24, padT = 20, padL = 26, padR = 8;
    var vals = points.map(function (p) { return p.value; });
    var max = Math.max.apply(null, vals.concat([1]));
    var plotH = H - padB - padT;
    var step = n > 1 ? (W - padL - padR) / (n - 1) : 0;
    var xy = points.map(function (p, i) {
      return [padL + i * step, H - padB - (p.value / max) * plotH];
    });

    var grid = '';
    [0, 0.5, 1].forEach(function (f) {
      var y = H - padB - f * plotH;
      grid += '<line class="grid" x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '"/>' +
        '<text class="axis" x="' + (padL - 7) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end">' +
        Math.round(max * f) + '</text>';
    });

    var line = xy.map(function (c, i) { return (i ? 'L' : 'M') + c[0].toFixed(1) + ' ' + c[1].toFixed(1); }).join(' ');
    var area = line + ' L' + xy[n - 1][0].toFixed(1) + ' ' + (H - padB) + ' L' + xy[0][0].toFixed(1) + ' ' + (H - padB) + ' Z';
     
     
     
     
    var dense = n > 40;
    var dots = xy.map(function (c, i) {
      var last = i === n - 1;
      return '<circle class="dot' + (last ? ' dot-last' : (dense ? ' dot-ghost' : '')) +
        '" cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) +
        '" r="' + (last ? 4.6 : (dense ? 3.4 : 2.8)) + '"><title>' +
        esc(o.tip ? o.tip(i) : String(points[i].value)) + '</title></circle>';
    }).join('');

     
     
     
     
     
     
    var LARG_LBL = 30;
    var placeLbl = Math.max(2, Math.floor((W - padL - padR) / LARG_LBL));
    var pasLbl = Math.max(1, Math.ceil(n / placeLbl));
    var labels = points.map(function (p, i) {
      var last = i === n - 1;
      if (!last && (i % pasLbl !== 0 || (n - 1 - i) * step < LARG_LBL)) return '';
      return '<text class="lbl' + (last ? ' lbl-last' : '') + '" x="' + xy[i][0].toFixed(1) + '" y="' + (H - padB + 14) +
        '" text-anchor="middle">' + esc(o.label ? o.label(i) : '') + '</text>';
    }).join('');

    return '<svg class="rdrc-chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' +
      esc(o.aria || 'Évolution') + '">' +
      '<defs><linearGradient id="rdrcArea" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#00676E" stop-opacity=".26"/>' +
      '<stop offset="100%" stop-color="#00676E" stop-opacity="0"/></linearGradient></defs>' +
      grid + '<path class="area" d="' + area + '"/><path class="line" d="' + line + '"/>' + dots + labels + '</svg>';
  }

   
   
  function ring(percent, title, sub) {
    var p = Math.max(0, Math.min(100, Number(percent) || 0));
    var r = 30, c = 2 * Math.PI * r;
    return '<div class="rdrc-ring">' +
      '<svg width="76" height="76" viewBox="0 0 76 76" role="img" aria-label="' + esc(title + ' : ' + p + ' %') + '">' +
        '<circle class="rdrc-ring-bg" cx="38" cy="38" r="' + r + '"/>' +
        '<circle class="rdrc-ring-fg" cx="38" cy="38" r="' + r + '" stroke-dasharray="' +
          (c * p / 100).toFixed(1) + ' ' + c.toFixed(1) + '"/>' +
        '<text class="rdrc-ring-n" x="38" y="43" text-anchor="middle">' + p + '%</text>' +
      '</svg>' +
      '<div class="rdrc-ring-t">' + esc(sub) + '</div>' +
    '</div>';
  }

   
  function mobJourLibelle(jour) {
    var d = new Date(jour + 'T12:00:00Z');
    if (isNaN(d.getTime())) return String(jour || '');
    var s = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(d);
    return d.getUTCDate() === 1 ? s.replace(/(^|\s)1(?=\s)/, '$11er') : s;
  }

  function card(title, sub, body, wide, icon) {
    return '<section class="rdrc-card' + (wide ? ' rdrc-card--wide' : '') + '">' +
      '<div class="rdrc-card-h">' +
        (icon ? '<span class="rdrc-card-ic" aria-hidden="true">' + icon + '</span>' : '') +
        '<h3 class="rdrc-card-t">' + esc(title) + '</h3>' +
        (sub ? '<span class="rdrc-card-s">' + esc(sub) + '</span>' : '') +
      '</div>' + body + '</section>';
  }

   
   
  function kpi(label, value, unit, sub, tone) {
    var cls = 'rdrc-kpi' + (tone ? ' rdrc-kpi--' + tone : '');
    return '<div class="' + cls + '">' +
      '<p class="rdrc-kpi-l">' + esc(label) + '</p>' +
      '<div class="rdrc-kpi-line"><span class="rdrc-kpi-v">' + esc(value) + '</span>' +
      (unit ? '<span class="rdrc-kpi-u">' + esc(unit) + '</span>' : '') + '</div>' +
      (sub ? '<div class="rdrc-kpi-sub">' + sub + '</div>' : '') +
    '</div>';
  }

   
   
   
  







  function csvCell(v) {
    if (typeof v === 'number') return String(v);
    var s = String(v == null ? '' : v);
    if (/^[=+\-@\t\r]/.test(s)) s = '\'' + s;
    return /[";\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function csvDownload(filename, rows) {
     
     
    var body = rows.map(function (r) { return r.map(csvCell).join(';'); }).join('\r\n');
    var blob = new Blob(['﻿' + body], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 0);
  }
   
   
   
  function traficRecule(t) {
    if (!t || !t.maj || !Array.isArray(t.jours) || traficPret(t)) return t;
    var pret = null;
    for (var i = 0; i < t.jours.length; i++) { var x = t.jours[i]; if (x.j < t.maj && x.v && (x.fc || x.fj) && (!pret || x.j > pret.j)) pret = x; }
    if (!pret) return t;
    return Object.assign({}, t, { maj: pret.j, jours: t.jours.filter(function (y) { return y.j <= pret.j; }), enAttente: t.maj });
  }
  function traficPret(t) {
    if (!t || !t.maj || !Array.isArray(t.jours)) return false;
    for (var i = 0; i < t.jours.length; i++) if (t.jours[i].j === t.maj) return !!(t.jours[i].v && (t.jours[i].fc || t.jours[i].fj));
    return false;
  }
  function stamp() {
    var d = new Date();
    var p = function (x) { return String(x).padStart(2, '0'); };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

   
   
   
  function jtDuree(sec, aLaMinute) {
    if (sec == null || !isFinite(sec)) return '';
    var s = Math.round(Math.abs(sec));
    if (aLaMinute) s = Math.round(s / 60) * 60;
    var j = Math.floor(s / 86400), r = s % 86400;
    var h = Math.floor(r / 3600), m = Math.floor((r % 3600) / 60), x = r % 60;
    return j + ' j ' + h + ' h ' + String(m).padStart(2, '0') + ' min' + (x ? ' ' + String(x).padStart(2, '0') + ' s' : '');
  }
   
   
  function jtCourt(sec) {
    if (sec == null || !isFinite(sec)) return '';
    var s = Math.round(Math.abs(sec));
    var j = Math.floor(s / 86400), r = s % 86400;
    var deux = function (n) { return String(n).padStart(2, '0'); };
    return j + ' j ' + deux(Math.floor(r / 3600)) + ':' + deux(Math.floor((r % 3600) / 60)) + (r % 60 ? ':' + deux(r % 60) : '');
  }
  

  function jtParties(t, opts) {
    try {
      var o = {};
      new Intl.DateTimeFormat('fr-FR', Object.assign({ timeZone: 'Europe/Paris' }, opts)).formatToParts(new Date(t)).forEach(function (x) { o[x.type] = x.value; });
      return o;
    } catch (e) { return null; }
  }
  function jtHeure(t) {
    var o = t == null ? null : jtParties(t, { hour: 'numeric', minute: '2-digit', hourCycle: 'h23' });
    return o ? o.hour + ' h ' + o.minute : '';
  }
  function jtJour(t) {
    var o = t == null ? null : jtParties(t, { year: 'numeric', month: '2-digit', day: '2-digit' });
    return o ? o.year + '-' + o.month + '-' + o.day : '';
  }
  function jtDateCourte(t) {
    var o = t == null ? null : jtParties(t, { day: '2-digit', month: '2-digit' });
    return o ? o.day + '/' + o.month + ' ' + jtHeure(t) : '';
  }
  function jtDateLongue(isoDate) {
    var t = Date.parse(isoDate || '');
    var o = isFinite(t) ? jtParties(t, { weekday: 'long', day: 'numeric', month: 'long' }) : null;
    return o ? o.weekday + ' ' + o.day + ' ' + o.month + ' à ' + jtHeure(t) : 'non posée';
  }
  function jtPct(x, decimales) {
    return x == null || !isFinite(x) ? '' : (x * 100).toFixed(decimales).replace('.', ',') + ' %';
  }

   
  

  function jtMoment(t, tz) {
    var o = t == null || !isFinite(t) ? null : jtParties(t, { timeZone: tz || 'Europe/Paris', weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
    if (!o) return '';
    return o.weekday + ' ' + (o.day === '1' ? '1er' : o.day) + ' ' + o.month + ' à ' + Number(o.hour) + ' h ' + o.minute + ' min ' + o.second + ' s';
  }
   
  function jtChampsParis(t) {
    var o = t == null || !isFinite(t) ? null : jtParties(t, { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
    return o ? { date: o.year + '-' + o.month + '-' + o.day, heure: o.hour + ':' + o.minute + ':' + o.second } : { date: '', heure: '' };
  }
  


  function jtDecalageParis(t) {
    var o = jtParties(t, { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
    if (!o) return 3600000;
    var vu = Date.UTC(Number(o.year), Number(o.month) - 1, Number(o.day), Number(o.hour), Number(o.minute), Number(o.second));
    return isFinite(vu) ? vu - Math.floor(t / 1000) * 1000 : 3600000;
  }
  function jtInstantParis(date, heure) {
    var d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || ''));
    var h = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(String(heure || ''));
    if (!d || !h || Number(h[1]) > 23 || Number(h[2]) > 59 || Number(h[3] || 0) > 59) return NaN;
    var brut = Date.UTC(Number(d[1]), Number(d[2]) - 1, Number(d[3]), Number(h[1]), Number(h[2]), Number(h[3] || 0));
    var t = brut - jtDecalageParis(brut);
    return brut - jtDecalageParis(t);
  }
  

  function jtTempsSaisi(v) {
    var x = [v.jours, v.heures, v.minutes, v.secondes === '' || v.secondes == null ? 0 : v.secondes].map(function (n) { return n === '' || n == null ? NaN : Number(n); });
    if (!x.every(function (n) { return isFinite(n) && Math.floor(n) === n && n >= 0; })) return null;
    if (x[1] > 23 || x[2] > 59 || x[3] > 59) return null;
    var s = x[0] * 86400 + x[1] * 3600 + x[2] * 60 + x[3];
    return s >= 2 * 86400 && s <= 60 * 86400 ? s : null;
  }
  var JR_ACTIONS = {
    saisir: 'Saisie', corriger: 'Correction', nonRetenue: 'Classe non retenue', effacer: 'Remise en attente',
    ecarter: 'Participant écarté', retablir: 'Participant rétabli', tirage: 'Tirage au sort enregistré',
    annulerTirage: 'Tirage au sort annulé', valider: 'Résultat validé', devalider: 'Validation retirée'
  };
  

  var JR_ECART_DEPART_MS = 3600000;
  function jrDecision(d, sansMotif) {
    if (!d) return 'en attente';
    if (d.etat === 'non-retenue') return 'non retenue' + (d.motif && !sansMotif ? ' (' + d.motif + ')' : '');
    return (d.bateau ? d.bateau + ', ' : '') + jtDuree(d.tempsCourseSec) + (d.arriveeLe ? ', arrivé ' + jtDateCourte(Date.parse(d.arriveeLe)) : '');
  }

   
   
  function jtBarresJours(points) {
    var n = points.length;
    if (!n) return '';
    var W = 900, H = 170, padB = 22, padT = 18, padL = 26, padR = 6;
    var max = Math.max.apply(null, points.map(function (p) { return (p.premiers || 0) + (p.modifs || 0); }).concat([1]));
    var plotH = H - padB - padT;
    var pas = (W - padL - padR) / n;
    var larg = Math.max(3, Math.min(36, pas * 0.62));
    var tous = Math.max(1, Math.ceil(n / Math.floor((W - padL - padR) / 34)));
    var grid = '';
    [0, 0.5, 1].forEach(function (f) {
      var y = H - padB - f * plotH;
      grid += '<line class="grid" x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '"/>' +
        '<text class="axis" x="' + (padL - 7) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end">' + Math.round(max * f) + '</text>';
    });
    var cols = points.map(function (p, i) {
      var x = padL + i * pas + (pas - larg) / 2;
      var hP = (p.premiers || 0) / max * plotH, hM = (p.modifs || 0) / max * plotH;
      var yP = H - padB - hP, yM = yP - hM;
      var etiq = p.jour.slice(8, 10) + '/' + p.jour.slice(5, 7);
      var dernier = i === n - 1;
      return '<g><title>' + esc(etiq + ' : ' + (p.premiers || 0) + ' premier' + (p.premiers > 1 ? 's' : '') + ' dépôt' + (p.premiers > 1 ? 's' : '') +
          ', ' + (p.modifs || 0) + ' dernière' + (p.modifs > 1 ? 's' : '') + ' modification' + (p.modifs > 1 ? 's' : '')) + '</title>' +
        (hP ? '<rect class="' + (dernier ? 'bar-peak' : 'bar') + '" x="' + x.toFixed(1) + '" y="' + yP.toFixed(1) + '" width="' + larg.toFixed(1) + '" height="' + hP.toFixed(1) + '" rx="2"/>'
            : '<rect class="bar-empty" x="' + x.toFixed(1) + '" y="' + (H - padB - 2) + '" width="' + larg.toFixed(1) + '" height="2"/>') +
        (hM ? '<rect fill="#F19F39" x="' + x.toFixed(1) + '" y="' + yM.toFixed(1) + '" width="' + larg.toFixed(1) + '" height="' + hM.toFixed(1) + '" rx="2"/>' : '') +
        (p.premiers ? '<text class="val' + (dernier ? ' val-peak' : '') + '" x="' + (x + larg / 2).toFixed(1) + '" y="' + (yM - 4).toFixed(1) + '" text-anchor="middle">' + p.premiers + '</text>' : '') +
        ((i % tous === 0 || dernier) ? '<text class="lbl' + (dernier ? ' lbl-last' : '') + '" x="' + (x + larg / 2).toFixed(1) + '" y="' + (H - padB + 14) + '" text-anchor="middle">' + esc(etiq) + '</text>' : '') +
      '</g>';
    }).join('');
    return '<svg class="rdrc-chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Dépôts par jour">' + grid + cols + '</svg>';
  }

   
   
   
   
  function jtHisto(cl, repere) {
    if (!cl || !cl.n) return '';
    var W = 170, H = 32;
    var bacs = cl.bacs || [];
    var lo = Math.min(cl.min, repere || cl.min), hi = Math.max(cl.max, repere || cl.max);
    var etendue = hi - lo;
    var xDe = function (s) { return etendue > 0 ? (s - lo) / etendue * W : W / 2; };
    var pas = (cl.max - cl.min) / (bacs.length || 1);
    var maxB = Math.max.apply(null, bacs.concat([1]));
    var barres = bacs.map(function (n, i) {
      if (!n) return '';
      var h = Math.max(2, n / maxB * (H - 4));
      var x = pas > 0 ? xDe(cl.min + i * pas) : xDe(cl.min) - 2;
      var l = pas > 0 ? Math.max(1.5, pas / (etendue || 1) * W - 1) : 4;
      return '<rect x="' + x.toFixed(1) + '" y="' + (H - h).toFixed(1) + '" width="' + l.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="#00676E" fill-opacity=".55"/>';
    }).join('');
    var trait = function (s, couleur, tirets) {
      var x = xDe(s).toFixed(1);
      return '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + H + '" stroke="' + couleur + '" stroke-width="2"' + (tirets ? ' stroke-dasharray="3 2"' : '') + '/>';
    };
    return '<svg class="rdrc-jt-histo" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' +
      esc('Répartition de ' + jtDuree(cl.min) + ' à ' + jtDuree(cl.max) + ', médiane ' + jtDuree(cl.mediane)) + '">' +
      '<line x1="0" y1="' + (H - 0.5) + '" x2="' + W + '" y2="' + (H - 0.5) + '" stroke="rgba(10,26,53,.15)"/>' + barres +
      (repere ? trait(repere, '#F19F39', true) : '') + trait(cl.mediane, '#0A1A35', false) + '</svg>';
  }

  class RdrConsole extends HTMLElement {
    static get observedAttributes() { return ['payload']; }

    constructor() {
      super();
      this._payload = null;
      this._view = 'audience';
       
       
       
      this._periode = 30;
      this._instaView = 'todo';    
      this._jtCherche = '';        
      




      this._jr = null;
      this._jrRes = null;
      this._jrRetourN = 0;
      this._roueCherche = '';      
      this._roueFiltre = 'tous';
      this._busy = {};    
      



      this._toast = null;
      this._toastId = 0;          
      this._toastTimer = null;
      


      this._dernierJeu = lireDernierJeu();
      this._menuJeux = false;
      this._menuFocus = -1;
      this._menuTimer = null;
      this._pointeur = '';
      this._focusApres = '';
      var self = this;
       
      this._dehors = function (e) {
        if (!self._menuJeux) return;
        var t = e.target;
        if (t && t.closest && (t.closest('[data-jeux-tab]') || t.closest('.rdrc-menu'))) return;
        self._fermerMenu(false);
      };
    }

    connectedCallback() {
      injectStyles();
      document.addEventListener('pointerdown', this._dehors, true);
      this._render();
    }

    disconnectedCallback() {
      if (this._toastTimer) { clearTimeout(this._toastTimer); this._toastTimer = null; }
      if (this._menuTimer) { clearTimeout(this._menuTimer); this._menuTimer = null; }
      document.removeEventListener('pointerdown', this._dehors, true);
    }

    attributeChangedCallback(name, oldV, newV) {
      if (name !== 'payload' || oldV === newV) return;
      try { this._payload = newV ? JSON.parse(newV) : null; }
      catch (e) { this._payload = null; }
       
      


      if (this._payload && this._payload.view) {
        var demandee = String(this._payload.view);
        this._view = vueCanonique(demandee, this._dernierJeu);
        if (this._view !== demandee) {
          var self = this, vue = this._view;
          setTimeout(function () { self._emit('rc-view', { view: vue }); }, 0);
        }
      }
      this._busy = {};    
      

      var ph = this._payload && this._payload.photo;
      if (ph) {
        var reste = function (liste, id) { return photoListe(liste).some(function (x) { return String(x.memberId) === id; }); };
        if (this._photoRefus && !reste(ph.attente, this._photoRefus)) { this._photoRefus = null; this._photoMotif = ''; }
        if (this._photoRetrait && !reste(ph.enLigne, this._photoRetrait)) { this._photoRetrait = null; this._photoMotif = ''; }
      }
      this._jrLireRetour();
      this._lireToast();
      this._render();
    }

    



    _jrLireRetour() {
      var r = this._payload && this._payload.jtRetour;
      if (!r || !r.n || r.n === this._jrRetourN) return;
      this._jrRetourN = r.n;
      var ouvert = this._jr || this._jrRes;
      if (!ouvert) return;
      ouvert.envoi = false;
      if (r.ok || r.raison === 'conflit') {
        if (this._jr) this._focusApres = this._jr.retour || '';
        this._jr = null;
        this._jrRes = null;
        return;
      }
      ouvert.erreur = String(r.message || 'Rien n’a été enregistré.');
      var champs = Array.isArray(r.champs) ? r.champs : [];
      if (this._jr && champs.length) {
        var e = {};
        champs.forEach(function (c) { e[c === 'arrivee' ? 'date' : c] = 'À vérifier.'; });
        this._jr.erreurs = e;
        this._jr.etape = 'saisie';
      }
    }

    



    _lireToast() {
      var t = this._payload && this._payload.toast;
      if (!t || !t.message || t.id === this._toastId) return;
      this._toastId = t.id;
      this._toast = { message: String(t.message), type: t.type === 'error' ? 'error' : 'success' };
      if (this._toastTimer) clearTimeout(this._toastTimer);
      var self = this;
       
      this._toastTimer = setTimeout(function () { self._fermerToast(); }, 4000);
    }

    _fermerToast() {
      if (this._toastTimer) { clearTimeout(this._toastTimer); this._toastTimer = null; }
      if (!this._toast) return;
      this._toast = null;
      this._render();
    }

    _emit(name, detail) {
      this.dispatchEvent(new CustomEvent(name, { bubbles: true, composed: true, detail: detail || {} }));
    }

    








    _placerMenu() {
      var tab = this.querySelector('[data-jeux-tab]');
      var menu = this.querySelector('.rdrc-menu');
      var nav = this.querySelector('.rdrc-nav');
      var wrap = this.querySelector('.rdrc-navwrap');
      if (!tab || !menu || !nav || !wrap) return;
      var gauche = tab.offsetLeft - nav.scrollLeft;
      var max = wrap.clientWidth - menu.offsetWidth - 8;
      menu.style.left = Math.max(8, Math.min(gauche, max)) + 'px';
    }

    _ouvrirMenu(focus) {
      if (this._menuTimer) { clearTimeout(this._menuTimer); this._menuTimer = null; }
      var tab = this.querySelector('[data-jeux-tab]');
      var menu = this.querySelector('.rdrc-menu');
      if (!tab || !menu) return;
      this._menuJeux = true;
      menu.hidden = false;
      tab.setAttribute('aria-expanded', 'true');
      this._placerMenu();
      if (typeof focus === 'number') this._focusMenu(focus);
    }

    _fermerMenu(rendreFocus) {
      if (this._menuTimer) { clearTimeout(this._menuTimer); this._menuTimer = null; }
      this._menuJeux = false;
      this._menuFocus = -1;
      var tab = this.querySelector('[data-jeux-tab]');
      var menu = this.querySelector('.rdrc-menu');
      if (menu) menu.hidden = true;
      if (tab) {
        tab.setAttribute('aria-expanded', 'false');
        if (rendreFocus) tab.focus();
      }
    }

    _focusMenu(i) {
      var items = this.querySelectorAll('.rdrc-menu-i');
      if (!items.length) return;
      var n = ((i % items.length) + items.length) % items.length;
      this._menuFocus = n;
      items[n].focus();
    }

    _indexJeu(id) {
      for (var i = 0; i < JEUX.length; i++) if (JEUX[i].id === id) return i;
      return 0;
    }

    _choisirJeu(id, parClavier) {
      if (!jeuDe(id)) return;
      this._menuJeux = false;
      this._menuFocus = -1;
      if (this._menuTimer) { clearTimeout(this._menuTimer); this._menuTimer = null; }
       
      this._focusApres = parClavier ? '[data-jeu-sub="' + id + '"]' : '';
      var change = id !== this._view;
      this._view = id;
      this._render();
      if (change) this._emit('rc-view', { view: id });
    }

    

    _jeuEnteteHtml(jeu) {
      var self = this;
      return '<div class="rdrc-jeu-tete"><div><p class="rdrc-jeu-k">Jeux concours</p><h2 class="rdrc-jeu-t">' + esc(jeu.nom) + '</h2></div>' +
        '<div class="rdrc-sub" role="tablist" aria-label="Jeux concours">' + JEUX.map(function (j) {
          var on = j.id === self._view;
          return '<button class="rdrc-subtab" type="button" role="tab" data-jeu-sub="' + esc(j.id) + '" aria-selected="' + (on ? 'true' : 'false') + '"' +
            ' tabindex="' + (on ? '0' : '-1') + '">' + esc(j.nom) + '</button>';
        }).join('') + '</div></div>';
    }

     
    _audienceHtml(p) {
      if (p.audienceError) return '<p class="rdrc-err">' + esc(p.audienceError) + '</p>';
      var a = p.audience;
      if (!a) return '<div class="rdrc-state">Chargement des chiffres…</div>';

      var k = a.kpi || {};
      var total = k.total || 0;
      if (!total) {
        return '<div class="rdrc-state"><b>Aucune donnée</b>La base membres est vide, ou la passe nocturne ' +
          "n'a encore rien calculé.</div>";
      }

      var kpis = '<div class="rdrc-kpis">' +
        




        

        (k.inscrits
          ? kpi('Membres inscrits', nfmt(k.inscrits), '', k.lignesStats ? 'environ <b>' + nfmt(Math.round(k.lignesStats / 100) * 100) + '</b> actifs' : '', 'lead')
          : kpi('Membres actifs', nfmt(total), '', pct(k.actifs, total) + ' % avec au moins une action', 'lead')) +
        kpi('Profils complets', nfmt(k.profilsComplets), '', '<b>' + pct(k.profilsComplets, total) + ' %</b> de la base') +
        kpi('Instagram validés', nfmt(k.instaApproved), '',
            (k.instaPending ? '<b>' + nfmt(k.instaPending) + '</b> en attente' : 'aucune demande en attente'),
            k.instaPending > 0 ? 'alert' : '') +
        kpi('Badges par membre', (k.badgesMoyen || 0).toFixed(1), '/ ' + (k.badgeTotal || 18), 'moyenne sur toute la base') +
        kpi('Articles lus', (k.articlesMoyen || 0).toFixed(1), '', 'par membre, en moyenne') +
      '</div>';

       
       
       
       
      var dist = Array.isArray(a.distribution) ? a.distribution : [];
      var maxB = k.badgeTotal || 18;
      var PALIERS = [
        { nom: 'La totale',   de: maxB,           a: maxB,     ton: 'or'   },
        { nom: 'Tout en haut', de: maxB - 1,      a: maxB - 1, ton: 'or'   },
        { nom: 'Collectionneur', de: Math.ceil(maxB * 0.66), a: maxB - 2 },
        { nom: 'Habitué',     de: Math.ceil(maxB * 0.44), a: Math.ceil(maxB * 0.66) - 1 },
        { nom: 'Équipier',    de: Math.ceil(maxB * 0.22), a: Math.ceil(maxB * 0.44) - 1 },
        { nom: 'Mousse',      de: 1,              a: Math.ceil(maxB * 0.22) - 1 },
        { nom: 'Aucun badge', de: 0,              a: 0,        ton: 'zero' }
      ];
      var sommePaliers = function (de, a2) {
        var s = 0;
        for (var i = de; i <= a2 && i < dist.length; i++) s += (dist[i] || 0);
        return s;
      };
      var lignesPaliers = PALIERS
        .filter(function (p2) { return p2.de <= p2.a; })
        .map(function (p2) {
          var etendue = p2.de === p2.a ? p2.de + ' badge' + (p2.de > 1 ? 's' : '')
                                       : p2.de + ' à ' + p2.a + ' badges';
          return {
            label: p2.nom + ' · ' + etendue,
            count: sommePaliers(p2.de, p2.a),
             
             
            color: p2.ton === 'zero' ? 'var(--ink-3)' : (p2.ton === 'or' ? '#E0A83B' : null)
          };
        });
      var cardDist = card('Paliers de collection', 'sur ' + maxB + ' badges',
        barsH(lignesPaliers, { whole: total }) +
        '<p class="rdrc-help" style="margin:12px 0 0">Ce sont ces paliers qui décideront de la carte-trophée ' +
        'de fin de course. Un membre à 0 badge n\'a encore rien fait de mesurable, c\'est le premier chiffre ' +
        'à faire baisser.</p>',
        true, IC.badge);

      var ins = Array.isArray(a.inscriptions) ? a.inscriptions : [];
      var insTotal = ins.reduce(function (s, p2) { return s + p2.value; }, 0);
      var cardIns = card('Inscriptions par semaine',
        nfmt(insTotal) + ' sur 12 semaines',
        areaChart(ins, {
          label: function (i) { return dayMonth(ins[i].week); },
          tip: function (i) { return 'semaine du ' + dayMonth(ins[i].week) + ' : ' + ins[i].value; },
          aria: 'Inscriptions hebdomadaires sur les 12 dernières semaines'
        }), true, IC.trend);

      var badges = Array.isArray(a.badges) ? a.badges : [];
      var cardBadges = card('Badges débloqués', 'catalogue complet',
        barsH(badges.map(function (b) { return { label: b.label, count: b.count }; }), { whole: total }), false, IC.badge);

      var classes = Array.isArray(a.classes) ? a.classes : [];
      var cardClasses = classes.length
        ? card('Classe préférée', 'déduite de la navigation',
            barsH(classes.map(function (c) {
              return { label: c.nom, count: c.count, color: CLASS_COLORS[c.nom] || 'var(--teal)' };
            }), { whole: total }), false, IC.boat)
        : card('Classe préférée', '', '<div class="rdrc-state">Pas encore assez de navigation pour dégager une préférence.</div>', false, IC.boat);

      var eng = a.engagement || {};
      var cardEng = card('Engagement', 'répartition des membres',
        '<div style="display:grid;gap:14px">' +
          '<div><p class="rdrc-kpi-l">Articles lus</p>' + barsH(eng.articles || [], { whole: total }) + '</div>' +
          '<div><p class="rdrc-kpi-l">Skippers suivis</p>' + barsH(eng.skippers || [], { whole: total }) + '</div>' +
          '<div><p class="rdrc-kpi-l">Jours de connexion</p>' + barsH(eng.jours || [], { whole: total }) + '</div>' +
        '</div>', false, IC.pulse);

      var ry = a.rythme || { soir: 0, matin: 0 };
      var somme = (ry.soir || 0) + (ry.matin || 0);
      var pSoir = somme ? Math.round(ry.soir / somme * 100) : 50;
      var cardRythme = card('Rythme de visite', somme ? nfmt(somme) + ' visites situées' : '',
        somme
          ? '<div class="rdrc-split">' +
              '<span style="width:' + pSoir + '%;background:var(--navy)">' + (pSoir > 12 ? pSoir + ' %' : '') + '</span>' +
              '<span style="width:' + (100 - pSoir) + '%;background:#E0A83B">' + (100 - pSoir > 12 ? (100 - pSoir) + ' %' : '') + '</span>' +
            '</div>' +
            '<div class="rdrc-split-lg"><span><i style="background:var(--navy)"></i>Soirée</span>' +
            '<span><i style="background:#E0A83B"></i>Matin</span></div>'
          : '<div class="rdrc-state">Pas encore de visites situées dans la journée.</div>', true, IC.clock);

      var cardTaux = card('Taux de qualification', 'objectif : connaître l\'audience',
        '<div style="display:grid;gap:14px">' +
          ring(pct(k.profilsComplets, total), 'Profils complets', 'profils renseignés à 100 %') +
          ring(pct(k.instaApproved, total), 'Instagram', 'comptes Instagram validés') +
        '</div>', false, IC.target);

      var note = '<p class="rdrc-note"><b>Ce que dit cet onglet, et ce qu\'il ne dit pas.</b> Ces chiffres ' +
        'décrivent des COMPORTEMENTS : ce que les membres lisent, suivent et débloquent. Le portrait de ' +
        'l\'audience (âge, civilité, géographie, lien avec la voile) a son propre onglet <b>Profils</b>, ' +
        'et les réponses sur la venue à Saint-Malo l\'onglet <b>Village</b>.</p>' +
        (a.tronque ? '<p class="rdrc-note"><b>Lecture tronquée.</b> La base dépasse le plafond de sécurité ' +
          'de cette page : les chiffres ci-dessus portent sur un sous-ensemble.</p>' : '');

       
       
       
       
       
       
       
       
       
      return kpis + '<div class="rdrc-grid">' +
        cardIns + cardEng + cardTaux + cardDist + cardClasses + cardBadges + cardRythme +
        '</div>' + note;
    }

     
     
     
    _traficHtml(p) {
      if (p.traficError) return '<p class="rdrc-err">' + esc(p.traficError) + '</p>';
      if (!p.trafic) return '<div class="rdrc-state">Chargement des chiffres du trafic…</div>';
      var tr = traficRecule(p.trafic);
      if (!traficPret(tr)) return '<div class="rdrc-state">Les chiffres du trafic se rangent chaque matin vers 7 h : ceux d’hier ne sont pas encore là.</div>';
      var attente = tr.enAttente ? '<p class="rdrc-note">Les chiffres du ' + esc(new Date(tr.enAttente + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })) + ' ne sont pas encore rangés : en attendant, ceux du ' + esc(new Date(tr.maj + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })) + '.</p>' : '';
      return attente + '<div class="rdrc-tr-hote" data-tr-hote></div>';
    }

     
     
     
     
     
    _contenuHtml(p) {
      if (p.contenuError) return '<p class="rdrc-err">' + esc(p.contenuError) + '</p>';
      if (!p.contenu) return '<div class="rdrc-state">Chargement des chiffres d\'audience…</div>';
      var c = p.contenu;

      if (!c.configure) {
        return '<div class="rdrc-methode" style="margin-bottom:16px">' +
          '<p class="rdrc-methode-t">Une étape à faire une seule fois</p>' +
          '<ol class="rdrc-methode-l">' +
            '<li>Créer une clé API dans <b>Gérer le compte, Clés API</b>, avec la permission de lecture des statistiques du site.</li>' +
            '<li>Dans le gestionnaire de secrets du site, ajouter un secret nommé <b>RDR_ANALYTICS_KEY</b> contenant cette clé.</li>' +
            '<li>Revenir ici : la passe nocturne prendra le relais toute seule.</li>' +
          '</ol>' +
          '<p class="rdrc-methode-n">Sans cette clé, la capture nocturne ne peut pas interroger Wix. ' +
          'L\'historique déjà enregistré reste consultable ci-dessous.</p>' +
        '</div>' + this._contenuCorps(c);
      }
      return this._contenuCorps(c);
    }

     
     
     
    _periodes() {
      return [{ id: 3, label: '3 j' }, { id: 7, label: '7 j' }, { id: 30, label: '30 j' },
              { id: 90, label: '90 j' }, { id: 0, label: 'Tout' }];
    }

    






    _contenuRetenir(x) {
      var dits = [];
      var jour = x.jours === 1 ? 'jour' : 'jours';

      if (x.evol !== null && Math.abs(x.evol) >= 5) {
        dits.push('Sur ces ' + x.jours + ' ' + jour + ', <b>' + nfmt(x.sessions) + ' visites</b>, soit ' +
          nfmt(x.moyJour) + ' par jour. C\'est <b>' + (x.evol > 0 ? 'en hausse de ' + x.evol : 'en baisse de ' + Math.abs(x.evol)) +
          '&nbsp;%</b> par rapport aux ' + x.jours + ' ' + jour + ' précédents.');
      } else {
        dits.push('Sur ces ' + x.jours + ' ' + jour + ', <b>' + nfmt(x.sessions) + ' visites</b>, soit ' +
          nfmt(x.moyJour) + ' par jour' + (x.evol === null ? '.' : ', un niveau stable par rapport à la période précédente.'));
      }

      var p1 = x.prov[0];
      if (p1 && x.sessions) {
        var partP1 = pct(p1.count, x.sessions);
        var social = 0;
        x.prov.forEach(function (p) { if (/sociaux|social/i.test(p.label)) social = p.count; });
         
         
        var canal = p1.label.charAt(0).toLowerCase() + p1.label.slice(1);
        var phrase = '<b>' + partP1 + '&nbsp;% de l\'audience arrive par ' + esc(canal) + '</b>';
        if (/google|recherche/i.test(p1.label)) {
          phrase += '. Le site vit donc de son référencement, pas de sa diffusion' +
            (social ? ' : les réseaux sociaux n\'en apportent que ' + pct(social, x.sessions) + '&nbsp;%' : '') + '.';
        } else {
          phrase += ', c\'est le premier canal d\'arrivée.';
        }
        dits.push(phrase);
      }

      var mob = 0;
      x.app.forEach(function (a) { if (/mobile|téléphone/i.test(a.label)) mob = a.count; });
      if (mob && x.sessions) {
        var partMob = pct(mob, x.sessions);
        dits.push('<b>' + partMob + '&nbsp;% des visites se font sur téléphone.</b> ' +
          (partMob >= 50 ? 'La majorité du public lit debout, sur un petit écran : c\'est ce format qui doit décider des titres et du choix des images.'
                         : 'L\'ordinateur reste majoritaire, mais le mobile pèse déjà lourd dans les arbitrages de mise en page.'));
      }

      





      if (x.pays.length) {
        var totPays = x.pays.reduce(function (s, p) { return s + p.sessions; }, 0);
        var horsFr = totPays - (x.pays[0] && /france/i.test(x.pays[0].pays) ? x.pays[0].sessions : 0);
        var gp = null, rangGp = 0;
        x.pays.forEach(function (p, i) { if (/guadeloupe/i.test(p.pays)) { gp = p; rangGp = i + 1; } });
        if (gp && rangGp <= 3) {
          dits.push('<b>La Guadeloupe est le ' + (rangGp === 1 ? '1<sup>er</sup>' : rangGp + '<sup>e</sup>') +
            ' territoire d\'audience</b> avec ' + nfmt(gp.sessions) + ' visites. La destination suit la course toute l\'année, ' +
            'pas seulement à l\'arrivée.');
        } else if (totPays && horsFr) {
          dits.push('<b>' + pct(horsFr, totPays) + '&nbsp;% de l\'audience est hors de France</b>, ce qui donne sa mesure à la version anglaise du site.');
        }
      }

      if (x.sessions && x.partMembres <= 5) {
        dits.push('Seules <b>' + x.partMembres + '&nbsp;% des visites sont connectées</b> (' + nfmt(x.sessMembres) +
          '). L\'Espace Rhum ne touche encore qu\'une frange de l\'audience : c\'est la marge de progression la plus nette.');
      }

      return dits.slice(0, 6);
    }

    _contenuCorps(c) {
      var self = this;
      var tous = c.jours || [];
      if (!tous.length) {
        return '<div class="rdrc-state"><b>Aucun historique pour l\'instant</b>' +
          'La passe nocturne le constituera. Le bouton « Rattraper l\'historique » ci-dessous ' +
          'récupère tout de suite ce que Wix conserve encore.' +
          '<div style="margin-top:16px"><button class="rdrc-goto" type="button" data-rattraper>Rattraper l\'historique</button></div></div>';
      }

       
       
       
       
       
      var demande = this._periode == null ? 30 : this._periode;
      var jours = (demande > 0 && tous.length > demande) ? tous.slice(-demande) : tous;
      var nJours = jours.length;

      var som = function (arr, f) { return arr.reduce(function (s, j) { return s + f(j); }, 0); };
      var sessTotal   = som(jours, function (j) { return j.sessions; });
      var visiteurs   = som(jours, function (j) { return j.visiteurs; });
      var vues        = som(jours, function (j) { return j.vues; });
      var sessMembres = som(jours, function (j) { return j.sessMembres; });
      var partMembres = sessTotal ? pct(sessMembres, sessTotal) : 0;
      var moyJour = nJours ? Math.round(sessTotal / nJours) : 0;

       
       
      var fusion = function (champ) {
        var acc = {};
        jours.forEach(function (j) {
          var o = j[champ] || {};
          for (var k in o) acc[k] = (acc[k] || 0) + o[k];
        });
        return Object.keys(acc).map(function (k) { return { label: k, count: acc[k] }; })
          .sort(function (a, b) { return b.count - a.count; });
      };

       
       
       
       
       
       
       
       
       
      var evol = null, baseEvol = 'pas encore de période de référence';
      var precedent = tous.slice(Math.max(0, tous.length - 2 * nJours), tous.length - nJours);
      var assez = Math.max(1, Math.ceil(nJours * 0.6));
      if (precedent.length >= assez && nJours > 0) {
        var moyAvant = som(precedent, function (j) { return j.sessions; }) / precedent.length;
        if (moyAvant > 0) {
          evol = Math.round((moyJour - moyAvant) / moyAvant * 100);
          baseEvol = 'contre ' + nfmt(Math.round(moyAvant)) + ' par jour sur les ' +
            precedent.length + (precedent.length > 1 ? ' jours précédents' : ' jour précédent');
        }
      }

      var libPeriode = demande > 0 && tous.length > demande
        ? nJours + (nJours > 1 ? ' derniers jours' : ' dernier jour')
        : 'tout l\'historique, ' + nJours + (nJours > 1 ? ' jours' : ' jour');

      var seg = '<div class="rdrc-seg-row"><div class="rdrc-seg" role="group" aria-label="Période analysée">' +
        this._periodes().map(function (pe) {
           
           
           
          var inutile = pe.id > 0 && pe.id > tous.length;
          return '<button type="button" data-periode="' + pe.id + '" aria-pressed="' +
            (pe.id === demande ? 'true' : 'false') + '"' +
            (inutile ? ' disabled title="L\'historique ne remonte pas encore si loin"' : '') +
            '>' + esc(pe.label) + '</button>';
        }).join('') + '</div>' +
        '<p class="rdrc-seg-note">Le découpage porte sur les visites, les provenances et les appareils. ' +
        'Les articles et les pays restent sur 30 jours : ils sont mesurés globalement, pas jour par jour.</p></div>';

      var kpis = '<div class="rdrc-kpis">' +
        kpi('Visites', nfmt(sessTotal), '', 'sur ' + libPeriode, 'lead') +
        kpi('Par jour', nfmt(moyJour), '', 'en moyenne sur la période') +
        kpi('Visiteurs', nfmt(visiteurs), '', nfmt(vues) + ' pages vues') +
        kpi('Tendance', evol === null ? '—' : (evol > 0 ? '+' : '') + evol, evol === null ? '' : '%',
            baseEvol, (evol !== null && evol < 0) ? 'alert' : '') +
        kpi('Part des membres', partMembres, '%',
            nfmt(sessMembres) + ' visites connectées') +
      '</div>';

      var courbe = card('Visites par jour',
        nJours ? 'du ' + jours[0].jour + ' au ' + jours[nJours - 1].jour : '',
        areaChart(jours.map(function (j) { return { week: j.jour, value: j.sessions }; }), {
          label: function (i) { return jours[i].jour.slice(8) + '/' + jours[i].jour.slice(5, 7); },
          tip: function (i) { return jours[i].jour + ' : ' + jours[i].sessions + ' visites'; },
          aria: 'Visites quotidiennes sur la période choisie'
        }), true, IC.trend);

      var prov = fusion('provenance').map(function (x) {
        return { label: CANAL_LABELS[x.label] || x.label, count: x.count };
      });
      var cardProv = card('D\'où viennent les visiteurs', nfmt(sessTotal) + ' visites',
        prov.length ? barsH(prov, { whole: sessTotal })
                    : '<div class="rdrc-state">Pas encore de données.</div>', false, IC.pin);

      var app = fusion('appareils').map(function (x) {
        return { label: APPAREIL_LABELS[x.label] || x.label, count: x.count };
      });
      var cardApp = card('Sur quel appareil', nfmt(sessTotal) + ' visites',
        app.length ? barsH(app, { whole: sessTotal })
                   : '<div class="rdrc-state">Pas encore de données.</div>', false, IC.target);

      


















      var arts = c.articles || [];
      var cardArts = card('Les articles qui marchent',
        arts.length ? (c.syntheseFenetre || 30) + ' derniers jours, période fixe' : '',
        arts.length
          ? '<div class="rdrc-arts">' + arts.map(function (a, i) {
              return '<div class="rdrc-art' + (i === 0 ? ' is-lead' : '') + '">' +
                '<span class="rdrc-art-r">' + (i + 1) + '</span>' +
                '<span class="rdrc-art-t" title="' + esc(a.titre) + '">' + esc(a.titre) + '</span>' +
                '<span class="rdrc-art-v">' +
                  (a.lecteurs ? nfmt(a.lecteurs) + '<i>lecteurs</i>'
                              : nfmt(a.vues) + '<i>vues</i>') + '</span>' +
                '<span class="rdrc-art-l">' + (a.lecture ? a.lecture + ' s' : '—') + '<i>lecture</i></span>' +
                '<span class="rdrc-art-s">' + (a.lecteurs ? nfmt(a.vues) : '—') + '<i>affichages</i></span>' +
              '</div>';
            }).join('') + '</div>' +
            '<p class="rdrc-help" style="margin:12px 0 0">' +
            (arts[0] && arts[0].lecteurs
              ? 'Un <b>lecteur</b> est une visite qui a ouvert l\'article. Un <b>affichage</b> compte aussi ' +
                'les fois où l\'article est apparu en carte, sur le hub ou l\'accueil : il y en a environ ' +
                'quatre fois plus, et c\'est normal. Le temps de lecture dit si l\'article a tenu ' +
                'ce que son titre promettait.'
              : 'Chiffres en <b>vues</b>, qui comptent aussi les affichages en carte : ils valent environ ' +
                'quatre fois le nombre de lecteurs réels. Le compte des lecteurs apparaîtra à la ' +
                'prochaine passe de nuit.') +
            '</p>'
          : '<div class="rdrc-state">Pas encore de données par article.</div>',
        true, IC.badge);

      var pays = (c.pays || []).map(function (x) { return { label: x.pays, count: x.sessions }; });
      var cardPays = card('Depuis quels pays',
        (c.syntheseFenetre || 30) + ' derniers jours, période fixe',
        pays.length ? barsH(pays, { whole: pays.reduce(function (s, x) { return s + x.count; }, 0) })
                    : '<div class="rdrc-state">Pas encore de données.</div>', true, IC.pin);

      





      var joursRobots = jours.filter(function (j) { return j.robotsIA; });
      var cardRobots = '';
      if (joursRobots.length) {
        var requetes = function (j) { return (j.robotsIA.chatgptUtilisateur || 0) + (j.robotsIA.perplexityUtilisateur || 0); };
        var totalReq = som(joursRobots, requetes);
        var parRobot = {};
        joursRobots.forEach(function (j) { for (var k in j.robotsIA) parRobot[k] = (parRobot[k] || 0) + j.robotsIA[k]; });
        var robots = Object.keys(parRobot).map(function (k) { return { label: ROBOT_LABELS[k] || k, count: parRobot[k] }; })
          .sort(function (a, b) { return b.count - a.count; });
        cardRobots = card('Les IA qui lisent le site',
          nfmt(totalReq) + ' requêtes d\'utilisateurs',
          '<p class="rdrc-help" style="margin:0 0 10px"><b>' + nfmt(totalReq) + ' fois</b>' +
            (joursRobots.length < nJours ? ' depuis le ' + joursRobots[0].jour : ' sur la période') +
            ', ChatGPT ou Perplexity sont venus lire une page du site pour répondre à la question de quelqu\'un, ' +
            'soit ' + nfmt(Math.round(totalReq / joursRobots.length)) + ' par jour.</p>' +
           
           
          '<div style="display:flex;flex-wrap:wrap;gap:16px 28px;align-items:center">' +
            '<div style="flex:1 1 360px;min-width:0">' +
              areaChart(joursRobots.map(function (j) { return { week: j.jour, value: requetes(j) }; }), {
                label: function (i) { return joursRobots[i].jour.slice(8) + '/' + joursRobots[i].jour.slice(5, 7); },
                tip: function (i) { return joursRobots[i].jour + ' : ' + requetes(joursRobots[i]) + ' requêtes d\'utilisateurs'; },
                aria: 'Requêtes d\'utilisateurs des IA, par jour'
              }) + '</div>' +
            '<div style="flex:1 1 360px;min-width:0">' +
              barsH(robots, { whole: som(robots, function (x) { return x.count; }) }) + '</div>' +
          '</div>' +
          '<p class="rdrc-help" style="margin:12px 0 0">Un passage est une page lue par le robot d\'une IA. ' +
            'Les robots de recherche et d\'entraînement ne répondent à personne sur le moment : ils indexent ou apprennent. ' +
            'Mesuré par Wix depuis le 1<sup>er</sup>&nbsp;août.</p>',
          true, IC.pulse);
      }

       
       
      var dits = this._contenuRetenir({
        jours: nJours, sessions: sessTotal, moyJour: moyJour, evol: evol,
        prov: prov, app: app, partMembres: partMembres, sessMembres: sessMembres,
        articles: arts, pays: c.pays || []
      });
      var retenir = dits.length
        ? '<div class="rdrc-tell"><div class="rdrc-tell-h">' + IC.pulse +
            '<span>Ce qu\'il faut retenir</span></div><ul><li>' + dits.join('</li><li>') + '</li></ul></div>'
        : '';

      var note = '<p class="rdrc-note"><b>D\'où viennent ces chiffres.</b> Ils sont mesurés par Wix sur ' +
        'l\'ensemble du site, visiteurs non connectés compris, et rangés chez nous chaque nuit. ' +
        '<b>Wix ne conserve ses propres mesures que 62 jours</b> : sans cet enregistrement, comparer novembre ' +
        'à septembre serait impossible. Cette page ne déclenche aucun appel externe, elle lit l\'historique. ' +
        'Les onglets Audience et Profils décrivent autre chose : les membres inscrits, que Wix ne connaît pas.' +
        '<span class="rdrc-note-act"><button class="rdrc-goto" type="button" data-rattraper>Rattraper l\'historique</button></span></p>';

      return seg + retenir + kpis + '<div class="rdrc-grid">' +
        courbe + cardProv + cardApp + cardArts + cardPays + cardRobots + '</div>' + note;
    }

     
     
     
     
     
     
     
     
    _profilsHtml(p) {
      if (p.audienceError) return '<p class="rdrc-err">' + esc(p.audienceError) + '</p>';
      if (!p.audience) return '<div class="rdrc-state">Chargement du portrait d\'audience…</div>';

      var d = p.audience.demographie || {};
      





      var total = (p.audience.kpi || {}).total || 0;
      var inscrits = (p.audience.kpi || {}).inscrits || 0;
      var baseNombre = inscrits || total;
      var baseNom = inscrits ? 'des inscrits' : 'des membres actifs';
      var ages = d.ages || [], civ = d.civilites || [], reg = d.regions || [];
      var dep = d.departements || [], voile = d.voile || [];
      var courses = d.courses || [], canaux = d.canaux || [], pays = d.pays || [];

      if (!d.agesBase && !d.civilitesBase && !d.geoBase && !d.voileBase
          && !d.coursesBase && !d.canauxBase && !d.paysBase) {
        return '<div class="rdrc-state"><b>Portrait pas encore constitué</b>' +
          'Les tranches se rangent au fil des visites, quand un membre enregistre son profil. ' +
          'Aucune n\'existe pour l\'instant.</div>';
      }

      var dominante = function (serie) {
        var vrais = serie.filter(function (x) { return x.key !== '_autres'; });
        if (!vrais.length) return null;
        return vrais.reduce(function (a, b) { return b.count > a.count ? b : a; });
      };
      var domAge = dominante(ages), domReg = dominante(reg);
       
       
      var pratiquants = voile.filter(function (x) { return x.key === 'pratiquant' || x.key === 'occasionnel'; })
                             .reduce(function (s, x) { return s + x.count; }, 0);

      var kpis = '<div class="rdrc-kpis">' +
        kpi('Profils renseignés', nfmt(d.agesBase || 0), '',
            baseNombre ? '<b>' + pct(d.agesBase || 0, baseNombre) + ' %</b> ' + baseNom +
                   (inscrits ? ' (' + nfmt(inscrits) + ')' : '') : '', 'lead') +
        kpi('Tranche dominante', domAge ? domAge.label.replace(' ans', '') : '—', domAge ? 'ans' : '',
            domAge ? pct(domAge.count, d.agesBase) + ' % des répondants' : 'pas encore de tranche') +
        kpi('Région dominante', domReg ? domReg.label : '—', '',
            domReg ? pct(domReg.count, d.geoBase) + ' % des localisés' : 'pas encore de localisation') +
        kpi('Touchent à la voile', d.voileBase ? pct(pratiquants, d.voileBase) : '—', d.voileBase ? '%' : '',
            d.voileBase ? 'sur ' + nfmt(d.voileBase) + ' réponses' : 'question pas encore répondue') +
        kpi('Hors de France', d.paysBase ? pct(d.horsFrance || 0, d.paysBase) : '—', d.paysBase ? '%' : '',
            d.paysBase ? 'sur ' + nfmt(d.paysBase) + ' résidences déclarées' : 'résidence pas encore déclarée') +
      '</div>';

      var base = function (n) { return n ? nfmt(n) + ' ' + (n > 1 ? 'répondants' : 'répondant') : 'aucun répondant'; };
      var vide = function (quoi) { return '<div class="rdrc-state">Personne n\'a encore renseigné ' + quoi + '.</div>'; };

      
















      var seuil = (d.seuil || 5);
      var toutMasque = function (serie) {
        return serie.length > 0 && serie.every(function (x) { return x.key === '_autres'; });
      };
      var attente = function (n) {
        return '<div class="rdrc-state"><b>Pas encore assez de répondants</b>' +
          'Aucune réponse n\'atteint ' + seuil + ' personnes, le seuil sous lequel une ' +
          'tranche croisée avec une autre permettrait de reconnaître quelqu\'un. ' +
          (n ? 'Les ' + nfmt(n) + ' réponses reçues sont comptées, elles ne sont ' +
               'simplement pas encore montrables.' : '') + '</div>';
      };
      

      var serieOuMot = function (serie, n, quoi, corps) {
        if (!serie.length) return vide(quoi);
        if (toutMasque(serie)) return attente(n);
        return corps();
      };

      var cardAge = card('Pyramide des âges', base(d.agesBase),
        serieOuMot(ages, d.agesBase, 'sa date de naissance', function () {
          return barsH(ages.map(function (a) { return { label: a.label, count: a.count }; }),
                       { whole: d.agesBase }); }),
        false, IC.people);

      var cardCiv = card('Civilité déclarée', base(d.civilitesBase),
        serieOuMot(civ, d.civilitesBase, 'sa civilité', function () {
          return barsH(civ.map(function (c) { return { label: c.label, count: c.count }; }),
                       { whole: d.civilitesBase }) +
            '<p class="rdrc-help" style="margin:12px 0 0">Forme d\'adresse choisie par le membre. ' +
            'Ce n\'est pas une donnée de sexe et ne doit pas être présentée comme telle.</p>'; }),
        false, IC.target);

      var cardReg = card('Régions', base(d.geoBase),
        serieOuMot(reg, d.geoBase, 'son code postal', function () {
          return barsH(reg.map(function (r) { return { label: r.label, count: r.count }; }),
                       { whole: d.geoBase }); }),
        false, IC.pin);

      



      var cardDep = card('Départements',
        (!dep.length || toutMasque(dep)) ? base(d.geoBase) : 'les ' + dep.length + ' premiers',
        serieOuMot(dep, d.geoBase, 'son code postal', function () {
          return barsH(dep.map(function (x) { return { label: x.label, count: x.count }; }),
                       { whole: d.geoBase }); }),
        false, IC.pin);

      var cardVoile = card('Lien avec la voile', base(d.voileBase),
        !voile.length
          ? '<div class="rdrc-state"><b>Question posée, pas encore de réponse</b>' +
            'Elle apparaît dans le pop-up de profil, sous le questionnaire village.</div>'
          : toutMasque(voile) ? attente(d.voileBase)
          : barsH(voile.map(function (v) { return { label: v.label, count: v.count }; }), { whole: d.voileBase }),
        true, IC.boat);

       
       
       
      var cardCourses = card('Habitude de suivi des courses', base(d.coursesBase),
        !courses.length
          ? '<div class="rdrc-state">Question posée, pas encore de réponse.</div>'
          : toutMasque(courses) ? attente(d.coursesBase)
          : barsH(courses.map(function (x) { return { label: x.label, count: x.count }; }),
                  { whole: d.coursesBase }) +
            '<p class="rdrc-help" style="margin:12px 0 0">Une réponse par personne. C\'est le chiffre qui dit si ' +
            'cette audience est native de la course au large ou propre à la Route du Rhum.</p>',
        true, IC.boat);

      var cardCanal = card('Comment ils ont connu la course', base(d.canauxBase),
        !canaux.length
          ? '<div class="rdrc-state">Question posée, pas encore de réponse.</div>'
          : toutMasque(canaux) ? attente(d.canauxBase)
          : barsH(canaux.map(function (x) { return { label: x.label, count: x.count }; }),
                  { whole: d.canauxBase }),
        false, IC.trend);

      var cardPays = card('Pays de résidence',
        d.paysBase ? base(d.paysBase) + ' · les ' + pays.length + ' premiers' : base(0),
        !pays.length
          ? '<div class="rdrc-state">Question posée, pas encore de réponse.</div>'
          : toutMasque(pays) ? attente(d.paysBase)
          : barsH(pays.map(function (x) { return { label: x.label, count: x.count }; }),
                  { whole: d.paysBase }),
        false, IC.pin);

      var note = '<p class="rdrc-note"><b>Comment ces chiffres sont obtenus.</b> La fiche du membre garde ses ' +
        'valeurs exactes ; cette page ne voit que des TRANCHES larges, rangées au moment où il enregistre son ' +
        'profil. Aucun calcul n\'est fait pendant la course, aucune donnée nominative ne remonte ici. ' +
        'Une tranche comptant moins de ' + (d.seuil || 5) + ' personnes est fondue dans « Autres » : en dessous, ' +
        'un croisement permettrait de reconnaître quelqu\'un. Les pourcentages se rapportent au nombre de ' +
        'répondants indiqué sur chaque bloc, pas à la base entière.</p>';

      return kpis + '<div class="rdrc-grid">' + cardVoile + cardCourses +
             cardAge + cardCiv + cardReg + cardDep + cardCanal + cardPays + '</div>' + note;
    }

     
     
     
     
     
     
     
    _villageHtml(p) {
      if (p.audienceError) return '<p class="rdrc-err">' + esc(p.audienceError) + '</p>';
      if (!p.audience) return '<div class="rdrc-state">Chargement des réponses…</div>';

      var vil = (p.audience && p.audience.village) || {};
      var rep = vil.repondu || 0;
      if (!rep) {
        return '<div class="rdrc-state"><b>Aucune réponse au questionnaire</b>' +
          'Les réponses arriveront au fil des visites, depuis le pop-up « Mon profil » de l\'Espace Rhum.</div>';
      }

      var att  = vil.attendus || { oui: 0, peutetre: 0 };
      var mob  = vil.mobilite || { doux: 0, voiture: 0, autre: 0, total: 0 };
      var lect = vil.lectures || 0;
      var conv = vil.convaincus || 0;
      var pDoux = mob.total ? Math.round(mob.doux / mob.total * 100) : 0;
      var tauxConv = lect ? Math.round(conv / lect * 100) : 0;

       
       
      var baseMembres = ((p.audience || {}).kpi || {}).total || 0;

      var kpis = '<div class="rdrc-kpis">' +
        kpi('Réponses', nfmt(rep), '',
            baseMembres ? '<b>' + pct(rep, baseMembres) + ' %</b> des membres ont répondu' : 'au questionnaire village',
            'lead') +
        kpi('Comptent venir', nfmt(att.oui), '',
            att.peutetre ? '<b>' + nfmt(att.peutetre) + '</b> encore indécis' : 'aucun indécis') +
        kpi('Mobilité douce', mob.total ? pDoux : '—', mob.total ? '%' : '',
            'des trajets annoncés', pDoux >= 50 ? '' : 'alert') +
        kpi('Argumentaire lu', nfmt(lect), '', lect ? 'panneau mobilité ouvert' : 'jamais ouvert') +
        kpi('Ont changé d\'avis', nfmt(conv), '',
            lect ? '<b>' + tauxConv + ' %</b> des lecteurs' : 'aucune lecture pour l\'instant') +
      '</div>';

      var cardVenue = card('Qui compte venir', nfmt(rep) + ' réponses',
        barsH((vil.venues || []).map(function (v) { return { label: v.label, count: v.count }; }),
              { whole: rep }), false, IC.pin);

      var cardTransport = card('Comment ils comptent venir',
        mob.total ? nfmt(mob.total) + ' trajets annoncés' : 'aucun trajet annoncé',
        mob.total
          ? barsH((vil.transports || []).map(function (t) { return { label: t.label, count: t.count }; }),
                  { whole: mob.total })
          : '<div class="rdrc-state">Personne n\'a encore indiqué son mode de transport.</div>',
        false, IC.train);

       
       
      var pVoit  = mob.total ? Math.round(mob.voiture / mob.total * 100) : 0;
      var pAutre = Math.max(0, 100 - pDoux - pVoit);
      var cardEmpreinte = card('Empreinte des trajets', 'part de mobilité douce',
        mob.total
          ? '<div class="rdrc-split">' +
              '<span style="width:' + pDoux + '%;background:var(--teal)">' + (pDoux > 12 ? pDoux + ' %' : '') + '</span>' +
              '<span style="width:' + pVoit + '%;background:var(--warn)">' + (pVoit > 12 ? pVoit + ' %' : '') + '</span>' +
              '<span style="width:' + pAutre + '%;background:var(--ink-3)">' + (pAutre > 12 ? pAutre + ' %' : '') + '</span>' +
            '</div>' +
            '<div class="rdrc-split-lg">' +
              '<span><i style="background:var(--teal)"></i>Douce (' + nfmt(mob.doux) + ')</span>' +
              '<span><i style="background:var(--warn)"></i>Voiture (' + nfmt(mob.voiture) + ')</span>' +
              '<span><i style="background:var(--ink-3)"></i>Autre (' + nfmt(mob.autre) + ')</span>' +
            '</div>' +
            '<p class="rdrc-help" style="margin:12px 0 0">Mobilité douce = train, covoiturage, bus ou car, vélo, à pied. ' +
            '« Autre » n\'est jamais compté comme doux : le mode n\'est pas connu.</p>'
          : '<div class="rdrc-state">Rien à mesurer tant qu\'aucun trajet n\'est annoncé.</div>',
        false, IC.leaf);

       
      var bascules = Array.isArray(vil.bascules) ? vil.bascules : [];
      var cardEffet = card('Effet de l\'argumentaire mobilité',
        lect ? nfmt(lect) + ' ' + (lect > 1 ? 'lectures' : 'lecture') : 'jamais lu',
        (lect
          ? '<div class="rdrc-funnel">' +
              '<div class="rdrc-funnel-step"><b>' + nfmt(lect) + '</b><span>ont ouvert le panneau</span></div>' +
              '<div class="rdrc-funnel-arrow" aria-hidden="true">' + IC.swap + '</div>' +
              '<div class="rdrc-funnel-step is-end"><b>' + nfmt(conv) + '</b><span>ont changé de mode</span></div>' +
              '<div class="rdrc-funnel-rate">' + tauxConv + ' %</div>' +
            '</div>'
          : '<div class="rdrc-state">Personne n\'a encore ouvert le panneau « En savoir plus ».</div>') +
        (bascules.length
          ? '<p class="rdrc-kpi-l" style="margin:14px 0 8px">Trajectoires observées</p>' +
            '<ul class="rdrc-flow">' + bascules.map(function (b) {
              return '<li><span>' + esc(b.de) + '</span>' + IC.swap + '<span>' + esc(b.vers) + '</span>' +
                     '<b>' + nfmt(b.count) + '</b></li>';
            }).join('') + '</ul>'
          : (conv
            ? '<p class="rdrc-help" style="margin:12px 0 0">Le mode de départ n\'a pas été enregistré pour ces bascules : ' +
              'il n\'est tracé que depuis la mise en place de cette mesure.</p>'
            : '')),
        true, IC.swap);

      var note = '<p class="rdrc-note"><b>Comment lire ces chiffres.</b> Ce sont des réponses déclaratives, ' +
        'données librement dans le pop-up de profil : elles indiquent une intention, pas une présence. ' +
        'Le taux de changement d\'avis se rapporte aux membres qui ont ouvert l\'argumentaire, pas à tous les ' +
        'répondants. Aucune réponse n\'est reliée à un nom dans cette page, et une demande d\'effacement les ' +
        'emporte avec le reste des préférences.</p>';

      return kpis + '<div class="rdrc-grid">' + cardEffet + cardVenue + cardTransport + cardEmpreinte + '</div>' + note;
    }

     
     
     
    _rowHtml(c, approved) {
      var pseudo = c && c.pseudo ? c.pseudo : '';
      var url = 'https://instagram.com/' + encodeURIComponent(pseudo);
      var age = since(c && c.claimedAt);
      var att = Number(c && c.attempts) || 0;
      var meta = [age, att > 1 ? att + ' envois' : ''].filter(Boolean).join(' · ');
      var busy = !!this._busy[c.memberId];
      var acts = approved
        ? '<button class="rdrc-btn rdrc-no" type="button" data-revoke="1"' + (busy ? ' disabled' : '') + '>Retirer</button>'
        : '<button class="rdrc-btn rdrc-ok" type="button" data-approve="1"' + (busy ? ' disabled' : '') + '>Valider</button>' +
          '<button class="rdrc-btn rdrc-no" type="button" data-approve="0"' + (busy ? ' disabled' : '') + '>Refuser</button>';
      return '<li class="rdrc-row" data-member="' + esc(c.memberId) + '">' +
        (approved ? '<span class="rdrc-tick" aria-hidden="true">' + ICON_CHECK + '</span>' : '') +
        '<div class="rdrc-who">' +
          '<div class="rdrc-pseudo-line">' +
            '<a class="rdrc-pseudo" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">@' + esc(pseudo) + ICON_EXT + '</a>' +
             
             
            '<button class="rdrc-copy" type="button" data-copy="' + esc(pseudo) + '" ' +
              'title="Copier le pseudo pour le coller dans la recherche des abonnés">' + IC.copy + '<span>Copier</span></button>' +
          '</div>' +
          (meta ? '<div class="rdrc-meta' + (!approved && att > 2 ? ' rdrc-warn' : '') + '">' + esc(meta) + '</div>' : '') +
        '</div>' +
        '<div class="rdrc-acts">' + acts + '</div>' +
      '</li>';
    }

     
     
     
     
     
     
     
    _methodeHtml() {
      return '<div class="rdrc-methode">' +
        '<p class="rdrc-methode-t">Comment vérifier</p>' +
        '<ol class="rdrc-methode-l">' +
          '<li>Copie le pseudo (bouton <b>Copier</b> sur la ligne).</li>' +
          '<li>Ouvre <a href="' + esc(INSTA_FOLLOWERS_URL) + '" target="_blank" rel="noopener noreferrer">' +
            'la liste des abonnés de @' + esc(INSTA_COMPTE) + ICON_EXT + '</a>, connecté au compte de la course.</li>' +
          '<li>Colle le pseudo dans le champ de recherche de cette liste : s\'il apparaît, il suit bien le compte.</li>' +
          '<li>Reviens ici et valide ou refuse.</li>' +
        '</ol>' +
        '<p class="rdrc-methode-n">Ouvrir le profil de la personne ne suffit pas : la plupart sont privés. ' +
        'Un refus n\'est pas définitif, le membre le voit dans son espace, corrige son pseudo et renvoie sa demande.</p>' +
      '</div>';
    }

     
     
     
     
    _retardHtml(claims) {
      if (!Array.isArray(claims) || !claims.length) return '';
      var maintenant = Date.now();
      var pire = 0;
      claims.forEach(function (c) {
        var t = c && c.claimedAt ? new Date(c.claimedAt).getTime() : 0;
        if (!t) return;
        var h = (maintenant - t) / 3600000;
        if (h > pire) pire = h;
      });
      if (pire < 48) return '';
      var depasse = pire >= 72;
      var jours = Math.floor(pire / 24);
      var duree = jours >= 1 ? jours + ' jour' + (jours > 1 ? 's' : '') : Math.round(pire) + ' h';
      return '<div class="rdrc-alerte' + (depasse ? ' is-depasse' : '') + '">' +
        '<span class="rdrc-alerte-ic" aria-hidden="true">' + (depasse ? IC.alerte : IC.clock) + '</span>' +
        '<div><b>' + (depasse ? 'Délai dépassé' : 'Délai bientôt atteint') + '</b>' +
        'La plus ancienne demande attend depuis <b>' + esc(duree) + '</b>. ' +
        (depasse
          ? 'La promesse faite au membre dans son espace était une réponse sous 72 h.'
          : 'Au-delà de 72 h, la promesse faite au membre dans son espace n\'est plus tenue.') +
        '</div></div>';
    }

    






















    _mobiliteHtml(p) {
      var self = this;
      var m = p.mobilite;
      if (p.mobiliteError) return '<div class="rdrc-state">' + esc(p.mobiliteError) + '</div>';
      if (!m) return '<div class="rdrc-state">' + (p.loading ? 'Lecture des participations…' : 'Aucune donnée pour l\'instant.') + '</div>';
      var jours = m.jours || [];
      


      var tous = this._mobJour === 'tous' || (!this._mobJour && m.jour === 'tous');
      var enRoute = tous ? m.jour !== 'tous' : (m.jour === 'tous' && this._mobJour !== 'final');
      if (p.mobiliteEchec && p.mobiliteEchec.n !== this._chEchecVu) { this._chEchecVu = p.mobiliteEchec.n; this._chaineEchec(p.mobiliteEchec); }
      var jourVu = this._mobJour && this._mobJour !== 'final' ? this._mobJour : (m.jour || (jours[0] && jours[0].jour) || '');
      if (this._mobJour && this._mobJour !== 'final' && m.jour && m.jour !== this._mobJour && m.jour !== 'tous') jourVu = m.jour;
      if (tous) jourVu = 'tous';
      var final = this._mobJour === 'final';
      this._mobJourVu = jourVu;
      var enCours = jours.find(function (j) { return j.jour === jourVu; }) || {};
      var reg = m.reglages || {};
      

      if (m !== this._mobVu) { this._mobVu = m; this._mobDecalage = m.maintenant ? Date.parse(m.maintenant) - Date.now() : 0; }
      var maintenant = Date.now() + (this._mobDecalage || 0);
      var libelle = function (jour) {
        var d = new Date(jour + 'T12:00:00Z');
        if (isNaN(d.getTime())) return jour;
        var s = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(d);
        return d.getUTCDate() === 1 ? s.replace(/(^|\s)1(?=\s)/, '$11er') : s;
      };
      var heureParis = function (iso) {
        var d = new Date(iso);
        if (isNaN(d.getTime())) return '';
        try { return new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' }).format(d).replace(':', ' h '); }
        catch (e) { return d.toISOString().slice(11, 16); }
      };
      var jourParis = function (iso) {
        try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso)); }
        catch (e) { return String(iso).slice(0, 10); }
      };
       
      var quandParis = function (iso) { return isNaN(Date.parse(iso)) ? '' : libelle(jourParis(iso)) + ' à ' + heureParis(iso); };
      var pluriel = function (n, un, plusieurs) { return n + ' ' + (n > 1 ? (plusieurs || un + 's') : un); };

      var aVerifierTous = jours.reduce(function (n, j) { return n + (j.aVerifier || 0); }, 0);
      var chips = '<button type="button" class="rdrc-jour" data-mob-jour="tous" aria-pressed="' + (tous ? 'true' : 'false') + '">Tous les jours<small>' + (aVerifierTous ? aVerifierTous + ' à vérifier' : pluriel(m.total || 0, 'inscrit')) + '</small></button>' +
        jours.map(function (j) {
        return '<button type="button" class="rdrc-jour" data-mob-jour="' + esc(j.jour) + '" aria-pressed="' + (!final && !tous && j.jour === jourVu ? 'true' : 'false') + '"' +
          (j.tire ? ' data-tire="1"' : '') + '>' + esc(libelle(j.jour)) + '<small>' + pluriel(j.total || 0, 'inscrit') + (j.tire ? ' · tiré' : '') + '</small></button>';
      }).join('') +
        '<button type="button" class="rdrc-jour" data-mob-jour="final" aria-pressed="' + (final ? 'true' : 'false') + '"' + (m.final ? ' data-tire="1"' : '') + '>Grand tirage<small>' + (m.eligiblesFinal || 0) + ' éligibles' + (m.final ? ' · tiré' : '') + '</small></button>';

      if (enRoute) return '<div class="rdrc-jours">' + chips + '</div><div class="rdrc-state">' + (tous ? 'Lecture de toutes les participations…' : 'Lecture des participations du jour…') + '</div>';
      if (tous) return '<div class="rdrc-jours">' + chips + '</div>' + this._mobTousHtml(m);

      var kpis = '<div class="rdrc-kpis">' +
        kpi('Participations', nfmt(m.total || 0), '', 'sur les 13 jours', 'lead') +
        (final
          ? kpi('Éligibles au final', nfmt(m.eligiblesFinal || 0), '', 'justificatif validé, mode éligible')
          : kpi('Ce jour', nfmt(enCours.total || 0), '', (enCours.aVerifier || 0) + ' à vérifier') +
            kpi('Validées', nfmt(enCours.valides || 0), '', (enCours.refuses || 0) + ' refusée' + (enCours.refuses > 1 ? 's' : '')) +
            kpi('Dans le tirage', nfmt(enCours.dansLeTirage || 0), '', 'pour ' + pluriel(enCours.nbLots || 0, 'lot') + (enCours.equipe ? ', équipe écartée (' + enCours.equipe + ')' : ''), !enCours.dansLeTirage && enCours.libres ? 'alert' : '')) +
      '</div>';

      var parId = {};
      (m.participations || []).forEach(function (x) { parId[x.id] = x; });

       
      var contactActs = function (g, champ) {
        var contact = (g && g[champ]) || '';
        return '<div class="rdrc-mob-acts">' +
          '<span class="rdrc-mob-st" data-s="' + (contact === 'Contacté' ? 'Validé' : contact === 'Injoignable' ? 'Refusé' : 'À vérifier') + '">' + esc(contact || 'À contacter') + '</span>' +
          '<button type="button" class="rdrc-btn rdrc-ok" data-mob-statut="' + esc(g.id) + '" data-champ="' + champ + '" data-valeur="Contacté">Contacté</button>' +
          '<button type="button" class="rdrc-btn rdrc-no" data-mob-statut="' + esc(g.id) + '" data-champ="' + champ + '" data-valeur="Injoignable">Injoignable</button>' +
        '</div>';
      };

       
      var deuxClics = function (cle, libelleBouton, question, actif) {
        if (self._mobConfirme === cle) {
          return '<span class="rdrc-mob-q">' + question + '</span>' +
            '<button type="button" class="rdrc-btn rdrc-go" data-mob-tirer="' + esc(cle) + '">Confirmer le tirage</button>' +
            '<button type="button" class="rdrc-btn" data-mob-annuler="1">Annuler</button>';
        }
        return '<button type="button" class="rdrc-btn rdrc-go" data-mob-armer="' + esc(cle) + '"' + (actif ? '' : ' disabled') + '>' + libelleBouton + '</button>';
      };

      var tirageBloc;
      if (final) {
         
        var tf = m.final;
        var gf = tf && m.finalGagnant && m.finalGagnant.id === tf.gagnantId ? m.finalGagnant : null;
        var finalHtml = function () {
          var g = gf || {};
          return '<div class="rdrc-gagnant"><span class="rdrc-mob-trophee">🏆 Grand tirage final effectué le ' + esc(tf.effectueLe ? new Date(tf.effectueLe).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '') + ' · ' + esc(tf.nbEligibles) + ' éligible' + (tf.nbEligibles > 1 ? 's' : '') + '</span><br>' +
            '<b>' + esc(tf.gagnantNom || ((g.prenom || '') + ' ' + (g.nom || ''))) + '</b> <span class="rdrc-mob-id">' + esc(tf.gagnantId) + '</span>' +
            (g.email ? '<p>' + esc(g.email) + ' · ' + esc(g.telephone || '') + ((g.grandLot || tf.lot) ? ' · lot : ' + esc(g.grandLot || tf.lot) : '') +
              (g.gagnant ? ' · a aussi gagné le lot du jour' + (g.lot ? ' (' + esc(g.lot) + ')' : '') : '') + '</p>' : '') +
            (g.id ? contactActs(g, 'grandContact') : '') + '</div>';
        };
        if (tf && !(gf && gf.grandContact === 'Injoignable')) tirageBloc = finalHtml();
        else {
          var nf = m.eligiblesFinal || 0;
          tirageBloc = (tf ? finalHtml() : '') +
            '<div class="rdrc-tirage"><div class="rdrc-tirage-t">' + (tf ? 'Le gagnant est injoignable. On peut retirer au sort parmi les autres, sans aucune de ses participations. ' : '') +
              (nf ? '<b>' + nf + '</b> participation' + (nf > 1 ? 's' : '') + ' éligible' + (nf > 1 ? 's' : '') + ' au grand tirage final.' : 'Aucune participation éligible : validez d\'abord les justificatifs.') + '</div>' +
              deuxClics('final', 'Effectuer le grand tirage final', 'Tirer le grand lot parmi ' + pluriel(nf, 'participation') + ' ?', nf > 0) +
            '</div>';
        }
      } else {
        var lots = m.lots || { lignes: [], places: [] };
        var places = lots.places || [];
        var ouvertureT = Date.parse(enCours.ouverture || '');
        var ouvert = isFinite(ouvertureT) && maintenant >= ouvertureT;
        var parLot = reg.tirageParLot === true;
        var n = enCours.dansLeTirage || 0;
        var libres = places.filter(function (x) { return x.statut === 'libre'; });
        var aVerifier = enCours.aVerifier || 0;
        var avisVerif = aVerifier ? ' ' + pluriel(aVerifier, 'justificatif') + ' encore à vérifier ' + (aVerifier > 1 ? 'n’y seront pas' : 'n’y sera pas') + '.' : '';

         
        if (this._mobMinuteur) { clearTimeout(this._mobMinuteur); this._mobMinuteur = null; }
        if (!ouvert && isFinite(ouvertureT)) {
          var attente = Math.min(2147000000, Math.max(0, ouvertureT - maintenant) + 250);
          this._mobMinuteur = setTimeout(function () { self._mobMinuteur = null; if (self.isConnected) self._render(); }, attente);
        }

        var etat;
        if (lots.illisibles) etat = '<div class="rdrc-mob-avis" data-ton="alerte">Les lots de ce jour sont illisibles (collection « Mobilité · les lots du jour » absente ou en panne) : le tirage ne part pas. « Actualiser » dans un instant.</div>';
        else if (!places.length) etat = '<div class="rdrc-mob-avis" data-ton="alerte">Aucun lot au CMS pour ce jour (collection « Mobilité · les lots du jour ») : le tirage ne part pas.</div>';
        else etat = '';

        var resume = '';
        if (places.length) {
          var ops = m.operations || [];
          var dernier = ops[ops.length - 1];
          if (!ouvert) {
            resume = 'Le tirage s’ouvre le <b>' + esc(libelle(jourVu)) + ' à ' + esc(heureParis(enCours.ouverture)) + '</b> (heure de Paris), pas avant. ' +
              pluriel(enCours.nbLots || 0, 'lot') + ' en jeu ; ' + pluriel(n, 'participant') + ' dans le tirage à cette heure-ci.' + avisVerif;
          } else if (libres.length) {
            

            resume = (dernier ? pluriel(libres.length, 'lot') + ' encore à tirer. ' : 'Ouvert depuis ' + esc(heureParis(enCours.ouverture)) + '. ') +
              (n ? '<b>' + pluriel(n, 'participant') + '</b> dans le tirage, une chance par personne.' : 'Aucune participation éligible ce jour : validez d’abord les justificatifs.') +
              (n ? '' : avisVerif);
          } else {
            resume = 'Tiré' + (dernier ? ' le ' + esc(quandParis(dernier.effectueLe)) + (dernier.par ? ' par ' + esc(dernier.par) : '') : '') + ' : <b>' +
              pluriel(enCours.attribues + enCours.aRetirer, 'lot attribué', 'lots attribués') + '</b> sur ' + (enCours.nbLots || 0) + '.' +
              (enCours.aRetirer ? ' ' + pluriel(enCours.aRetirer, 'gagnant injoignable', 'gagnants injoignables') + ' : ' + (enCours.aRetirer > 1 ? 'leurs lots peuvent' : 'son lot peut') + ' être remis en jeu.' : '');
          }
          if (enCours.nonAttribues) {
            etat += '<div class="rdrc-mob-avis" data-ton="info">' + pluriel(enCours.nonAttribues, 'lot non attribué', 'lots non attribués') +
              ' : pas assez de participants éligibles au moment du tirage. Le règlement ne prévoit rien : ' + (enCours.nonAttribues > 1 ? 'ils restent' : 'il reste') + ' non attribué' + (enCours.nonAttribues > 1 ? 's' : '') + '.</div>';
          }
          if (enCours.aReparer) {
            etat += '<div class="rdrc-mob-avis" data-ton="alerte">' + pluriel(enCours.aReparer, 'fiche de gagnant', 'fiches de gagnants') + ' pas encore à jour au CMS (le tirage, lui, est enregistré). ' +
              '<button type="button" class="rdrc-btn" data-mob-reparer="' + esc(jourVu) + '">Remettre les fiches à jour</button></div>';
          }
        }

        var bouton = '';
        if (places.length && libres.length && !parLot) {
          bouton = ouvert
            ? deuxClics(jourVu, 'Effectuer le tirage du jour (' + pluriel(libres.length, 'lot') + ')', 'Tirer ' + pluriel(libres.length, 'lot') + ' parmi ' + pluriel(n, 'participant') + ' ?' + avisVerif, n > 0)
            : '<button type="button" class="rdrc-btn rdrc-go" disabled data-mob-attente>S’ouvre à ' + esc(heureParis(enCours.ouverture)) + '</button>';
        }
        tirageBloc = etat + (places.length ? '<div class="rdrc-tirage"><div class="rdrc-tirage-t">' + resume + '</div>' + bouton + '</div>' : '');

         
        var lignes = (lots.lignes || []).slice();
        places.forEach(function (x) { if (x.horsListe && !lignes.some(function (l) { return l.ligneId === x.ligneId; })) lignes.push({ ligneId: x.ligneId, lot: x.lot, nbGagnants: 0, horsListe: true }); });
        var lotsHtml = lignes.map(function (l) {
          var ps = places.filter(function (x) { return x.ligneId === l.ligneId; });
          var libresLigne = ps.filter(function (x) { return x.statut === 'libre'; }).length;
          var acte = '';
          if (parLot && libresLigne) {
            acte = ouvert ? deuxClics('L|' + l.ligneId, 'Tirer ce lot (' + pluriel(libresLigne, 'gagnant') + ')', 'Tirer ' + pluriel(libresLigne, 'gagnant') + ' pour ce lot parmi ' + pluriel(n, 'participant') + ' ?', n > 0)
                          : '<button type="button" class="rdrc-btn" disabled>S’ouvre à ' + esc(heureParis(enCours.ouverture)) + '</button>';
          }
          return '<div class="rdrc-lot" data-ligne="' + esc(l.ligneId) + '">' +
            '<div class="rdrc-lot-h"><span class="rdrc-lot-t">' + esc(l.lot) + '</span><span class="rdrc-lot-n">' + (l.horsListe ? 'retiré du CMS' : '× ' + l.nbGagnants) + '</span>' + (acte ? '<span class="rdrc-lot-a">' + acte + '</span>' : '') + '</div>' +
            ps.map(function (x) {
              var t = x.titulaire;
              var g = t ? (parId[t.gagnantId] || { id: t.gagnantId }) : null;
              var corps;
              if (!t) corps = '<span class="rdrc-place-g rdrc-place-vide">' + (x.statut === 'non-attribuee' ? 'non attribué' : ouvert ? 'à tirer' : 'à tirer à ' + esc(heureParis(enCours.ouverture))) + '</span>';
              else {
                corps = '<span class="rdrc-place-g"><b>' + esc(t.gagnantNom || ((g.prenom || '') + ' ' + (g.nom || ''))) + '</b> <span class="rdrc-mob-id">' + esc(t.gagnantId) + '</span>' +
                  (g.email ? '<small>' + esc(g.telephone || '') + ' · ' + esc(g.email) + '</small>' : '') +
                  ((x.anciens || []).length ? '<small>remplace ' + x.anciens.map(function (a) { return esc(a.gagnantNom || a.gagnantId); }).join(', ') + ' (injoignable)</small>' : '') + '</span>' +
                  (g.id ? contactActs(g, 'contactGagnant') : '') +
                  (x.statut === 'a-retirer' ? '<span class="rdrc-place-r">' + deuxClics('P|' + x.place, 'Remettre ce lot en jeu', 'Remettre ce lot en jeu, sans ' + esc(t.gagnantNom || t.gagnantId) + ' ni personne déjà tiré ce jour ?', true) + '</span>' : '');
              }
              return '<div class="rdrc-place" data-place="' + esc(x.place) + '" data-statut="' + esc(x.statut) + '"><span class="rdrc-place-n">' + (x.rang || '·') + '</span>' + corps + '</div>';
            }).join('') +
          '</div>';
        }).join('');
        if (lotsHtml) tirageBloc += '<div class="rdrc-lots">' + lotsHtml + '</div>';
        if (places.some(function (x) { return x.titulaire; })) tirageBloc += '<p class="rdrc-note">« Exporter », en haut à droite, télécharge les gagnants de ce jour en CSV : le fichier contient leurs coordonnées, à garder dans l’équipe.</p>';
      }

      var lignesParticipations = (m.participations || []).map(function (x) { return self._mobLigne(x, false); }).join('');
      var restentJour = this._chaineFile(m.participations).length;

      var modes = Object.keys(m.modes || {}).map(function (k) { return { label: k, count: m.modes[k] }; }).sort(function (a, b) { return b.count - a.count; });
       
      var finJeu = reg.finJeu && !isNaN(Date.parse(reg.finJeu)) ? quandParis(new Date(Date.parse(reg.finJeu) - 60000).toISOString()) : '';
      var sousTitre = reg.ouvert ? 'challenge ouvert' + (finJeu ? ' · se ferme seul le ' + finJeu : '')
                    : (reg.ouvertCoche ? 'challenge terminé (article 2)' : 'challenge fermé au public');

      return '<div class="rdrc-jours">' + chips + '</div>' + kpis +
        (restentJour && !final ? this._mobChaineBandeau(restentJour, 'de ce jour') : '') +
        '<div class="rdrc-grid">' +
          card(final ? 'Le grand tirage final' : 'Le tirage du ' + libelle(jourVu), sousTitre, tirageBloc, true) +
          (final ? '' : card('Les participations du ' + libelle(jourVu), pluriel(enCours.total || 0, 'inscrit'),
            (lignesParticipations || '<div class="rdrc-state">Personne n\'a encore choisi ce jour.</div>') +
            '<p class="rdrc-note">Le justificatif s\'ouvre dans un nouvel onglet. « Valider » fait entrer la participation dans les tirages, « Refuser » l\'en écarte, « Exclure » l\'écarte définitivement (fraude, doublon). Une adresse de l\'équipe est listée mais jamais tirée. L\'export complet des participations se fait depuis le gestionnaire de contenu, collection « Mobilité · les participations ».</p>', true)) +
          card('Modes de transport déclarés', nfmt(m.total || 0) + ' participations',
            modes.length ? barsH(modes, { whole: m.total || 1 }) : '<div class="rdrc-state">Rien encore.</div>', false) +
          card('Par jour', '13 jours du village',
            jours.map(function (j) { return { label: libelle(j.jour), count: j.total || 0 }; }).some(function (x) { return x.count; })
              ? barsH(jours.map(function (j) { return { label: libelle(j.jour), count: j.total || 0 }; }), { whole: m.total || 1 })
              : '<div class="rdrc-state">Rien encore.</div>', false) +
        '</div>';
    }

    

    _mobLigne(x, avecJour) {
        var inscrit = x.inscritLe ? new Date(x.inscritLe).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
        var statut = x.statutParticipation === 'Exclue' ? 'Exclue' : x.statutJustificatif;
        return '<div class="rdrc-mob" data-mob-id="' + esc(x.id) + '"' + (x.gagnant || x.grandGagnant ? ' data-gagnant="1"' : '') + '>' +
          '<span class="rdrc-mob-id">' + esc(x.id) + '</span>' +
          '<span class="rdrc-mob-nom">' + esc(x.prenom + ' ' + x.nom) + (x.gagnant ? ' <span class="rdrc-mob-trophee">🏆</span>' : '') +
            (x.grandGagnant ? ' <span class="rdrc-mob-trophee">🏆 grand tirage</span>' : '') +
            (x.equipe ? ' <span class="rdrc-mob-equipe" title="Adresse de l’équipe (règlement, article 3.4) : jamais tirée">équipe</span>' : '') +
            '<small>' + esc(x.email) + ' · ' + esc(x.telephone) + ' · inscrit le ' + esc(inscrit) + '</small></span>' +
          '<span class="rdrc-mob-mode">' + (avecJour ? '<span class="rdrc-mob-jourv">' + esc(mobJourLibelle(x.jour)) + '</span>' : '') + esc(x.mode) + (x.precision ? ' (' + esc(x.precision) + ')' : '') +
            (x.justificatifUrl ? '<a href="' + esc(x.justificatifUrl) + '" target="_blank" rel="noopener">Voir le justificatif' + (x.justificatifNom ? ' · ' + esc(x.justificatifNom) : '') + '</a>' : '<a>aucun fichier</a>') + '</span>' +
          '<span class="rdrc-mob-st" data-s="' + esc(statut) + '">' + esc(statut) + '</span>' +
          '<span class="rdrc-mob-acts">' +
            (x.statutJustificatif !== 'Validé' ? '<button type="button" class="rdrc-btn rdrc-ok" data-mob-statut="' + esc(x.id) + '" data-champ="statutJustificatif" data-valeur="Validé">Valider</button>' : '') +
            (x.statutJustificatif !== 'Refusé' ? '<button type="button" class="rdrc-btn rdrc-no" data-mob-statut="' + esc(x.id) + '" data-champ="statutJustificatif" data-valeur="Refusé">Refuser</button>' : '') +
            (x.statutParticipation !== 'Exclue' ? '<button type="button" class="rdrc-btn" data-mob-statut="' + esc(x.id) + '" data-champ="statutParticipation" data-valeur="Exclue" title="Écarter des tirages">Exclure</button>'
                                                : '<button type="button" class="rdrc-btn" data-mob-statut="' + esc(x.id) + '" data-champ="statutParticipation" data-valeur="Éligible">Réintégrer</button>') +
          '</span>' +
        '</div>';
    }

    







    _mobTousHtml(m) {
      var liste = m.participations || [];
      var n = { total: liste.length, aVerifier: 0, valides: 0, refuses: 0, exclues: 0 };
      liste.forEach(function (x) {
        if (x.statutParticipation === 'Exclue') n.exclues++;
        if (x.statutJustificatif === 'Validé') n.valides++;
        else if (x.statutJustificatif === 'Refusé') n.refuses++;
        else if (x.statutParticipation !== 'Exclue') n.aVerifier++;
      });
      var restent = this._chaineFile(liste).length;
      var f = this._mobFiltreTous();
      var modes = {};
      liste.forEach(function (x) { if (x.mode) modes[x.mode] = (modes[x.mode] || 0) + 1; });
      var opt = function (val, txt, actuel) { return '<option value="' + esc(val) + '"' + (val === actuel ? ' selected' : '') + '>' + esc(txt) + '</option>'; };
      var kpis = '<div class="rdrc-kpis">' +
        kpi('Participations', nfmt(n.total), '', 'sur les 13 jours', 'lead') +
        kpi('À vérifier', nfmt(n.aVerifier), '', n.aVerifier ? 'seuls les validés entrent au tirage' : 'tout est vérifié', n.aVerifier ? 'alert' : '') +
        kpi('Validées', nfmt(n.valides), '', 'dans le tirage de leur jour') +
        kpi('Refusées', nfmt(n.refuses), '', n.exclues ? n.exclues + ' exclue' + (n.exclues > 1 ? 's' : '') + ' des tirages' : 'aucune exclue') +
      '</div>';
      var outils = '<div class="rdrc-mob-outils" role="search">' +
        '<select data-mob-filtre="statut" aria-label="Statut du justificatif">' +
          opt('À vérifier', 'À vérifier', f.statut) + opt('Validé', 'Validés', f.statut) + opt('Refusé', 'Refusés', f.statut) +
          opt('Exclue', 'Exclus', f.statut) + opt('', 'Tous les statuts', f.statut) + '</select>' +
        '<select data-mob-filtre="jour" aria-label="Jour de venue">' + opt('', 'Tous les jours', f.jour) +
          (m.jours || []).map(function (j) { return opt(j.jour, mobJourLibelle(j.jour), f.jour); }).join('') + '</select>' +
        '<select data-mob-filtre="mode" aria-label="Mode de transport">' + opt('', 'Tous les modes', f.mode) +
          Object.keys(modes).sort().map(function (k) { return opt(k, k, f.mode); }).join('') + '</select>' +
        '<input type="search" data-mob-filtre="q" value="' + esc(f.q) + '" placeholder="Nom, e-mail, téléphone ou MOB-…" aria-label="Rechercher une participation" autocomplete="off" spellcheck="false">' +
      '</div>';
      return kpis + (restent ? this._mobChaineBandeau(restent, 'sur les 13 jours') : '') +
        '<div class="rdrc-grid">' +
          card('Toutes les participations', 'les 13 jours du village',
            outils + '<div data-mob-liste>' + this._mobListeTousHtml(m) + '</div>' +
            '<p class="rdrc-note">Le jour le plus proche du tirage d’abord, puis l’ordre d’arrivée. Le justificatif s’ouvre dans un nouvel onglet ; pour les vérifier l’un après l’autre sans quitter la console, « Vérifier à la chaîne ». Une adresse de l’équipe est listée mais jamais tirée.</p>', true) +
        '</div>';
    }

    _mobFiltreTous() {
      if (!this._mobFiltre) this._mobFiltre = { statut: 'À vérifier', jour: '', mode: '', q: '' };
      return this._mobFiltre;
    }

    

    _mobOrdre(a, b) {
      return String(a.jour || '').localeCompare(String(b.jour || '')) || String(a.inscritLe || '').localeCompare(String(b.inscritLe || '')) || String(a.id).localeCompare(String(b.id));
    }

    _mobFiltrer(liste, f) {
      var sansAccent = function (v) { return String(v || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
      var chiffres = function (v) { var d = String(v || '').replace(/\D/g, ''); return d.indexOf('33') === 0 && d.length > 9 ? '0' + d.slice(2) : d; };
      var q = sansAccent(f.q).trim().replace(/\s+/g, ' ');
      var qChiffres = /\d/.test(q) && !/[a-z]/.test(q) ? chiffres(q) : '';
      return (liste || []).filter(function (x) {
        if (f.statut === 'Exclue') { if (x.statutParticipation !== 'Exclue') return false; }
        else if (f.statut && (x.statutParticipation === 'Exclue' || x.statutJustificatif !== f.statut)) return false;
        if (f.jour && x.jour !== f.jour) return false;
        if (f.mode && x.mode !== f.mode) return false;
        if (q) {
          if (qChiffres) return chiffres(x.telephone).indexOf(qChiffres) >= 0 || sansAccent(x.id).indexOf(q) >= 0;
          var foin = sansAccent([x.prenom, x.nom, x.prenom, x.email, x.id].join(' '));
          return foin.indexOf(q) >= 0;
        }
        return true;
      }).sort(this._mobOrdre);
    }

    _mobListeTousHtml(m) {
      var self = this;
      var tri = this._mobFiltrer(m.participations || [], this._mobFiltreTous());
      var max = this._mobMax || 100;
      var html = tri.slice(0, max).map(function (x) { return self._mobLigne(x, true); }).join('');
      var reste = tri.length - max;
      return '<p class="rdrc-mob-compte" aria-live="polite">' + tri.length + ' participation' + (tri.length > 1 ? 's' : '') +
          (reste > 0 ? ', les ' + max + ' premières affichées' : '') + '</p>' +
        (html || '<div class="rdrc-state">Aucune participation ne correspond.</div>') +
        (reste > 0 ? '<div class="rdrc-mob-plus"><button type="button" class="rdrc-btn" data-mob-plus>Afficher ' + Math.min(100, reste) + ' de plus (' + reste + ' restantes)</button></div>' : '');
    }

    _mobChaineBandeau(n, ou) {
      return '<div class="rdrc-mob-chaine"><p><b>' + n + ' justificatif' + (n > 1 ? 's' : '') + ' à vérifier</b> ' + esc(ou) +
        '. Un à la fois, en grand, le jour le plus proche du tirage d’abord.</p>' +
        '<button type="button" class="rdrc-btn" data-mob-chaine>Vérifier à la chaîne</button></div>';
    }

    

    _chaineFile(liste) {
      return (liste || []).filter(function (x) { return x.statutJustificatif === 'À vérifier' && x.statutParticipation !== 'Exclue'; }).sort(this._mobOrdre);
    }

    _mobBrancherStatuts(racine) {
      var self = this;
      racine.querySelectorAll('[data-mob-statut]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          btn.disabled = true;
          self._emit('rc-mob-statut', { id: btn.getAttribute('data-mob-statut'), champ: btn.getAttribute('data-champ'), valeur: btn.getAttribute('data-valeur') });
        });
      });
    }

    _mobBrancherTous() {
      var self = this;
      this.querySelectorAll('[data-mob-chaine]').forEach(function (b) { b.addEventListener('click', function () { self._chaineOuvrir(b); }); });
      var liste = this.querySelector('[data-mob-liste]');
      var m = this._payload && this._payload.mobilite;
      if (!liste || !m) return;
      var brancherPlus = function () {
        var b = liste.querySelector('[data-mob-plus]');
        if (b) b.addEventListener('click', function () { self._mobMax = (self._mobMax || 100) + 100; redessiner(); });
      };
      var redessiner = function () { liste.innerHTML = self._mobListeTousHtml(m); self._mobBrancherStatuts(liste); brancherPlus(); };
      brancherPlus();
      this.querySelectorAll('[data-mob-filtre]').forEach(function (c) {
        var cle = c.getAttribute('data-mob-filtre');
        c.addEventListener(c.tagName === 'INPUT' ? 'input' : 'change', function () { self._mobFiltreTous()[cle] = c.value; self._mobMax = 100; redessiner(); });
        if (cle === 'q') {
          c.addEventListener('focus', function () { self._mobQActif = true; });
          c.addEventListener('blur', function () { self._mobQActif = false; });
          

          if (self._mobQActif) { c.focus({ preventScroll: true }); try { c.setSelectionRange(c.value.length, c.value.length); } catch (e) {} }
        }
      });
    }

    











    _chaineOuvrir(depuis) {
      var m = this._payload && this._payload.mobilite;
      if (!m || this._ch) return;
      var file = this._chaineFile(m.participations).map(function (x) { return Object.assign({}, x); });
      if (!file.length) return;
      var self = this;
      this._ch = { file: file, i: 0, hist: [], arme: '', avis: '', echecs: [], jours: m.jours || [], vu: m.jour, cadres: {}, depuis: 0, retour: depuis || null };
      var o = document.createElement('div');
      o.className = 'rdrc-ch';
      o.setAttribute('role', 'dialog');
      o.setAttribute('aria-modal', 'true');
      o.setAttribute('aria-label', 'Vérifier les justificatifs à la chaîne');
      o.innerHTML = '<div class="rdrc-ch-h"><span class="rdrc-ch-t">Vérifier à la chaîne</span><span class="rdrc-ch-n" data-ch-n aria-live="polite"></span>' +
        '<span class="rdrc-ch-barre" aria-hidden="true"><i data-ch-barre></i></span>' +
        '<button type="button" class="rdrc-ch-x" data-ch-quitter>Quitter <span aria-hidden="true">(Échap)</span></button></div>' +
        '<div class="rdrc-ch-c" data-ch-c></div>';
      o.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-ch-dec],[data-ch-annuler],[data-ch-quitter],[data-ch-fin],[data-ch-zoom],[data-ch-pivot]');
        if (!b || b.disabled) {
          var img = e.target.closest && e.target.closest('.rdrc-ch-f img');
          if (img) img.parentNode.classList.toggle('is-zoom');
          return;
        }
        if (b.hasAttribute('data-ch-dec')) self._chaineDecider(b.getAttribute('data-ch-dec'), e.detail === 0);
        else if (b.hasAttribute('data-ch-annuler')) self._chaineAnnuler();
        else if (b.hasAttribute('data-ch-quitter')) self._chaineFermer();
        else if (b.hasAttribute('data-ch-zoom')) b.closest('.rdrc-ch-f').classList.toggle('is-zoom');
        else if (b.hasAttribute('data-ch-pivot')) {
          var im = b.closest('.rdrc-ch-f').querySelector('img');
          if (im) { var r = ((+im.getAttribute('data-r') || 0) + 90) % 360; im.setAttribute('data-r', r); im.style.transform = r ? 'rotate(' + r + 'deg)' : ''; }
        } else if (b.getAttribute('data-ch-fin') === 'revoir') self._chaineRevoir();
        else self._chaineFermer();
      });
      this._chTouche = function (e) {
        var ch = self._ch;
        if (!ch) return;
        if (!self.isConnected) { self._chaineFermer(); return; }
        if (e.repeat) { if (/^[vreVRE]$|^Arrow|^Enter$/.test(e.key)) e.preventDefault(); return; }
        var t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
        if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z')) { e.preventDefault(); self._chaineAnnuler(); return; }
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        var k = e.key;
        if (k === 'Escape') { e.preventDefault(); if (ch.arme) { ch.arme = ''; self._chaineDessiner(); } else self._chaineFermer(); return; }
        if (k === 'ArrowLeft' || k === 'Backspace') { e.preventDefault(); self._chaineAnnuler(); return; }
        if (ch.i >= ch.file.length) return;
        var v = k === 'v' || k === 'V' ? 'Validé' : k === 'r' || k === 'R' ? 'Refusé' : k === 'e' || k === 'E' ? 'Exclue'
              : k === 'ArrowRight' ? 'passer' : k === 'Enter' && ch.arme ? ch.arme : '';
        if (!v) return;
        e.preventDefault();
        self._chaineDecider(v, true);
      };
      document.addEventListener('keydown', this._chTouche, true);
      this._chDebordement = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      document.body.appendChild(o);
      this._chEl = o;
      this._chaineDessiner();
    }

    _chaineDecider(v, clavier) {
      var ch = this._ch;
      if (!ch || ch.i >= ch.file.length) return;
      

      if (!clavier && Date.now() - ch.depuis < 350) return;
      var x = ch.file[ch.i];
      if ((v === 'Refusé' || v === 'Exclue') && ch.arme !== v) { ch.arme = v; ch.avis = ''; this._chaineDessiner(); return; }
      ch.arme = '';
      ch.avis = '';
      if (v === 'passer') ch.hist.push({ i: ch.i, id: x.id, passe: true });
      else {
        var champ = v === 'Exclue' ? 'statutParticipation' : 'statutJustificatif';
        ch.hist.push({ i: ch.i, id: x.id, champ: champ, ancien: x[champ], valeur: v });
        x[champ] = v;
        this._emit('rc-mob-chaine', { id: x.id, champ: champ, valeur: v });
      }
      ch.i++;
      ch.depuis = Date.now();
      this._chaineDessiner();
    }

    _chaineAnnuler() {
      var ch = this._ch;
      if (!ch) return;
      var h = ch.hist.pop();
      if (!h) return;
      ch.arme = '';
      ch.i = h.i;
      var x = ch.file[h.i];
      if (h.passe) ch.avis = '';
      else {
        x[h.champ] = h.ancien;
        this._emit('rc-mob-chaine', { id: h.id, champ: h.champ, valeur: h.ancien });
        ch.avis = 'Décision annulée : « ' + (h.valeur === 'Exclue' ? 'Exclure' : h.valeur) + ' » est retirée, la participation est de nouveau ' + (h.champ === 'statutParticipation' ? 'éligible' : 'à vérifier') + '.';
      }
      ch.depuis = Date.now();
      this._chaineDessiner();
    }

    

    _chaineEchec(e) {
      var ch = this._ch;
      if (!ch || !e) return;
      if (ch.echecs.indexOf(e.id) < 0) ch.echecs.push(e.id);
      for (var k = ch.hist.length - 1; k >= 0; k--) { if (ch.hist[k].id === e.id && !ch.hist[k].passe) { ch.hist[k].echec = true; break; } }
      var x = ch.file.filter(function (y) { return y.id === e.id; })[0];
      if (x) { x.statutJustificatif = 'À vérifier'; x.statutParticipation = 'Éligible'; }
      ch.avis = 'La décision « ' + e.valeur + ' » sur ' + e.id + ' n’a pas été enregistrée : la participation reste à vérifier. Elle vous sera reproposée à la fin de la file.';
      this._chaineDessiner();
    }

    

    _chaineRevoir() {
      var ch = this._ch;
      if (!ch) return;
      var vues = {};
      var file = [];
      ch.hist.forEach(function (h) { if (h.passe || ch.echecs.indexOf(h.id) >= 0) vues[h.id] = true; });
      ch.file.forEach(function (x) { if (vues[x.id] && x.statutJustificatif === 'À vérifier' && x.statutParticipation !== 'Exclue') file.push(x); });
      if (!file.length) return;
      Object.keys(ch.cadres).forEach(function (k) { ch.cadres[k].remove(); });
      Object.assign(ch, { file: file, i: 0, hist: [], arme: '', avis: '', echecs: [], cadres: {}, depuis: Date.now() });
      this._chaineDessiner();
    }

    _chaineFermer() {
      var ch = this._ch;
      if (!ch) return;
      this._ch = null;
      document.removeEventListener('keydown', this._chTouche, true);
      document.body.style.overflow = this._chDebordement || '';
      if (this._chEl) this._chEl.remove();
      this._chEl = null;
       
      if (this.isConnected && ch.vu) this._emit('rc-mob-jour', { jour: ch.vu });
      var b = this.querySelector('[data-mob-chaine]');
      if (b) b.focus({ preventScroll: true });
       
      this._focusApres = '[data-mob-chaine]';
    }

    _chaineCadreHtml(x) {
      var url = x.justificatifUrl || '';
      if (!url) return '<p class="rdrc-ch-f-vide">Aucun fichier joint à cette participation.</p>';
      var lien = '<a href="' + esc(url) + '" target="_blank" rel="noopener">Ouvrir dans un onglet</a>';
      if (x.justificatifImage) {
        return '<img src="' + esc(url) + '" alt="Justificatif de ' + esc(x.prenom + ' ' + x.nom) + '" decoding="async">' +
          '<div class="rdrc-ch-out"><button type="button" data-ch-zoom>Agrandir</button><button type="button" data-ch-pivot>Pivoter</button>' + lien + '</div>';
      }
      

      return '<iframe src="' + esc(url) + '#navpanes=0&amp;view=FitH" title="Justificatif de ' + esc(x.prenom + ' ' + x.nom) + '"></iframe>' +
        '<div class="rdrc-ch-out">' + lien.replace('Ouvrir dans un onglet', 'PDF vide ? L’ouvrir dans un onglet') + '</div>';
    }

    _chaineDessiner() {
      var ch = this._ch, o = this._chEl;
      if (!ch || !o) return;
      var self = this;
      var total = ch.file.length;
      var compte = { 'Validé': 0, 'Refusé': 0, 'Exclue': 0, passe: 0, echec: 0 };
      ch.hist.forEach(function (h) { compte[h.passe ? 'passe' : h.echec ? 'echec' : h.valeur]++; });
      var resume = [compte['Validé'] ? compte['Validé'] + ' validé' + (compte['Validé'] > 1 ? 's' : '') : '',
        compte['Refusé'] ? compte['Refusé'] + ' refusé' + (compte['Refusé'] > 1 ? 's' : '') : '',
        compte.Exclue ? compte.Exclue + ' exclu' + (compte.Exclue > 1 ? 's' : '') : '',
        compte.passe ? compte.passe + ' passé' + (compte.passe > 1 ? 's' : '') : '',
        compte.echec ? compte.echec + ' non enregistré' + (compte.echec > 1 ? 's' : '') : ''].filter(Boolean).join(' · ');
      var fin = ch.i >= total;
      o.querySelector('[data-ch-n]').innerHTML = (fin ? 'Terminé' : (ch.i + 1) + ' sur ' + total) + (resume ? '<small>' + resume + '</small>' : '');
      o.querySelector('[data-ch-barre]').style.width = Math.round(100 * Math.min(ch.i, total) / total) + '%';
      var c = o.querySelector('[data-ch-c]');

      if (fin) {
        Object.keys(ch.cadres).forEach(function (k) { ch.cadres[k].remove(); });
        ch.cadres = {};
        var aRevoir = {};
        ch.hist.forEach(function (h) { if (h.passe || ch.echecs.indexOf(h.id) >= 0) aRevoir[h.id] = true; });
        var nRevoir = ch.file.filter(function (x) { return aRevoir[x.id] && x.statutJustificatif === 'À vérifier' && x.statutParticipation !== 'Exclue'; }).length;
        c.innerHTML = '<div class="rdrc-ch-fin"><div class="rdrc-ch-fin-c">' +
          (ch.avis ? '<p class="rdrc-ch-avis" role="alert">' + esc(ch.avis) + '</p>' : '') +
          '<h2>File terminée</h2><p>' + (resume ? esc(resume) + '.' : 'Aucune décision.') + (nRevoir ? ' ' + nRevoir + ' participation' + (nRevoir > 1 ? 's restent' : ' reste') + ' à vérifier.' : '') + '</p>' +
          '<div class="rdrc-ch-fin-a">' + (nRevoir ? '<button type="button" class="rdrc-ch-b" data-v="revoir" data-ch-fin="revoir">Revoir ' + (nRevoir > 1 ? 'les ' + nRevoir + ' restantes' : 'la restante') + '</button>' : '') +
          '<button type="button" class="rdrc-ch-b" data-v="fermer" data-ch-fin="fermer">Revenir à la console</button></div>' +
          '<div class="rdrc-ch-pied" style="justify-content:center;margin-top:14px"><button type="button" class="rdrc-ch-annul" data-ch-annuler' + (ch.hist.length ? '' : ' disabled') + '>Annuler la dernière décision</button></div>' +
          '</div></div>';
        var bf = c.querySelector('[data-ch-fin]');
        if (bf) bf.focus({ preventScroll: true });
        return;
      }

      var vue = c.querySelector('[data-ch-vue]');
      if (!vue) {
        c.innerHTML = '<div class="rdrc-ch-vue" data-ch-vue></div><aside class="rdrc-ch-p" data-ch-p aria-label="La participation"></aside>';
        vue = c.querySelector('[data-ch-vue]');
      }
      var x = ch.file[ch.i];
      var garder = {};
      [ch.i - 1, ch.i, ch.i + 1].forEach(function (k) { if (ch.file[k]) garder[ch.file[k].id] = true; });
      Object.keys(ch.cadres).forEach(function (k) { if (!garder[k]) { ch.cadres[k].remove(); delete ch.cadres[k]; } });
      var cadre = function (y) {
        var el = ch.cadres[y.id];
        if (!el) {
          el = document.createElement('div');
          el.className = 'rdrc-ch-f';
          el.setAttribute('data-etat', 'cache');
          el.innerHTML = self._chaineCadreHtml(y);
          vue.appendChild(el);
          ch.cadres[y.id] = el;
        }
        return el;
      };
      Object.keys(ch.cadres).forEach(function (k) { ch.cadres[k].setAttribute('data-etat', 'cache'); });
      cadre(x).setAttribute('data-etat', 'vu');
      

      if (ch.file[ch.i + 1]) cadre(ch.file[ch.i + 1]);
      var apres = ch.file[ch.i + 2];
      if (apres && apres.justificatifImage && apres.justificatifUrl) { var pre = new Image(); pre.decoding = 'async'; pre.src = apres.justificatifUrl; }

      var j = ch.jours.filter(function (d) { return d.jour === x.jour; })[0] || {};
      var heure = j.heure ? String(j.heure).replace(/^(\d\d):00$/, '$1 h').replace(':', ' h ') : '';
      var envoi = x.inscritLe ? new Date(x.inscritLe).toLocaleString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
      var statut = x.statutParticipation === 'Exclue' ? 'Exclue' : x.statutJustificatif;
      

      var EXIGE = {
        'Train': 'Un billet de train nominatif (TGV, TER…).',
        'Bus': 'Autocar ou car : un billet nominatif, ou une photo dans ou devant le véhicule. Bus urbain : un ticket de bus, et idéalement une photo dans le bus.',
        'Covoiturage': 'Au moins 4 personnes dans le véhicule : des photos dans la voiture, ou idéalement sur le parking officiel avec les 4 personnes.',
        'Vélo': 'Une photographie.',
        'À pied': 'Une photographie.'
      };
      var a = ch.arme;
      c.querySelector('[data-ch-p]').innerHTML =
        (ch.avis ? '<p class="rdrc-ch-avis" role="alert">' + esc(ch.avis) + '</p>' : '') +
        '<div class="rdrc-ch-id"><span>' + esc(x.id) + '</span><span class="rdrc-mob-st" data-s="' + esc(statut) + '">' + esc(statut) + '</span>' +
          (x.equipe ? '<span class="rdrc-mob-equipe" title="Adresse de l’équipe (règlement, article 3.4) : jamais tirée">équipe</span>' : '') + '</div>' +
        '<h2 class="rdrc-ch-nom">' + esc(x.prenom + ' ' + x.nom) + '</h2>' +
        '<dl class="rdrc-ch-dl">' +
          '<dt>Vient le</dt><dd>' + esc(mobJourLibelle(x.jour)) + (heure ? '<small>tirage ce jour-là à ' + esc(heure) + '</small>' : '') + '</dd>' +
          '<dt>Mode</dt><dd>' + esc(x.mode || '—') + (x.precision ? '<small>' + esc(x.precision) + '</small>' : '') + '</dd>' +
          '<dt>Envoyé le</dt><dd>' + esc(envoi || '—') + '</dd>' +
          '<dt>Fichier</dt><dd>' + esc(x.justificatifNom || '—') + '</dd>' +
          '<dt>Contact</dt><dd>' + esc(x.email || '') + '<small>' + esc(x.telephone || '') + '</small></dd>' +
        '</dl>' +
        '<div class="rdrc-ch-regle"><b>Le règlement demande (article 3.6)</b>' +
          esc(EXIGE[x.mode] || 'Un mode que le règlement ne prévoit pas : la participation n’entre jamais au tirage.') + '</div>' +
        '<div class="rdrc-ch-acts">' +
          '<button type="button" class="rdrc-ch-b" data-v="Validé" data-ch-dec="Validé">Valider<kbd>V</kbd></button>' +
          '<button type="button" class="rdrc-ch-b" data-v="Refusé" data-ch-dec="Refusé"' + (a === 'Refusé' ? ' data-arme="1"' : '') + '>' + (a === 'Refusé' ? 'Confirmer le refus' : 'Refuser') + '<kbd>' + (a === 'Refusé' ? 'R ou Entrée' : 'R') + '</kbd></button>' +
          '<button type="button" class="rdrc-ch-b" data-v="Exclue" data-ch-dec="Exclue"' + (a === 'Exclue' ? ' data-arme="1"' : '') + '>' + (a === 'Exclue' ? 'Confirmer l’exclusion' : 'Exclure') + '<kbd>' + (a === 'Exclue' ? 'E ou Entrée' : 'E') + '</kbd></button>' +
          (a ? '<p class="rdrc-ch-q">' + (a === 'Refusé' ? 'Refuser ce justificatif : la participation sort du tirage de son jour.' : 'Exclure cette participation de tous les tirages (fraude, doublon).') + ' Échap pour revenir.</p>' : '') +
          '<button type="button" class="rdrc-ch-b" data-v="passer" data-ch-dec="passer">Passer<kbd>→</kbd></button>' +
          '<div class="rdrc-ch-pied"><button type="button" class="rdrc-ch-annul" data-ch-annuler' + (ch.hist.length ? '' : ' disabled') + '>Annuler la dernière décision</button>' +
            '<span class="rdrc-ch-touches">V valider · R refuser · E exclure · → passer · ← annuler · Échap quitter</span></div>' +
        '</div>';
      var focus = c.querySelector(a ? '[data-ch-dec="' + a + '"]' : '[data-ch-dec="Validé"]');
      if (focus) focus.focus({ preventScroll: true });
    }

    















    _justeTempsHtml(p) {
      if (p.justeTempsError) return '<p class="rdrc-err">' + esc(p.justeTempsError) + '</p>';
      var v = p.justeTemps;
      if (!v) return '<div class="rdrc-state">' + (p.loading ? 'Lecture du jeu…' : 'Aucune donnée pour l\'instant.') + '</div>';
      var jeu = v.jeu || {};
      if (!jeu.existe) {
        return '<div class="rdrc-state"><b>Aucun jeu configuré</b>La ligne « rdr-2026 » de PRONOSTICS_COURSE est absente, ou sans date de fermeture ni classes.</div>';
      }
      var classes = jeu.classes || [];
      var c = v.chiffres || {};
      var it = jeu.interrupteur || {};
      var r = v.resultat || {};
      var parts = v.participants || [];
      var calcule = Date.parse(v.calculeLe || '') || Date.now();
      var pastille = function (cl) { return '<span class="rdrc-jt-pt" style="background:' + esc(CLASS_COLORS[cl] || 'var(--teal)') + '"></span>'; };
      var alerte = function (titre, texte) {
        return '<div class="rdrc-alerte"><span class="rdrc-alerte-ic" aria-hidden="true">' + IC.alerte + '</span><div><b>' + esc(titre) + '</b>' + texte + '</div></div>';
      };
      var fiche = function (titre, valeur, petit, etat) {
        return '<dl class="rdrc-jt-f"' + (etat ? ' data-s="' + esc(etat) + '"' : '') + '><dt>' + esc(titre) + '</dt><dd>' + valeur + (petit ? '<small>' + petit + '</small>' : '') + '</dd></dl>';
      };

       
      var statut, ton = 'ferme';
      if (jeu.phase === 'avant') statut = 'Pas encore ouvert';
      else if (jeu.phase === 'ouvert') {
        if (it.lisible === false) { statut = 'Dans ses dates, interrupteur illisible'; ton = 'alerte'; }
        else if (it.enService) { statut = 'Ouvert aux membres'; ton = 'ouvert'; }
        else { statut = 'Dans ses dates, mais interrupteur éteint'; ton = 'alerte'; }
      } else if (jeu.phase === 'depouille') statut = 'Fermé, dépouillé';
      else statut = 'Fermé, en attente des temps officiels';
      var inter = it.lisible === false ? 'Illisible'
        : it.ligne === false ? 'Allumé'
        : !it.actif ? 'Éteint'
        : it.enService ? 'Allumé' : 'Allumé, hors de ses dates';
      var interPetit = it.lisible === false ? 'lecture en panne, réessayer'
        : it.ligne === false ? 'pas de ligne : allumé par défaut' : 'ER_ANIMATIONS, ligne « pronostics »';
      var reste = jeu.phase === 'ouvert' ? jtDuree(Math.round((jeu.resteMs || 0) / 60000) * 60)
        : jeu.phase === 'avant' ? 'pas encore ouvert' : 'terminé';
      var etat = '<div class="rdrc-jt-tete"><span class="rdrc-jt-statut" data-s="' + ton + '">' + esc(statut) + '</span>' +
          '<small>' + esc(jeu.libelle || 'Le Juste Temps') + ' · ' + classes.length + ' classes · lu à ' + esc(jtHeure(calcule)) + '</small></div>' +
        '<div class="rdrc-jt-etat">' +
          fiche('Ouverture', esc(jtDateLongue(jeu.ouvertureLe))) +
          fiche('Fermeture', esc(jtDateLongue(jeu.fermetureLe))) +
          fiche('Temps restant', esc(reste), jeu.phase === 'ouvert' ? 'au moment de la lecture' : '') +
          fiche('Interrupteur', esc(inter), esc(interPetit)) +
          fiche('Règlement', jeu.reglementUrl
            ? '<a href="' + esc(jeu.reglementUrl) + '" target="_blank" rel="noopener">Ouvrir le règlement</a>'
            : 'Lien non posé', jeu.reglementUrl ? esc(jeu.reglementUrl) : 'reglementUrl de la ligne « pronostics »') +
        '</div>';
      var bandeaux = (v.lectureRatee ? alerte('Lecture en panne', ' Ces chiffres sont ceux de la dernière lecture réussie, à ' + esc(jtHeure(calcule)) + '. « Actualiser » dans un instant.') : '') +
        (jeu.phase === 'ouvert' && it.lisible !== false && !it.enService
          ? alerte('Le jeu est dans ses dates, mais aucun membre ne le voit.', ' Son interrupteur est éteint : au CMS, collection ER_ANIMATIONS, ligne « pronostics », case « actif ».') : '');

       
      var aujourdHui = jtJour(calcule);
      var dernierJour = c.dernierDepot ? jtJour(c.dernierDepot) : '';
      var hier = jtJour(calcule - 86400000);
      var kpis = '<div class="rdrc-kpis">' +
        kpi('Joueurs', nfmt(c.joueurs), '', 'hors équipe · <b>' + nfmt(c.nouveauxAujourdhui) + '</b> nouveau' + (c.nouveauxAujourdhui > 1 ? 'x' : '') + ' aujourd\'hui', 'lead') +
        kpi('Pronos complets', nfmt(c.complets), '', '<b>' + pct(c.complets, c.joueurs) + ' %</b> des joueurs' + (c.incomplets ? ' · ' + nfmt(c.incomplets) + ' incomplet' + (c.incomplets > 1 ? 's' : '') : ', six classes')) +
        kpi('Modifiés', nfmt(c.modifies), '', 'après leur premier dépôt') +
        kpi('Comptes de l\'équipe', nfmt(c.equipe), '', 'jouent, hors classement' + (c.introuvables ? ' · ' + nfmt(c.introuvables) + ' fiche' + (c.introuvables > 1 ? 's' : '') + ' introuvable' + (c.introuvables > 1 ? 's' : '') : '')) +
        kpi('Dernier dépôt', c.dernierDepot ? jtHeure(c.dernierDepot) : '', '', c.dernierDepot
          ? (dernierJour === aujourdHui ? 'aujourd\'hui' : dernierJour === hier ? 'hier' : 'le ' + esc(jtDateCourte(c.dernierDepot).slice(0, 5)))
          : 'aucun joueur encore') +
      '</div>';

       
      var parJour = v.parJour || [];
      var cardJours = card('Dépôts par jour', nfmt(c.joueurs) + ' joueur' + (c.joueurs > 1 ? 's' : '') + ' depuis l\'ouverture',
        (parJour.some(function (x) { return x.premiers || x.modifs; })
          ? jtBarresJours(parJour) +
            '<div class="rdrc-jt-leg"><span><i style="background:var(--teal)"></i>Premiers dépôts du jour</span>' +
            '<span><i style="background:#F19F39"></i>Dernière modification faite ce jour-là</span></div>'
          : '<div class="rdrc-state">Pas encore de dépôt.</div>'), true, IC.trend);

       
      var lignesClasses = (v.parClasse || []).map(function (cl) {
        var rep = JT_REPERES_2022[cl.classe] || null;
        var vide = '<span class="rdrc-jt-vide">aucun</span>';
        return '<tr><td class="rdrc-jt-nom">' + pastille(cl.classe) + esc(cl.classe) + '</td>' +
          '<td class="rdrc-jt-num">' + nfmt(cl.n) + '</td>' +
          '<td><b>' + (cl.n ? esc(jtDuree(cl.mediane, true)) : vide) + '</b></td>' +
          '<td>' + (cl.n ? esc(jtDuree(cl.min, true)) : vide) + '</td>' +
          '<td>' + (cl.n ? esc(jtDuree(cl.max, true)) : vide) + '</td>' +
          '<td>' + (rep ? esc(jtDuree(rep)) : '') + '</td>' +
          '<td>' + jtHisto(cl, rep) + '</td></tr>';
      }).join('');
      var cardClasses = card('Les temps proposés, par classe', 'joueurs seulement, hors équipe',
        '<div class="rdrc-jt-defil rdrc-jt-defil--libre"><table class="rdrc-jt-t"><thead><tr><th>Classe</th><th class="rdrc-jt-num">Pronos</th><th>Médiane</th><th>Plus court</th><th>Plus long</th><th>Vainqueur 2022</th><th>Répartition</th></tr></thead>' +
          '<tbody>' + lignesClasses + '</tbody></table></div>' +
        '<div class="rdrc-jt-leg"><span><i style="background:#00676E;opacity:.55"></i>Joueurs par tranche de temps, du plus court au plus long</span>' +
          '<span><i style="background:var(--navy)"></i>Médiane</span><span><i style="background:#F19F39"></i>Temps du vainqueur 2022, le repère montré au joueur</span></div>', true, IC.boat);

       
      var s = v.saisie;
      var decidees = s ? (s.classes || []).filter(function (x) { return x.etat === 'confirmee' || x.etat === 'non-retenue'; }).length : 0;
      var cardSaisie = s ? card('Les temps officiels', !s.ouverte ? 'la saisie ouvre à la fermeture du jeu'
        : decidees + ' classe' + (decidees > 1 ? 's' : '') + ' sur ' + classes.length + ' décidée' + (decidees > 1 ? 's' : '') + (s.journalTotal ? ' · ' + nfmt(s.journalTotal) + ' modification' + (s.journalTotal > 1 ? 's' : '') + ' au journal' : ''),
        this._jrSaisieHtml(v, alerte), true, IC.flag) : '';

       
      var cardResultat = card('Le résultat', ({ attente: 'en attente des temps officiels', provisoire: 'provisoire', complet: 'toutes les classes décidées', 'sans-classe': 'aucune classe retenue' })[r.etat] || '',
        this._jtResultatHtml(r, classes, alerte, fiche, v), true, IC.target);

       
      var avecRang = !!(r.classement && r.classement.length);
      var entete = '<thead><tr><th>Participant</th><th>Premier dépôt</th><th>Dernière modif.</th>' +
        classes.map(function (cl) { return '<th class="rdrc-jt-cl">' + pastille(cl) + esc(cl) + '</th>'; }).join('') +
        (avecRang ? '<th class="rdrc-jt-num">Rang</th><th class="rdrc-jt-num">Score</th>' : '') + '</tr></thead>';
      var ligne = function (x) {
        var tags = (x.equipe ? '<span class="rdrc-jt-tag">équipe</span>' : '') + (x.introuvable ? '<span class="rdrc-jt-tag rdrc-jt-tag--ex">fiche introuvable</span>' : '') +
          (!x.complet ? '<span class="rdrc-jt-tag rdrc-jt-tag--ex">incomplet</span>' : '');
        return '<tr data-jt-q="' + esc(((x.nom || '') + ' ' + (x.email || '')).toLowerCase()) + '">' +
          '<td class="rdrc-jt-nom">' + esc(x.nom || 'Sans nom') + tags + '<small>' + esc(x.email || 'adresse inconnue') + '</small></td>' +
          '<td>' + esc(jtDateCourte(x.premier)) + '</td>' +
          '<td>' + esc(jtDateCourte(x.dernier)) + (x.modifie ? '<small class="rdrc-jt-mod">modifié</small>' : '') + '</td>' +
          (x.temps || []).map(function (s) { return s == null ? '<td class="rdrc-jt-vide">vide</td>' : '<td title="' + esc(jtDuree(s)) + '">' + esc(jtCourt(s)) + '</td>'; }).join('') +
          (avecRang ? '<td class="rdrc-jt-num">' + (x.rang || '') + '</td><td class="rdrc-jt-num">' + (x.score != null ? esc(jtPct(x.score, 3)) : '') + '</td>' : '') +
        '</tr>';
      };
      var tableau = function (liste) {
        return '<div class="rdrc-jt-defil"><table class="rdrc-jt-t">' + entete + '<tbody>' + liste.map(ligne).join('') + '</tbody></table></div>';
      };
      var joueurs = parts.filter(function (x) { return !x.equipe && !x.introuvable; });
      var equipe = parts.filter(function (x) { return x.equipe; });
      var introuvables = parts.filter(function (x) { return x.introuvable; });
      var cardListe = card('Les participants', nfmt(parts.length) + ' compte' + (parts.length > 1 ? 's' : '') + ' ont joué',
        '<div class="rdrc-jt-outils"><input class="rdrc-jt-cherche" type="search" data-jt-cherche placeholder="Chercher un nom ou une adresse" aria-label="Chercher un participant par son nom ou son adresse" value="' + esc(this._jtCherche || '') + '">' +
          '<span class="rdrc-jt-compte" data-jt-compte>' + nfmt(parts.length) + ' affiché' + (parts.length > 1 ? 's' : '') + '</span></div>' +
        (joueurs.length ? '<p class="rdrc-jt-sous">Joueurs <span>' + nfmt(joueurs.length) + ', la dernière modification en tête ; temps en jours et heures:minutes</span></p>' + tableau(joueurs)
                        : '<div class="rdrc-state">Aucun joueur pour l\'instant.</div>') +
        (equipe.length ? '<p class="rdrc-jt-sous">Comptes de l\'équipe <span>' + nfmt(equipe.length) + ', jouent normalement mais ne comptent dans aucun chiffre ni classement et ne gagnent rien</span></p>' + tableau(equipe) : '') +
        (introuvables.length ? '<p class="rdrc-jt-sous">Fiches introuvables <span>' + nfmt(introuvables.length) + ', comptes supprimés depuis leur dépôt : écartés des chiffres</span></p>' + tableau(introuvables) : '') +
        '<p class="rdrc-note"><b>D\'où viennent ces chiffres.</b> Des lignes PRONOSTICS (une par joueur et par classe), de la ligne « rdr-2026 » de PRONOSTICS_COURSE et de l\'interrupteur « pronostics » d\'ER_ANIMATIONS, relus à la demande et gardés deux minutes. ' +
          'L\'adresse est celle de connexion du compte, pour joindre le gagnant. Les comptes de l\'équipe (adresses @ocsport.com, @ocgroup.com, @wapitix.fr, comptes d\'aperçu, comptes créés avant le 14/09) sont à part. ' +
          '« Exporter » télécharge cette liste en CSV : elle contient des adresses, à garder dans l\'équipe.</p>', true, IC.people);

      return bandeaux + '<div class="rdrc-grid" style="margin-bottom:14px">' + card('L\'état du jeu', 'Le Juste Temps, montre Alpina', etat, true, IC.clock) + '</div>' + kpis +
        '<div class="rdrc-grid">' + cardJours + cardClasses + cardSaisie + cardResultat + cardListe + '</div>';
    }

    








    _jrSaisieHtml(v, alerte) {
      var s = v.saisie || {};
      var jeu = v.jeu || {};
      var self = this;
      var pastille = function (cl) { return '<span class="rdrc-jt-pt" style="background:' + esc(CLASS_COLORS[cl] || 'var(--teal)') + '"></span>'; };
      var ferme = !s.ouverte;
      var busy = !!((this._jr && this._jr.envoi) || (this._jrRes && this._jrRes.envoi));
      var bouton = function (action, classe, libelle, go) {
        var ouvert = self._jr && self._jr.classe === classe && self._jr.mode === action;
        return '<button type="button" class="rdrc-btn' + (go ? ' rdrc-go' : '') + '" data-jr-ouvrir="' + esc(action) + '" data-jr-classe="' + esc(classe) + '"' +
          (ferme || busy ? ' disabled' : '') + (ouvert ? ' aria-expanded="true"' : '') + '>' + esc(libelle) + '</button>';
      };
      var lignes = (s.classes || []).map(function (x) {
        var t = Date.parse(x.arriveeLe || '');
        var par = x.par ? (x.par.nom || x.par.email || '') : '';
        var etat = x.etat === 'confirmee' ? '<span class="rdrc-jr-st" data-s="confirmee">Confirmé</span>'
          : x.etat === 'non-retenue' ? '<span class="rdrc-jr-st" data-s="non-retenue">Non retenue</span>'
          : x.etat === 'illisible' ? '<span class="rdrc-jr-st" data-s="illisible">Illisible</span>'
          : '<span class="rdrc-jr-st">En attente</span>';
        var actions = x.etat === 'attente'
          ? bouton('saisir', x.classe, 'Saisir', true) + bouton('nonRetenue', x.classe, 'Non retenue')
          : x.etat === 'non-retenue'
            ? bouton('saisir', x.classe, 'Saisir un temps') + bouton('effacer', x.classe, 'Remettre en attente')
            : bouton('saisir', x.classe, 'Corriger') + bouton('nonRetenue', x.classe, 'Non retenue') + bouton('effacer', x.classe, 'Remettre en attente');
        var bateau = x.etat === 'confirmee' ? esc(x.bateau) + (x.source ? '<small class="rdrc-jr-petit">' + esc(x.source) + '</small>' : '')
          : x.etat === 'non-retenue' ? '<span class="rdrc-jt-vide">article 6.4</span>' + (x.motif ? '<small class="rdrc-jr-petit">' + esc(x.motif) + '</small>' : '')
          : '<span class="rdrc-jt-vide">·</span>';
        return '<tr data-jr-ligne="' + esc(x.classe) + '"><td class="rdrc-jt-nom">' + pastille(x.classe) + esc(x.classe) + '</td>' +
          '<td>' + bateau + '</td>' +
          '<td>' + (isFinite(t) ? esc(jtMoment(t)) + '<small class="rdrc-jr-petit">soit ' + esc(jtMoment(t, 'America/Guadeloupe')) + ' en Guadeloupe</small>' : '<span class="rdrc-jt-vide">·</span>') + '</td>' +
          '<td>' + (x.etat === 'confirmee' ? '<b>' + esc(jtDuree(x.tempsCourseSec)) + '</b>' + (x.departDeduit ? '<small class="rdrc-jr-petit">départ déduit : ' + esc(jtDateCourte(Date.parse(x.departDeduit))) + '</small>' : '') : '<span class="rdrc-jt-vide">·</span>') + '</td>' +
          '<td>' + etat + (par ? '<small class="rdrc-jr-petit">par ' + esc(par) + (x.le ? ', le ' + esc(jtDateCourte(Date.parse(x.le))) : '') + '</small>' : '') + '</td>' +
          '<td><div class="rdrc-jr-acts">' + actions + '</div></td></tr>';
      }).join('');
      var tete = '<p class="rdrc-help">Pour chaque classe, le temps de course officiel du <b>premier bateau à franchir la ligne</b>, tel que la Direction de course le publie (article 6.2), avec la date et l’heure de son arrivée à l’heure de Paris. ' +
        'Chaque saisie se relit avant d’être confirmée ; une correction demande son motif ; tout reste au journal. Rien de ce qui se saisit ici n’est public.</p>';
      var avis = '';
      if (ferme) avis += '<div class="rdrc-jr-avis" data-ton="info">La saisie ouvre à la fermeture du jeu, ' + esc(jtDateLongue(jeu.fermetureLe)) + ' (heure de Paris) : tant que les joueurs peuvent modifier, aucun résultat ne s’enregistre.</div>';
      if (s.alerteDepart) avis += alerte('Les départs déduits ne concordent pas.', ' Arrivée moins temps de course : ' + s.alerteDepart.ecartMin + ' minutes d’écart entre deux classes. Si toutes les classes sont parties ensemble, une saisie est fausse : relis les arrivées et les temps.');
      if (s.resultatsCmsIgnores) avis += alerte('Le champ « resultats » de PRONOSTICS_COURSE est rempli au CMS.', ' Il n’est plus lu : les temps officiels se saisissent ici, et seulement ici.');
      var table = '<div class="rdrc-jt-defil rdrc-jt-defil--libre"><table class="rdrc-jt-t"><thead><tr><th>Classe</th><th>Premier bateau</th><th>Arrivée (heure de Paris)</th><th>Temps de course</th><th>Saisie</th><th>Gestes</th></tr></thead><tbody>' + lignes + '</tbody></table></div>';
      return '<div class="rdrc-jr">' + tete + avis + table + this._jrFormHtml(v) + this._jrJournalHtml(s) + '</div>';
    }

     
    _jrFormHtml(v) {
      var f = this._jr;
      var s = v.saisie || {};
      if (!f) return '';
      var ligne = (s.classes || []).filter(function (x) { return x.classe === f.classe; })[0] || { etat: 'attente' };
      var dejaDecidee = ligne.etat !== 'attente';
      var val = f.v || {};
      var err = f.erreurs || {};
      var champ = function (nom, libelle, type, extra, large) {
        return '<label class="rdrc-jr-c' + (large ? ' rdrc-jr-c--large' : '') + '"' + (err[nom] ? ' data-err' : '') + '><span>' + esc(libelle) + '</span>' +
          '<input type="' + type + '" data-jr-champ="' + nom + '" value="' + esc(val[nom] == null ? '' : val[nom]) + '"' + (extra || '') + '>' +
          (err[nom] ? '<span class="rdrc-jr-err">' + esc(err[nom]) + '</span>' : '') + '</label>';
      };
      var serveur = f.erreur ? '<div class="rdrc-jr-avis" data-ton="err" role="alert">' + esc(f.erreur) + '</div>' : '';
      var change = Number(s.version) !== Number(f.version)
        ? '<div class="rdrc-jr-avis">La saisie a changé depuis l’ouverture de ce formulaire (version ' + esc(String(s.version)) + ') : la confirmation sera refusée. Annule et rouvre.</div>' : '';
      var boutonsSaisie = '<div class="rdrc-jr-boutons"><button type="submit" class="rdrc-btn rdrc-go">Relire</button><button type="button" class="rdrc-btn" data-jr-annuler>Annuler</button></div>';
      var boutonsRelecture = '<div class="rdrc-jr-boutons"><button type="button" class="rdrc-btn rdrc-go" data-jr-confirmer' + (f.envoi ? ' disabled' : '') + '>' + (f.envoi ? 'Enregistrement…' : 'Confirmer et enregistrer') + '</button>' +
        '<button type="button" class="rdrc-btn" data-jr-modifier' + (f.envoi ? ' disabled' : '') + '>Modifier</button><button type="button" class="rdrc-btn" data-jr-annuler' + (f.envoi ? ' disabled' : '') + '>Annuler</button></div>';
      var titre, corps;
      if (f.mode === 'saisir') {
        titre = esc(f.classe) + (dejaDecidee ? ' : corriger la saisie' : ' : saisir le temps officiel') +
          '<small>' + (dejaDecidee ? 'Saisie actuelle : ' + esc(jrDecision(ligne.etat === 'confirmee' ? ligne : { etat: 'non-retenue', motif: ligne.motif })) + '. La correction demande son motif.' : 'Le premier bateau de la classe à franchir la ligne à Pointe-à-Pitre.') + '</small>';
        if (f.etape !== 'relecture') {
          corps = '<div class="rdrc-jr-champs">' +
            champ('bateau', 'Premier bateau (et son skipper)', 'text', ' maxlength="120" autocomplete="off"', true) +
            champ('date', 'Date d’arrivée (heure de Paris)', 'date', '') +
            champ('heure', 'Heure d’arrivée (heure de Paris)', 'time', ' step="1"') +
            '<div class="rdrc-jr-c rdrc-jr-c--large" role="group" aria-labelledby="rdrc-jr-temps-t"' + (err.temps ? ' data-err' : '') + '><span id="rdrc-jr-temps-t">Temps de course officiel</span><div class="rdrc-jr-temps">' +
              ['jours', 'heures', 'minutes', 'secondes'].map(function (k) {
                var u = { jours: 'j', heures: 'h', minutes: 'min', secondes: 's' }[k];
                return '<label><input type="number" inputmode="numeric" min="0" step="1" data-jr-champ="' + k + '" value="' + esc(val[k] == null ? '' : val[k]) + '" aria-label="' + esc(k) + '">' + u + '</label>';
              }).join('') +
            '</div>' + (err.temps ? '<span class="rdrc-jr-err">' + esc(err.temps) + '</span>' : '') + '</div>' +
            champ('source', 'Source (facultatif) : le communiqué, la page de la Direction de course', 'text', ' maxlength="300" autocomplete="off"', true) +
            (dejaDecidee ? champ('motif', 'Motif de la correction (obligatoire)', 'text', ' maxlength="300" autocomplete="off"', true) : '') +
          '</div>' + change + serveur + boutonsSaisie;
        } else {
          var t = jtInstantParis(val.date, val.heure);
          var sec = jtTempsSaisi(val);
          var depart = t - sec * 1000;
          var autres = (s.classes || []).filter(function (x) { return x.classe !== f.classe && x.departDeduit; }).map(function (x) { return { classe: x.classe, t: Date.parse(x.departDeduit) }; });
          var loin = autres.filter(function (x) { return Math.abs(x.t - depart) > JR_ECART_DEPART_MS; });
          corps = '<dl class="rdrc-jr-recap">' +
            '<dt>Classe</dt><dd>' + esc(f.classe) + '</dd>' +
            '<dt>Premier bateau</dt><dd>' + esc(String(val.bateau || '').trim()) + '</dd>' +
            '<dt>Arrivée</dt><dd>' + esc(jtMoment(t)) + ', heure de Paris<small>soit ' + esc(jtMoment(t, 'America/Guadeloupe')) + ' en Guadeloupe</small></dd>' +
            '<dt>Temps de course</dt><dd>' + esc(jtDuree(sec)) + '<small>' + nfmt(sec) + ' secondes ; départ déduit : ' + esc(jtMoment(depart)) + '</small></dd>' +
            (String(val.source || '').trim() ? '<dt>Source</dt><dd>' + esc(String(val.source).trim()) + '</dd>' : '') +
            (dejaDecidee ? '<dt>Motif</dt><dd>' + esc(String(val.motif || '').trim()) + '</dd><dt>Remplace</dt><dd>' + esc(jrDecision(ligne.etat === 'confirmee' ? ligne : { etat: 'non-retenue', motif: ligne.motif })) + '</dd>' : '') +
          '</dl>' +
          (loin.length ? '<div class="rdrc-jr-avis">Ce départ déduit est à plus d’une heure de celui de ' + esc(loin.map(function (x) { return x.classe + ' (' + jtDateCourte(x.t) + ')'; }).join(', ')) + '. Si toutes les classes sont parties ensemble, une des saisies est fausse.</div>' : '') +
          change + serveur + boutonsRelecture;
        }
      } else {
        var nr = f.mode === 'nonRetenue';
        titre = esc(f.classe) + (nr ? ' : déclarer la classe non retenue' : ' : remettre en attente') +
          '<small>' + (nr ? 'Article 6.4 : aucun bateau de la classe n’a franchi la ligne dans les délais de la course. La classe ne compte pour personne, le score se calcule sur les autres.'
            : 'La saisie actuelle (' + esc(jrDecision(ligne.etat === 'confirmee' ? ligne : { etat: 'non-retenue', motif: ligne.motif })) + ') est retirée ; elle reste au journal.') + '</small>';
        if (f.etape !== 'relecture') {
          corps = '<div class="rdrc-jr-champs">' + champ('motif', nr ? 'Motif (obligatoire) : temps limite, décision de la Direction de course…' : 'Motif (obligatoire)', 'text', ' maxlength="300" autocomplete="off"', true) + '</div>' + change + serveur + boutonsSaisie;
        } else {
          corps = '<dl class="rdrc-jr-recap"><dt>Classe</dt><dd>' + esc(f.classe) + '</dd><dt>Geste</dt><dd>' + (nr ? 'Non retenue (article 6.4)' : 'Remise en attente') + '</dd><dt>Motif</dt><dd>' + esc(String(val.motif || '').trim()) + '</dd></dl>' + change + serveur + boutonsRelecture;
        }
      }
      return '<form class="rdrc-jr-form" data-jr-form novalidate aria-labelledby="rdrc-jr-form-t"><p class="rdrc-jr-form-t" id="rdrc-jr-form-t">' + titre + '</p>' + corps + '</form>';
    }

     
    _jrJournalHtml(s) {
      var j = s.journal || [];
      if (!j.length) return '<p class="rdrc-note"><b>Journal des saisies.</b> Vide : rien n’a encore été saisi.</p>';
      var nomDe = function (p) { return p ? (p.nom || '') + (p.email ? (p.nom ? ' (' + p.email + ')' : p.email) : '') : ''; };
      var items = j.map(function (e) {
        var quoi = JR_ACTIONS[e.action] || e.action;
        var detail = '';
        if (e.classe) detail += esc(e.classe) + ' : ' + esc(jrDecision(e.avant)) + ' → ' + esc(jrDecision(e.apres, e.action === 'nonRetenue'));
        if (e.email && e.action !== 'valider' && e.action !== 'devalider') detail += esc((e.nom ? e.nom + ' ' : '') + '(' + e.email + ')') + (e.motif && (e.action === 'ecarter' || e.action === 'retablir') ? ', motif ' + esc(e.motif) : '');
        if (e.gagnant) detail += 'gagnant ' + esc((e.gagnant.nom || '') + ' (' + (e.gagnant.email || '') + ')');
        var texte = [e.motif && e.action !== 'ecarter' && e.action !== 'retablir' ? 'motif : ' + e.motif : '', e.note ? 'note : ' + e.note : ''].filter(Boolean).join(' · ');
        return '<li><b>' + esc(quoi) + '</b> ' + detail +
          (texte ? '<small>' + esc(texte) + '</small>' : '') +
          (e.validationRetiree ? '<small>La validation du résultat a été retirée par ce geste.</small>' : '') +
          '<small>n° ' + esc(String(e.n || '')) + ', le ' + esc(jtDateCourte(Date.parse(e.le || ''))) + ', par ' + esc(nomDe(e.par) || 'inconnu') + '</small></li>';
      }).join('');
      return '<details class="rdrc-jr-journal"' + (this._jrJournalOuvert ? ' open' : '') + ' data-jr-journal><summary>Journal des saisies (' + nfmt(s.journalTotal || j.length) + ')' +
        ((s.journalTotal || 0) > j.length ? ', les ' + j.length + ' plus récentes' : '') + '</summary><ol>' + items + '</ol></details>';
    }

    





    _jtResultatHtml(r, classes, alerte, fiche, v) {
      var s = (v && v.saisie) || null;
      var gestes = !!(s && s.ouverte);
      var busy = !!((this._jr && this._jr.envoi) || (this._jrRes && this._jrRes.envoi));
      var nomDe = function (p) { return p ? (p.nom || p.email || '') : ''; };
      var bouton = function (action, libelle, attrs, go) {
        return '<button type="button" class="rdrc-btn' + (go ? ' rdrc-go' : '') + '" data-jr-res="' + action + '"' + (attrs || '') + (busy ? ' disabled' : '') + '>' + esc(libelle) + '</button>';
      };
      var REGLE = '<p class="rdrc-jt-h">La règle (article 6 du règlement)</p><ol class="rdrc-jt-regle">' +
        '<li>Le temps de référence d\'une classe est le temps officiel du <b>premier bateau</b> de la classe.</li>' +
        '<li>Écart d\'une classe : <b>|pronostic − référence| ÷ référence</b>. Score : la <b>moyenne des écarts</b> sur les classes retenues. Le plus faible gagne.</li>' +
        '<li>Une classe sans arrivée dans les délais n\'est <b>pas retenue</b>.</li>' +
        '<li>Score égal : la <b>dernière modification la plus ancienne</b> gagne ; si l\'égalité persiste, <b>tirage au sort</b>.</li>' +
        '<li>Seuls les joueurs aux six classes renseignées, qui remplissent l\'article 3 ; l\'équipe jamais (article 3.4).</li></ol>';
      var RESTE = '<p class="rdrc-jt-h">Ce qui reste à l\'équipe</p><ol class="rdrc-jt-regle">' +
        '<li><b>Saisir chaque classe</b> dans « Les temps officiels », au fil des arrivées ; une classe sans arrivée dans les délais se déclare <b>non retenue</b>.</li>' +
        '<li><b>Égalité persistante</b> : le tirage au sort se fait hors de la console, qui enregistre le nom tiré et la note (qui a tiré, comment, devant qui).</li>' +
        '<li><b>Avant de contacter le gagnant</b> : une participation par foyer (3.5), majeur et résidant en France ou dans les DROM (3.2). Le site ne connaît ni l\'adresse postale ni l\'âge. Sinon « Écarter », avec son motif : le suivant devient gagnant (6.3).</li>' +
        '<li><b>Valider le résultat</b>, puis contacter le gagnant dans les 2 jours qui suivent l\'arrivée du premier bateau de la dernière classe (6.6). La validation ne publie rien.</li></ol>';
      var refs = (r.reference || []).map(function (x) {
        var val = x.etat === 'retenue' ? esc(jtDuree(x.sec)) : x.etat === 'non-retenue' ? 'Non retenue' : x.etat === 'illisible' ? 'Saisie illisible' : 'En attente';
        var petit = x.etat === 'retenue' ? 'temps officiel' : x.etat === 'non-retenue' ? 'article 6.4' : x.etat === 'illisible' ? 'à corriger dans la saisie' : 'pas encore arrivée';
        return fiche(x.classe, val, petit, x.etat);
      }).join('');
      var grille = '<div class="rdrc-jt-etat" style="margin-bottom:14px">' + refs + '</div>';
      if (r.etat === 'attente' || !r.etat) {
        return '<p class="rdrc-help">Cette carte se remplit seule dès qu\'un temps officiel est confirmé dans « Les temps officiels » : temps de référence, écart de chaque joueur, gagnant selon le règlement et son départage. Rien à faire avant les arrivées.</p>' +
          grille + '<div class="rdrc-jt-deux"><div>' + REGLE + '</div><div>' + RESTE + '</div></div>';
      }
      var tete = '';
      if (r.etat === 'provisoire') {
        tete += alerte('Résultat provisoire.', ' ' + r.retenues + ' classe' + (r.retenues > 1 ? 's' : '') + ' retenue' + (r.retenues > 1 ? 's' : '') + ' pour l\'instant : le classement bouge jusqu\'à la dernière classe décidée.');
      } else if (r.etat === 'sans-classe') {
        tete += alerte('Aucune classe retenue.', ' Le règlement ne prévoit pas ce cas : à trancher par l\'organisateur.');
      }

      

      var val = r.validation || null;
      var valide = !!(val && !val.perimee);
      if (val && val.perimee) {
        tete += alerte('La validation du ' + jtDateCourte(Date.parse(val.le || '')) + ' ne vaut plus.', ' Ce qui fait le résultat a changé depuis : le résultat est à revalider.');
      }
      var blocValide = valide
        ? '<div class="rdrc-jr-valide" data-jr-valide><b>Résultat validé</b> par ' + esc(nomDe(val.par) || 'inconnu') + ', le ' + esc(jtDateCourte(Date.parse(val.le || ''))) +
            '. Gagnant : <b>' + esc((val.gagnant && val.gagnant.nom) || 'Sans nom') + '</b> (' + esc((val.gagnant && val.gagnant.email) || '') + ').' +
            (val.note ? ' Note : ' + esc(val.note) + '.' : '') + ' Rien n\'est publié : le gagnant peut être contacté.' +
            (gestes ? '<div class="rdrc-jr-acts">' + bouton('devalider', 'Retirer la validation') + '</div>' : '') + '</div>'
        : '';

      var g = r.gagnant;
      var t = r.tirage || null;
      var gagnants = '';
      if (g) {
        gagnants = '<div class="rdrc-gagnant"><span class="rdrc-mob-trophee">' + (r.etat === 'complet' ? 'Gagnant selon le règlement' : 'En tête pour l\'instant') + '</span><br>' +
          '<b>' + esc(g.nom || 'Sans nom') + '</b>' +
          '<p>' + esc(g.email || '') + ' · score ' + esc(jtPct(g.score, 3)) + ' · dernière modification le ' + esc(jtDateCourte(g.dernier)) +
          (g.par === 'modification' ? ' · départagé de ' + (g.exAequo - 1) + ' ex aequo au score par sa modification la plus ancienne (article 6.5)' : '') +
          (g.par === 'tirage' && t ? ' · désigné par tirage au sort parmi ' + g.exAequo + ' ex aequo (article 6.5), enregistré le ' + esc(jtDateCourte(Date.parse(t.le || ''))) + ' par ' + esc(nomDe(t.par) || 'inconnu') + (t.note ? ' : ' + esc(t.note) : '') : '') + '</p>' +
          (gestes && (r.etat === 'complet' && !valide || g.par === 'tirage') ? '<div class="rdrc-jr-acts" style="margin-top:10px">' +
            (r.etat === 'complet' && !valide ? bouton('valider', 'Valider le résultat', '', true) : '') +
            (g.par === 'tirage' ? bouton('annulerTirage', 'Annuler le tirage') : '') + '</div>' : '') +
          (r.etat !== 'complet' && gestes ? '<p>La validation s\'ouvre quand les six classes sont décidées.</p>' : '') + '</div>';
      } else if (r.aTirer && r.aTirer.length) {
        gagnants = '<div class="rdrc-gagnant"><span class="rdrc-mob-trophee">Égalité persistante : tirage au sort à faire (article 6.5)</span>' +
          '<p>Même score et même dernière modification : ' + r.aTirer.map(function (x) { return '<b>' + esc(x.nom || 'Sans nom') + '</b> (' + esc(x.email || '') + ')'; }).join(', ') + '.</p>' +
          (gestes ? '<p>Le tirage se fait hors de la console ; elle enregistre le nom tiré et la note.</p><div class="rdrc-jr-acts" style="margin-top:10px">' + bouton('tirage', 'Enregistrer le tirage', '', true) + '</div>' : '') + '</div>';
      }
      if (t && t.perime) {
        tete += alerte('Le tirage enregistré le ' + jtDateCourte(Date.parse(t.le || '')) + ' (' + (t.nom || t.gagnant || '') + ') ne vaut plus.', ' La liste des ex aequo a changé depuis : il ne désigne plus personne.' +
          (gestes ? '<span class="rdrc-jr-acts" style="margin-top:8px">' + bouton('annulerTirage', 'Annuler ce tirage') + '</span>' : ''));
      }

      var retenues = (r.reference || []).map(function (x) { return x.etat === 'retenue'; });
      var tire = !!(t && t.applique);
      var lignes = (r.classement || []).map(function (x) {
        var tag = x.egalite === 'tirage'
          ? (tire ? (g && g.email === x.email ? '<span class="rdrc-jt-tag rdrc-jt-tag--mod">tiré au sort</span>' : '<span class="rdrc-jt-tag">ex aequo, non tiré</span>') : '<span class="rdrc-jt-tag rdrc-jt-tag--ex">à tirer au sort</span>')
          : x.egalite === 'score' ? '<span class="rdrc-jt-tag rdrc-jt-tag--mod">ex aequo au score</span>' : '';
        return '<tr><td class="rdrc-jt-num"><b>' + x.rang + '</b></td>' +
          '<td class="rdrc-jt-nom">' + esc(x.nom || 'Sans nom') + tag +
            '<small>' + esc(x.email || '') + '</small></td>' +
          '<td class="rdrc-jt-num"><b>' + esc(jtPct(x.score, 3)) + '</b></td>' +
          (x.ecarts || []).map(function (e, i) { return retenues[i] ? '<td class="rdrc-jt-num">' + esc(jtPct(e, 2)) + '</td>' : '<td class="rdrc-jt-num rdrc-jt-vide">·</td>'; }).join('') +
          '<td>' + esc(jtDateCourte(x.dernier)) + '</td>' +
          (gestes ? '<td>' + (x.email ? bouton('ecarter', 'Écarter', ' data-jr-email="' + esc(x.email) + '" data-jr-nom="' + esc(x.nom || '') + '"') : '') + '</td>' : '') + '</tr>';
      }).join('');
      var table = lignes
        ? '<div class="rdrc-jt-defil rdrc-jt-defil--libre"><table class="rdrc-jt-t"><thead><tr><th class="rdrc-jt-num">Rang</th><th>Joueur</th><th class="rdrc-jt-num">Score</th>' +
            classes.map(function (cl) { return '<th class="rdrc-jt-num">' + esc(cl) + '</th>'; }).join('') + '<th>Dernière modif.</th>' + (gestes ? '<th>Geste</th>' : '') + '</tr></thead><tbody>' + lignes + '</tbody></table></div>'
        : '<div class="rdrc-state">Aucun joueur à classer.</div>';
      var motifs = {};
      ((s && s.motifs) || []).forEach(function (m) { motifs[m.code] = m.libelle; });
      var ecartes = (r.ecartes || []).length
        ? '<p class="rdrc-jt-sous">Écartés <span>' + r.ecartes.length + ', hors du classement (articles 3 et 6.3)</span></p><ul class="rdrc-jr-ecartes">' + r.ecartes.map(function (x) {
            return '<li><span><b>' + esc(x.nom || 'Sans nom') + '</b> (' + esc(x.email || '') + ') : ' + esc(motifs[x.motif] || ('article ' + x.motif)) +
              (x.note ? '<small class="rdrc-jr-petit">' + esc(x.note) + (x.par ? ' · par ' + esc(nomDe(x.par)) + (x.le ? ', le ' + esc(jtDateCourte(Date.parse(x.le))) : '') : '') + '</small>' : '') + '</span>' +
              (gestes ? bouton('retablir', 'Rétablir', ' data-jr-email="' + esc(x.email || '') + '" data-jr-nom="' + esc(x.nom || '') + '"') : '') + '</li>';
          }).join('') + '</ul>'
        : '';
      var exporter = (r.classement || []).length || (r.ecartes || []).length
        ? '<div class="rdrc-jr-boutons"><button type="button" class="rdrc-btn" data-jr-export>Exporter le résultat</button><span class="rdrc-jt-compte">le classement, les écarts et les écartés, en CSV, pour contacter le gagnant (adresses comprises : le fichier reste dans l\'équipe)</span></div>'
        : '';
      return '<div class="rdrc-jr">' + tete + grille + blocValide + '<div class="rdrc-jt-gagnants">' + gagnants + '</div>' + this._jrResHtml(r, s) + table + ecartes + exporter +
        '<p class="rdrc-note"><b>' + nfmt(r.eligibles) + ' joueurs classés</b>' + (r.incompletsEcartes ? ', ' + nfmt(r.incompletsEcartes) + ' incomplet' + (r.incompletsEcartes > 1 ? 's' : '') + ' écarté' + (r.incompletsEcartes > 1 ? 's' : '') : '') +
          ', l\'équipe jamais. Les écarts sont relatifs (écart ÷ temps officiel) ; le classement entier est dans la liste des participants et dans l\'export (colonnes Rang et Score).</p>' +
        '<div class="rdrc-jt-deux" style="margin-top:14px"><div>' + REGLE + '</div><div>' + RESTE + '</div></div></div>';
    }

    


    _jrResHtml(r, s) {
      var f = this._jrRes;
      if (!f || !s) return '';
      var g = r.gagnant || {};
      var err = f.erreur ? '<div class="rdrc-jr-avis" data-ton="err" role="alert">' + esc(f.erreur) + '</div>' : '';
      var champ = function (nom, libelle, aide) {
        return '<label class="rdrc-jr-c rdrc-jr-c--large"><span>' + esc(libelle) + '</span><input type="text" maxlength="300" autocomplete="off" data-jr-res-champ="' + nom + '" value="' + esc(f[nom] || '') + '">' +
          (aide ? '<span class="rdrc-jr-petit">' + esc(aide) + '</span>' : '') + '</label>';
      };
      var boutons = function (libelle) {
        return '<div class="rdrc-jr-boutons"><button type="button" class="rdrc-btn rdrc-go" data-jr-res-confirmer' + (f.envoi ? ' disabled' : '') + '>' + (f.envoi ? 'Enregistrement…' : esc(libelle)) + '</button>' +
          '<button type="button" class="rdrc-btn" data-jr-res-annuler' + (f.envoi ? ' disabled' : '') + '>Annuler</button></div>';
      };
      var titre = '', corps = '';
      if (f.action === 'valider') {
        titre = 'Valider le résultat';
        corps = '<dl class="rdrc-jr-recap"><dt>Gagnant</dt><dd>' + esc(g.nom || 'Sans nom') + '<small>' + esc(g.email || '') + '</small></dd>' +
          '<dt>Score</dt><dd>' + esc(jtPct(g.score, 3)) + '<small>' + ({ score: 'le plus faible', modification: 'départagé par la modification la plus ancienne (6.5)', tirage: 'désigné par le tirage enregistré (6.5)' }[g.par] || '') + '</small></dd>' +
          '<dt>Classes</dt><dd>' + esc(String(r.retenues)) + ' retenue' + (r.retenues > 1 ? 's' : '') + ' sur ' + esc(String((r.reference || []).length)) + '</dd></dl>' +
          '<div class="rdrc-jr-avis" data-ton="info">Valider ne publie rien et n\'écrit à personne : c\'est le feu vert de l\'équipe pour contacter le gagnant. Toute correction ultérieure retire la validation.</div>' +
          '<div class="rdrc-jr-champs" style="margin-top:10px">' + champ('note', 'Note (facultatif) : qui a relu, vérifications faites') + '</div>' + err + boutons('Confirmer la validation');
      } else if (f.action === 'devalider') {
        titre = 'Retirer la validation';
        corps = '<div class="rdrc-jr-champs">' + champ('motif', 'Motif (obligatoire)', 'Il reste au journal.') + '</div>' + err + boutons('Retirer la validation');
      } else if (f.action === 'tirage') {
        titre = 'Enregistrer le tirage au sort (article 6.5)';
        corps = '<p class="rdrc-help">Le tirage s\'est fait hors de la console. Choisir la personne tirée, et dire dans la note qui a tiré, comment et devant qui.</p>' +
          '<div class="rdrc-jr-choix" role="radiogroup" aria-label="Personne tirée au sort">' + (r.aTirer || []).map(function (x) {
            return '<label><input type="radio" name="rdrc-jr-tire" value="' + esc(x.email || '') + '" data-jr-res-champ="email"' + (f.email === x.email ? ' checked' : '') + '>' + esc(x.nom || 'Sans nom') + ' <small>' + esc(x.email || '') + '</small></label>';
          }).join('') + '</div>' +
          '<div class="rdrc-jr-champs">' + champ('note', 'Note (obligatoire)') + '</div>' + err + boutons('Enregistrer le tirage');
      } else if (f.action === 'annulerTirage') {
        titre = 'Annuler le tirage au sort';
        corps = '<div class="rdrc-jr-champs">' + champ('note', 'Pourquoi (obligatoire)', 'Le tirage reste au journal.') + '</div>' + err + boutons('Annuler le tirage');
      } else if (f.action === 'ecarter') {
        titre = 'Écarter ' + (f.nom || f.email);
        corps = '<p class="rdrc-help">' + esc(f.email || '') + ' ne compte plus au classement, et le suivant prend sa place (article 6.3). Le geste reste au journal et se défait par « Rétablir ».</p>' +
          '<div class="rdrc-jr-champs"><label class="rdrc-jr-c rdrc-jr-c--large"><span>Motif (articles du règlement)</span><select data-jr-res-champ="motif"><option value="">Choisir…</option>' +
            (s.motifs || []).map(function (m) { return '<option value="' + esc(m.code) + '"' + (f.motif === m.code ? ' selected' : '') + '>' + esc(m.libelle) + '</option>'; }).join('') + '</select></label>' +
            champ('note', 'Note (obligatoire) : ce qui a été vérifié, comment') + '</div>' +
          (s.remiseAuSuivant ? '' : '<p class="rdrc-jr-petit" style="margin-top:8px">Un gagnant injoignable sous 48 heures (7.2) n\'est pas un motif proposé : le règlement dit « remettre la dotation en jeu » sans dire comment, c\'est à trancher.</p>') +
          err + boutons('Écarter ce participant');
      } else if (f.action === 'retablir') {
        titre = 'Rétablir ' + (f.nom || f.email);
        corps = '<div class="rdrc-jr-champs">' + champ('note', 'Pourquoi (obligatoire)') + '</div>' + err + boutons('Rétablir');
      }
      return '<div class="rdrc-jr-form" data-jr-res-form role="group" aria-labelledby="rdrc-jr-res-t"><p class="rdrc-jr-form-t" id="rdrc-jr-res-t">' + esc(titre) + '</p>' + corps + '</div>';
    }

    

    _jrOuvrir(mode, classe) {
      var v = (this._payload || {}).justeTemps || {};
      var s = v.saisie || {};
      var ligne = (s.classes || []).filter(function (x) { return x.classe === classe; })[0] || {};
      var val = { bateau: '', date: '', heure: '', jours: '', heures: '', minutes: '', secondes: '', source: '', motif: '' };
      if (mode === 'saisir' && ligne.etat === 'confirmee') {
        var champs = jtChampsParis(Date.parse(ligne.arriveeLe || ''));
        var sec = Number(ligne.tempsCourseSec) || 0;
        val = { bateau: ligne.bateau || '', date: champs.date, heure: champs.heure,
          jours: String(Math.floor(sec / 86400)), heures: String(Math.floor((sec % 86400) / 3600)), minutes: String(Math.floor((sec % 3600) / 60)), secondes: String(sec % 60),
          source: ligne.source || '', motif: '' };
      }
      this._jrRes = null;
      this._jr = { mode: mode, classe: classe, etape: 'saisie', v: val, erreurs: {}, version: Number(s.version) || 0, envoi: false, erreur: '',
                   retour: '[data-jr-ouvrir="' + mode + '"][data-jr-classe="' + classe.replace(/"/g, '') + '"]' };
      this._render();
      var premier = this.querySelector('[data-jr-form] input');
      if (premier) premier.focus();
    }

    

    _jrRelire() {
      var f = this._jr;
      var v = f.v;
      var e = {};
      var corrige = (((((this._payload || {}).justeTemps || {}).saisie || {}).classes || []).filter(function (x) { return x.classe === f.classe; })[0] || {}).etat;
      var correction = corrige && corrige !== 'attente';
      if (f.mode === 'saisir') {
        if (String(v.bateau || '').trim().length < 2) e.bateau = 'Le nom du bateau, deux caractères au moins.';
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v.date || ''))) e.date = 'La date d’arrivée.';
        if (!/^\d{2}:\d{2}(:\d{2})?$/.test(String(v.heure || ''))) e.heure = 'L’heure d’arrivée, à la seconde (heure de Paris).';
        var t = jtInstantParis(v.date, v.heure);
        if (!e.date && !e.heure && !isFinite(t)) e.heure = 'Cette heure n’existe pas.';
        else if (!e.date && !e.heure && t > Date.now() + 10 * 60000) e.date = 'Cette arrivée est dans le futur.';
        if (jtTempsSaisi(v) == null) e.temps = 'Entre 2 et 60 jours ; heures de 0 à 23, minutes et secondes de 0 à 59, en nombres entiers.';
        if (correction && String(v.motif || '').trim().length < 5) e.motif = 'Le motif de la correction, cinq caractères au moins.';
      } else if (String(v.motif || '').trim().length < 5) {
        e.motif = 'Le motif, cinq caractères au moins.';
      }
      f.erreurs = e;
      f.erreur = '';
      var cles = Object.keys(e);
      f.etape = cles.length ? 'saisie' : 'relecture';
      this._render();
      var cible = cles.length ? this.querySelector('[data-jr-champ="' + (cles[0] === 'temps' ? 'jours' : cles[0]) + '"]') : this.querySelector('[data-jr-confirmer]');
      if (cible) cible.focus();
    }

    _jrEnvoyer() {
      var f = this._jr;
      if (!f || f.envoi) return;
      var v = f.v;
      var d = { action: f.mode, version: f.version, classe: f.classe, motif: String(v.motif || '').trim() };
      if (f.mode === 'saisir') {
        d.bateau = String(v.bateau || '').trim();
        d.arrivee = { date: String(v.date || ''), heure: String(v.heure || '') };
        d.tempsCourse = { jours: Number(v.jours), heures: Number(v.heures), minutes: Number(v.minutes), secondes: Number(v.secondes || 0) };
        d.source = String(v.source || '').trim();
      }
      f.envoi = true;
      f.erreur = '';
      this._render();
      this._emit('rc-jt-resultat', d);
    }

    _jrResEnvoyer() {
      var f = this._jrRes;
      if (!f || f.envoi) return;
      var note = String(f.note || '').trim(), motif = String(f.motif || '').trim();
      var manque = f.action === 'devalider' && motif.length < 5 ? 'Le motif, cinq caractères au moins.'
        : f.action === 'tirage' && !f.email ? 'Choisir la personne tirée au sort.'
        : f.action === 'ecarter' && !motif ? 'Choisir le motif.'
        : f.action !== 'valider' && f.action !== 'devalider' && note.length < 5 ? 'La note, cinq caractères au moins.' : '';
      if (manque) { f.erreur = manque; this._render(); return; }
      var d = { action: f.action, version: f.version };
      if (f.email) d.email = f.email;
      if (motif) d.motif = motif;
      if (note) d.note = note;
      f.envoi = true;
      f.erreur = '';
      this._render();
      this._emit('rc-jt-resultat', d);
    }

    _jrWire() {
      var self = this;
      this.querySelectorAll('[data-jr-ouvrir]').forEach(function (b) {
        b.addEventListener('click', function () { if (!b.disabled) self._jrOuvrir(b.getAttribute('data-jr-ouvrir'), b.getAttribute('data-jr-classe')); });
      });
      var form = this.querySelector('[data-jr-form]');
      if (form && this._jr) {
        form.addEventListener('submit', function (e) { e.preventDefault(); self._jrRelire(); });
        form.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !self._jr.envoi) { e.preventDefault(); var retour = self._jr.retour; self._jr = null; self._render(); var b = retour && self.querySelector(retour); if (b) b.focus(); } });
        form.querySelectorAll('[data-jr-champ]').forEach(function (i) {
          i.addEventListener('input', function () { self._jr.v[i.getAttribute('data-jr-champ')] = i.value; });
        });
        form.querySelectorAll('[data-jr-annuler]').forEach(function (b) {
          b.addEventListener('click', function () { var retour = self._jr.retour; self._jr = null; self._render(); var x = retour && self.querySelector(retour); if (x) x.focus(); });
        });
        var modifier = form.querySelector('[data-jr-modifier]');
        if (modifier) modifier.addEventListener('click', function () { self._jr.etape = 'saisie'; self._render(); var i = self.querySelector('[data-jr-form] input'); if (i) i.focus(); });
        var confirmer = form.querySelector('[data-jr-confirmer]');
        if (confirmer) confirmer.addEventListener('click', function () { self._jrEnvoyer(); });
      }
      this.querySelectorAll('[data-jr-res]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          var s = ((self._payload || {}).justeTemps || {}).saisie || {};
          self._jr = null;
          self._jrRes = { action: b.getAttribute('data-jr-res'), email: b.getAttribute('data-jr-email') || '', nom: b.getAttribute('data-jr-nom') || '',
                          motif: '', note: '', envoi: false, erreur: '', version: Number(s.version) || 0 };
          if (self._jrRes.action === 'tirage') self._jrRes.email = '';
          self._render();
          var zone = self.querySelector('[data-jr-res-form]');
          var premier = zone && zone.querySelector('input, select, button');
          if (zone) zone.scrollIntoView({ block: 'nearest' });
          if (premier) premier.focus();
        });
      });
      var zone = this.querySelector('[data-jr-res-form]');
      if (zone && this._jrRes) {
        zone.querySelectorAll('[data-jr-res-champ]').forEach(function (i) {
          var garder = function () { if (i.type !== 'radio' || i.checked) self._jrRes[i.getAttribute('data-jr-res-champ')] = i.value; };
          i.addEventListener('input', garder);
          i.addEventListener('change', garder);
        });
        zone.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && !self._jrRes.envoi) { e.preventDefault(); self._jrRes = null; self._render(); }
          else if (e.key === 'Enter' && e.target && e.target.tagName === 'INPUT' && e.target.type === 'text') { e.preventDefault(); self._jrResEnvoyer(); }
        });
        var ok = zone.querySelector('[data-jr-res-confirmer]');
        if (ok) ok.addEventListener('click', function () { self._jrResEnvoyer(); });
        var non = zone.querySelector('[data-jr-res-annuler]');
        if (non) non.addEventListener('click', function () { self._jrRes = null; self._render(); });
      }
      var journal = this.querySelector('[data-jr-journal]');
      if (journal) journal.addEventListener('toggle', function () { self._jrJournalOuvert = journal.open; });
      var exp = this.querySelector('[data-jr-export]');
      if (exp) exp.addEventListener('click', function () { self._jrExport(); });
    }

    



    _jrExport() {
      var v = (this._payload || {}).justeTemps || {};
      var r = v.resultat || {};
      var cls = (v.jeu || {}).classes || [];
      var val = r.validation;
      var statut = val && !val.perimee ? 'validé le ' + jtDateCourte(Date.parse(val.le || '')) + ' par ' + ((val.par && (val.par.nom || val.par.email)) || 'inconnu')
        : r.etat === 'complet' ? 'non validé' : 'provisoire';
      var pct = function (x) { return x == null || !isFinite(x) ? '' : (x * 100).toFixed(4).replace('.', ','); };
      var rows = [['Résultat', 'Rang', 'Nom', 'E-mail', 'Score (%)'].concat(cls.map(function (cl) { return 'Écart ' + cl + ' (%)'; }), ['Dernière modification', 'Égalité', 'Écarté (motif)', 'Note'])];
      var g = r.gagnant;
      (r.classement || []).forEach(function (x) {
        rows.push([statut, x.rang, x.nom || '', x.email || '', pct(x.score)].concat(cls.map(function (cl, i) { return pct((x.ecarts || [])[i]); }),
          [jtDateCourte(x.dernier), (g && g.email === x.email ? 'gagnant' : '') + (x.egalite === 'tirage' ? (g && g.email === x.email ? ', ' : '') + 'ex aequo à tirer au sort' : x.egalite === 'score' ? (g && g.email === x.email ? ', ' : '') + 'ex aequo au score' : ''), '', '']));
      });
      (r.ecartes || []).forEach(function (x) {
        rows.push([statut, '', x.nom || '', x.email || '', ''].concat(cls.map(function () { return ''; }), ['', '', 'article ' + (x.motif || ''), x.note || '']));
      });
      csvDownload('rdr-juste-temps-resultat-' + stamp() + '.csv', rows);
    }

    














    _photoMethodeHtml() {
      return '<div class="rdrc-methode">' +
        '<p class="rdrc-methode-t">Comment relire</p>' +
        '<ol class="rdrc-methode-l">' +
          '<li><b>Valider</b> met la photo en ligne sous le nom indiqué, celui du mur des fans (« Fan anonyme » si le membre l\'a demandé). '
          + 'Elle paraît sur le mur dans les cinq minutes, et son auteur est prévenu dans son Espace.</li>' +
          '<li><b>Refuser</b> demande un motif, que le membre lit dans son Espace. Il peut proposer une autre photo une fois ; au second refus, c\'est fini.</li>' +
          '<li><b>Ressemble à</b> signale une photo presque identique déjà déposée par un autre compte. C\'est un indice pour l\'œil, rien n\'est automatique.</li>' +
          '<li><b>Retirer</b>, dans « En ligne », enlève une photo du mur dans les cinq minutes. Ses étoiles tombent au décompte de la nuit, et ses électeurs peuvent revoter.</li>' +
        '</ol>' +
        '<p class="rdrc-methode-n">Les comptes de l\'équipe participent comme les autres, mais ne gagnent rien. « Essai » marque la photo d\'un compte d\'aperçu, que le mur public ne montre jamais.</p>' +
      '</div>';
    }

    _photoMotifs(p) {
      var st = p.photo && p.photo.stats;
      var a = p.photo && p.photo.attente;
      var l = (st && Array.isArray(st.motifsRefus) && st.motifsRefus) || (a && !Array.isArray(a) && Array.isArray(a.motifsRefus) && a.motifsRefus) || [];
      l = l.map(function (x) { return String(x || '').trim(); }).filter(Boolean);
      return l.length ? l : PHOTO_MOTIFS_DEFAUT;
    }

    _photoTags(x, enLigne) {
      return '<span class="rdrc-ph-tags">' +
        (x.equipe ? '<span class="rdrc-ph-tag" title="Compte de l\'équipe : il participe, mais ne gagne rien">Équipe</span>' : '') +
        (x.essai ? '<span class="rdrc-ph-tag rdrc-ph-tag--essai" title="Photo d\'un compte d\'aperçu : le mur public ne la montre jamais">Essai</span>' : '') +
        (!enLigne && Number(x.refus) > 0 ? '<span class="rdrc-ph-tag rdrc-ph-tag--redepot" title="Une première photo a déjà été refusée : un nouveau refus sera le dernier">Redépôt après un refus</span>' : '') +
      '</span>';
    }

    


    _photoMotifsHtml(p, id, retrait) {
      var choisi = this._photoMotif || '';
      var motifs = this._photoMotifs(p);
      var radios = motifs.map(function (m, i) {
        return '<label class="rdrc-ph-motif"><input type="radio" name="rdrc-motif-' + esc(id) + '" value="' + esc(m) + '" data-photo-motif' +
          (m === choisi ? ' checked' : '') + (i === 0 ? ' data-photo-premier' : '') + '><span>' + esc(m) + '</span></label>';
      }).join('');
      var autre = retrait
        ? '<label class="rdrc-ph-motif"><input type="radio" name="rdrc-motif-' + esc(id) + '" value="" data-photo-motif data-photo-autre' + (choisi === '\u0000autre' ? ' checked' : '') + '><span>Autre motif</span></label>' +
          '<input class="rdrc-ph-autre" type="text" maxlength="200" data-photo-autre-texte placeholder="Le motif, en une phrase" aria-label="Autre motif du retrait"' + (choisi === '\u0000autre' ? '' : ' hidden') + '>'
        : '';
      var pret = !!choisi && choisi !== '\u0000autre';
      return '<fieldset class="rdrc-ph-form"><legend>' + (retrait ? 'Motif du retrait' : 'Motif montré au membre') + '</legend>' + radios + autre +
        '<div class="rdrc-ph-acts">' +
          '<button class="rdrc-btn rdrc-go-no" type="button" ' + (retrait ? 'data-photo-confirmer-retrait' : 'data-photo-confirmer-refus') + '="' + esc(id) + '"' + (pret ? '' : ' disabled') + '>' +
            (retrait ? 'Confirmer le retrait' : 'Confirmer le refus') + '</button>' +
          '<button class="rdrc-btn" type="button" data-photo-annuler>Annuler</button>' +
        '</div>' +
        (retrait ? '' : '<p class="rdrc-ph-note">' + (this._photoMotifs(p) === PHOTO_MOTIFS_DEFAUT ? 'Les motifs par défaut du concours, tant que les réglages n\'en donnent pas d\'autres.' : 'Les motifs viennent des réglages du concours, au CMS.') + '</p>') +
      '</fieldset>';
    }

    _photoAttenteHtml(p, liste) {
      var self = this;
      if (!liste.length) {
        return '<div class="rdrc-state"><b>Rien à relire</b>Les photos déposées par les membres arriveront ici, la plus ancienne en premier.</div>';
      }
      return '<div class="rdrc-ph-l">' + liste.map(function (x) {
        var id = String(x.memberId || '');
        var busy = !!self._busy[id];
        var nom = x.auteurPropose || x.auteur || '';
        var grande = photoImg(x.img, 1600, 1600, 'fit');
        var img = photoImg(x.img, 1100, 900, 'fit');
        var quand = x.deposeLe ? since(x.deposeLe) + ' · ' + jtDateCourte(Date.parse(x.deposeLe)) : '';
        var proches = Array.isArray(x.ressembleA) ? x.ressembleA : [];
        var alerte = proches.length ? '<div class="rdrc-ph-alerte">' + IC.alerte + '<span>Ressemble à ' + proches.map(function (r) {
            var d = Number(r.distance);
            return (r.auteur ? 'la photo de <b>' + esc(r.auteur) + '</b>' : 'la photo d\'un autre membre') + ' <span title="Écart des empreintes, sur 64 : 0 pour deux photos identiques">(' +
              (isFinite(d) && d <= 4 ? 'très proche' : 'proche') + ')</span>';
          }).join(', ') + '. À comparer avant de valider.</span></div>' : '';
        var refus = self._photoRefus === id;
        var acts = refus ? self._photoMotifsHtml(p, id, false)
          : '<div class="rdrc-ph-acts">' +
              '<button class="rdrc-btn rdrc-ok" type="button" data-photo-valider="' + esc(id) + '"' + (busy ? ' disabled' : '') + '>Valider</button>' +
              '<button class="rdrc-btn rdrc-no" type="button" data-photo-refuser="' + esc(id) + '"' + (busy ? ' disabled' : '') + '>Refuser</button>' +
            '</div>';
        return '<article class="rdrc-ph" data-photo="' + esc(id) + '">' +
          '<div class="rdrc-ph-img">' + (img ? '<a href="' + esc(grande) + '" target="_blank" rel="noopener" title="Voir en grand dans un nouvel onglet"><img src="' + esc(img) + '" alt="' + esc('Photo proposée par ' + (nom || 'un membre')) + '" loading="lazy" decoding="async"></a>' : '') + '</div>' +
          '<div class="rdrc-ph-info">' +
            '<p class="rdrc-ph-qui">' + esc(nom || 'Nom introuvable') + '<small>nom affiché sur le mur s\'il est validé</small></p>' +
            self._photoTags(x) +
            (quand ? '<p class="rdrc-ph-meta">Déposée ' + esc(quand) + '</p>' : '') +
            (x.legende ? '<p class="rdrc-ph-leg">« ' + esc(x.legende) + ' »</p>' : '<p class="rdrc-ph-leg is-vide">Sans légende</p>') +
            alerte + acts +
          '</div>' +
        '</article>';
      }).join('') + '</div>';
    }

    _photoEnLigneHtml(p, en, stats) {
      var self = this;
      var liste = photoListe(en);
      var tete = Array.isArray(stats && stats.enTete) ? stats.enTete : [];
      var nuit = stats && stats.calculeLe ? 'chiffres de la nuit du ' + jtDateCourte(Date.parse(stats.calculeLe)) : 'pas encore de décompte de nuit';
      var carteTete = card('En tête des étoiles', nuit,
        tete.length ? '<ol class="rdrc-ph-tete">' + tete.map(function (t) {
          return '<li><span>' + esc(t.rang) + '</span><b>' + esc(t.auteur || '?') + '</b><em>★ ' + nfmt(t.etoiles) + ' · ♥ ' + nfmt(t.coeurs) + '</em></li>';
        }).join('') + '</ol><p class="rdrc-help" style="margin:10px 0 0">Sans les comptes de l\'équipe. À égalité d\'étoiles, le rang est partagé.</p>'
          : '<div class="rdrc-state">Aucune étoile comptée pour l\'instant.</div>', true, IC.badge);
      var retrait = '';
      var cible = this._photoRetrait ? liste.filter(function (x) { return String(x.memberId) === self._photoRetrait; })[0] : null;
      if (cible) {
        retrait = '<div class="rdrc-ph-retrait">' + (photoImg(cible.img, 400, 300, 'fill') ? '<img src="' + esc(photoImg(cible.img, 400, 300, 'fill')) + '" alt="">' : '<span></span>') +
          '<div><h3>Retirer la photo de ' + esc(cible.auteur || 'ce membre') + ' du mur</h3>' + this._photoMotifsHtml(p, String(cible.memberId), true) + '</div></div>';
      }
      var grille = liste.length ? '<div class="rdrc-ph-g">' + liste.map(function (x) {
        var id = String(x.memberId || '');
        var busy = !!self._busy[id];
        var img = photoImg(x.img, 400, 300, 'fill');
        return '<div class="rdrc-ph-v" data-photo="' + esc(id) + '">' + (img ? '<img src="' + esc(img) + '" alt="' + esc('Photo de ' + (x.auteur || 'un membre')) + '" loading="lazy" decoding="async">' : '') +
          '<div class="rdrc-ph-v-c"><b>' + esc(x.auteur || 'Fan anonyme') + '</b>' + (x.legende ? '<i>« ' + esc(x.legende) + ' »</i>' : '') +
          '<span class="rdrc-ph-v-n"><span>♥ ' + nfmt(x.coeurs) + '</span><span>★ ' + nfmt(x.etoiles) + '</span></span>' + self._photoTags(x, true) +
          (x.modereLe ? '<span class="rdrc-ph-meta">validée ' + esc(since(x.modereLe)) + '</span>' : '') +
          '<button class="rdrc-btn rdrc-no" type="button" data-photo-retirer="' + esc(id) + '"' + (busy || self._photoRetrait === id ? ' disabled' : '') + '>Retirer</button></div></div>';
      }).join('') + '</div>' : '<div class="rdrc-state"><b>Aucune photo en ligne</b>Les photos validées apparaîtront ici.</div>';
      var page = Number(en && en.page) || 1, pages = Number(en && en.pages) || 1;
      var nav = pages > 1 ? '<div class="rdrc-ph-pages">' +
        '<button class="rdrc-btn" type="button" data-photo-page="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + '>Précédentes</button>' +
        '<span>Page ' + page + ' sur ' + pages + '</span>' +
        '<button class="rdrc-btn" type="button" data-photo-page="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + '>Suivantes</button></div>' : '';
      return '<div class="rdrc-grid" style="margin-bottom:14px">' + carteTete + '</div>' +
        '<p class="rdrc-help"><b>' + nfmt((en && en.total) || liste.length) + ' photos sur le mur</b>, les plus récemment validées d\'abord. Les cœurs et les étoiles sont ceux du dernier décompte de nuit.</p>' +
        retrait + grille + nav;
    }

    _photoHtml(p) {
      p = p || {};
      var corps;
      if (p.photoError) corps = '<p class="rdrc-err" style="margin-bottom:16px">' + esc(p.photoError) + '</p>';
      else if (!p.photo) corps = '<div class="rdrc-state">' + (p.loading ? 'Lecture du concours…' : 'Aucune donnée pour l\'instant.') + '</div>';
      else {
        var d = p.photo;
        var attente = photoListe(d.attente);
        var st = d.stats || {};
        var nAttente = isFinite(Number(st.enAttente)) && st.enAttente !== undefined ? Number(st.enAttente) : attente.length;
        var kpis = '<div class="rdrc-kpis">' +
          kpi('À relire', nfmt(nAttente), '', nAttente ? 'la plus ancienne en premier' : 'rien en attente', 'lead') +
          kpi('En ligne', nfmt(st.validees), '', 'sur le mur') +
          kpi('Refusées', nfmt(st.refusees), '', nfmt(st.retirees) + ' retirée' + (Number(st.retirees) > 1 ? 's' : '') + ' après coup') +
          kpi('Déposants', nfmt(st.deposants), '', 'membres qui ont déposé' + (Number(st.essais) ? ', dont ' + nfmt(st.essais) + ' essai' + (Number(st.essais) > 1 ? 's' : '') : '')) +
          kpi('Votants', nfmt(st.votants), '', 'une étoile posée') +
        '</div>';
        var vue = this._photoVue === 'enligne' ? 'enligne' : 'attente';
        var nEnLigne = (d.enLigne && d.enLigne.total) || st.validees || 0;
        var sous = '<div class="rdrc-sub" role="tablist" aria-label="Vues du Challenge photo">' +
          '<button class="rdrc-subtab" type="button" role="tab" data-photo-vue="attente" aria-selected="' + (vue === 'attente') + '">À relire<span class="rdrc-subn">' + nfmt(attente.length) + '</span></button>' +
          '<button class="rdrc-subtab" type="button" role="tab" data-photo-vue="enligne" aria-selected="' + (vue === 'enligne') + '">En ligne<span class="rdrc-subn">' + nfmt(nEnLigne) + '</span></button>' +
        '</div>';
        corps = kpis + sous + (vue === 'enligne' ? this._photoEnLigneHtml(p, d.enLigne, st) : this._photoAttenteHtml(p, attente));
      }
      return corps + this._photoMethodeHtml();
    }

    _instaHtml(p) {
      if (p.error) return '<p class="rdrc-err">' + esc(p.error) + '</p>';
      var sub = this._instaView === 'ok' ? 'ok' : 'todo';
      var claims = Array.isArray(p.claims) ? p.claims : null;
      var approved = Array.isArray(p.approved) ? p.approved : null;

      var switcher = '<div class="rdrc-sub" role="tablist" aria-label="Vues Instagram">' +
        '<button class="rdrc-subtab" type="button" role="tab" data-insta-view="todo" aria-selected="' + (sub === 'todo') + '">' +
          'À vérifier' + (claims ? '<span class="rdrc-subn">' + claims.length + '</span>' : '') + '</button>' +
        '<button class="rdrc-subtab" type="button" role="tab" data-insta-view="ok" aria-selected="' + (sub === 'ok') + '">' +
          'Déjà validés' + (approved ? '<span class="rdrc-subn">' + approved.length + '</span>' : '') + '</button>' +
        '</div>';

      var body;
      if (sub === 'ok') {
        if (!approved) body = '<div class="rdrc-state">Chargement de la liste…</div>';
        else if (!approved.length) body = '<div class="rdrc-state"><b>Aucun compte validé</b>Les pseudos validés apparaîtront ici.</div>';
        else body = '<p class="rdrc-help">Retirer une validation fait repartir le badge Instagram du membre à la ' +
              'prochaine passe nocturne. Il repasse en « à corriger » dans son espace et peut renvoyer un pseudo.</p>' +
            '<ul class="rdrc-list">' + approved.map(function (c) { return this._rowHtml(c, true); }, this).join('') + '</ul>';
      } else {
        if (!claims) body = '<div class="rdrc-state">Chargement de la file…</div>';
        else if (!claims.length) body = '<div class="rdrc-state"><b>Rien à vérifier</b>Aucun pseudo en attente.</div>';
        else body = this._retardHtml(claims) + this._methodeHtml() +
            '<ul class="rdrc-list">' + claims.map(function (c) { return this._rowHtml(c, false); }, this).join('') + '</ul>';
      }
      return switcher + body;
    }

     
     
     
     
    _canExport(p) {
      



      if (this._view === 'photo') return false;
      if (this._view === 'mobilite') {
        var mob = p.mobilite;
        return !!(mob && this._mobJour !== 'final' && mob.lots && (mob.lots.places || []).some(function (x) { return x.titulaire; }));
      }
      if (this._view === 'justetemps') return !!(p.justeTemps && (p.justeTemps.participants || []).length);
      if (this._view === 'insta') return !!(p.claims || p.approved);
      if (this._view === 'village') return !!(p.audience && p.audience.village && p.audience.village.repondu);
      if (this._view === 'contenu') return !!(p.contenu && (p.contenu.jours || []).length);
      if (this._view === 'trafic') return traficPret(traficRecule(p.trafic));
      if (this._view === 'profils') {
        var dd = (p.audience || {}).demographie;
        return !!(dd && (dd.agesBase || dd.geoBase || dd.civilitesBase || dd.voileBase));
      }
      return !!(p.audience && p.audience.kpi && p.audience.kpi.total);
    }

    _exportCsv() {
      var p = this._payload || {};
      if (!this._canExport(p)) return;

      



      if (this._view === 'mobilite') {
        var mob = p.mobilite;
        var fiche = {};
        (mob.participations || []).forEach(function (x) { fiche[x.id] = x; });
        var rm = [['Jour', 'Lot', 'Statut', 'Identifiant', 'Prénom', 'Nom', 'E-mail', 'Téléphone', 'Contact', 'Tirage']];
        var ligneDe = function (x, id, statut, tirage) {
          var f = fiche[id] || {};
          rm.push([mob.jour, x.lot, statut, id, f.prenom || '', f.nom || '', f.email || '', f.telephone || '', f.contactGagnant || '', tirage || f.tirageId || '']);
        };
        (mob.lots.places || []).forEach(function (x) {
          if (!x.titulaire) return;
          ligneDe(x, x.titulaire.gagnantId, x.statut === 'a-retirer' ? 'gagnant injoignable' : 'gagnant', x.titulaire.operation);
          (x.anciens || []).forEach(function (a) { ligneDe(x, a.gagnantId, 'remplacé (injoignable)', ''); });
        });
        csvDownload('rdr-mobilite-gagnants-' + mob.jour + '-' + stamp() + '.csv', rm);
        return;
      }

      if (this._view === 'insta') {
        var ok = this._instaView === 'ok';
        var src = (ok ? p.approved : p.claims) || [];
        var rows = [['Pseudo Instagram', 'Demande du', 'Envois', 'Statut']];
        src.forEach(function (c) {
          rows.push(['@' + (c.pseudo || ''), c.claimedAt ? c.claimedAt.slice(0, 10) : '',
                     Number(c.attempts) || 0, ok ? 'validé' : 'en attente']);
        });
        csvDownload('rdr-instagram-' + (ok ? 'valides' : 'a-verifier') + '-' + stamp() + '.csv', rows);
        return;
      }

      



      if (this._view === 'justetemps') {
        var jt = p.justeTemps || {};
        var cls = (jt.jeu || {}).classes || [];
        var avecRang = !!((jt.resultat || {}).classement || []).length;
        var dateCsv = function (t) {
          var o = t == null ? null : jtParties(t, { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
          return o ? o.year + '-' + o.month + '-' + o.day + ' ' + o.hour + ':' + o.minute : '';
        };
        var en = ['Nom', 'Adresse de connexion', 'Statut', 'Premier dépôt', 'Dernière modification', 'Modifié', 'Six classes']
          .concat(cls, cls.map(function (cl) { return cl + ' (secondes)'; }), avecRang ? ['Rang', 'Score (%)'] : []);
        var rj = [en];
        (jt.participants || []).forEach(function (x) {
          var t = x.temps || [];
          rj.push([x.nom || '', x.email || '', x.introuvable ? 'fiche introuvable' : x.equipe ? 'équipe' : 'joueur',
            dateCsv(x.premier), dateCsv(x.dernier), x.modifie ? 'oui' : 'non', x.complet ? 'oui' : 'non']
            .concat(cls.map(function (cl, i) { return t[i] == null ? '' : jtDuree(t[i]); }),
                    cls.map(function (cl, i) { return t[i] == null ? '' : t[i]; }),
                    avecRang ? [x.rang || '', x.score != null ? (x.score * 100).toFixed(4).replace('.', ',') : ''] : []));
        });
        csvDownload('rdr-juste-temps-participants-' + stamp() + '.csv', rj);
        return;
      }

       
      if (this._view === 'trafic') {
        var hoteTr = this.querySelector('[data-tr-hote]'), btnTr = hoteTr && hoteTr.shadowRoot && hoteTr.shadowRoot.getElementById('exportCsv');
        if (btnTr) btnTr.click();
        return;
      }

       
      if (this._view === 'contenu') {
        var ct = p.contenu || {};
        var rc = [['Jour', 'Sessions', 'Visiteurs', 'Pages vues', 'Sessions membres', 'Sessions non membres']];
        (ct.jours || []).forEach(function (j) {
          rc.push([j.jour, j.sessions, j.visiteurs, j.vues, j.sessMembres, j.sessVisiteurs]);
        });
        rc.push([]);
        rc.push(['Provenance', 'Sessions', 'Part', '']);
        (ct.provenance || []).forEach(function (x) {
          rc.push([CANAL_LABELS[x.label] || x.label, x.count, pct(x.count, (ct.totaux || {}).sessions) + ' %', '']);
        });
        rc.push([]);
        rc.push(['Appareil', 'Sessions', 'Part', '']);
        (ct.appareils || []).forEach(function (x) {
          rc.push([APPAREIL_LABELS[x.label] || x.label, x.count, pct(x.count, (ct.totaux || {}).sessions) + ' %', '']);
        });
        rc.push([]);
         
        rc.push(['Article', 'Vues', 'Lecture (s)', 'Lecteurs']);
        (ct.articles || []).forEach(function (a) { rc.push([a.titre, a.vues, a.lecture, a.lecteurs || '']); });
        rc.push([]);
        rc.push(['Pays', 'Sessions', '', '']);
        (ct.pays || []).forEach(function (x) { rc.push([x.pays, x.sessions, '', '']); });
        csvDownload('rdr-audience-site-' + stamp() + '.csv', rc);
        return;
      }

       
       
       
      if (this._view === 'profils') {
        var dm = ((p.audience || {}).demographie) || {};
        var tot = ((p.audience || {}).kpi || {}).total || 0;
        var rp = [['Bloc', 'Modalité', 'Membres', 'Part des répondants']];
        var bloc = function (titre, serie, baseN) {
          rp.push([]);
          rp.push([titre, 'base : ' + (baseN || 0) + ' répondants',
                   tot ? pct(baseN || 0, tot) + ' % de la base' : '', '']);
          (serie || []).forEach(function (x) { rp.push([titre, x.label, x.count, pct(x.count, baseN) + ' %']); });
        };
        bloc('Âge', dm.ages, dm.agesBase);
        bloc('Civilité déclarée', dm.civilites, dm.civilitesBase);
        bloc('Région', dm.regions, dm.geoBase);
        bloc('Département', dm.departements, dm.geoBase);
        bloc('Lien avec la voile', dm.voile, dm.voileBase);
        bloc('Habitude de suivi des courses', dm.courses, dm.coursesBase);
        bloc('Canal de découverte', dm.canaux, dm.canauxBase);
        bloc('Pays de résidence', dm.pays, dm.paysBase);
        rp.push([]);
        rp.push(['Lecture', 'Une seule réponse par personne sur chaque question : les lignes se somment à la base', '', '']);
        rp.push(['Méthode', 'Tranches larges rangées à l\'enregistrement du profil, jamais de valeur exacte', '', '']);
        rp.push(['Anonymat', 'Toute modalité de moins de ' + (dm.seuil || 5) + ' personnes est fondue dans « Autres »', '', '']);
        csvDownload('rdr-profils-audience-' + stamp() + '.csv', rp);
        return;
      }

       
       
      if (this._view === 'village') {
        var vl = ((p.audience || {}).village) || {};
        var mb = vl.mobilite || { doux: 0, voiture: 0, autre: 0, total: 0 };
        var rv = [['Indicateur', 'Valeur', 'Détail']];
        var pv = function (l, v, d) { rv.push([l, v, d || '']); };
        pv('Réponses au questionnaire', vl.repondu, '');
        pv('Comptent venir', (vl.attendus || {}).oui || 0, pct((vl.attendus || {}).oui || 0, vl.repondu) + ' %');
        pv('Encore indécis', (vl.attendus || {}).peutetre || 0, pct((vl.attendus || {}).peutetre || 0, vl.repondu) + ' %');
        pv('Trajets annoncés', mb.total, '');
        pv('Mobilité douce', mb.doux, pct(mb.doux, mb.total) + ' %');
        pv('Voiture', mb.voiture, pct(mb.voiture, mb.total) + ' %');
        pv('Autre mode', mb.autre, pct(mb.autre, mb.total) + ' %');
        pv('Argumentaire mobilité ouvert', vl.lectures || 0, '');
        pv('Ont changé de mode après lecture', vl.convaincus || 0, pct(vl.convaincus || 0, vl.lectures || 0) + ' % des lecteurs');

        rv.push([]);
        rv.push(['Venue déclarée', 'Membres', 'Part']);
        (vl.venues || []).forEach(function (v) { rv.push([v.label, v.count, pct(v.count, vl.repondu) + ' %']); });

        rv.push([]);
        rv.push(['Mode de transport', 'Membres', 'Part']);
        (vl.transports || []).forEach(function (t) { rv.push([t.label, t.count, pct(t.count, mb.total) + ' %']); });

        rv.push([]);
        rv.push(['Trajectoire : depuis', 'vers', 'Membres']);
        (vl.bascules || []).forEach(function (b) { rv.push([b.de, b.vers, b.count]); });

        csvDownload('rdr-village-rse-' + stamp() + '.csv', rv);
        return;
      }

      var a = p.audience || {};
      var k = a.kpi || {};
      var rows2 = [['Indicateur', 'Valeur', 'Détail']];
      var push = function (l, v, d) { rows2.push([l, v, d || '']); };
      

      push('Membres inscrits', k.inscrits || '', k.inscrits ? '' : 'comptage indisponible');
      if (k.lignesStats || !a.tronque) push('Membres actifs (au moins une action)', k.lignesStats || k.total, k.inscrits ? pct(k.lignesStats || k.total, k.inscrits) + ' % des inscrits' : '');
      push('Avec au moins une action', k.actifs, pct(k.actifs, k.total) + ' % des actifs');
      push('Profils complets', k.profilsComplets, pct(k.profilsComplets, k.total) + ' %');
      push('Instagram validés', k.instaApproved, pct(k.instaApproved, k.total) + ' %');
      push('Instagram en attente', k.instaPending, '');
      push('Badges par membre', (k.badgesMoyen || 0).toFixed(2), 'sur ' + (k.badgeTotal || 18));
      push('Articles lus par membre', (k.articlesMoyen || 0).toFixed(2), '');
      push('Skippers suivis par membre', (k.skippersMoyen || 0).toFixed(2), '');
      push('Jours de connexion par membre', (k.joursMoyen || 0).toFixed(2), '');

      rows2.push([]);
      rows2.push(['Badge', 'Membres', 'Part']);
      (a.badges || []).forEach(function (b) { rows2.push([b.label, b.count, pct(b.count, k.total) + ' %']); });

      rows2.push([]);
      rows2.push(['Classe préférée', 'Membres', 'Part']);
      (a.classes || []).forEach(function (c) { rows2.push([c.nom, c.count, pct(c.count, k.total) + ' %']); });

      rows2.push([]);
      rows2.push(['Nombre de badges', 'Membres']);
      (a.distribution || []).forEach(function (v, i) { rows2.push([i, v]); });

      rows2.push([]);
      rows2.push(['Semaine du', 'Inscriptions']);
      (a.inscriptions || []).forEach(function (w) { rows2.push([w.week, w.value]); });

      var eng = a.engagement || {};
      [['Articles lus', eng.articles], ['Skippers suivis', eng.skippers], ['Jours de connexion', eng.jours]]
        .forEach(function (pair) {
          rows2.push([]);
          rows2.push([pair[0], 'Membres', 'Part']);
          (pair[1] || []).forEach(function (b) { rows2.push([b.label, b.count, pct(b.count, k.total) + ' %']); });
        });

       
       
      csvDownload('rdr-audience-' + stamp() + '.csv', rows2);
    }

    







    




    _vainqueursHtml(p) {
      if (p.vainqueursError) return '<p class="rdrc-err">' + esc(p.vainqueursError) + '</p>';
      var v = p.vainqueurs;
      if (!v) return '<div class="rdrc-state">' + (p.loading ? 'Lecture du classement…' : 'Aucune donnée pour l\'instant.') + '</div>';
      var date = function (iso) {
        var d = new Date(iso);
        if (!iso || isNaN(d.getTime())) return '';
        try { return new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(d).replace(':', ' h '); }
        catch (e) { return d.toISOString().slice(0, 16); }
      };
      var duree = function (ms) {
        if (typeof ms !== 'number' || !(ms > 0)) return '';
        var t = Math.round(ms / 1000), j = Math.floor(t / 86400), h = Math.floor(t % 86400 / 3600), m = Math.floor(t % 3600 / 60), sec = t % 60;
         
        return ((j ? j + ' j ' : '') + h + ' h ' + (m < 10 ? '0' : '') + m + ' min ' + (sec < 10 ? '0' : '') + sec + ' s').replace(/ /g, ' ');
      };
      var arrivee = function (x) { return x.arrivee ? 'arrivé ' + date(x.arrivee) + (x.temps ? ', en ' + duree(x.temps) : '') : 'pas encore arrivé au classement'; };
      var qui = function (x) { return '<b>' + esc(x.nom) + '</b>' + (x.bateau ? ' <span class="rdrc-vq-bat">' + esc(x.bateau) + (x.classe ? ' · ' + esc(x.classe) : '') + '</span>' : ''); };
      var intro = '<p class="rdrc-note rdrc-vq-intro"><b>Le site n\'annonce aucun vainqueur sans votre validation.</b> Le classement propose le premier arrivé ; validez une fois la décision officielle de la direction de course connue (pénalités, réclamations). Le vainqueur validé s\'affiche sur sa fiche (pastille, visuel, célébration) en deux minutes pour un nouveau visiteur, un quart d\'heure au plus pour une page déjà ouverte. En cas de changement, choisissez un autre skipper ou retirez la validation.</p>';
      if (!v.enCourse) return intro + '<div class="rdrc-state"><b>Pas encore de course au classement</b>Les propositions paraîtront ici aux premières arrivées.</div>';
      var cartes = (v.titres || []).map(function (t) {
        var grand = t.cle === 'grand';
        var etat, actions = '';
        if (t.valide) {
          var choisi = (t.tous || []).filter(function (x) { return x.id === t.valide.skipper; })[0] || { nom: t.valide.nom, bateau: '', classe: '' };
          etat = '<p class="rdrc-vq-ok"><span class="rdrc-vq-pastille" data-s="valide">Validé</span>' + qui(choisi) + '</p>' +
            '<p class="rdrc-vq-meta">par ' + esc(t.valide.par || '?') + (t.valide.le ? ', ' + esc(date(t.valide.le)) : '') + ' · ' + esc(arrivee(choisi)) + '</p>' +
            (t.ecart ? '<p class="rdrc-vq-ecart">⚠ Ce choix ne suit pas le classement' + (t.propose ? ' : le premier arrivé est ' + esc(t.propose.nom) + '.' : ' : aucun arrivé pour l\'instant.') + (choisi.arrivee ? '' : ' Le site ne l\'annoncera qu\'à son arrivée.') + '</p>' : '');
          actions = '<button type="button" class="rdrc-btn" data-vq-retirer="' + esc(t.cle) + '" data-titre="' + esc(t.nom) + '">Retirer la validation</button>';
        } else if (t.propose) {
          etat = '<p class="rdrc-vq-ok"><span class="rdrc-vq-pastille" data-s="propose">Proposé</span>' + qui(t.propose) + '</p>' +
            '<p class="rdrc-vq-meta">premier arrivé ' + (grand ? 'de la course' : 'de la classe') + ' · ' + esc(arrivee(t.propose)) + '</p>' +
            '<p class="rdrc-vq-attente">Pas encore annoncé sur le site.</p>';
          actions = '<button type="button" class="rdrc-btn rdrc-go" data-vq-valider="' + esc(t.cle) + '" data-skipper="' + esc(t.propose.id) + '" data-nom="' + esc(t.propose.nom) + '" data-titre="' + esc(t.nom) + '">Valider ' + esc(t.propose.nom) + '</button>';
        } else {
          etat = '<p class="rdrc-vq-attente">Pas encore d\'arrivée ' + (grand ? 'dans la course' : 'dans cette classe') + '.</p>';
        }
        var liste = grand ? (t.arrives || []) : (t.tous || []);
        var choix = liste.length ? '<div class="rdrc-vq-choix"><label><span>' + (t.valide ? 'Changer pour' : 'Ou choisir un autre skipper') + '</span>' +
          '<select class="rdrc-vq-sel" data-vq-choix="' + esc(t.cle) + '"><option value="">…</option>' +
          liste.map(function (x) { return '<option value="' + esc(x.id) + '"' + (t.valide && t.valide.skipper === x.id ? ' disabled' : '') + '>' + esc(x.nom + (x.bateau ? ' (' + x.bateau + ')' : '') + ' · ' + (x.arrivee ? 'arrivé ' + date(x.arrivee) : 'pas arrivé')) + '</option>'; }).join('') +
          '</select></label><button type="button" class="rdrc-btn" data-vq-valider="' + esc(t.cle) + '" data-titre="' + esc(t.nom) + '">Valider ce choix</button></div>' : '';
        return '<section class="rdrc-card rdrc-vq-carte' + (grand ? ' rdrc-vq-carte--grand' : '') + '" data-vq="' + esc(t.cle) + '">' +
          '<div class="rdrc-card-h"><h3 class="rdrc-card-t">' + esc(t.nom) + '</h3><span class="rdrc-card-s">' + (grand ? 'premier arrivé de toute la course' : (t.arrives || []).length + ' arrivé' + ((t.arrives || []).length > 1 ? 's' : '')) + '</span></div>' +
          etat + (actions ? '<div class="rdrc-vq-acts">' + actions + '</div>' : '') + choix + '</section>';
      }).join('');
      return intro + '<div class="rdrc-vq">' + cartes + '</div>' + '<p class="rdrc-note">Classement lu au pointage de ' + esc(date(v.maj)) + '. « Actualiser » relit le classement et les validations.</p>';
    }

    _roueHtml(p) {
      if (p.roueError) return '<p class="rdrc-err">' + esc(p.roueError) + '</p>';
      var v = p.roue;
      if (!v) return '<div class="rdrc-state">' + (p.loading ? 'Lecture des gagnants…' : 'Aucune donnée pour l\'instant.') + '</div>';
      var c = v.chiffres || {}, reg = v.reglages || {}, lots = v.lots || [], gagnants = v.gagnants || [];
      var pl = function (n, un, plusieurs) { return nfmt(n) + ' ' + (n > 1 ? (plusieurs || un + 's') : un); };
      var date = function (iso) {
        var d = new Date(iso);
        if (!iso || isNaN(d.getTime())) return '';
        try { return new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(d).replace(':', ' h '); }
        catch (e) { return d.toISOString().slice(0, 16); }
      };
      var STATUT = { 'a-contacter': 'À traiter', contacte: 'Contacté', expedie: 'Envoyé', remis: 'Remis', 'sans-suite': 'Sans suite' };
      var MODE = { village: 'Au village', envoi: 'Par la poste', '': 'À choisir' };

      var tete = '<div class="rdrc-jt-tete"><span class="rdrc-jt-statut" data-s="' + (reg.actif ? 'ouvert' : 'alerte') + '">' + (reg.actif ? 'Ouverte aux membres' : 'Éteinte : aperçu de l\'équipe seulement') + '</span>' +
        '<small>' + pl(gagnants.length, 'gagnant') + ' de lot · lu à ' + esc(date(v.lu).slice(-7)) + '</small></div>';
      var kpis = '<div class="rdrc-kpis">' +
        kpi('Tours joués', nfmt(c.tours), '', '<b>' + nfmt(c.toursAujourdhui) + '</b> aujourd\'hui, hors essais de l\'équipe', 'lead') +
        kpi('Lots gagnés', nfmt(c.gagnants), '', 'lots physiques · <b>' + nfmt(c.codes) + '</b> code' + (c.codes > 1 ? 's' : '') + ' -10 %') +
        kpi('À remettre au village', nfmt(c.aRemettre), '', '<b>' + nfmt(c.remis) + '</b> déjà remis', c.aRemettre ? 'alert' : '') +
        kpi('À envoyer', nfmt(c.aEnvoyer), '', '<b>' + nfmt(c.expedies) + '</b> déjà envoyé' + (c.expedies > 1 ? 's' : '')) +
        kpi('Mode à choisir', nfmt(c.aChoisir), '', 'le gagnant n\'a pas encore dit comment il le récupère') +
      '</div>';

      var lignesLots = lots.map(function (l) {
        return '<tr><td class="rdrc-jt-nom">' + esc(l.libelle) + '</td><td class="rdrc-jt-num">' + nfmt(l.tires) + '</td>' +
          '<td class="rdrc-jt-num">' + (l.physique ? nfmt(l.gagnants) : '') + '</td>' +
          '<td class="rdrc-jt-num">' + (l.physique && l.stockMax ? nfmt(Math.max(0, l.stockMax - l.gagnants)) + ' sur ' + nfmt(l.stockMax) : (l.physique ? 'non fixé' : '')) + '</td></tr>';
      }).join('');
      var cardLots = card('Les lots', 'tirés depuis l\'ouverture, hors essais',
        lots.length ? '<div class="rdrc-jt-defil rdrc-jt-defil--libre"><table class="rdrc-jt-t"><thead><tr><th>Case</th><th class="rdrc-jt-num">Tirée</th><th class="rdrc-jt-num">Gagnants</th><th class="rdrc-jt-num">Restant</th></tr></thead><tbody>' + lignesLots + '</tbody></table></div>'
          : '<div class="rdrc-state">Aucun lot actif dans ROUE_LOTS.</div>', false, IC.trend);

      var cardLien = card('Page de retrait des lots', 'office de tourisme, à donner en privé',
        (reg.lienRetrait
          ? '<p class="rdrc-ro-p">Une page pour le téléphone, sans compte, en deux panneaux, « À remettre » et « Remis ». On y trouve les gagnants qui ont choisi le village et ceux qui n\'ont encore rien choisi, avec leur numéro de retrait, leur prénom et l\'initiale de leur nom, et leur lot. On cherche par numéro ou par prénom, on confirme, et une erreur s\'annule. Le QR code du gagnant se lit depuis la page, bouton « Scanner un QR code », et ouvre directement sa fiche. L\'équipe garde la page en favori : son adresse contient la clé, rien n\'est gardé dans le téléphone. Ni e-mail, ni téléphone, ni adresse. Le statut est le même qu\'ici, et chaque geste s\'inscrit à l\'historique de la ligne.</p>' +
            '<div class="rdrc-ro-lien"><input class="rdrc-jt-cherche" type="text" readonly value="' + esc(reg.lienRetrait) + '" aria-label="Lien de la page de retrait" data-roue-lien>' +
            '<button type="button" class="rdrc-btn" data-roue-copier>Copier</button><a class="rdrc-btn" href="' + esc(reg.lienRetrait) + '" target="_blank" rel="noopener noreferrer">Ouvrir</a></div>' +
            '<p class="rdrc-note">Ce lien donne accès à la liste sans connexion : à ne transmettre qu\'à l\'équipe qui remet les lots à l\'office de tourisme (tous les jours de 14 h à 15 h, jusqu\'au 1er novembre inclus). Pour le couper, demande une nouvelle clé (la ligne « roue » d\'ER_ANIMATIONS, champ cleRetrait).</p>'
          : '<div class="rdrc-state"><b>Pas encore de lien</b>Aucune clé n\'est posée sur la ligne « roue » d\'ER_ANIMATIONS (champ cleRetrait).</div>'), false, IC.people);

      var filtre = this._roueFiltre || 'tous';
      var compteFiltre = {
        tous: gagnants.length,
        traiter: gagnants.filter(function (g) { return g.statut === 'a-contacter' || g.statut === 'contacte'; }).length,
        village: gagnants.filter(function (g) { return g.mode === 'village'; }).length,
        envoi: gagnants.filter(function (g) { return g.mode === 'envoi'; }).length,
        choisir: gagnants.filter(function (g) { return !g.mode; }).length,
        remis: c.remis || 0, expedie: c.expedies || 0, 'sans-suite': c.sansSuite || 0
      };
      var FILTRES = [['tous', 'Tous'], ['traiter', 'À traiter'], ['village', 'Au village'], ['envoi', 'Par la poste'], ['choisir', 'Mode à choisir'], ['remis', 'Remis'], ['expedie', 'Envoyés'], ['sans-suite', 'Sans suite']];
      var puces = '<div class="rdrc-ro-filtres" role="group" aria-label="Filtrer les gagnants">' + FILTRES.map(function (f) {
        return '<button type="button" class="rdrc-ro-filtre" data-roue-filtre="' + f[0] + '" aria-pressed="' + (filtre === f[0]) + '">' + esc(f[1]) + '<span>' + nfmt(compteFiltre[f[0]]) + '</span></button>';
      }).join('') + '</div>';
      var etats = function (g) {
        var e = ['tous', g.statut === 'a-contacter' || g.statut === 'contacte' ? 'traiter' : '', g.mode === 'village' ? 'village' : g.mode === 'envoi' ? 'envoi' : 'choisir', g.statut];
        return e.filter(Boolean).join(' ');
      };
      var bouton = function (g, statut, libelle, ton) {
        return '<button type="button" class="rdrc-btn' + (ton ? ' ' + ton : '') + '" data-roue-statut="' + esc(g.id) + '" data-valeur="' + statut + '">' + esc(libelle) + '</button>';
      };
      var actions = function (g) {
        if (g.statut === 'remis' || g.statut === 'expedie' || g.statut === 'sans-suite') return '<div class="rdrc-mob-acts">' + bouton(g, 'a-contacter', 'Rouvrir', '') + '</div>';
        return '<div class="rdrc-mob-acts">' +
          (g.mode !== 'envoi' ? bouton(g, 'remis', 'Remis', 'rdrc-ok') : '') +
          (g.mode !== 'village' ? bouton(g, 'expedie', 'Envoyé', 'rdrc-ok') : '') +
          (g.statut !== 'contacte' ? bouton(g, 'contacte', 'Contacté', '') : '') +
          bouton(g, 'sans-suite', 'Sans suite', 'rdrc-no') + '</div>';
      };
      

      var gesteLib = function (e) { return e.geste === 'remise-annulee' ? 'Remise annulée' : (STATUT[e.statut] || e.statut || '?'); };
      var historique = function (g) {
        var j = Array.isArray(g.journal) ? g.journal : [];
        if (!j.length) return '';
        return '<details class="rdrc-ro-hist"><summary>Historique (' + j.length + ')</summary><ol>' + j.slice().reverse().map(function (e) {
          return '<li>' + esc(date(e.le)) + ' · ' + esc(gesteLib(e)) + (e.par ? ' · ' + esc(e.par) : '') + '</li>';
        }).join('') + '</ol></details>';
      };
      var ligne = function (g) {
        var adresse = g.mode === 'envoi' ? [g.adresse, [g.codePostal, g.ville].filter(Boolean).join(' '), g.pays].filter(Boolean).join(', ') : '';
        var q = [g.numero, g.prenom, g.nom, g.email, g.telephone, g.lot, g.ville].join(' ').toLowerCase();
        return '<tr data-roue-ligne data-roue-q="' + esc(q) + '" data-roue-etats="' + esc(etats(g)) + '">' +
          '<td>' + esc(date(g.gagneLe)) + '</td>' +
          '<td><span class="rdrc-ro-num">' + esc(g.numero || '') + '</span></td>' +
          '<td class="rdrc-ro-qui"><b>' + esc([g.prenom, g.nom].filter(Boolean).join(' ') || '(sans nom)') + '</b>' +
            (g.email ? '<small>' + esc(g.email) + '</small>' : '') + (g.telephone ? '<small>' + esc(g.telephone) + '</small>' : '') + '</td>' +
          '<td>' + esc(g.lot) + '</td>' +
          '<td class="rdrc-ro-mode"><b>' + esc(MODE[g.mode] || MODE['']) + '</b>' + (adresse ? '<small>' + esc(adresse) + '</small>' : '') + '</td>' +
          '<td><span class="rdrc-ro-st" data-s="' + esc(g.statut) + '">' + esc(STATUT[g.statut] || g.statut) + '</span>' +
            (g.statut === 'remis' && g.remisLe ? '<small class="rdrc-ro-quand">' + esc(date(g.remisLe)) + (g.traitePar ? ' · ' + esc(g.traitePar) : '') + '</small>' : '') +
            (g.statut === 'expedie' && g.expedieLe ? '<small class="rdrc-ro-quand">' + esc(date(g.expedieLe)) + '</small>' : '') + historique(g) + '</td>' +
          '<td>' + actions(g) + '</td></tr>';
      };
      var cardGagnants = card('Les gagnants', pl(gagnants.length, 'lot physique', 'lots physiques') + ', le plus récent en tête',
        '<div class="rdrc-jt-outils"><input class="rdrc-jt-cherche" type="search" data-roue-cherche placeholder="Numéro, nom, e-mail ou lot" aria-label="Chercher un gagnant" value="' + esc(this._roueCherche || '') + '">' +
          '<span class="rdrc-jt-compte" data-roue-compte></span>' +
          '<button type="button" class="rdrc-btn" data-roue-export' + (gagnants.length ? '' : ' disabled') + '>Exporter</button></div>' + puces +
        (gagnants.length
          ? '<div class="rdrc-jt-defil"><table class="rdrc-jt-t rdrc-ro-t"><thead><tr><th>Gagné le</th><th>Numéro</th><th>Gagnant</th><th>Lot</th><th>Récupération</th><th>Statut</th><th></th></tr></thead><tbody>' + gagnants.map(ligne).join('') + '</tbody></table></div>' +
            '<p class="rdrc-ro-vide" data-roue-vide hidden>Aucun gagnant pour ce filtre.</p>'
          : '<div class="rdrc-state">' + (reg.actif ? 'Aucun lot physique gagné pour l\'instant.' : 'Aucun gagnant : la roue est éteinte, et les essais de l\'équipe ne comptent pas.') + '</div>') +
        '<p class="rdrc-note"><b>D\'où viennent ces lignes.</b> De ROUE_GAGNANTS : un lot physique tiré par un instant gagnant, avec les coordonnées copiées au moment du gain et, pour la poste, l\'adresse donnée par le gagnant. Les codes -10 % n\'y sont pas (un code commun, sans suivi). ' +
          '« Exporter » télécharge les lignes affichées en CSV : elles contiennent des adresses, à garder dans l\'équipe.</p>', true, IC.people);

      return tete + kpis + '<div class="rdrc-grid">' + cardLots + cardLien + cardGagnants + '</div>';
    }

    _roueExport() {
      var v = (this._payload && this._payload.roue) || {};
      var tous = v.gagnants || [];
      var lignes = this.querySelectorAll('tr[data-roue-ligne]');
      var rows = [['Gagné le', 'Numéro', 'Prénom', 'Nom', 'E-mail', 'Téléphone', 'Lot', 'Mode', 'Adresse', 'Code postal', 'Ville', 'Pays', 'Statut', 'Remis le', 'Envoyé le', 'Traité par', 'Source', 'Historique']];
      tous.forEach(function (g, i) {
        if (lignes[i] && lignes[i].hidden) return;
        var hist = (Array.isArray(g.journal) ? g.journal : []).map(function (e) { return e.le + ' ' + (e.geste || e.statut) + (e.par ? ' (' + e.par + ')' : ''); }).join(' | ');
        rows.push([g.gagneLe, g.numero, g.prenom, g.nom, g.email, g.telephone, g.lot, g.mode, g.adresse, g.codePostal, g.ville, g.pays, g.statut, g.remisLe, g.expedieLe, g.traitePar, g.source, hist]);
      });
      csvDownload('rdr-roue-gagnants-' + stamp() + '.csv', rows);
    }

     
     
    _copieDeSecours(txt, fait) {
      var z = document.createElement('textarea');
      z.value = txt;
      z.setAttribute('readonly', '');
      z.style.cssText = 'position:absolute;left:-9999px;top:0;opacity:0';
      this.appendChild(z);
      z.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      this.removeChild(z);
      if (ok && typeof fait === 'function') fait();
    }

     
    _render() {
      var p = this._payload || {};
      var self = this;
      var claims = Array.isArray(p.claims) ? p.claims : [];

      


      var actif = document.activeElement, focusGarde = '', curseur = null;
      if (actif && actif !== this && this.contains(actif)) {
        if (actif.hasAttribute('data-jeu-sub')) focusGarde = '[data-jeu-sub="' + actif.getAttribute('data-jeu-sub') + '"]';
        else if (actif.hasAttribute('data-jeux-tab')) focusGarde = '[data-jeux-tab]';
        

        else if (actif.hasAttribute('data-jr-champ')) focusGarde = '[data-jr-champ="' + actif.getAttribute('data-jr-champ') + '"]';
        else if (actif.hasAttribute('data-jr-res-champ')) focusGarde = '[data-jr-res-champ="' + actif.getAttribute('data-jr-res-champ') + '"]' + (actif.type === 'radio' ? '[value="' + String(actif.value).replace(/"/g, '') + '"]' : '');
        if (focusGarde && actif.type === 'text') { try { curseur = [actif.selectionStart, actif.selectionEnd]; } catch (e) { curseur = null; } }
      }

      var jeu = jeuDe(this._view);
      if (jeu && jeu.id !== this._dernierJeu) { this._dernierJeu = jeu.id; garderDernierJeu(jeu.id); }

      var tabs = VIEWS.map(function (v) {
        if (v.groupe) {
          return '<button class="rdrc-tab" type="button" role="tab" id="rdrc-tab-jeux" data-jeux-tab aria-haspopup="menu" aria-controls="rdrc-menu-jeux"' +
            ' aria-expanded="' + (self._menuJeux ? 'true' : 'false') + '" aria-selected="' + (jeu ? 'true' : 'false') + '">' + esc(v.label) +
            '<svg class="rdrc-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></button>';
        }
        var on = v.id === self._view;
        var extra = '';
        if (v.id === 'insta') {
          extra = '<span class="rdrc-badge" data-zero="' + (claims.length ? '0' : '1') + '">' + claims.length + '</span>';
        }
        return '<button class="rdrc-tab" type="button" role="tab" data-view="' + v.id + '"' +
          ' aria-selected="' + (on ? 'true' : 'false') + '">' +
          esc(v.label) + extra + '</button>';
      }).join('');

       
       
      var body = jeu ? this._jeuEnteteHtml(jeu) + this[jeu.panneau](p)
               : this._view === 'insta' ? this._instaHtml(p)
               : this._view === 'village' ? this._villageHtml(p)
               : this._view === 'profils' ? this._profilsHtml(p)
               : this._view === 'contenu' ? this._contenuHtml(p)
               : this._view === 'trafic' ? this._traficHtml(p)
               : this._view === 'vainqueurs' ? this._vainqueursHtml(p)
               : this._audienceHtml(p);
      var dernier = this._dernierJeu;
      var menu = '<div class="rdrc-menu" id="rdrc-menu-jeux" role="menu" aria-labelledby="rdrc-tab-jeux"' + (this._menuJeux ? '' : ' hidden') + '>' +
        '<p class="rdrc-menu-k" aria-hidden="true">Choisir un jeu</p>' +
        JEUX.map(function (j) {
          var ouvert = j.id === self._view;
          return '<button class="rdrc-menu-i" type="button" role="menuitem" tabindex="-1" data-jeu="' + esc(j.id) + '"' + (ouvert ? ' aria-current="true"' : '') + '>' +
            '<span>' + esc(j.nom) + '</span>' + (ouvert ? '<small>ouvert</small>' : j.id === dernier ? '<small>dernier consulté</small>' : '') + '</button>';
        }).join('') + '</div>';

       
       
       
       
       
       
       
      var perime = false;
      

      if (!jeu && p.audience && p.audience.derniereNuit) {
        var age = (Date.now() - new Date(p.audience.derniereNuit).getTime()) / 3600000;
        perime = age > 30;
      }

      var stamp = '';
      if (this._view === 'contenu') {
        stamp = p.contenu && p.contenu.calculeLe ? 'Instantané ' + since(p.contenu.calculeLe) : '';
      } else if (this._view === 'trafic') {
        stamp = p.trafic && p.trafic.calculeLe ? 'Calculé ' + since(p.trafic.calculeLe) : '';
      } else if (this._view === 'justetemps') {
        

        stamp = p.justeTemps && p.justeTemps.calculeLe ? 'Lu à ' + jtHeure(Date.parse(p.justeTemps.calculeLe)) : '';
      } else if (this._view === 'photo') {
         
        stamp = p.photo && p.photo.lu ? 'Lu à ' + jtHeure(Date.parse(p.photo.lu)) : '';
      } else if (this._view !== 'insta' && p.audience && p.audience.generatedAt) {
        stamp = 'Calculé ' + since(p.audience.generatedAt);
      } else if (this._view === 'insta' && claims.length) {
        stamp = claims.length + (claims.length > 1 ? ' demandes en attente' : ' demande en attente');
      }

      this.innerHTML =
        '<div class="rdrc-app">' +
          '<div class="rdrc-bar">' +
            '<div class="rdrc-brand">' +
              (RDR_LOGO
                ? '<img class="rdrc-logo" src="' + esc(RDR_LOGO) + '" alt="Route du Rhum, Destination Guadeloupe" width="52" height="52" decoding="async">'
                : '<span class="rdrc-mark" aria-hidden="true">RDR</span>') +
              '<div><p class="rdrc-kick">Console interne</p>' +
              '<h1 class="rdrc-brand-t"><span>Route du Rhum 2026</span>' +
              '<span class="rdrc-brand-sep" aria-hidden="true">|</span>' +
              '<span class="rdrc-brand-dest">Destination Guadeloupe</span></h1></div>' +
            '</div>' +
            '<div class="rdrc-bar-r">' +
              (stamp ? '<span class="rdrc-stamp' + (perime ? ' is-perime' : '') + '"' +
                (perime ? ' title="La dernière passe nocturne date de plus de 30 h : elle n\'a probablement pas tourné."' : '') +
                '>' + (perime ? IC.alerte : '') + esc(stamp) + '</span>' : '') +
              '<button class="rdrc-export" type="button" data-export' + (this._canExport(p) ? '' : ' disabled') + '>' +
                IC.down + '<span>Exporter</span></button>' +
              '<button class="rdrc-refresh" type="button" data-refresh' + (p.loading ? ' disabled' : '') + '>' +
                (p.loading ? 'Actualisation…' : 'Actualiser') + '</button>' +
            '</div>' +
          '</div>' +
          


          (this._toast
            ? '<div class="rdrc-toast' + (this._toast.type === 'error' ? ' is-err' : '') + '"' +
              ' role="' + (this._toast.type === 'error' ? 'alert' : 'status') + '">' +
              '<span class="rdrc-toast-ic" aria-hidden="true">' +
                (this._toast.type === 'error' ? IC.alerte : IC.valide) + '</span>' +
              '<span>' + esc(this._toast.message) + '</span>' +
              '<button class="rdrc-toast-x" type="button" data-toast-x aria-label="Fermer ce message">✕</button>' +
            '</div>'
            : '') +
          '<div class="rdrc-navwrap"><div class="rdrc-nav" role="tablist" aria-label="Panneaux de la console">' + tabs + '</div>' + menu + '</div>' +
          '<div class="rdrc-body" role="tabpanel">' + body + '</div>' +
        '</div>';

      this._wire();
      


      if (this._menuJeux) {
        this._placerMenu();
        if (this._menuFocus >= 0) this._focusMenu(this._menuFocus);
      }
      if (this._focusApres) {
        var cible = this.querySelector(this._focusApres);
        this._focusApres = '';
        if (cible) cible.focus();
      } else if (focusGarde && !this._menuJeux) {
        var garde = this.querySelector(focusGarde);
        if (garde) garde.focus();
        if (garde && curseur) { try { garde.setSelectionRange(curseur[0], curseur[1]); } catch (e) {   } }
      }
    }

    _wire() {
      var self = this;

       
      var tabJeux = this.querySelector('[data-jeux-tab]');
      var menuJeux = this.querySelector('.rdrc-menu');
      if (tabJeux && menuJeux) {
        var plusTard = function () {
          if (self._menuTimer) clearTimeout(self._menuTimer);
          self._menuTimer = setTimeout(function () { self._menuTimer = null; if (self._menuFocus < 0) self._fermerMenu(false); }, 220);
        };
        var resterOuvert = function () { if (self._menuTimer) { clearTimeout(self._menuTimer); self._menuTimer = null; } };
        tabJeux.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && survolPossible()) self._ouvrirMenu(); });
        tabJeux.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && survolPossible()) plusTard(); });
        menuJeux.addEventListener('pointerenter', resterOuvert);
        menuJeux.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && survolPossible()) plusTard(); });
        tabJeux.addEventListener('pointerdown', function (e) { self._pointeur = e.pointerType || ''; });
        tabJeux.addEventListener('click', function (e) {
          var souris = self._pointeur === 'mouse' && e.detail > 0 && survolPossible();
          self._pointeur = '';
          


          if (souris) { self._choisirJeu(self._dernierJeu || JEUX[0].id, false); return; }
          if (self._menuJeux) self._fermerMenu(e.detail === 0);
          else self._ouvrirMenu(e.detail === 0 ? self._indexJeu(self._dernierJeu) : undefined);
        });
        tabJeux.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
            e.preventDefault();
            self._ouvrirMenu(self._indexJeu(self._dernierJeu));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            self._ouvrirMenu(JEUX.length - 1);
          } else if (e.key === 'Escape' && self._menuJeux) {
            e.preventDefault();
            self._fermerMenu(true);
          }
        });
        menuJeux.addEventListener('keydown', function (e) {
          var i = self._menuFocus;
          if (e.key === 'ArrowDown') { e.preventDefault(); self._focusMenu(i + 1); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); self._focusMenu(i - 1); }
          else if (e.key === 'Home') { e.preventDefault(); self._focusMenu(0); }
          else if (e.key === 'End') { e.preventDefault(); self._focusMenu(JEUX.length - 1); }
          else if (e.key === 'Escape') { e.preventDefault(); self._fermerMenu(true); }
          else if (e.key === 'Tab') { self._fermerMenu(false); }
        });
        menuJeux.querySelectorAll('[data-jeu]').forEach(function (b, i) {
          b.addEventListener('focus', function () { self._menuFocus = i; });
          b.addEventListener('click', function (e) { self._choisirJeu(b.getAttribute('data-jeu'), e.detail === 0); });
        });
        var nav = this.querySelector('.rdrc-nav');
        if (nav) nav.addEventListener('scroll', function () { if (self._menuJeux) self._placerMenu(); });
      }
      var subs = Array.prototype.slice.call(this.querySelectorAll('[data-jeu-sub]'));
      subs.forEach(function (b, i) {
        b.addEventListener('click', function (e) { self._choisirJeu(b.getAttribute('data-jeu-sub'), e.detail === 0); });
        b.addEventListener('keydown', function (e) {
          var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          subs[(i + d + subs.length) % subs.length].focus();
        });
      });

       
      this.querySelectorAll('[data-mob-jour]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var j = btn.getAttribute('data-mob-jour');
          self._mobJour = j;
          self._mobConfirme = null;
          self._render();
          if (j !== 'final') self._emit('rc-mob-jour', { jour: j });
        });
      });
      this.querySelectorAll('[data-mob-armer]').forEach(function (btn) {
        btn.addEventListener('click', function () { self._mobConfirme = btn.getAttribute('data-mob-armer'); self._render(); });
      });
      this.querySelectorAll('[data-mob-annuler]').forEach(function (btn) {
        btn.addEventListener('click', function () { self._mobConfirme = null; self._render(); });
      });
      

      this.querySelectorAll('[data-mob-tirer]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var quoi = btn.getAttribute('data-mob-tirer');
          self._mobConfirme = null;
          btn.disabled = true;
          var jour = self._mobJourVu;
          self._emit('rc-mob-tirage', quoi === 'final' ? { final: true }
            : quoi.indexOf('L|') === 0 ? { jour: jour, ligne: quoi.slice(2) }
            : quoi.indexOf('P|') === 0 ? { jour: jour, place: quoi.slice(2) }
            : { jour: quoi });
        });
      });
       
      this.querySelectorAll('[data-mob-reparer]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          btn.disabled = true;
          self._emit('rc-mob-tirage', { jour: btn.getAttribute('data-mob-reparer'), reparer: true });
        });
      });
      this._mobBrancherStatuts(this);
      this._mobBrancherTous();

       
      this.querySelectorAll('[data-photo-vue]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var v = btn.getAttribute('data-photo-vue');
          if (v === self._photoVue || (!self._photoVue && v === 'attente')) return;
          self._photoVue = v;
          self._photoRefus = null; self._photoRetrait = null; self._photoMotif = '';
          self._render();
        });
      });
      this.querySelectorAll('[data-photo-valider]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-photo-valider');
          if (!id || self._busy[id]) return;
          self._busy[id] = true;
          var art = btn.closest('[data-photo]');
          if (art) art.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
          self._emit('rc-photo-decider', { memberId: id, decision: 'valider' });
        });
      });
      this.querySelectorAll('[data-photo-refuser]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self._photoRefus = btn.getAttribute('data-photo-refuser');
          self._photoRetrait = null; self._photoMotif = '';
          self._focusApres = '[data-photo="' + self._photoRefus + '"] [data-photo-premier]';
          self._render();
        });
      });
      this.querySelectorAll('[data-photo-retirer]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self._photoRetrait = btn.getAttribute('data-photo-retirer');
          self._photoRefus = null; self._photoMotif = '';
          self._focusApres = '.rdrc-ph-retrait [data-photo-premier]';
          self._render();
          var bloc = self.querySelector('.rdrc-ph-retrait');
          if (bloc && bloc.scrollIntoView) bloc.scrollIntoView({ block: 'nearest' });
        });
      });
      this.querySelectorAll('[data-photo-annuler]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = self._photoRefus;
          self._photoRefus = null; self._photoRetrait = null; self._photoMotif = '';
          self._focusApres = id ? '[data-photo-refuser="' + id + '"]' : '';
          self._render();
        });
      });
       
      var armer = function (form) {
        var b = form && form.querySelector('[data-photo-confirmer-refus], [data-photo-confirmer-retrait]');
        var texte = form && form.querySelector('[data-photo-autre-texte]');
        var autre = self._photoMotif === '\u0000autre';
        if (texte) texte.hidden = !autre;
        if (b) b.disabled = !self._photoMotif || (autre && !(texte && texte.value.trim()));
      };
      this.querySelectorAll('[data-photo-motif]').forEach(function (r) {
        r.addEventListener('change', function () {
          self._photoMotif = r.hasAttribute('data-photo-autre') ? '\u0000autre' : r.value;
          var form = r.closest('.rdrc-ph-form');
          armer(form);
          if (r.hasAttribute('data-photo-autre')) { var t = form.querySelector('[data-photo-autre-texte]'); if (t) t.focus(); }
        });
      });
      this.querySelectorAll('[data-photo-autre-texte]').forEach(function (t) {
        t.addEventListener('input', function () { armer(t.closest('.rdrc-ph-form')); });
      });
      this.querySelectorAll('[data-photo-confirmer-refus]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-photo-confirmer-refus');
          var motif = self._photoMotif;
          if (!id || !motif || motif === '\u0000autre' || self._busy[id]) return;
          self._busy[id] = true;
          btn.closest('.rdrc-ph-form').querySelectorAll('button, input').forEach(function (b) { b.disabled = true; });
          self._emit('rc-photo-decider', { memberId: id, decision: 'refuser', motif: motif });
        });
      });
      this.querySelectorAll('[data-photo-confirmer-retrait]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-photo-confirmer-retrait');
          var form = btn.closest('.rdrc-ph-form');
          var texte = form && form.querySelector('[data-photo-autre-texte]');
          var motif = self._photoMotif === '\u0000autre' ? (texte ? texte.value.replace(/\s+/g, ' ').trim() : '') : self._photoMotif;
          if (!id || !motif || self._busy[id]) return;
          self._busy[id] = true;
          form.querySelectorAll('button, input').forEach(function (b) { b.disabled = true; });
          self._emit('rc-photo-retirer', { memberId: id, motif: motif.slice(0, 200) });
        });
      });
      this.querySelectorAll('[data-photo-page]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var n = parseInt(btn.getAttribute('data-photo-page'), 10);
          if (!(n >= 1) || btn.disabled) return;
          btn.disabled = true;
          self._photoRetrait = null; self._photoMotif = '';
          self._emit('rc-photo-page', { page: n });
        });
      });

      

      var cherche = this.querySelector('[data-jt-cherche]');
      if (cherche) {
        var filtrer = function () {
          var q = String(self._jtCherche || '').trim().toLowerCase();
          var lignes = self.querySelectorAll('tr[data-jt-q]');
          var n = 0;
          lignes.forEach(function (tr) {
            var vu = !q || tr.getAttribute('data-jt-q').indexOf(q) >= 0;
            tr.hidden = !vu;
            if (vu) n++;
          });
          var compte = self.querySelector('[data-jt-compte]');
          if (compte) compte.textContent = q ? n + ' sur ' + lignes.length : lignes.length + ' affiché' + (lignes.length > 1 ? 's' : '');
        };
        cherche.addEventListener('input', function () { self._jtCherche = cherche.value; filtrer(); });
        if (this._jtCherche) filtrer();
      }
      this._jrWire();

      

      var roueCherche = this.querySelector('[data-roue-cherche]');
      if (this.querySelector('[data-roue-filtre]')) {
        var roueFiltrer = function () {
          var q = String(self._roueCherche || '').trim().toLowerCase();
          var f = self._roueFiltre || 'tous';
          var lignes = self.querySelectorAll('tr[data-roue-ligne]');
          var n = 0;
          lignes.forEach(function (tr) {
            var vu = (!q || tr.getAttribute('data-roue-q').indexOf(q) >= 0) && (' ' + tr.getAttribute('data-roue-etats') + ' ').indexOf(' ' + f + ' ') >= 0;
            tr.hidden = !vu;
            if (vu) n++;
          });
          var compte = self.querySelector('[data-roue-compte]');
          if (compte) compte.textContent = n + ' affiché' + (n > 1 ? 's' : '') + (n < lignes.length ? ' sur ' + lignes.length : '');
          var vide = self.querySelector('[data-roue-vide]');
          if (vide) vide.hidden = n > 0 || !lignes.length;
        };
        if (roueCherche) roueCherche.addEventListener('input', function () { self._roueCherche = roueCherche.value; roueFiltrer(); });
        this.querySelectorAll('[data-roue-filtre]').forEach(function (b) {
          b.addEventListener('click', function () {
            self._roueFiltre = b.getAttribute('data-roue-filtre');
            self.querySelectorAll('[data-roue-filtre]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
            roueFiltrer();
          });
        });
        roueFiltrer();
      }
       
      this.querySelectorAll('[data-vq-valider]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var cle = btn.getAttribute('data-vq-valider'), sk = btn.getAttribute('data-skipper'), nom = btn.getAttribute('data-nom');
          if (!sk) {
            var sel = self.querySelector('[data-vq-choix="' + cle + '"]');
            sk = sel && sel.value;
            nom = sel && sel.selectedIndex > 0 ? sel.options[sel.selectedIndex].text.split(' · ')[0] : '';
          }
          if (!sk) return;
          if (!window.confirm('Valider ' + nom + ' : ' + btn.getAttribute('data-titre') + ' ?\n\nIl sera annoncé sur sa fiche skipper en deux minutes (un quart d\'heure au plus pour une page déjà ouverte).')) return;
          btn.disabled = true;
          self._emit('rc-vainqueur-valider', { cle: cle, skipper: sk });
        });
      });
      this.querySelectorAll('[data-vq-retirer]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (!window.confirm('Retirer la validation : ' + btn.getAttribute('data-titre') + ' ?\n\nPlus aucun vainqueur ne sera annoncé pour ce titre.')) return;
          btn.disabled = true;
          self._emit('rc-vainqueur-retirer', { cle: btn.getAttribute('data-vq-retirer') });
        });
      });
      this.querySelectorAll('[data-roue-statut]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          btn.disabled = true;
          self._emit('rc-roue-statut', { id: btn.getAttribute('data-roue-statut'), statut: btn.getAttribute('data-valeur') });
        });
      });
      var roueExport = this.querySelector('[data-roue-export]');
      if (roueExport) roueExport.addEventListener('click', function () { self._roueExport(); });
      var roueCopier = this.querySelector('[data-roue-copier]');
      if (roueCopier) {
        roueCopier.addEventListener('click', function () {
          var champ = self.querySelector('[data-roue-lien]');
          if (!champ) return;
          var fait = function () { roueCopier.textContent = 'Copié'; setTimeout(function () { roueCopier.textContent = 'Copier'; }, 1800); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(champ.value).then(fait, function () { self._copieDeSecours(champ.value, fait); });
          else self._copieDeSecours(champ.value, fait);
        });
      }

      var refresh = this.querySelector('[data-refresh]');
      if (refresh) refresh.addEventListener('click', function () { self._emit('rc-refresh', { view: self._view }); });

      var toastX = this.querySelector('[data-toast-x]');
      if (toastX) toastX.addEventListener('click', function () { self._fermerToast(); });

       
       
      this.querySelectorAll('[data-periode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (btn.disabled) return;
          var v = Number(btn.getAttribute('data-periode'));
          if (v === self._periode) return;
          self._periode = v;
          self._render();
        });
      });

      this.querySelectorAll('.rdrc-tab[data-view]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var v = btn.getAttribute('data-view');
          if (!v || v === self._view || btn.disabled) return;
          self._view = v;
          self._render();                     
          self._emit('rc-view', { view: v });  
        });
      });

      var exportBtn = this.querySelector('[data-export]');
      if (exportBtn) exportBtn.addEventListener('click', function () { self._exportCsv(); });

       
      var hoteTrafic = this.querySelector('[data-tr-hote]'), donneesTrafic = traficRecule((this._payload || {}).trafic);
      if (hoteTrafic && traficPret(donneesTrafic)) {
        try { traficRemplir(hoteTrafic, donneesTrafic, { vue: self._trVue, onVue: function (v) { self._trVue = v; } }); }
        catch (e) { console.error('[console] onglet Trafic', e); hoteTrafic.innerHTML = '<p class="rdrc-err">Les chiffres du trafic n’ont pas pu s’afficher.</p>'; }
      }

       
       
       
      this.querySelectorAll('[data-rattraper]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (btn.disabled) return;
          btn.disabled = true;
          btn.textContent = 'Récupération en cours…';
          self._emit('rc-rattraper', {});
        });
      });

       
       
      this.querySelectorAll('[data-view-link]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var v = btn.getAttribute('data-view-link');
          if (!v || v === self._view) return;
          self._view = v;
          self._render();
          self._emit('rc-view', { view: v });
        });
      });

       
       
       
      this.querySelectorAll('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var txt = btn.getAttribute('data-copy') || '';
          var fait = function () {
            btn.classList.add('is-done');
            var lbl = btn.querySelector('span');
            if (lbl) lbl.textContent = 'Copié';
            setTimeout(function () {
              btn.classList.remove('is-done');
              if (lbl) lbl.textContent = 'Copier';
            }, 1600);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).then(fait, function () { self._copieDeSecours(txt, fait); });
          } else {
            self._copieDeSecours(txt, fait);
          }
        });
      });

       
      this.querySelectorAll('[data-insta-view]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var v = btn.getAttribute('data-insta-view');
          if (!v || v === self._instaView) return;
          self._instaView = v;
          self._render();
          self._emit('rc-insta-view', { view: v });    
        });
      });

      this.querySelectorAll('.rdrc-row').forEach(function (row) {
        var lock = function () {
          row.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        };
        row.querySelectorAll('[data-approve]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var memberId = row.getAttribute('data-member');
            if (!memberId || self._busy[memberId]) return;
            self._busy[memberId] = true;
            lock();
            self._emit('rc-resolve', { memberId: memberId, approve: btn.getAttribute('data-approve') === '1' });
          });
        });
        var revoke = row.querySelector('[data-revoke]');
        if (revoke) {
          revoke.addEventListener('click', function () {
            var memberId = row.getAttribute('data-member');
            if (!memberId || self._busy[memberId]) return;
            self._busy[memberId] = true;
            lock();
            self._emit('rc-revoke', { memberId: memberId });
          });
        }
      });
    }
  }

  if (!customElements.get('rdr-console')) customElements.define('rdr-console', RdrConsole);
})();
})();
