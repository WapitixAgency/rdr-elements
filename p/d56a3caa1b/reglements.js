/* rdr-elements reglements | source route-du-rhum 0e7a85b | rdr-reglements.js */
try{(window.RDR_ELEMENTS=window.RDR_ELEMENTS||{})["reglements"]="0e7a85b";performance.mark("rdr-elements:reglements")}catch(e){}
;(function(){
(function () {
  'use strict';

  

  if (typeof window === 'undefined') return;
  if (window.customElements && window.customElements.get('rdr-reglements')) return;

  


  const IC = {
    gift: '<path d="M12 7v14"/><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/>',
    camera: '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
    scrollText: '<path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
    fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v5h5"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',
    bike: '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
    building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    shipWheel: '<circle cx="12" cy="12" r="8"/><path d="M12 2v7.5"/><path d="m19 5-5.23 5.23"/><path d="M22 12h-7.5"/><path d="m19 19-5.23-5.23"/><path d="M12 14.5V22"/><path d="M10.23 13.77 5 19"/><path d="M9.5 12H2"/><path d="M10.23 10.23 5 5"/><circle cx="12" cy="12" r="2.5"/>',
    calendarDays: '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
    listChecks: '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
    badgeCheck: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
    megaphone: '<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"/><path d="M8 6v8"/>',
    trophy: '<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>',
    phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    gavel: '<path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381"/><path d="m16 16 6-6"/><path d="m21.5 10.5-8-8"/><path d="m8 8 6-6"/><path d="m8.5 7.5 8 8"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'
  };

  const svg = (clef, classe) => {
    const d = IC[clef];
    if (!d) return '';
    return '<svg class="' + (classe || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + '</svg>';
  };

  const esc = (s) => String(s == null ? '' : s)
    .replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  

















  const REGLEMENTS = [
    {
      id: 'challenge-mobilite',
      actif: true,
      icone: 'bike',
      nom: 'Challenge Mobilité',
      nature: { fr: 'Jeu-concours', en: 'Prize competition' },
      








      debut: '2026-09-22',
      fin: '2026-11-01',
      publieLe: '2026-09-23',
      version: '2026-10-13',
      organisateur: 'OC Sport Pen Duick',
      participer: { href: '/se-rendre-au-village#mobilite', fr: 'Page « Se rendre au village »', en: '“Getting to the village” page' },
      pdf: '',
      articles: [
        {
          num: '1', icone: 'building', court: 'Description', titre: 'Description',
          blocs: [
            'La société {b}OC SPORT PEN DUICK{/b}, au capital de 884 000,00€, enregistrée au RCS de Lorient sous le numéro 521 573 394, dont le siège social est situé 6 rue du Sous-Marin Vénus - 56100 Lorient (ci-après « {b}l’Organisateur{/b} »), organise, dans le cadre de l’édition 2026 de la Route du Rhum, un jeu-concours gratuit et sans obligation d’achat, intitulé « Challenge Mobilité » (ci-après le « {b}Jeu{/b} »), accessible à l’url suivante : {a:/se-rendre-au-village}https://www.routedurhum.com/se-rendre-au-village{/a}',
            'Le gagnant sera désigné par tirage au sort en suivant les conditions définies ci-après par le présent règlement (ci-après le « {b}Règlement{/b} »).',
            'Le Règlement est disponible : {a:/reglements}https://www.routedurhum.com/reglements{/a} et peut également être communiqué, à titre gratuit, sur simple demande formulée auprès de l’Organisateur, à l’adresse mentionnée ci-dessus.'
          ]
        },
        {
          num: '2', icone: 'calendarDays', court: 'Durée du jeu', titre: 'Durée du jeu',
          blocs: [
            'Le Jeu se déroule du 22/09/2026 à 00h01 jusqu’au 01/11/2026 à 23h59.',
            'L’Organisateur se réserve la possibilité de réduire ou de prolonger la durée du Jeu.'
          ]
        },
        {
          num: '3', icone: 'listChecks', court: 'Conditions de participation', titre: 'Conditions de participation',
          blocs: [
            '{b}3.1.{/b} Le Jeu est totalement gratuit.',
            '{b}3.2.{/b} Le Jeu est ouvert à toute personne physique majeure résidant dans l’Union Européenne et/ou en Suisse, disposant d’un accès internet (ci-après dénommé le « {b}Participant{/b} »).',
            '{b}3.3.{/b} La participation au Jeu-concours implique l’acceptation sans réserve du Règlement dans son intégralité par chaque Participant. L’Organisateur se réserve le droit de disqualifier tout Participant qui ne respecterait pas le Règlement.',
            '{b}3.4.{/b} Les collaborateurs de l’Organisateur ne sont pas autorisés à participer au Jeu.',
            '{b}3.5{/b}. La participation est limitée à une participation par personne physique et par jour (même nom, même date de naissance, même adresse).',
            '{b}3.6.{/b} La participation est réservée aux personnes qui utilisent l’un des moyens de transport suivant et qui fournissent les justificatifs associés :',
            { ul: [
              'Train (TGV, TER…) : billet de train nominatif ;',
              'Autocars / cars : billet d’autocars / cars nominatif ou photographie dans et/ou devant le véhicule ;',
              'Autobus urbains : ticket de bus et idéalement photographie dans le bus ;',
              'Covoiturage, avec au minimum 4 personnes dans le véhicule : photos dans la voiture ou idéalement sur le parking officiel avec les 4 personnes circulant dans la voiture ;',
              'Marche : photographie ;',
              'Vélo : photographie.'
            ] }
          ]
        },
        {
          num: '4', icone: 'megaphone', court: 'Créateurs de contenu', titre: 'Promotion du jeu concours par un ou plusieurs créateur(s) de contenu',
          blocs: [
            'Dans le cas où la promotion du Jeu est effectuée par un ou plusieurs créateurs de contenu (ci-après les « {b}Influenceurs{/b} »), ces derniers ne sont en aucun cas co-organisateurs du Jeu, ils procèdent uniquement à la promotion du jeu concours.',
            'L’Organisateur décline toute responsabilité, civile ou pénale, à l’égard de tout manquement, déclaration, acte ou omission imputable aux Influenceurs, notamment dans l’hypothèse où ces derniers outrepasseraient leur mission de promotion du Jeu.'
          ]
        },
        {
          num: '5', icone: 'fileText', court: 'Modalités de participation', titre: 'Modalités de participation',
          blocs: [
            'Pour participer, le Participant doit, pour valider sa participation au Jeu :',
            { ul: [
              'Compléter le formulaire d’inscription et fournir les documents demandés.'
            ] },
            'Toute participation incomplète, erronée ou réalisée après la date limite sera considérée comme nulle.'
          ]
        },
        {
          num: '6', icone: 'target', court: 'Désignation des gagnants', titre: 'Désignation des gagnants',
          blocs: [
            'Les gagnants seront désignés par tirage au sort parmi les Participants ayant rempli les critères de participation énumérés aux article 3 et 5 des présentes.',
            { ul: [
              'Un tirage au sort sera effectué quotidiennement pour les « lots quotidiens », à 14h00 le 20/10/2026 et chaque jour à 10h30 entre le 21/10/2026 et le 01/11/2026 inclus par {b}tirage au sort logiciel aléatoire{/b}.'
            ] },
            'Un tirage au sort pour le « lot principal » sera effectué le lundi 02 novembre 2026 à 15h00 par {b}tirage au sort logiciel aléatoire{/b}.',
            'Les gagnants seront informés directement par l’Organisateur par téléphone dans un délai maximal de 30 minutes suivant le tirage pour les lots quotidiens et par mail et/ou téléphone dans un délai maximal de 30 jours pour le lot principal.'
          ]
        },
        {
          num: '7', icone: 'trophy', court: 'Dotations', titre: 'Désignation et remise des dotations',
          blocs: [
            '{b}7.1.{/b} Le Jeu est doté des dotations (ci-après désignée les « {b}Dotation(s){/b} ») suivantes :',
            { ul: [
              '{b}Lots quotidiens :{/b} les lots mis en jeu à chaque tirage quotidien sont détaillés jour par jour ci-dessous, cette liste pourra être complétée.',
              '{b}Lot principal :{/b} une sortie pour 2 personnes sur l’Ocean Fifty UpWind by MerConcept ; cette navigation aura lieu en avril ou mai 2027, les éventuels frais de déplacement et/ou d’hébergement sont à la charge du Gagnant.'
            ] },
            { h3: 'Mardi 20 octobre 2026' },
            { ul: [
              '3 packs de 2 places pour une place en VIP pour les parades dans les écluses (aucun remboursement / reprogrammation en cas de changement du programme et sous réserve de places disponibles en espace VIP) ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Mercredi 21 octobre 2026' },
            { ul: [
              '3 packs de 2 places pour le Festival de film de MerConcept (le 22/10 de 19h00 à 22h00 au Théâtre Chateaubriand, Saint-Malo) ;',
              '3 packs de 2 places pour une place en VIP pour les parades dans les écluses (aucun remboursement / reprogrammation en cas de changement du programme et sous réserve de places disponibles en espace VIP) ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Jeudi 22 octobre 2026' },
            { ul: [
              '7 packs de 2 places pour le Festival de film de MerConcept (de 19h00 à 22h00 au Théâtre Chateaubriand, Saint-Malo) ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Vendredi 23 octobre 2026' },
            { ul: [
              '3 packs de 2 places pour une place en VIP pour les parades dans les écluses (aucun remboursement / reprogrammation en cas de changement du programme et sous réserve de places disponibles en espace VIP) ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Samedi 24 octobre 2026' },
            { ul: [
              '5 packs de 2 places pour la visite du Vintage Multi « We Explore » à 15h30 ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Dimanche 25 octobre 2026' },
            { ul: [
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Lundi 26 octobre 2026' },
            { ul: [
              '5 packs de 2 places pour la visite du Vintage Multi « We Explore » à 15h30 ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Mardi 27 octobre 2026' },
            { ul: [
              '5 packs de 2 places pour la visite du Vintage Multi « We Explore » à 15h30 ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Mercredi 28 octobre 2026' },
            { ul: [
              '2 packs de 2 places pour visiter l’Ocean Fifty « UpWind by MerConcept » (de 16h00 à 16h30) ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Jeudi 29 octobre 2026' },
            { ul: [
              '2 packs de 2 places pour visiter l’Ocean Fifty « UpWind by MerConcept » (de 16h00 à 16h30) ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Vendredi 30 octobre 2026' },
            { ul: [
              '3 packs de 2 places pour une place en VIP pour les parades dans les écluses (aucun remboursement / reprogrammation en cas de changement du programme et sous réserve de places disponibles en espace VIP) ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Samedi 31 octobre 2026' },
            { ul: [
              '3 packs de 2 places pour une place en VIP pour les parades dans les écluses (aucun remboursement / reprogrammation en cas de changement du programme et sous réserve de places disponibles en espace VIP) ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            { h3: 'Dimanche 1er novembre 2026' },
            { ul: [
              '5 packs de 2 places pour le Live Départ avec Sailorz au Palais du Grand Large ;',
              '3 packs de 2 places pour une visite des coulisses de la course et des pontons (45-60 minutes) ;',
              '1 kg de café « Café Joyeux », marque inclusive et solidaire ;',
              'Une carte Avantage (Jeune, Adulte ou Senior) SNCF ;',
              'Un Full Pack Virtual Regatta pour la Route du Rhum - Destination Guadeloupe 2026.'
            ] },
            'Les éventuels frais de livraison des dotations sont pris en charge par l’Organisateur.',
            'Les lots ne sont ni échangeables, ni remboursables, ni cessibles. L’Organisateur se réserve le droit de remplacer les lots par des produits de nature et de valeur équivalentes en cas de nécessité.',
            '{b}7.2.{/b} Le tirage au sort des gagnants est effectué par un logiciel aléatoire dans le back-office du site internet suivant {a:/}https://www.routedurhum.com/{/a}.',
            '{b}7.3.{/b} Une fois que l’Organisateur aura contacté les gagnants pour les informer, ils devront communiquer à l’Organisateur les éléments suivants :',
            { ul: [
              'Justificatif de domicile ;',
              'D’éventuelles précisions sur le justificatif de transport ;',
              'Nom et prénom.'
            ] },
            'En outre, en cas d’impossibilité pour l’Organisateur de :',
            { ul: [
              'Délivrer aux Gagnants les Dotations remportées, et ce quelle qu’en soit la cause, l’Organisateur se réserve le droit d’y substituer une Dotation de valeur équivalente, ce que tout Participant consent,',
              'De contacter et d’obtenir les informations susmentionnées de la part des Gagnants dans un délai maximal de 1 heure (lots quotidiens) ou de 15 jours (lot principal) à compter de la prise de contact par email et/ou téléphone l’Organisateur se réserve le droit de remettre la Dotation en jeu.'
            ] },
            'Aucun message ne sera envoyé aux Participants n’ayant pas remporté les dotations, seuls les Gagnants seront contactés par l’Organisateur.'
          ]
        },
        {
          num: '8', icone: 'alert', court: 'Responsabilité', titre: 'Responsabilité',
          blocs: [
            'La responsabilité de l’Organisateur ne pourra être engagée en cas de force majeure ou d’événements indépendants de sa volonté empêchant le bon déroulement du Jeu.',
            'L’Organisateur ne saurait être tenu responsable en cas de problèmes de connexion, de défaillances techniques ou de perte de données.',
            'L’Organisateur pourra annuler tout ou partie du Jeu s’il apparaît que des fraudes sont intervenues. A ce titre, il se réserve, le droit de ne pas attribuer les Dotations aux fraudeurs.',
            'L’Organisateur ne saurait voir sa responsabilité engagée du fait de l’impossibilité de contacter les Gagnants. A ce titre, l’Organisateur ne pourra pas être responsable des erreurs éventuelles portant sur l’adresse postale communiquée par les Gagnants.',
            'En outre, l’Organisateur ne saurait voir sa responsabilité engagée en cas d’une quelconque complication liée à la livraison des Dotations (retard de livraison, erreur de livraison, Dotation endommagée, etc.).',
            'Par ailleurs, l’Organisateur décline toute responsabilité pour tous les incidents qui pourraient survenir lors de la jouissance de la Dotation attribuée et/ou du fait et/ou des conséquences de sa mauvaise utilisation.',
            'L’Organisateur pourra annuler tout ou partie du Jeu-concours s’il apparaît que des fraudes sont intervenues sous quelque forme que ce soit, notamment de manière informatique dans le cadre de la participation au Jeu-concours.'
          ]
        },
        {
          num: '9', icone: 'lock', court: 'Données personnelles', titre: 'Protection des données à caractère personnel',
          blocs: [
            '{b}9.1.{/b} L’Organisateur se conforme au cadre légal ou réglementaire applicable en matière de protection des données à caractère personnel, en particulier la loi Informatique et Libertés n° 78-17 du 6 janvier 1978 modifiée ainsi que le règlement (UE) 2016/679 (RGPD).',
            'Les termes utilisés dans le présent article sont définis tel qu’indiqué dans le RGPD.',
            'Dans le cadre de l’exécution du jeu concours, l’Organisateur sera amené à traiter des données à caractère personnel du/des Participants (ci-après dénommées les « {b}Données{/b} ») pour son propre compte et pour ses propres finalités en qualité de responsable de traitement.',
            '{b}9.2.{/b} L’Organisateur collecte et traite les données personnelles du/des Participants suivantes :',
            { ul: [
              'Prénom ;',
              'Nom ;',
              'Date de naissance ;',
              'Numéro de téléphone ;',
              'Adresse email ;',
              'Justificatif de domicile pour les Gagnants.'
            ] },
            '{b}9.3.{/b} L’Organisateur collecte et traite des Données du/des Participant(s) pour les finalités suivantes :',
            { ul: [
              'Enregistrement de la participation du/des Participants ;',
              'Prise de contact avec le/les gagnants et livraison des dotations ;',
              'Traitement des éventuelles réclamations.'
            ] },
            '{b}9.4.{/b} Les données personnelles sont destinées à l’Organisateur. Dans la stricte limite des finalités énoncées, elles sont transmises aux sous-traitants suivants :',
            { ul: [
              'Le prestataire en charge de l’hébergement du site internet (outil utilisé pour le tirage au sort).'
            ] },
            'Ces sous-traitants interviennent uniquement sur instructions de l’Organisateur et présentent les garanties requises par le RGPD.',
            '{b}9.5.{/b} Les données collectées sont conservées pendant une durée de 1 an.',
            '{b}9.6.{/b} Les personnes concernées par le traitement de leurs Données peuvent exercer leurs droits d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité, auprès de OC SPORT PEN DUICK aux coordonnées suivantes :',
            '{a:mailto:rgpd@ocsport.com}rgpd@ocsport.com{/a} ;',
            '6 rue du Sous-Marin Vénus – Zac de Keroman 56100 Lorient.',
            'En cas de litige non résolu, le participant peut adresser une réclamation auprès de la CNIL (www.cnil.fr).',
            



            'Pour en savoir plus sur la manière dont OC Sport traite les données personnelles, consultez la {a:/politique-de-confidentialite}politique de confidentialité{/a} du site.'
          ]
        },
        {
          num: '10', icone: 'gavel', court: 'Litiges et loi applicable', titre: 'Règlement des litiges et loi applicable',
          blocs: [
            'Le présent règlement de jeu est soumis à la loi française.',
            'La participation au Jeu implique l’acceptation sans réserve du présent règlement. En cas de difficulté d’interprétation ou d’application, les décisions de l’Organisateur seront souveraines et sans appel.',
            'Il ne sera répondu à aucune demande ou réclamation téléphonique concernant l’application ou l’interprétation du Règlement. Toute contestation ou réclamation relative au Jeu-concours devra être formulée par écrit à l’adresse de l’Organisateur au 6 rue du Sous-Marin Vénus – Zac de Keroman 56100 Lorient.',
            'Plus aucune contestation ne sera prise en compte huit (8) jours après la clôture du Jeu.'
          ]
        }
      ]
    },
    {
      id: 'le-juste-temps',
      actif: true,
      icone: 'clock',
      nom: 'Le Juste Temps',
      nature: { fr: 'Jeu-concours', en: 'Prize competition' },
      





      debut: '2026-10-13',
      fin: '2026-11-02',
      publieLe: '2026-10-12',
      version: '2026-10-12',
      organisateur: 'OC Sport Pen Duick',
      participer: { href: '/mon-espace-rhum?jeu=le-juste-temps', fr: 'Mon Espace Rhum, « Jeux concours »', en: 'My Espace Rhum, “Competitions”' },
      pdf: '',
      articles: [
        {
          num: '1', icone: 'building', court: 'Description', titre: 'Description',
          blocs: [
            'La société {b}OC SPORT PEN DUICK{/b}, au capital de 884 000,00 €, enregistrée au RCS de Lorient sous le numéro 521 573 394, dont le siège social est situé 6 rue du Sous-Marin Vénus - 56100 Lorient (ci-après « {b}l’Organisateur{/b} »), organise, dans le cadre de l’édition 2026 de la Route du Rhum, un jeu-concours gratuit et sans obligation d’achat, intitulé « Le Juste Temps » (ci-après le « {b}Jeu{/b} »), accessible dans l’Espace Rhum du site officiel de la course, à l’adresse suivante : {a:/mon-espace-rhum}https://www.routedurhum.com/mon-espace-rhum{/a}.',
            'Le gagnant sera désigné selon les conditions définies à l’article 6 du présent règlement (ci-après le « {b}Règlement{/b} »).',
            'Le Règlement est disponible à l’adresse {a:/reglements#le-juste-temps}https://www.routedurhum.com/reglements#le-juste-temps{/a} et peut également être communiqué, à titre gratuit, sur simple demande formulée auprès de l’Organisateur, à l’adresse mentionnée ci-dessus.'
          ]
        },
        {
          num: '2', icone: 'calendarDays', court: 'Durée du jeu', titre: 'Durée du jeu',
          blocs: [
            'Le Jeu se déroule du 13/10/2026 à 9h00 jusqu’au 02/11/2026 à 12h00 (heure de Paris).',
            'L’Organisateur se réserve la possibilité de réduire ou de prolonger la durée du Jeu.'
          ]
        },
        {
          num: '3', icone: 'listChecks', court: 'Conditions de participation', titre: 'Conditions de participation',
          blocs: [
            '{b}3.1.{/b} Le Jeu est totalement gratuit.',
            '{b}3.2.{/b} Le Jeu est ouvert à toute personne physique majeure résidant en France métropolitaine et les DROM, disposant d’un accès internet et d’un compte Mon Espace Rhum sur le site {a:/}https://www.routedurhum.com{/a} (ci-après dénommé le « {b}Participant{/b} »).',
            '{b}3.3.{/b} La participation au Jeu-concours implique l’acceptation sans réserve du Règlement dans son intégralité par chaque Participant. L’Organisateur se réserve le droit de disqualifier tout Participant qui ne respecterait pas le Règlement.',
            '{b}3.4.{/b} Les collaborateurs de l’Organisateur ne sont pas autorisés à participer au Jeu.',
            '{b}3.5.{/b} La participation est limitée à une seule participation par foyer (même nom, même adresse).'
          ]
        },
        {
          num: '4', icone: 'megaphone', court: 'Créateurs de contenu', titre: 'Promotion du jeu concours par un ou plusieurs créateur(s) de contenu',
          blocs: [
            'Dans le cas où la promotion du Jeu est effectuée par un ou plusieurs créateurs de contenu (ci-après les « {b}Influenceurs{/b} »), ces derniers ne sont en aucun cas co-organisateurs du Jeu, ils procèdent uniquement à la promotion du jeu concours.',
            'L’Organisateur décline toute responsabilité, civile ou pénale, à l’égard de tout manquement, déclaration, acte ou omission imputable aux Influenceurs, notamment dans l’hypothèse où ces derniers outrepasseraient leur mission de promotion du Jeu.'
          ]
        },
        {
          num: '5', icone: 'fileText', court: 'Modalités de participation', titre: 'Modalités de participation',
          blocs: [
            'Pour participer, le Participant doit, pour valider sa participation au Jeu :',
            { ul: [
              'se connecter sur le site Route du Rhum et créer son compte Mon Espace Rhum ;',
              'renseigner, dans la fenêtre du Jeu, un temps de course pour chacune des six classes de la course, puis valider ses pronostics avant la clôture du Jeu ;',
              'respecter les conditions d’utilisation du site concerné.'
            ] },
            'Toute participation incomplète, erronée ou réalisée après la date limite sera considérée comme nulle.'
          ]
        },
        {
          num: '6', icone: 'target', court: 'Désignation du gagnant', titre: 'Désignation du gagnant',
          blocs: [
            '{b}6.1.{/b} Chaque Participant indique, pour chacune des six classes de la course (Ultim, Ocean Fifty, IMOCA, Class40, Vintage Mono, Vintage Multi), le temps de course qu’il prévoit pour le premier bateau de la classe à franchir la ligne d’arrivée à Pointe-à-Pitre, en jours, heures, minutes et secondes. Les pronostics peuvent être modifiés jusqu’à la clôture du Jeu ; seuls ceux enregistrés à la clôture sont pris en compte.',
            '{b}6.2.{/b} Le temps de référence d’une classe est le temps de course officiel du premier bateau de cette classe, tel que publié par la Direction de course.',
            '{b}6.3.{/b} Pour chaque classe, l’écart du Participant est la différence, en valeur absolue, entre son pronostic et le temps de référence, divisée par le temps de référence. Le score du Participant est la moyenne de ses écarts sur les classes retenues. Le gagnant est le Participant dont le score est le plus faible, parmi les Participants ayant rempli les critères de participation énumérés aux articles 3 et 5 des présentes.',
            '{b}6.4.{/b} Une classe dont aucun bateau ne franchit la ligne d’arrivée dans les délais de la course n’est pas retenue : elle ne compte pour aucun Participant, et le score se calcule sur les autres classes.',
            '{b}6.5.{/b} En cas d’égalité de score, le Participant dont la dernière modification des pronostics est la plus ancienne est désigné gagnant. Si l’égalité persiste, le gagnant est désigné par tirage au sort parmi les Participants à égalité.',
            '{b}6.6.{/b} Le gagnant sera informé directement par l’Organisateur par email ou appel téléphonique dans un délai maximal de 2 jours après l’arrivée du premier bateau de la dernière classe.'
          ]
        },
        {
          num: '7', icone: 'trophy', court: 'Dotation', titre: 'Désignation et remise des dotations',
          blocs: [
            '{b}7.1.{/b} Le Jeu est doté de la dotation suivante :',
            { ul: [
              'une montre officielle de la Route du Rhum x Alpina, d’une valeur commerciale de 1 095 € TTC.'
            ] },
            'Les frais de livraison de la dotation sont pris en charge par l’Organisateur. Les lots ne sont ni échangeables, ni remboursables, ni cessibles. L’Organisateur se réserve le droit de remplacer les lots par des produits de nature et de valeur équivalentes en cas de nécessité.',
            '{b}7.2.{/b} Une fois que l’Organisateur aura contacté le gagnant pour l’informer, il devra communiquer à l’Organisateur les éléments suivants :',
            { ul: [
              'nom et prénom ;',
              'adresse postale ;',
              'numéro de téléphone ;',
              'adresse email.'
            ] },
            'En outre, en cas d’impossibilité pour l’Organisateur de :',
            { ul: [
              'délivrer au Gagnant la Dotation remportée, et ce quelle qu’en soit la cause, l’Organisateur se réserve le droit d’y substituer une Dotation de valeur équivalente, ce que tout Participant consent ;',
              'contacter et obtenir les informations susmentionnées de la part du Gagnant dans un délai maximal de 48 heures à compter de la prise de contact par email et/ou appel, l’Organisateur se réserve le droit de remettre la Dotation en jeu.'
            ] },
            'Aucun message ne sera envoyé aux Participants n’ayant pas remporté la dotation, seul le Gagnant sera contacté par l’Organisateur.'
          ]
        },
        {
          num: '8', icone: 'alert', court: 'Responsabilité', titre: 'Responsabilité',
          blocs: [
            'La responsabilité de l’Organisateur ne pourra être engagée en cas de force majeure ou d’événements indépendants de sa volonté empêchant le bon déroulement du Jeu.',
            'L’Organisateur ne saurait être tenu responsable en cas de problèmes de connexion, de défaillances techniques, de perte de données ou de tout autre problème lié à l’utilisation du site.',
            'L’Organisateur pourra annuler tout ou partie du Jeu s’il apparaît que des fraudes sont intervenues. À ce titre, il se réserve le droit de ne pas attribuer les Dotations aux fraudeurs.',
            'L’Organisateur ne saurait voir sa responsabilité engagée du fait de l’impossibilité de contacter le Gagnant. À ce titre, l’Organisateur ne pourra pas être responsable des erreurs éventuelles portant sur l’adresse postale ou email communiquée par le Gagnant.',
            'En outre, l’Organisateur ne saurait voir sa responsabilité engagée en cas d’une quelconque complication liée à la livraison des Dotations (retard de livraison, erreur de livraison, Dotation endommagée, etc).',
            'Par ailleurs, l’Organisateur décline toute responsabilité pour tous les incidents qui pourraient survenir lors de la jouissance de la Dotation attribuée et/ou du fait et/ou des conséquences de sa mauvaise utilisation.',
            'L’Organisateur pourra annuler tout ou partie du Jeu-concours s’il apparaît que des fraudes sont intervenues sous quelque forme que ce soit, notamment de manière informatique dans le cadre de la participation au Jeu-concours.'
          ]
        },
        {
          num: '9', icone: 'lock', court: 'Données personnelles', titre: 'Protection des données à caractère personnel',
          blocs: [
            '{b}9.1.{/b} L’Organisateur se conforme au cadre légal ou réglementaire applicable en matière de protection des données à caractère personnel, en particulier la loi Informatique et Libertés n° 78-17 du 6 janvier 1978 modifiée ainsi que le règlement (UE) 2016/679 (RGPD).',
            'Les termes utilisés dans le présent article sont définis tel qu’indiqué dans le RGPD.',
            'Dans le cadre de l’exécution du jeu concours, l’Organisateur sera amené à traiter des données à caractère personnel du/des Participants (ci-après dénommées les « {b}Données{/b} ») pour son propre compte et pour ses propres finalités en qualité de responsable de traitement.',
            '{b}9.2.{/b} L’Organisateur collecte et traite les données personnelles du Participant suivantes :',
            { ul: [
              'Nom ;',
              'Prénom ;',
              'Date de naissance ;',
              'Adresse email ;',
              'Numéro de téléphone.'
            ] },
            '{b}9.3.{/b} L’Organisateur collecte et traite des Données du Participant pour les finalités suivantes :',
            { ul: [
              'enregistrement de la participation du Participant ;',
              'prise de contact avec le gagnant et livraison des dotations ;',
              'traitement des éventuelles réclamations.'
            ] },
            '{b}9.4.{/b} Les données personnelles sont destinées à l’Organisateur. Dans la stricte limite des finalités énoncées, elles sont transmises aux sous-traitants suivants :',
            { ul: [
              'le prestataire en charge de l’hébergement du site internet.'
            ] },
            'Ces sous-traitants interviennent uniquement sur instructions de l’Organisateur et présentent les garanties requises par le RGPD.',
            '{b}9.5.{/b} Les données collectées sont conservées pendant une durée de 1 an.',
            '{b}9.6.{/b} Les personnes concernées par le traitement de leurs Données peuvent exercer leurs droits d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité, auprès de OC SPORT PEN DUICK aux coordonnées suivantes :',
            '{a:mailto:rgpd@ocsport.com}rgpd@ocsport.com{/a} ;',
            '6 rue du Sous-Marin Vénus - Zac de Keroman 56100 Lorient.',
            'En cas de litige non résolu, le participant peut adresser une réclamation auprès de la CNIL (www.cnil.fr).',
            'Pour en savoir plus sur la manière dont OC Sport traite les données personnelles, consultez la {a:/politique-de-confidentialite}politique de confidentialité{/a} du site.'
          ]
        },
        {
          num: '10', icone: 'gavel', court: 'Litiges et loi applicable', titre: 'Règlement des litiges et loi applicable',
          blocs: [
            'Le présent règlement de jeu est soumis à la loi française.',
            'La participation au Jeu implique l’acceptation sans réserve du présent règlement. En cas de difficulté d’interprétation ou d’application, les décisions de l’Organisateur seront souveraines et sans appel.',
            'Il ne sera répondu à aucune demande ou réclamation téléphonique concernant l’application ou l’interprétation du Règlement. Toute contestation ou réclamation relative au Jeu-concours devra être formulée par écrit à l’adresse de l’Organisateur au 6 rue du Sous-Marin Vénus - Zac de Keroman 56100 Lorient.',
            'Plus aucune contestation ne sera prise en compte huit (8) jours après la clôture du Jeu.'
          ]
        }
      ]
    },
    {
      







      id: 'jeu-de-la-roue',
      actif: true,
      icone: 'shipWheel',
      nom: 'Le jeu de la roue',
      nature: { fr: 'Jeu-concours', en: 'Prize competition' },
      debut: '2026-10-18',
      fin: '2026-11-01',
      publieLe: '2026-10-17',
      version: '2026-10-17',
      organisateur: 'OC Sport Pen Duick',
      participer: { href: '/mon-espace-rhum?go=roue', fr: 'Mon Espace Rhum, « Jeux concours »', en: 'My Espace Rhum, “Competitions”' },
      pdf: '',
      articles: [
        {
          num: '1', icone: 'building', court: 'Description', titre: 'Description',
          blocs: [
            'La société {b}OC SPORT PEN DUICK{/b}, au capital de 884 000,00 €, enregistrée au RCS de Lorient sous le numéro 521 573 394, dont le siège social est situé 6 rue du Sous-Marin Vénus - 56100 Lorient (ci-après « {b}l’Organisateur{/b} »), organise, dans le cadre de l’édition 2026 de la Route du Rhum, un jeu-concours gratuit et sans obligation d’achat, intitulé « Le jeu de la roue » (ci-après le « {b}Jeu{/b} »), accessible sur la plateforme « Mon espace Rhum » via l’url suivante : {a:/mon-espace-rhum}https://www.routedurhum.com/mon-espace-rhum{/a}',
            'Le gagnant sera désigné par tirage au sort en suivant les conditions définies ci-après par le présent règlement (ci-après le « {b}Règlement{/b} »).',
            'Le Règlement est disponible : {a:/reglements#jeu-de-la-roue}https://www.routedurhum.com/reglements#jeu-de-la-roue{/a} et peut également être communiqué, à titre gratuit, sur simple demande formulée auprès de l’Organisateur, à l’adresse mentionnée ci-dessus.'
          ]
        },
        {
          num: '2', icone: 'calendarDays', court: 'Durée du jeu', titre: 'Durée du jeu',
          blocs: [
            'Le Jeu se déroule du 18/10/2026 à 00h01 jusqu’au 01/11/2026 à 12h00.',
            'L’Organisateur se réserve la possibilité de réduire ou de prolonger la durée du Jeu.'
          ]
        },
        {
          num: '3', icone: 'listChecks', court: 'Conditions de participation', titre: 'Conditions de participation',
          blocs: [
            '{b}3.1.{/b} Le Jeu est totalement gratuit.',
            '{b}3.2.{/b} Le Jeu est ouvert à toute personne physique majeure résidant en France métropolitaine ou Guadeloupe (ci-après dénommé le « {b}Participant{/b} »), disposant d’un accès internet et d’un compte « Mon Espace Rhum ».',
            '{b}3.3.{/b} La participation au Jeu-concours implique l’acceptation sans réserve du Règlement dans son intégralité par chaque Participant. L’Organisateur se réserve le droit de disqualifier tout Participant qui ne respecterait pas le Règlement.',
            '{b}3.4.{/b} Les collaborateurs de l’Organisateur ne sont pas autorisés à participer au Jeu.',
            '{b}3.5.{/b} Une seule participation par compte « Mon Espace Rhum ».'
          ]
        },
        {
          num: '4', icone: 'megaphone', court: 'Créateurs de contenu', titre: 'Promotion du jeu concours par un ou plusieurs créateur(s) de contenu',
          blocs: [
            'Dans le cas où la promotion du Jeu est effectuée par un ou plusieurs créateurs de contenu (ci-après les « {b}Influenceurs{/b} »), ces derniers ne sont en aucun cas co-organisateurs du Jeu, ils procèdent uniquement à la promotion du jeu concours.',
            'L’Organisateur décline toute responsabilité, civile ou pénale, à l’égard de tout manquement, déclaration, acte ou omission imputable aux Influenceurs, notamment dans l’hypothèse où ces derniers outrepasseraient leur mission de promotion du Jeu.'
          ]
        },
        {
          num: '5', icone: 'fileText', court: 'Modalités de participation', titre: 'Modalités de participation',
          blocs: [
            'Pour participer, le Participant doit, pour valider sa participation au Jeu :',
            { ul: [
              'Se connecter sur le site de la Route du Rhum Destination Guadeloupe sur « Mon Espace Rhum » et cliquer sur le « jeu de la roue »'
            ] },
            'Toute participation incomplète, erronée ou réalisée après la date limite sera considérée comme nulle.'
          ]
        },
        {
          num: '6', icone: 'target', court: 'Désignation des gagnants', titre: 'Désignation des gagnants',
          blocs: [
            'Les gagnants seront désignés de manière instantanée et aléatoire, à l’issue de leur participation au jeu, parmi les Participants ayant actionné la roue et obtenu un résultat correspondant à une case gagnante, à l’exclusion des cases portant la mention « Perdu » (n’ouvrant droit à aucun gain), sous réserve du respect de l’ensemble des conditions de participation prévues aux articles 3 et 5 du présent règlement.'
          ]
        },
        {
          num: '7', icone: 'trophy', court: 'Dotations', titre: 'Désignation et remise des dotations',
          blocs: [
            '{b}7.1.{/b} Le Jeu est doté des dotations suivantes :',
            { ul: [
              'La peluche Tymal, d’une valeur commerciale de 29 € TTC.',
              'Une gourde de la Route du Rhum - destination Guadeloupe 2026, d’une valeur commerciale de 7,92 € TTC.',
              'Un Totebag de la Route du Rhum - destination Guadeloupe 2026, d’une valeur commerciale de 10 € TTC.',
              'Une réduction sur la boutique en ligne Armor Lux de -10 %',
              'Une casquette de la Route du Rhum - destination Guadeloupe 2026, d’une valeur commerciale de 29 € TTC.',
              'Une paire de chaussette de la Route du Rhum - destination Guadeloupe 2026, d’une valeur commerciale de 6,72 € TTC.',
              'Une case « perdu » : aucun lot n’est distribué'
            ] },
            'Les frais de livraison de la dotation sont pris en charge par l’Organisateur.',
            'Les lots ne sont ni échangeables, ni remboursables, ni cessibles. L’Organisateur se réserve le droit de remplacer les lots par des produits de nature et de valeur équivalentes en cas de nécessité.',
            '{b}7.2.{/b} Une fois que le gagnant est informé de son lot il devra choisir la manière dont il le recevra.',
            '{b}Remise en main propre{/b} : le lot pourra être retiré sur le village départ de la Route du Rhum - Destination Guadeloupe, à Saint-Malo, jusqu’au 1er novembre 2026 inclus sur présentation d’un code ou d’un QR code destiné au retrait du lot. Pour cela rendez vous à l’office de tourisme tous les jours de 14h à 15h.',
            '{b}Envoi par voie postale{/b} : le gagnant devra communiquer à l’Organisateur l’ensemble des informations nécessaires à l’expédition de son lot, à savoir : ses nom, prénom, adresse postale complète, code postal, ville et numéro de téléphone.',
            'En outre, en cas d’impossibilité pour l’Organisateur de : délivrer aux Gagnants la Dotations remportée, et ce quelle qu’en soit la cause, l’Organisateur se réserve le droit d’y substituer une Dotation de valeur équivalente, ce que tout Participant consent.'
          ]
        },
        {
          num: '8', icone: 'alert', court: 'Responsabilité', titre: 'Responsabilité',
          blocs: [
            'La responsabilité de l’Organisateur ne pourra être engagée en cas de force majeure ou d’événements indépendants de sa volonté empêchant le bon déroulement du Jeu.',
            'L’Organisateur ne saurait être tenu responsable en cas de problèmes de connexion, de défaillances techniques, de perte de données ou de tout autre problème lié à l’utilisation de la plateforme « Mon espace Rhum ».',
            'L’Organisateur pourra annuler tout ou partie du Jeu s’il apparaît que des fraudes sont intervenues. A ce titre, il se réserve, le droit de ne pas attribuer les Dotations aux fraudeurs.',
            'L’Organisateur ne saurait voir sa responsabilité engagée du fait de l’impossibilité de contacter les Gagnants. A ce titre, l’Organisateur ne pourra pas être responsable des erreurs éventuelles portant sur l’adresse postale communiquée par les Gagnants.',
            'En outre, l’Organisateur ne saurait voir sa responsabilité engagée en cas d’une quelconque complication liée à la livraison des Dotations (retard de livraison, erreur de livraison, Dotation endommagée, etc).',
            'Par ailleurs, l’Organisateur décline toute responsabilité pour tous les incidents qui pourraient survenir lors de la jouissance de la Dotation attribuée et/ou du fait et/ou des conséquences de sa mauvaise utilisation.',
            'L’Organisateur pourra annuler tout ou partie du Jeu-concours s’il apparaît que des fraudes sont intervenues sous quelque forme que ce soit, notamment de manière informatique dans le cadre de la participation au Jeu-concours.'
          ]
        },
        {
          num: '9', icone: 'lock', court: 'Données personnelles', titre: 'Protection des données à caractère personnel',
          blocs: [
            '{b}9.1.{/b} L’Organisateur se conforme au cadre légal ou réglementaire applicable en matière de protection des données à caractère personnel, en particulier la loi Informatique et Libertés n° 78-17 du 6 janvier 1978 modifiée ainsi que le règlement (UE) 2016/679 (RGPD).',
            'Les termes utilisés dans le présent article sont définis tel qu’indiqué dans le RGPD.',
            'Dans le cadre de l’exécution du jeu concours, l’Organisateur sera amené à traiter des données à caractère personnel du/des Participants (ci-après dénommées les « {b}Données{/b} ») pour son propre compte et pour ses propres finalités en qualité de responsable de traitement.',
            '{b}9.2.{/b} L’Organisateur collecte et traite les données personnelles des Participants suivantes :',
            { ul: [
              'Nom',
              'Prénom',
              'Adresse email',
              'Numéro de téléphone',
              'Adresse postale'
            ] },
            '{b}9.3.{/b} L’Organisateur collecte et traite des Données des Participants pour les finalités suivantes :',
            { ul: [
              'Enregistrement de la participation des Participants ;',
              'Prise de contact avec les gagnants et livraison des dotations ;',
              'Traitement des éventuelles réclamations ;'
            ] },
            '{b}9.4.{/b} Les données personnelles sont destinées à l’Organisateur. Dans la stricte limite des finalités énoncées, elles sont transmises aux sous-traitants suivants :',
            { ul: [
              'Le prestataire en charge de l’hébergement du site internet ;'
            ] },
            'Ces sous-traitants interviennent uniquement sur instructions de l’Organisateur et présentent les garanties requises par le RGPD.',
            '{b}9.5.{/b} Les données collectées sont conservées pendant une durée de 1 an.',
            '{b}9.6.{/b} Les personnes concernées par le traitement de leurs Données peuvent exercer leurs droits d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité, auprès de OC SPORT PEN DUICK aux coordonnées suivantes :',
            '{a:mailto:rgpd@ocsport.com}rgpd@ocsport.com{/a} ;',
            '6 rue du Sous-Marin Vénus - Zac de Keroman 56100 Lorient.',
            'En cas de litige non résolu, le participant peut adresser une réclamation auprès de la CNIL (www.cnil.fr).'
          ]
        },
        {
          num: '10', icone: 'gavel', court: 'Litiges et loi applicable', titre: 'Règlement des litiges et loi applicable',
          blocs: [
            'Le présent règlement de jeu est soumis à la loi française.',
            'La participation au Jeu implique l’acceptation sans réserve du présent règlement. En cas de difficulté d’interprétation ou d’application, les décisions de l’Organisateur seront souveraines et sans appel.',
            'Il ne sera répondu à aucune demande ou réclamation téléphonique concernant l’application ou l’interprétation du Règlement. Toute contestation ou réclamation relative au Jeu-concours devra être formulée par écrit à l’adresse de l’Organisateur au 6 rue du Sous-Marin Vénus - Zac de Keroman 56100 Lorient.',
            'Plus aucune contestation ne sera prise en compte huit (8) jours après la clôture du Jeu.'
          ]
        }
      ]
    },
    {
      





      id: 'la-legende-du-rhum',
      actif: true,
      icone: 'trophy',
      nom: 'La légende du Rhum',
      nature: { fr: 'Jeu-concours', en: 'Prize competition' },
      debut: '2026-10-20',
      fin: '2026-12-02',
      publieLe: '2026-10-20',
       
      version: '2026-11-25',
      organisateur: 'OC Sport Pen Duick',
      participer: { href: '/mon-espace-rhum', fr: 'Mon Espace Rhum, « Le top 50 des fans »', en: 'My Espace Rhum, “Top 50 fans”' },
      pdf: '',
      articles: [
        {
          num: '1', icone: 'building', court: 'Description', titre: 'Description',
          blocs: [
            'La société {b}OC SPORT PEN DUICK{/b}, au capital de 884 000,00€, enregistrée au RCS de Lorient sous le numéro 521 573 394, dont le siège social est situé 6 rue du Sous-Marin Vénus - 56100 Lorient (ci-après « {b}l’Organisateur{/b} »), organise, dans le cadre de l’édition 2026 de la Route du Rhum, un jeu-concours gratuit et sans obligation d’achat, intitulé « La légende du rhum » (ci-après le « {b}Jeu{/b} »), accessible sur l’url suivante : {a:/mon-espace-rhum}https://www.routedurhum.com/mon-espace-rhum{/a}',
            'Le gagnant sera désigné suivant les conditions définies ci-après par le présent règlement (ci-après le « {b}Règlement{/b} »).',
            'Le Règlement est disponible : {a:/reglements#la-legende-du-rhum}routedurhum.com/reglements#la-legende-du-rhum{/a} et peut également être communiqué, à titre gratuit, sur simple demande formulée auprès de l’Organisateur, à l’adresse mentionnée ci-dessus.'
          ]
        },
        {
          num: '2', icone: 'calendarDays', court: 'Durée du jeu', titre: 'Durée du jeu',
          blocs: [
            'Le Jeu se déroule du 20/10/2026 à 22h00 jusqu’au 02/12/2026 à 23h59.',
            'L’Organisateur se réserve la possibilité de réduire ou de prolonger la durée du Jeu.'
          ]
        },
        {
          num: '3', icone: 'listChecks', court: 'Conditions de participation', titre: 'Conditions de participation',
          blocs: [
            '{b}3.1.{/b} Le Jeu est totalement gratuit.',
            '{b}3.2.{/b} Le Jeu est ouvert à toute personne physique majeure résidant en France métropolitaine, disposant d’un accès internet (ci-après dénommé le « {b}Participant{/b} »).',
            '{b}3.3.{/b} La participation au Jeu-concours implique l’acceptation sans réserve du Règlement dans son intégralité par chaque Participant. L’Organisateur se réserve le droit de disqualifier tout Participant qui ne respecterait pas le Règlement.',
            '{b}3.4.{/b} Les collaborateurs de l’Organisateur ne sont pas autorisés à participer au Jeu.',
            '{b}3.5.{/b} La participation est limitée à une seule participation par compte Mon Espace Rhum.'
          ]
        },
        {
          num: '4', icone: 'megaphone', court: 'Créateurs de contenu', titre: 'Promotion du jeu concours par un ou plusieurs créateur(s) de contenu',
          blocs: [
            'Dans le cas où la promotion du Jeu est effectuée par un ou plusieurs créateurs de contenu (ci-après les « {b}Influenceurs{/b} »), ces derniers ne sont en aucun cas co-organisateurs du Jeu, ils procèdent uniquement à la promotion du jeu concours.',
            'L’Organisateur décline toute responsabilité, civile ou pénale, à l’égard de tout manquement, déclaration, acte ou omission imputable aux Influenceurs, notamment dans l’hypothèse où ces derniers outrepasseraient leur mission de promotion du Jeu.'
          ]
        },
        {
          num: '5', icone: 'fileText', court: 'Modalités de participation', titre: 'Modalités de participation',
          blocs: [
            'Pour participer, les participants sont invités à se connecter à la rubrique « Mon Espace Rhum », accessible depuis le site officiel de la Route du Rhum – Destination Guadeloupe, afin de cumuler des badges et des points. Les points obtenus permettent aux participants de figurer dans un classement général établi à l’échelle de l’ensemble de la communauté d’internautes, leur position dans ce classement étant déterminée en fonction du nombre de points cumulés.',
            'Toute participation incomplète, erronée ou réalisée après la date limite sera considérée comme nulle.'
          ]
        },
        {
          num: '6', icone: 'target', court: 'Désignation du gagnant', titre: 'Désignation du gagnant',
          blocs: [
            'Le gagnant sera le Participant inscrit à Mon Espace Rhum ayant accumulé le plus grand nombre de points, sous réserve d’avoir respecté les critères de participation énumérés aux articles 3 et 5 des présentes. Les points sont attribués en fonction des diverses actions et interactions réalisées sur la plateforme. En cas d’égalité, un tirage au sort sera effectué parmi les participants ayant le même nombre de point.',
            'Le gagnant sera informé directement par l’Organisateur par {b}email et/ou appel téléphonique{/b} dans un délai maximal de {b}24{/b} heures suivant la clôture du Jeu.'
          ]
        },
        {
          num: '7', icone: 'trophy', court: 'Dotations', titre: 'Désignation et remise des dotations',
          blocs: [
            '{b}7.1.{/b} Le Jeu est doté des dotations suivantes :',
            { ul: [
              '{b}Une maquette d’un bateau de type Class40 aux couleurs de la Route du Rhum{/b}, d’une valeur commerciale de {b}3 000{/b}€ TTC.',
              '{b}Une paire de chaussettes de la Route du Rhum Armor Lux{/b}, d’une valeur commerciale de {b}19{/b}€ TTC.',
              '{b}Une Casquette de la Route du Rhum Armor Lux{/b}, d’une valeur commerciale de {b}29{/b}€ TTC.',
              '{b}Un sweat zippé officiel Armor Lux,{/b} d’une valeur commerciale de {b}75€{/b} TTC',
              '{b}Un ToteBag de la Route du Rhum Armor Lux{/b}, d’une valeur commerciale de {b}10{/b} € TTC.',
              '{b}La peluche Tymal Armor Lux{/b}, d’une valeur commerciale de {b}29{/b}€ TTC.',
              '{b}Une affiche de la Route du Rhum - destination Guadeloupe 2026 dédicacée par le vainqueur{/b}, d’une valeur commerciale de {b}16,90{/b}€ TTC.',
              '{b}Un tour en Ocean fifty lors de la course Tour de Belle-Île 2027{/b}, d’une valeur commerciale de {b}1 200{/b}€ TTC.',
              '{b}Une gourde Route du Rhum - Destination Guadeloupe 2026{/b}, d’une valeur commerciale de {b}12,90{/b}€ TTC.'
            ] },
            'Les frais de livraison de la dotation sont pris en charge par l’Organisateur.',
            'Les lots ne sont ni échangeables, ni remboursables, ni cessibles. L’Organisateur se réserve le droit de remplacer les lots par des produits de nature et de valeur équivalentes en cas de nécessité.',
            '{b}7.2.{/b} Une fois que l’Organisateur aura contacté le gagnant pour l’informer, il devra communiquer à l’Organisateur les éléments suivants :',
            { ul: [
              'nom et prénom ;',
              'numéro de téléphone ;',
              'adresse email.',
              'adresse postale'
            ] },
            'En outre, en cas d’impossibilité pour l’Organisateur de :',
            { ul: [
              'Délivrer au Gagnant la Dotations remportée, et ce quelle qu’en soit la cause, l’Organisateur se réserve le droit d’y substituer une Dotation de valeur équivalente, ce que tout Participant consent,',
              'De contacter et d’obtenir les informations susmentionnées de la part du Gagnant dans un délai maximal de 48 heures à compter de la prise de contact par mail ou téléphone l’Organisateur se réserve le droit de remettre la Dotation en jeu.'
            ] },
            'Aucun message ne sera envoyé aux Participants n’ayant pas remporté les dotations, seul le Gagnant sera contacté par l’Organisateur.'
          ]
        },
        {
          num: '8', icone: 'alert', court: 'Responsabilité', titre: 'Responsabilité',
          blocs: [
            'La responsabilité de l’Organisateur ne pourra être engagée en cas de force majeure ou d’événements indépendants de sa volonté empêchant le bon déroulement du Jeu.',
            'L’Organisateur ne saurait être tenu responsable en cas de problèmes de connexion, de défaillances techniques, de perte de données ou de tout autre problème lié à l’utilisation de la plateforme « Mon Espace Rhum ».',
            'L’Organisateur pourra annuler tout ou partie du Jeu s’il apparaît que des fraudes sont intervenues. A ce titre, il se réserve, le droit de ne pas attribuer les Dotations aux fraudeurs.',
            'L’Organisateur ne saurait voir sa responsabilité engagée du fait de l’impossibilité de contacter le Gagnant. A ce titre, l’Organisateur ne pourra pas être responsable des erreurs éventuelles portant sur l’adresse postale communiquée par le Gagnant.',
            'En outre, l’Organisateur ne saurait voir sa responsabilité engagée en cas d’une quelconque complication liée à la livraison des Dotations (retard de livraison, erreur de livraison, Dotation endommagée, etc).',
            'Par ailleurs, l’Organisateur décline toute responsabilité pour tous les incidents qui pourraient survenir lors de la jouissance de la Dotation attribuée et/ou du fait et/ou des conséquences de sa mauvaise utilisation.',
            'L’Organisateur pourra annuler tout ou partie du Jeu-concours s’il apparaît que des fraudes sont intervenues sous quelque forme que ce soit, notamment de manière informatique dans le cadre de la participation au Jeu-concours.'
          ]
        },
        {
          num: '9', icone: 'lock', court: 'Données personnelles', titre: 'Protection des données à caractère personnel',
          blocs: [
            '{b}9.1.{/b} L’Organisateur se conforme au cadre légal ou réglementaire applicable en matière de protection des données à caractère personnel, en particulier la loi Informatique et Libertés n° 78-17 du 6 janvier 1978 modifiée ainsi que le règlement (UE) 2016/679 (RGPD).',
            'Les termes utilisés dans le présent article sont définis tel qu’indiqué dans le RGPD.',
            'Dans le cadre de l’exécution du jeu concours, l’Organisateur sera amené à traiter des données à caractère personnel du Participant (ci-après dénommées les « {b}Données{/b} ») pour son propre compte et pour ses propres finalités en qualité de responsable de traitement.',
            '{b}9.2.{/b} L’Organisateur collecte et traite les données personnelles des Participants suivantes :',
            { ul: [
              'nom et prénom',
              'numéro de téléphone ;',
              'adresse email.',
              'adresse postale'
            ] },
            '{b}9.3.{/b} L’Organisateur collecte et traite des Données des Participants pour les finalités suivantes :',
            { ul: [
              'Enregistrement de la participation des Participants ;',
              'Prise de contact avec le gagnant et livraison des dotations ;',
              'Traitement des éventuelles réclamations ;'
            ] },
            '{b}9.4.{/b} Les données personnelles sont destinées à l’Organisateur. Dans la stricte limite des finalités énoncées, elles sont transmises aux sous-traitants suivants :',
            { ul: [
              'Le prestataire en charge de l’hébergement du site internet ;'
            ] },
            'Ces sous-traitants interviennent uniquement sur instructions de l’Organisateur et présentent les garanties requises par le RGPD.',
            '{b}9.5.{/b} Les données collectées sont conservées pendant une durée de 1 an.',
            '{b}9.6.{/b} Les personnes concernées par le traitement de leurs Données peuvent exercer leurs droits d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité, auprès de OC SPORT PEN DUICK aux coordonnées suivantes :',
            '{a:mailto:rgpd@ocsport.com}rgpd@ocsport.com{/a} ;',
            '6 rue du Sous-Marin Vénus – Zac de Keroman 56100 Lorient.',
            'En cas de litige non résolu, le participant peut adresser une réclamation auprès de la CNIL (www.cnil.fr).'
          ]
        },
        {
          num: '10', icone: 'gavel', court: 'Litiges et loi applicable', titre: 'Règlement des litiges et loi applicable',
          blocs: [
            'Le présent règlement de jeu est soumis à la loi française.',
            'La participation au Jeu implique l’acceptation sans réserve du présent règlement. En cas de difficulté d’interprétation ou d’application, les décisions de l’Organisateur seront souveraines et sans appel.',
            'Il ne sera répondu à aucune demande ou réclamation téléphonique concernant l’application ou l’interprétation du Règlement. Toute contestation ou réclamation relative au Jeu-concours devra être formulée par écrit à l’adresse de l’Organisateur au 6 rue du Sous-Marin Vénus – Zac de Keroman 56100 Lorient.',
            'Plus aucune contestation ne sera prise en compte huit (8) jours après la clôture du Jeu.'
          ]
        }
      ]
    },
    {
      







      id: 'questionnaire-espace-rhum',
      actif: true,
      icone: 'gift',
      nom: 'Questionnaire Mon Espace Rhum',
      nature: { fr: 'Jeu-concours', en: 'Prize competition' },
      debut: '2026-12-08',
      fin: '2026-12-31',
      publieLe: '2026-12-07',
      version: '2026-12-07',
      organisateur: 'OC Sport Pen Duick',
      participer: { href: '/mon-espace-rhum', fr: 'Le questionnaire « Je donne mon avis », depuis Mon Espace Rhum ou l’e-mail reçu', en: 'The “Je donne mon avis” survey, from My Espace Rhum or the e-mail received' },
      pdf: '',
      articles: [
        {
          num: '1', icone: 'building', court: 'Description', titre: 'Description',
          blocs: [
            'La société {b}OC SPORT PEN DUICK{/b}, au capital de 884 000,00€, enregistrée au RCS de Lorient sous le numéro 521 573 394, dont le siège social est situé 6 rue du Sous-Marin Vénus - 56100 Lorient (ci-après « {b}l’Organisateur{/b} »), organise, dans le cadre de l’édition 2026 de la Route du Rhum, un jeu-concours gratuit et sans obligation d’achat, intitulé « Questionnaire Mon Espace Rhum » (ci-après le « {b}Jeu{/b} »), accessible sur Mon Espace Rhum et sur l’url suivante : {a:/mon-espace-rhum}https://www.routedurhum.com/mon-espace-rhum{/a}',
            'Les gagnants seront désignés par tirage au sort en suivant les conditions définies ci-après par le présent règlement.',
            'Le Règlement est disponible : {a:/reglements#questionnaire-espace-rhum}https://www.routedurhum.com{/a} et peut également être communiqué, à titre gratuit, sur simple demande formulée auprès de l’Organisateur, à l’adresse mentionnée ci-dessus.'
          ]
        },
        {
          num: '2', icone: 'calendarDays', court: 'Durée du jeu', titre: 'Durée du jeu',
          blocs: [
            'Le Jeu se déroule du 08/12/2026 à 00h01 jusqu’au 31/12/2026 à 17h.',
            'L’Organisateur se réserve la possibilité de réduire ou de prolonger la durée du Jeu.'
          ]
        },
        {
          num: '3', icone: 'listChecks', court: 'Conditions de participation', titre: 'Conditions de participation',
          blocs: [
            '{b}3.1.{/b} Le Jeu est totalement gratuit.',
            '{b}3.2.{/b} Le Jeu est ouvert à toute personne physique majeure résidant en France métropolitaine, disposant d’un accès internet et d’un compte sur le réseau social utilisé.',
            '{b}3.3.{/b} La participation au Jeu-concours implique l’acceptation sans réserve du Règlement dans son intégralité par chaque Participant. L’Organisateur se réserve le droit de disqualifier tout Participant qui ne respecterait pas le Règlement.',
            '{b}3.4.{/b} Les collaborateurs de l’Organisateur ne sont pas autorisés à participer au Jeu.',
            '{b}3.5.{/b} La participation est limitée à une seule participation par foyer (même nom, même adresse).'
          ]
        },
        {
          num: '4', icone: 'megaphone', court: 'Créateurs de contenu', titre: 'Promotion du jeu concours par un ou plusieurs créateur(s) de contenu',
          blocs: [
            'Dans le cas où la promotion du Jeu est effectuée par un ou plusieurs créateurs de contenu (ci-après les « {b}Influenceurs{/b} »), ces derniers ne sont en aucun cas co-organisateurs du Jeu, ils procèdent uniquement à la promotion du jeu concours.',
            'L’Organisateur décline toute responsabilité, civile ou pénale, à l’égard de tout manquement, déclaration, acte ou omission imputable aux Influenceurs, notamment dans l’hypothèse où ces derniers outrepasseraient leur mission de promotion du Jeu.'
          ]
        },
        {
          num: '5', icone: 'fileText', court: 'Modalités de participation', titre: 'Modalités de participation',
          blocs: [
            'Pour participer, le Participant doit, pour valider sa participation au Jeu :',
            { ul: [
              'Se connecter sur son compte {a:/mon-espace-rhum}Mon Espace Rhum{/a} sur le site de la Route du Rhum ;',
              'Répondre au questionnaire « Je donne mon avis »',
              'Respecter les conditions d’utilisation du site concerné.'
            ] },
            'Toute participation incomplète, erronée ou réalisée après la date limite sera considérée comme nulle.'
          ]
        },
        {
          num: '6', icone: 'target', court: 'Désignation des 5 gagnants', titre: 'Désignation des 5 gagnants',
          blocs: [
            'Les gagnants seront désignés par tirage au sort parmi les Participants ayant rempli les critères de participation énumérés aux article 3 et 5 des présentes.',
            'Le tirage au sort sera effectué le 31/12/2026 à 17h par tirage au sort via un logiciel qui sélectionne les gagnants aléatoirement.',
            'Les gagnants seront informés directement par l’Organisateur par appel téléphonique / email dans un délai maximal de {b}7{/b} jours suivant le tirage.'
          ]
        },
        {
          num: '7', icone: 'trophy', court: 'Dotation', titre: 'Désignation et remise des dotations',
          blocs: [
            '{b}7.1.{/b} Le Jeu est doté de la dotation suivante :',
            { ul: [
              '{b}L’affiche officielle du vainqueur de la Route du Rhum - destination Guadeloupe dédicacée par Tom Laperche{/b}, d’une valeur commerciale de {b}18{/b}€ TTC.',
              'La dédicace n’a pas de prix !'
            ] },
            'Les frais de livraison de la dotation sont pris en charge par l’Organisateur.',
            'Les lots ne sont ni échangeables, ni remboursables, ni cessibles. L’Organisateur se réserve le droit de remplacer les lots par des produits de nature et de valeur équivalentes en cas de nécessité.',
            '{b}7.2.{/b} Le tirage au sort des gagnants est effectué par le prestataire suivant Jules Le Rouzes sur le site internet suivant : {a:/}https://www.routedurhum.com/{/a}.',
            '{b}7.3.{/b} Une fois que l’Organisateur aura contacté les gagnants pour les informer, ils devront communiquer à l’Organisateur les éléments suivants :',
            { ul: [
              'nom et prénom ;',
              'adresse postale ;',
              'numéro de téléphone ;',
              'adresse email.'
            ] },
            'En outre, en cas d’impossibilité pour l’Organisateur de :',
            { ul: [
              'Délivrer aux Gagnants les Dotations remportées, et ce quelle qu’en soit la cause, l’Organisateur se réserve le droit d’y substituer une Dotation de valeur équivalente, ce que tout Participant consent,',
              'De contacter et d’obtenir les informations susmentionnées de la part des Gagnants dans un délai maximal de 2 heures à compter de la prise de contact par appel et/ou email l’Organisateur se réserve le droit de remettre la Dotation en jeu.'
            ] },
            'Aucun message ne sera envoyé aux Participants n’ayant pas remporté la dotation, seuls les Gagnants seront contactés par l’Organisateur.'
          ]
        },
        {
          num: '8', icone: 'alert', court: 'Responsabilité', titre: 'Responsabilité',
          blocs: [
            'La responsabilité de l’Organisateur ne pourra être engagée en cas de force majeure ou d’événements indépendants de sa volonté empêchant le bon déroulement du Jeu.',
            'L’Organisateur ne saurait être tenu responsable en cas de problèmes de connexion, de défaillances techniques, de perte de données ou de tout autre problème lié à l’utilisation du réseau social.',
            'L’Organisateur pourra annuler tout ou partie du Jeu s’il apparaît que des fraudes sont intervenues. A ce titre, il se réserve, le droit de ne pas attribuer les Dotations aux fraudeurs.',
            'L’Organisateur ne saurait voir sa responsabilité engagée du fait de l’impossibilité de contacter les Gagnants. A ce titre, l’Organisateur ne pourra pas être responsable des erreurs éventuelles portant sur l’adresse postale communiquée par les Gagnants.',
            'En outre, l’Organisateur ne saurait voir sa responsabilité engagée en cas d’une quelconque complication liée à la livraison des Dotations (retard de livraison, erreur de livraison, Dotation endommagée, etc).',
            'Par ailleurs, l’Organisateur décline toute responsabilité pour tous les incidents qui pourraient survenir lors de la jouissance de la Dotation attribuée et/ou du fait et/ou des conséquences de sa mauvaise utilisation.',
            'L’Organisateur pourra annuler tout ou partie du Jeu-concours s’il apparaît que des fraudes sont intervenues sous quelque forme que ce soit, notamment de manière informatique dans le cadre de la participation au Jeu-concours.'
          ]
        },
        {
          num: '9', icone: 'lock', court: 'Données personnelles', titre: 'Protection des données à caractère personnel',
          blocs: [
            '{b}9.1.{/b} L’Organisateur se conforme au cadre légal ou réglementaire applicable en matière de protection des données à caractère personnel, en particulier la loi Informatique et Libertés n° 78-17 du 6 janvier 1978 modifiée ainsi que le règlement (UE) 2016/679 (RGPD).',
            'Les termes utilisés dans le présent article sont définis tel qu’indiqué dans le RGPD.',
            'Dans le cadre de l’exécution du jeu concours, l’Organisateur sera amené à traiter des données à caractère personnel du/des Participants (ci-après dénommées les « {b}Données{/b} ») pour son propre compte et pour ses propres finalités en qualité de responsable de traitement.',
            '{b}9.2.{/b} L’Organisateur collecte et traite les données personnelles du/des Participants suivantes :',
            { ul: [
              'nom ;',
              'prénom ;',
              'adresse ;'
            ] },
            '{b}9.3.{/b} L’Organisateur collecte et traite des Données des Participants pour les finalités suivantes :',
            { ul: [
              'Enregistrement de la participation du Participant ;',
              'Prise de contact avec les gagnants et livraison de la dotation ;',
              'Traitement des éventuelles réclamations ;'
            ] },
            '{b}9.4.{/b} Les données personnelles sont destinées à l’Organisateur. Dans la stricte limite des finalités énoncées, elles sont transmises aux sous-traitants suivants :',
            { ul: [
              'Le prestataire en charge de l’hébergement du site internet ;',
              'Le prestataire du traitement informatique du tirage au sort ;'
            ] },
            'Ces sous-traitants interviennent uniquement sur instructions de l’Organisateur et présentent les garanties requises par le RGPD.',
            '{b}9.5.{/b} Les données collectées sont conservées pendant une durée de 1 an.',
            '{b}9.6.{/b} Les personnes concernées par le traitement de leurs Données peuvent exercer leurs droits d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité, auprès de OC SPORT PEN DUICK aux coordonnées suivantes :',
            '{a:mailto:rgpd@ocsport.com}rgpd@ocsport.com{/a} ;',
            '6 rue du Sous-Marin Vénus – Zac de Keroman 56100 Lorient.',
            'En cas de litige non résolu, le participant peut adresser une réclamation auprès de la CNIL (www.cnil.fr).'
          ]
        },
        {
          num: '10', icone: 'gavel', court: 'Litiges et loi applicable', titre: 'Règlement des litiges et loi applicable',
          blocs: [
            'Le présent règlement de jeu est soumis à la loi française.',
            'La participation au Jeu implique l’acceptation sans réserve du présent règlement. En cas de difficulté d’interprétation ou d’application, les décisions de l’Organisateur seront souveraines et sans appel.',
            'Il ne sera répondu à aucune demande ou réclamation téléphonique concernant l’application ou l’interprétation du Règlement. Toute contestation ou réclamation relative au Jeu-concours devra être formulée par écrit à l’adresse de l’Organisateur au 6 rue du Sous-Marin Vénus – Zac de Keroman 56100 Lorient.',
            'Plus aucune contestation ne sera prise en compte huit (8) jours après la clôture du Jeu.'
          ]
        }
      ]
    },
    {
      









      id: 'challenge-photo',
      actif: true,
      icone: 'camera',
      nom: 'Challenge photo Alpina',
      nature: { fr: 'Jeu-concours', en: 'Prize competition' },
      debut: '2026-10-20',
      fin: '2026-11-11',
      publieLe: '2026-10-20',
      version: '2026-10-20',
      organisateur: 'OC Sport Pen Duick',
      participer: { href: '/concours-photo-2026', fr: 'La page du Challenge photo, connecté à Mon Espace Rhum', en: 'The photo challenge page, signed in to My Espace Rhum' },
      pdf: '',
      articles: [
        {
          num: '1', icone: 'building', court: 'Description', titre: 'Description',
          blocs: [
            'La société {b}OC SPORT PEN DUICK{/b}, au capital de 884 000,00€, enregistrée au RCS de Lorient sous le numéro 521 573 394, dont le siège social est situé 6 rue du Sous-Marin Vénus - 56100 Lorient (ci-après « {b}l’Organisateur{/b} »), organise, dans le cadre de l’édition 2026 de la Route du Rhum, un jeu-concours gratuit et sans obligation d’achat, intitulé « Challenge photo by Alpina » (ci-après le « {b}Jeu{/b} »), accessible sur le site de la Route du Rhum - Destination Guadeloupe sur « Mon Espace Rhum » et sur l’url suivante : {a:/mon-espace-rhum}https://www.routedurhum.com/mon-espace-rhum{/a}.',
            'Le gagnant sera désigné suivant les conditions définies ci-après par le présent règlement (ci-après le « {b}Règlement{/b} »).',
            'Le Règlement est disponible : {a:/reglements#challenge-photo}routedurhum.com/reglements#challenge-photo{/a} et peut également être communiqué, à titre gratuit, sur simple demande formulée auprès de l’Organisateur, à l’adresse mentionnée ci-dessus.'
          ]
        },
        {
          num: '2', icone: 'calendarDays', court: 'Durée du jeu', titre: 'Durée du jeu',
          blocs: [
            'Le Jeu se déroule du 20/10/2026 à 22h00 jusqu’au 11/11/2026 à 23h59.',
            'L’Organisateur se réserve la possibilité de réduire ou de prolonger la durée du Jeu.'
          ]
        },
        {
          num: '3', icone: 'listChecks', court: 'Conditions de participation', titre: 'Conditions de participation',
          blocs: [
            '{b}3.1.{/b} Le Jeu est totalement gratuit.',
            '{b}3.2.{/b} Le Jeu est ouvert à toute personne physique majeure résidant en France métropolitaine, disposant d’un accès internet (ci-après dénommé le « {b}Participant{/b} »).',
            '{b}3.3.{/b} La participation au Jeu-concours implique l’acceptation sans réserve du Règlement dans son intégralité par chaque Participant. L’Organisateur se réserve le droit de disqualifier tout Participant qui ne respecterait pas le Règlement.',
            '{b}3.4.{/b} Les collaborateurs de l’Organisateur ne sont pas autorisés à participer au Jeu.',
            '{b}3.5.{/b} La participation est limitée à une seule participation par compte Mon Espace Rhum.'
          ]
        },
        {
          num: '4', icone: 'megaphone', court: 'Créateurs de contenu', titre: 'Promotion du jeu concours par un ou plusieurs créateur(s) de contenu',
          blocs: [
            'Dans le cas où la promotion du Jeu est effectuée par un ou plusieurs créateurs de contenu, ces derniers ne sont en aucun cas co-organisateurs du Jeu, ils procèdent uniquement à la promotion du jeu concours.',
            'L’Organisateur décline toute responsabilité, civile ou pénale, à l’égard de tout manquement, déclaration, acte ou omission imputable aux Influenceurs, notamment dans l’hypothèse où ces derniers outrepasseraient leur mission de promotion du Jeu.'
          ]
        },
        {
          num: '5', icone: 'fileText', court: 'Modalités de participation', titre: 'Modalités de participation',
          blocs: [
            'Pour participer, le Participant doit, pour valider sa participation au Jeu :',
            { ul: [
              'Créer son compte sur le site de la Route du Rhum sur Mon Espace Rhum puis cliquer sur {a:/concours-photo-2026}https://www.routedurhum.com/concours-photo-2026{/a}',
              'Uploader une photo en lien avec l’univers de la Route du Rhum ;',
              'Respecter les conditions d’utilisation du site internet.'
            ] },
            'Toute participation incomplète, erronée ou réalisée après la date limite sera considérée comme nulle.'
          ]
        },
        {
          num: '6', icone: 'target', court: 'Désignation du gagnant', titre: 'Désignation du gagnant',
          blocs: [
            'Le gagnant sera le Participant dont la photo aura reçu le plus de votes de la part des membres de Mon Espace Rhum, chaque membre disposant d’un vote (une étoile) et ne pouvant évidemment pas voter pour sa propre photo, sous réserve d’avoir rempli les critères de participation énumérés aux articles 3 et 5 des présentes.',
            'Le gagnant sera informé directement par l’Organisateur par {b}appel téléphonique et/ou email{/b} dans un délai maximal de {b}2 jours{/b} suivant la fin du challenge.'
          ]
        },
        {
          num: '7', icone: 'trophy', court: 'Dotations', titre: 'Désignation et remise des dotations',
          blocs: [
            '{b}7.1.{/b} Le Jeu est doté des dotations suivantes :',
            { ul: [
              '{b}Un voyage en Suisse pour deux personnes pour visiter la manufacture Alpina{/b} d’une valeur commerciale maximale de {b}600{/b} € TTC (comprenant le logement + billet de train).',
              '{b}Une impression fine art de sa photo{/b}, d’une valeur commerciale de {b}50{/b} € TTC.'
            ] },
            'Les frais de livraison de la dotation sont pris en charge par l’Organisateur.',
            'Les lots ne sont ni échangeables, ni remboursables, ni cessibles. L’Organisateur se réserve le droit de remplacer les lots par des produits de nature et de valeur équivalentes en cas de nécessité.',
            '{b}7.2.{/b} Une fois que l’Organisateur aura contacté le gagnant pour l’informer il devra communiquer à l’Organisateur les éléments suivants :',
            { ul: [
              'nom et prénom ;',
              'adresse postale ;',
              'numéro de téléphone ;',
              'adresse email.'
            ] },
            'En outre, en cas d’impossibilité pour l’Organisateur de :',
            { ul: [
              'Délivrer au Gagnant les Dotations remportées, et ce quelle qu’en soit la cause, l’Organisateur se réserve le droit d’y substituer une Dotation de valeur équivalente, ce que tout Participant consent,',
              'De contacter et d’obtenir les informations susmentionnées de la part du Gagnant dans un délai maximal de 24 heures à compter de la prise de contact par appel et/ou mail, l’Organisateur se réserve le droit de remettre la Dotation en jeu.'
            ] },
            'Aucun message ne sera envoyé aux Participants n’ayant pas remporté les dotations, seuls le Gagnant sera contacté par l’Organisateur.'
          ]
        },
        {
          num: '8', icone: 'alert', court: 'Responsabilité', titre: 'Responsabilité',
          blocs: [
            'La responsabilité de l’Organisateur ne pourra être engagée en cas de force majeure ou d’événements indépendants de sa volonté empêchant le bon déroulement du Jeu.',
            'L’Organisateur ne saurait être tenu responsable en cas de problèmes de connexion, de défaillances techniques, de perte de données ou de tout autre problème lié à l’utilisation de la plateforme.',
            'L’Organisateur pourra annuler tout ou partie du Jeu s’il apparaît que des fraudes sont intervenues. A ce titre, il se réserve, le droit de ne pas attribuer les Dotations aux fraudeurs.',
            'L’Organisateur ne saurait voir sa responsabilité engagée du fait de l’impossibilité de contacter le Gagnant. A ce titre, l’Organisateur ne pourra pas être responsable des erreurs éventuelles portant sur l’adresse postale communiquée par le/les Gagnant.',
            'En outre, l’Organisateur ne saurait voir sa responsabilité engagée en cas d’une quelconque complication liée à la livraison des Dotations (retard de livraison, erreur de livraison, Dotation endommagée, etc).',
            'Par ailleurs, l’Organisateur décline toute responsabilité pour tous les incidents qui pourraient survenir lors de la jouissance de la Dotation attribuée et/ou du fait et/ou des conséquences de sa mauvaise utilisation.',
            'L’Organisateur pourra annuler tout ou partie du Jeu-concours s’il apparaît que des fraudes sont intervenues sous quelque forme que ce soit, notamment de manière informatique dans le cadre de la participation au Jeu-concours.'
          ]
        },
        {
          num: '9', icone: 'lock', court: 'Données personnelles', titre: 'Protection des données à caractère personnel',
          blocs: [
            '{b}9.1.{/b} L’Organisateur se conforme au cadre légal ou réglementaire applicable en matière de protection des données à caractère personnel, en particulier la loi Informatique et Libertés n° 78-17 du 6 janvier 1978 modifiée ainsi que le règlement (UE) 2016/679 (RGPD).',
            'Les termes utilisés dans le présent article sont définis tel qu’indiqué dans le RGPD.',
            'Dans le cadre de l’exécution du jeu concours, l’Organisateur sera amené à traiter des données à caractère personnel du/des Participants (ci-après dénommées les « {b}Données{/b} ») pour son propre compte et pour ses propres finalités en qualité de responsable de traitement.',
            '{b}9.2.{/b} L’Organisateur collecte et traite les données personnelles du/des Participants suivantes :',
            { ul: [
              'nom et prénom ;',
              'adresse postale ;',
              'numéro de téléphone ;',
              'adresse email.'
            ] },
            '{b}9.3.{/b} L’Organisateur collecte et traite des Données du Participant pour les finalités suivantes :',
            { ul: [
              'Enregistrement de la participation du/des Participants ;',
              'Prise de contact avec le/les gagnants et livraison des dotations ;',
              'Traitement des éventuelles réclamations ;'
            ] },
            '{b}9.4.{/b} Les données personnelles sont destinées à l’Organisateur. Dans la stricte limite des finalités énoncées, elles sont transmises aux sous-traitants suivants :',
            { ul: [
              'Le prestataire en charge de l’hébergement du site internet ;'
            ] },
            'Ces sous-traitants interviennent uniquement sur instructions de l’Organisateur et présentent les garanties requises par le RGPD.',
            '{b}9.5.{/b} Les données collectées sont conservées pendant une durée de 1 an.',
            '{b}9.6.{/b} Les personnes concernées par le traitement de leurs Données peuvent exercer leurs droits d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité, auprès de OC SPORT PEN DUICK aux coordonnées suivantes :',
            '{a:mailto:rgpd@ocsport.com}rgpd@ocsport.com{/a} ;',
            '6 rue du Sous-Marin Vénus – Zac de Keroman 56100 Lorient.',
            'En cas de litige non résolu, le participant peut adresser une réclamation auprès de la CNIL (www.cnil.fr).'
          ]
        },
        {
          num: '10', icone: 'gavel', court: 'Litiges et loi applicable', titre: 'Règlement des litiges et loi applicable',
          blocs: [
            'Le présent règlement de jeu est soumis à la loi française.',
            'La participation au Jeu implique l’acceptation sans réserve du présent règlement. En cas de difficulté d’interprétation ou d’application, les décisions de l’Organisateur seront souveraines et sans appel.',
            'Il ne sera répondu à aucune demande ou réclamation téléphonique concernant l’application ou l’interprétation du Règlement. Toute contestation ou réclamation relative au Jeu-concours devra être formulée par écrit à l’adresse de l’Organisateur au 6 rue du Sous-Marin Vénus – Zac de Keroman 56100 Lorient.',
            'Plus aucune contestation ne sera prise en compte huit (8) jours après la clôture du Jeu.'
          ]
        }
      ]
    }
  ];

   
  const CGU = '/conditions-d-utilisation';
  const CONF = '/politique-de-confidentialite';
  const MENTIONS = '/mentions-legales';

  const I18N = {
    fr: {
      surtitre: 'Jeux et concours',
      titre: 'Règlements',
      sousTitre: 'Les règlements des jeux et concours de la Route du Rhum, Destination Guadeloupe : sur le site, dans « Mon Espace Rhum » et au village. Chaque jeu a le sien, à lire avant de participer.',
      maj: 'Dernière mise à jour :',
      sommaire: 'Sommaire',
      sommaireAria: 'Sommaire des règlements',
      article: 'Article',
      fiche: { organisateur: 'Organisateur', periode: 'Période', participation: 'Participation', ouParticiper: 'Où participer', version: 'Version' },
      gratuit: 'Gratuite et sans obligation d’achat',
      periode: (d, f) => 'Du ' + d + ' au ' + f,
      versionDu: (v) => 'Règlement du ' + v,
      statut: { avenir: 'À venir', encours: 'En cours', termine: 'Terminé' },
      pdf: 'Télécharger le règlement (PDF)',
      avisLangue: '',
      vide: 'Aucun règlement n’est publié pour le moment.',
      nbJeux: (n) => n + ' jeux et concours',
      choixAria: 'Choisir un règlement',
      lire: 'Lire le règlement',
      tous: 'Tous les règlements',
      titreJeu: (nom) => 'Règlements · ' + nom,
      lies: {
        titre: 'Documents liés',
        texte: 'Les jeux proposés dans « Mon Espace Rhum » relèvent aussi de ses conditions d’utilisation ; en cas de contradiction, le règlement du jeu prévaut pour ce jeu. Les données personnelles sont traitées selon la politique de confidentialité du site.',
        liens: [
          { libelle: 'Conditions d’utilisation', href: CGU },
          { libelle: 'Politique de confidentialité', href: CONF },
          { libelle: 'Mentions légales', href: MENTIONS }
        ]
      }
    },
    en: {
      surtitre: 'Games and contests',
      titre: 'Official rules',
      sousTitre: 'The rules of the Route du Rhum, Destination Guadeloupe games and contests: on the website, in “My Espace Rhum” and at the village. Each game has its own, to be read before taking part.',
      maj: 'Last updated:',
      sommaire: 'Contents',
      sommaireAria: 'Table of contents of the rules',
      article: 'Article',
      fiche: { organisateur: 'Organiser', periode: 'Dates', participation: 'Entry', ouParticiper: 'Where to enter', version: 'Version' },
      gratuit: 'Free, no purchase necessary',
      periode: (d, f) => 'From ' + d + ' to ' + f,
      versionDu: (v) => 'Rules dated ' + v,
      statut: { avenir: 'Upcoming', encours: 'Open', termine: 'Closed' },
      pdf: 'Download the rules (PDF)',
      avisLangue: 'These rules are published in French. The French text below is the only version that applies.',
      vide: 'No rules are published yet.',
      nbJeux: (n) => n + ' games and contests',
      choixAria: 'Choose a set of rules',
      lire: 'Read the rules',
      tous: 'All rules',
      titreJeu: (nom) => 'Official rules · ' + nom,
      lies: {
        titre: 'Related documents',
        texte: 'Games offered in “My Espace Rhum” are also governed by its terms of use; in the event of a conflict, the rules of the game prevail for that game. Personal data is processed under the site’s privacy policy.',
        liens: [
          { libelle: 'Terms of use', href: CGU },
          { libelle: 'Privacy policy', href: CONF },
          { libelle: 'Legal notice', href: MENTIONS }
        ]
      }
    }
  };

  const MOIS = {
    fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };

  

  function dateLisible(iso, lang, sansAnnee) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
    if (!m) return String(iso || '');
    const mois = MOIS[lang][Number(m[2]) - 1];
    if (!mois) return String(iso);
    const j = Number(m[3]);
    const jour = lang === 'fr' && j === 1 ? '1er' : String(j);
    return jour + ' ' + mois + (sansAnnee ? '' : ' ' + m[1]);
  }

  

  function aujourdhuiParis() {
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    } catch (e) { return new Date().toISOString().slice(0, 10); }
  }

  function statutDe(r, jour) {
    if (r.debut && jour < r.debut) return 'avenir';
    if (r.fin && jour > r.fin) return 'termine';
    return 'encours';
  }

  






  const CSS = `
rdr-reglements{display:block;width:100%;}
rdr-reglements .rgl{
  --rgl-fond:#0E111D;
  --rgl-encre:#EEF2F8;
  --rgl-encre-douce:rgba(238,242,248,.72);
  --rgl-encre-sourde:rgba(238,242,248,.5);
  --rgl-filet-sombre:rgba(238,242,248,.14);
  --rgl-or:#FCDD00;
  --rgl-or-voile:rgba(252,221,0,.12);
  --rgl-or-filet:rgba(252,221,0,.4);
  --rgl-or-badge:rgba(252,221,0,.55);
  --rgl-carte:#FFFFFF;
  --rgl-carte-encre:#0E111D;
  --rgl-carte-texte:#2C3547;
  --rgl-carte-sourd:#6B7482;
  --rgl-carte-filet:#E4E8EE;
  --rgl-panneau:#F4F6F9;
  --rgl-vert:#006F7B;
  --rgl-t1:11px;
  --rgl-t2:13px;
  --rgl-t3:15px;
  --rgl-t4:17px;
  --rgl-t5:clamp(22px, 2.2vw, 30px);
  --rgl-t55:clamp(28px, 3.2vw, 44px);
  --rgl-t6:clamp(38px, 4.4vw, 62px);
  --rgl-e1:4px; --rgl-e2:8px; --rgl-e3:12px; --rgl-e4:16px;
  --rgl-e5:24px; --rgl-e6:32px; --rgl-e7:48px; --rgl-e8:64px;
  --rgl-r-carte:18px;
  --rgl-r-badge:14px;
  --rgl-r-lien:10px;
  --rgl-chrome:0px;
  --rgl-largeur:1180px;
  position:relative;
  display:block;
  background:var(--rgl-fond);
  color:var(--rgl-encre);
  font-family:Montserrat,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
  font-size:var(--rgl-t3);
  line-height:1.65;
  -webkit-font-smoothing:antialiased;
}
rdr-reglements .rgl,rdr-reglements .rgl *,rdr-reglements .rgl *::before,rdr-reglements .rgl *::after{box-sizing:border-box;}
rdr-reglements .rgl p,rdr-reglements .rgl h1,rdr-reglements .rgl h2,rdr-reglements .rgl h3,rdr-reglements .rgl h4,rdr-reglements .rgl ul,rdr-reglements .rgl ol,rdr-reglements .rgl dl,rdr-reglements .rgl dd,rdr-reglements .rgl dt{margin:0;padding:0;}
rdr-reglements .rgl ul,rdr-reglements .rgl ol{list-style:none;}
rdr-reglements .rgl a{color:inherit;text-decoration:none;}
rdr-reglements .rgl svg{display:block;}

 
rdr-reglements .rgl .rgl-cadre{max-width:var(--rgl-largeur);margin:0 auto;padding:0 var(--rgl-e5);}
rdr-reglements .rgl .rgl-hero{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:var(--rgl-e6);align-items:center;padding:calc(var(--rgl-e8) + var(--rgl-e3)) 0 var(--rgl-e7);}
rdr-reglements .rgl .rgl-surtitre{display:inline-flex;align-items:center;gap:var(--rgl-e2);margin:0 0 var(--rgl-e4);font-size:var(--rgl-t2);font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--rgl-or);}
rdr-reglements .rgl .rgl-surtitre::before{content:'';width:var(--rgl-e5);height:2px;background:var(--rgl-or);border-radius:2px;}
rdr-reglements .rgl .rgl-titre{margin:0 0 var(--rgl-e4);font-family:Varien,Impact,sans-serif;font-style:italic;font-weight:400;font-size:var(--rgl-t6);line-height:1.02;letter-spacing:.01em;text-transform:uppercase;color:#FFFFFF;text-wrap:balance;}
rdr-reglements .rgl .rgl-sous{max-width:60ch;margin:0 0 var(--rgl-e5);font-size:var(--rgl-t4);line-height:1.6;color:var(--rgl-encre-douce);}
rdr-reglements .rgl .rgl-pastille{display:inline-flex;align-items:center;gap:var(--rgl-e2);padding:var(--rgl-e2) var(--rgl-e4);border:1px solid var(--rgl-or-filet);border-radius:999px;font-size:var(--rgl-t2);font-weight:500;color:var(--rgl-or);}
rdr-reglements .rgl .rgl-pastille svg{width:16px;height:16px;}
rdr-reglements .rgl .rgl-hero-icone{width:200px;height:200px;color:var(--rgl-or);opacity:.55;}
rdr-reglements .rgl .rgl-hero-icone svg{width:100%;height:100%;stroke-width:1.1;}

 
rdr-reglements .rgl .rgl-corps{display:grid;grid-template-columns:248px minmax(0,1fr);gap:var(--rgl-e7);align-items:start;padding-bottom:var(--rgl-e8);}
rdr-reglements .rgl .rgl-som{position:sticky;top:calc(var(--rgl-chrome) + var(--rgl-e6));max-height:calc(100vh - var(--rgl-chrome) - var(--rgl-e8));overflow-y:auto;overscroll-behavior:contain;padding-right:var(--rgl-e2);scrollbar-width:thin;scrollbar-color:var(--rgl-filet-sombre) transparent;}
rdr-reglements .rgl .rgl-som.deborde{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 16px,#000 calc(100% - 16px),transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 16px,#000 calc(100% - 16px),transparent 100%);}
rdr-reglements .rgl .rgl-som-titre{margin:0 0 var(--rgl-e4);font-size:var(--rgl-t1);font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--rgl-encre-sourde);}
rdr-reglements .rgl .rgl-som-jeux{display:grid;gap:var(--rgl-e4);}
rdr-reglements .rgl .rgl-som-tete{display:flex;align-items:center;gap:var(--rgl-e3);padding:var(--rgl-e2) var(--rgl-e3);border-radius:var(--rgl-r-lien);font-size:var(--rgl-t3);font-weight:700;line-height:1.25;color:#FFFFFF;transition:background .15s,color .15s;}
rdr-reglements .rgl .rgl-som-tete svg{flex:0 0 auto;width:18px;height:18px;color:var(--rgl-or);}
@media (hover:hover) and (pointer:fine){rdr-reglements .rgl .rgl-som-tete:hover{background:rgba(255,255,255,.06);}}
rdr-reglements .rgl .rgl-som-tete:focus-visible{outline:2px solid var(--rgl-or);outline-offset:2px;}
rdr-reglements .rgl .rgl-som-tete.est-actif{background:var(--rgl-or-voile);color:var(--rgl-or);}
rdr-reglements .rgl .rgl-som-liste{display:grid;gap:2px;margin:var(--rgl-e1) 0 0 var(--rgl-e3);padding-left:var(--rgl-e2);border-left:1px solid var(--rgl-filet-sombre);}
rdr-reglements .rgl .rgl-som-liste li{min-width:0;}
rdr-reglements .rgl .rgl-som.multi .rgl-som-jeu:not(.est-ouvert) .rgl-som-liste{display:none;}
rdr-reglements .rgl .rgl-som-lien{display:flex;align-items:center;gap:var(--rgl-e3);padding:var(--rgl-e2) var(--rgl-e3);border-left:2px solid transparent;border-radius:var(--rgl-r-lien);font-size:var(--rgl-t2);font-weight:500;line-height:1.3;color:var(--rgl-encre-douce);transition:background .15s,color .15s,border-color .15s;}
rdr-reglements .rgl .rgl-som-num{flex:0 0 auto;min-width:1.6em;font-variant-numeric:tabular-nums;font-size:var(--rgl-t1);font-weight:700;letter-spacing:.04em;color:var(--rgl-encre-sourde);transition:color .15s;}
rdr-reglements .rgl .rgl-som-lien svg{flex:0 0 auto;width:16px;height:16px;color:var(--rgl-or);}
rdr-reglements .rgl .rgl-som-lib{min-width:0;}
@media (hover:hover) and (pointer:fine){rdr-reglements .rgl .rgl-som-lien:hover{background:rgba(255,255,255,.06);color:#FFFFFF;}}
rdr-reglements .rgl .rgl-som-lien:focus-visible{outline:2px solid var(--rgl-or);outline-offset:2px;}
rdr-reglements .rgl .rgl-som-lien.est-actif{background:var(--rgl-or-voile);border-left-color:var(--rgl-or);color:#FFFFFF;font-weight:600;}
rdr-reglements .rgl .rgl-som-lien.est-actif .rgl-som-num{color:var(--rgl-or);}
rdr-reglements .rgl .rgl-lecture{min-width:0;display:grid;gap:var(--rgl-e8);}
rdr-reglements .rgl .rgl-vide{padding:var(--rgl-e6);border:1px dashed var(--rgl-filet-sombre);border-radius:var(--rgl-r-carte);color:var(--rgl-encre-douce);}

 
rdr-reglements .rgl .rgl-index{padding-bottom:var(--rgl-e7);}
rdr-reglements .rgl .rgl-index-pied{padding-bottom:var(--rgl-e8);}
rdr-reglements .rgl .rgl-index-titre{margin:0 0 var(--rgl-e4);font-size:var(--rgl-t1);font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--rgl-encre-sourde);}
rdr-reglements .rgl .rgl-choix{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--rgl-e5);}
rdr-reglements .rgl .rgl-choix li{min-width:0;display:flex;}
rdr-reglements .rgl .rgl-choix-carte{flex:1 1 auto;display:flex;flex-direction:column;gap:var(--rgl-e2);min-width:0;padding:var(--rgl-e6);border:2px solid transparent;border-radius:var(--rgl-r-carte);background:var(--rgl-carte);color:var(--rgl-carte-texte);transition:transform .15s,border-color .15s,box-shadow .15s;}
@media (hover:hover) and (pointer:fine){rdr-reglements .rgl .rgl-choix-carte:hover{transform:translateY(-3px);border-color:var(--rgl-or);box-shadow:0 12px 30px rgba(0,0,0,.35);}}
rdr-reglements .rgl .rgl-choix-carte:focus-visible{outline:2px solid var(--rgl-or);outline-offset:3px;}
rdr-reglements .rgl .rgl-choix-carte.est-termine .rgl-choix-badge{background:var(--rgl-carte-filet);color:var(--rgl-carte-sourd);}
rdr-reglements .rgl .rgl-choix-carte.est-termine .rgl-choix-nom{color:var(--rgl-carte-texte);}
rdr-reglements .rgl .rgl-choix-haut{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--rgl-e3);margin:0 0 var(--rgl-e3);}
rdr-reglements .rgl .rgl-choix-badge{flex:0 0 auto;display:grid;place-items:center;width:52px;height:52px;border-radius:var(--rgl-r-badge);background:var(--rgl-or);color:var(--rgl-fond);}
rdr-reglements .rgl .rgl-choix-badge svg{width:26px;height:26px;}
rdr-reglements .rgl .rgl-choix .rgl-statut{margin-left:0;border-color:var(--rgl-carte-filet);color:var(--rgl-carte-sourd);}
rdr-reglements .rgl .rgl-choix .rgl-statut.est-encours{border-color:rgba(0,111,123,.35);background:rgba(0,111,123,.08);color:var(--rgl-vert);}
rdr-reglements .rgl .rgl-choix .rgl-statut.est-termine{background:var(--rgl-panneau);color:var(--rgl-carte-sourd);}
rdr-reglements .rgl .rgl-choix-nature{font-size:var(--rgl-t1);font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--rgl-vert);}
rdr-reglements .rgl .rgl-choix-nom{margin:0;font-family:Varien,Impact,sans-serif;font-style:italic;font-weight:400;font-size:var(--rgl-t5);line-height:1.1;letter-spacing:.01em;text-transform:uppercase;color:var(--rgl-carte-encre);text-wrap:balance;}
rdr-reglements .rgl .rgl-choix-dates{font-size:var(--rgl-t2);color:var(--rgl-carte-sourd);}
rdr-reglements .rgl .rgl-choix-lire{display:inline-flex;align-items:center;gap:var(--rgl-e2);margin-top:auto;padding-top:var(--rgl-e4);font-weight:700;color:var(--rgl-vert);}
rdr-reglements .rgl .rgl-choix-lire svg{width:18px;height:18px;transition:transform .15s;}
@media (hover:hover) and (pointer:fine){rdr-reglements .rgl .rgl-choix-carte:hover .rgl-choix-lire svg{transform:translateX(3px);}}

 
rdr-reglements .rgl .rgl-fil{display:flex;align-items:center;padding:var(--rgl-e7) 0 var(--rgl-e6);}
rdr-reglements .rgl .rgl-retour{display:inline-flex;align-items:center;gap:var(--rgl-e2);padding:var(--rgl-e2) var(--rgl-e4);border:1px solid var(--rgl-or-filet);border-radius:999px;font-size:var(--rgl-t2);font-weight:700;color:var(--rgl-or);transition:background .15s;}
rdr-reglements .rgl .rgl-retour svg{width:16px;height:16px;transition:transform .15s;}
@media (hover:hover) and (pointer:fine){rdr-reglements .rgl .rgl-retour:hover{background:var(--rgl-or-voile);}}
@media (hover:hover) and (pointer:fine){rdr-reglements .rgl .rgl-retour:hover svg{transform:translateX(-3px);}}
rdr-reglements .rgl .rgl-retour:focus-visible{outline:2px solid var(--rgl-or);outline-offset:3px;}
rdr-reglements .rgl .rgl-cache{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0;}

 
rdr-reglements .rgl .rgl-jeu{min-width:0;display:grid;gap:var(--rgl-e7);}
rdr-reglements .rgl .rgl-jeu-intro{min-width:0;scroll-margin-top:calc(var(--rgl-chrome) + var(--rgl-e5));}
rdr-reglements .rgl .rgl-jeu-tete{display:flex;align-items:center;gap:var(--rgl-e4);margin:0 0 var(--rgl-e5);}
rdr-reglements .rgl .rgl-jeu-badge{flex:0 0 auto;display:grid;place-items:center;width:64px;height:64px;border-radius:var(--rgl-r-carte);background:var(--rgl-or);color:var(--rgl-fond);}
rdr-reglements .rgl .rgl-jeu-badge svg{width:32px;height:32px;}
rdr-reglements .rgl .rgl-jeu-texte{min-width:0;display:grid;gap:var(--rgl-e1);}
rdr-reglements .rgl .rgl-jeu-nature{font-size:var(--rgl-t1);font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--rgl-or);}
rdr-reglements .rgl .rgl-jeu-titre{margin:0;font-family:Varien,Impact,sans-serif;font-style:italic;font-weight:400;font-size:var(--rgl-t55);line-height:1.05;letter-spacing:.01em;text-transform:uppercase;color:#FFFFFF;text-wrap:balance;}
rdr-reglements .rgl .rgl-statut{display:inline-flex;align-items:center;gap:var(--rgl-e2);margin-left:auto;align-self:flex-start;padding:var(--rgl-e1) var(--rgl-e3);border-radius:999px;font-size:var(--rgl-t1);font-weight:700;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;border:1px solid var(--rgl-filet-sombre);color:var(--rgl-encre-douce);}
rdr-reglements .rgl .rgl-statut::before{content:'';width:8px;height:8px;border-radius:50%;background:currentColor;}
rdr-reglements .rgl .rgl-statut.est-encours{border-color:var(--rgl-or-filet);color:var(--rgl-or);}
rdr-reglements .rgl .rgl-statut.est-termine{color:var(--rgl-encre-sourde);}
rdr-reglements .rgl .rgl-fiche{display:grid;gap:var(--rgl-e4);padding:var(--rgl-e6);border:1px solid var(--rgl-or-filet);border-radius:var(--rgl-r-carte);background:var(--rgl-or-voile);}
rdr-reglements .rgl .rgl-fiche-champs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--rgl-e5) var(--rgl-e7);}
rdr-reglements .rgl .rgl-fiche-champ{display:grid;gap:var(--rgl-e1);min-width:0;}
rdr-reglements .rgl .rgl-fiche-lib{font-size:var(--rgl-t1);font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--rgl-encre-sourde);}
rdr-reglements .rgl .rgl-fiche-val{font-weight:600;color:#FFFFFF;overflow-wrap:anywhere;}
rdr-reglements .rgl .rgl-fiche-val a{display:inline-flex;align-items:center;gap:var(--rgl-e2);color:var(--rgl-or);}
rdr-reglements .rgl .rgl-fiche-val a svg{width:16px;height:16px;transition:transform .15s;}
@media (hover:hover) and (pointer:fine){rdr-reglements .rgl .rgl-fiche-val a:hover svg{transform:translateX(3px);}}
rdr-reglements .rgl .rgl-fiche-val a:focus-visible,rdr-reglements .rgl .rgl-fiche-pdf:focus-visible{outline:2px solid var(--rgl-or);outline-offset:3px;border-radius:2px;}
rdr-reglements .rgl .rgl-fiche-pied{display:flex;flex-wrap:wrap;align-items:center;gap:var(--rgl-e2) var(--rgl-e5);padding-top:var(--rgl-e3);border-top:1px solid var(--rgl-or-filet);}
rdr-reglements .rgl .rgl-fiche-pied:empty{display:none;}
rdr-reglements .rgl .rgl-fiche-version{display:inline-flex;align-items:center;gap:var(--rgl-e2);font-size:var(--rgl-t2);color:var(--rgl-encre-douce);}
rdr-reglements .rgl .rgl-fiche-version svg{width:16px;height:16px;color:var(--rgl-or);}
rdr-reglements .rgl .rgl-fiche-pdf{display:inline-flex;align-items:center;gap:var(--rgl-e2);font-weight:600;color:var(--rgl-or);}
rdr-reglements .rgl .rgl-fiche-pdf svg{width:18px;height:18px;}
rdr-reglements .rgl .rgl-avis{display:flex;gap:var(--rgl-e3);align-items:flex-start;margin:var(--rgl-e4) 0 0;padding:var(--rgl-e3) var(--rgl-e4);border-radius:var(--rgl-r-badge);background:rgba(255,255,255,.06);font-size:var(--rgl-t2);color:var(--rgl-encre-douce);}
rdr-reglements .rgl .rgl-avis svg{flex:0 0 auto;width:18px;height:18px;margin-top:1px;color:var(--rgl-or);}

 
rdr-reglements .rgl .rgl-sec{min-width:0;scroll-margin-top:calc(var(--rgl-chrome) + var(--rgl-e5));}
rdr-reglements .rgl .rgl-sec-tete{display:flex;align-items:center;gap:var(--rgl-e4);margin:0 0 var(--rgl-e5);padding:0 0 var(--rgl-e4);border-bottom:1px solid var(--rgl-filet-sombre);}
rdr-reglements .rgl .rgl-badge{flex:0 0 auto;display:grid;place-items:center;width:48px;height:48px;border-radius:var(--rgl-r-badge);background:var(--rgl-or-badge);color:var(--rgl-fond);}
rdr-reglements .rgl .rgl-badge svg{width:24px;height:24px;}
rdr-reglements .rgl .rgl-sec-titre{margin:0;font-family:Varien,Impact,sans-serif;font-style:italic;font-weight:400;font-size:var(--rgl-t5);line-height:1.1;letter-spacing:.01em;text-transform:uppercase;color:#FFFFFF;text-wrap:balance;}
rdr-reglements .rgl .rgl-sec-num{display:block;margin:0 0 2px;font-family:Montserrat,sans-serif;font-style:normal;font-size:var(--rgl-t1);font-weight:700;letter-spacing:.16em;color:var(--rgl-or);}

 
rdr-reglements .rgl .rgl-carte{display:grid;gap:var(--rgl-e4);padding:var(--rgl-e6);border-radius:var(--rgl-r-carte);background:var(--rgl-carte);color:var(--rgl-carte-texte);}
rdr-reglements .rgl .rgl-carte p{color:var(--rgl-carte-texte);}
rdr-reglements .rgl .rgl-carte a{color:var(--rgl-vert);font-weight:600;text-decoration:underline;text-decoration-color:rgba(0,111,123,.35);text-underline-offset:3px;}
@media (hover:hover) and (pointer:fine){rdr-reglements .rgl .rgl-carte a:hover{text-decoration-color:var(--rgl-vert);}}
rdr-reglements .rgl .rgl-carte a:focus-visible{outline:2px solid var(--rgl-vert);outline-offset:2px;border-radius:2px;}
rdr-reglements .rgl .rgl-carte strong{color:var(--rgl-carte-encre);font-weight:700;}
rdr-reglements .rgl .rgl-h3{margin:var(--rgl-e2) 0 0;font-size:var(--rgl-t4);font-weight:700;color:var(--rgl-carte-encre);}
rdr-reglements .rgl .rgl-h3:first-child{margin-top:0;}
rdr-reglements .rgl .rgl-puces{display:grid;gap:var(--rgl-e2);}
rdr-reglements .rgl .rgl-puces li{position:relative;padding-left:var(--rgl-e5);}
rdr-reglements .rgl .rgl-puces li::before{content:'';position:absolute;left:var(--rgl-e1);top:.68em;width:6px;height:6px;border-radius:50%;background:var(--rgl-vert);}

 
rdr-reglements .rgl .rgl-lies{display:flex;gap:var(--rgl-e6);align-items:flex-start;padding:var(--rgl-e6);border:1px solid var(--rgl-or-filet);border-radius:var(--rgl-r-carte);background:var(--rgl-or-voile);}
rdr-reglements .rgl .rgl-lies-icone{flex:0 0 auto;display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:rgba(252,221,0,.16);color:var(--rgl-or);}
rdr-reglements .rgl .rgl-lies-icone svg{width:26px;height:26px;}
rdr-reglements .rgl .rgl-lies-corps{flex:1 1 auto;min-width:0;}
rdr-reglements .rgl .rgl-lies-titre{margin:0 0 var(--rgl-e2);font-size:var(--rgl-t4);font-weight:700;color:#FFFFFF;}
rdr-reglements .rgl .rgl-lies p{margin:0 0 var(--rgl-e4);color:var(--rgl-encre-douce);}
rdr-reglements .rgl .rgl-lies-liens{display:flex;flex-wrap:wrap;gap:var(--rgl-e2) var(--rgl-e5);}
rdr-reglements .rgl .rgl-lies-liens a{display:inline-flex;align-items:center;gap:var(--rgl-e2);font-weight:600;color:var(--rgl-or);}
rdr-reglements .rgl .rgl-lies-liens a svg{width:18px;height:18px;transition:transform .15s;}
@media (hover:hover) and (pointer:fine){rdr-reglements .rgl .rgl-lies-liens a:hover svg{transform:translateX(3px);}}
rdr-reglements .rgl .rgl-lies-liens a:focus-visible{outline:2px solid var(--rgl-or);outline-offset:3px;border-radius:2px;}

 
rdr-reglements .rgl.sous-900 .rgl-hero{grid-template-columns:minmax(0,1fr);padding-top:var(--rgl-e7);}
rdr-reglements .rgl.sous-900 .rgl-hero-icone{display:none;}
rdr-reglements .rgl.sous-900 .rgl-corps{grid-template-columns:minmax(0,1fr);gap:var(--rgl-e6);}
rdr-reglements .rgl.sous-900 .rgl-som{position:static;max-height:none;overflow:visible;padding-right:0;}
rdr-reglements .rgl.sous-900 .rgl-som.deborde{-webkit-mask-image:none;mask-image:none;}
rdr-reglements .rgl.sous-900 .rgl-som-liste{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--rgl-e1) var(--rgl-e4);}
rdr-reglements .rgl.sous-900 .rgl-som-lien,rdr-reglements .rgl.sous-900 .rgl-som-lien.est-actif{border-left:0;}
rdr-reglements .rgl.sous-900 .rgl-lecture{gap:var(--rgl-e7);}
rdr-reglements .rgl.sous-600 .rgl-cadre{padding:0 var(--rgl-e4);}
rdr-reglements .rgl.sous-600 .rgl-carte{padding:var(--rgl-e5) var(--rgl-e4);}
rdr-reglements .rgl.sous-600 .rgl-fiche{padding:var(--rgl-e5) var(--rgl-e4);}
rdr-reglements .rgl.sous-600 .rgl-fiche-champs{grid-template-columns:minmax(0,1fr);gap:var(--rgl-e4);}
rdr-reglements .rgl.sous-600 .rgl-jeu-tete{flex-wrap:wrap;gap:var(--rgl-e3);}
rdr-reglements .rgl.sous-600 .rgl-jeu-badge{width:52px;height:52px;border-radius:var(--rgl-r-badge);}
rdr-reglements .rgl.sous-600 .rgl-jeu-badge svg{width:26px;height:26px;}
rdr-reglements .rgl.sous-600 .rgl-statut{margin-left:0;}
rdr-reglements .rgl.sous-600 .rgl-lies{flex-direction:column;gap:var(--rgl-e4);padding:var(--rgl-e5) var(--rgl-e4);}
rdr-reglements .rgl.sous-600 .rgl-sec-tete{gap:var(--rgl-e3);}
rdr-reglements .rgl.sous-600 .rgl-badge{width:40px;height:40px;border-radius:12px;}
rdr-reglements .rgl.sous-600 .rgl-badge svg{width:20px;height:20px;}
rdr-reglements .rgl.sous-420 .rgl-som-liste{grid-template-columns:minmax(0,1fr);}
rdr-reglements .rgl.sous-900 .rgl-choix{grid-template-columns:repeat(2,minmax(0,1fr));}
rdr-reglements .rgl.sous-600 .rgl-choix{grid-template-columns:minmax(0,1fr);gap:var(--rgl-e4);}
rdr-reglements .rgl.sous-600 .rgl-choix-carte{padding:var(--rgl-e5);}
rdr-reglements .rgl.sous-600 .rgl-choix-haut{margin-bottom:var(--rgl-e2);}
rdr-reglements .rgl.sous-600 .rgl-choix-badge{width:44px;height:44px;}
rdr-reglements .rgl.sous-600 .rgl-choix-badge svg{width:22px;height:22px;}
rdr-reglements .rgl.sous-600 .rgl-choix-lire{padding-top:var(--rgl-e3);}
rdr-reglements .rgl.sous-600 .rgl-fil{padding-top:var(--rgl-e6);}
@media(prefers-reduced-motion:reduce){
  rdr-reglements .rgl .rgl-som-lien,rdr-reglements .rgl .rgl-som-tete,rdr-reglements .rgl .rgl-lies-liens a svg,rdr-reglements .rgl .rgl-fiche-val a svg,rdr-reglements .rgl .rgl-choix-carte,rdr-reglements .rgl .rgl-choix-lire svg,rdr-reglements .rgl .rgl-retour,rdr-reglements .rgl .rgl-retour svg{transition:none;}
  @media (hover:hover) and (pointer:fine){rdr-reglements .rgl .rgl-choix-carte:hover{transform:none;}}
}
`;

  

  function html(texte, lang) {
    return String(texte)
      .replace(/\{b\}/g, '<strong>').replace(/\{\/b\}/g, '</strong>')
      .replace(/\{a:([^}]+)\}/g, (m, h) => '<a href="' + esc(lien(h, lang)) + '">')
      .replace(/\{\/a\}/g, '</a>');
  }

  function lien(h, lang) {
    const v = String(h || '');
    if (lang === 'en' && v.charAt(0) === '/') return '/en' + v;
    return v;
  }

  function langueDeLaPage() {
    try {
      if (/^\/en(\/|$)/i.test(window.location.pathname)) return 'en';
      const l = String(document.documentElement.lang || '').toLowerCase();
      return l.indexOf('en') === 0 ? 'en' : 'fr';
    } catch (e) { return 'fr'; }
  }

  const idArticle = (r, a) => r.id + '-a' + a.num;

  customElements.define('rdr-reglements', class extends HTMLElement {
    static get observedAttributes() { return ['lang', 'maj', 'chrome']; }

    constructor() {
      super();
      this._initialise = false;
      this._lang = 'fr';
      this._maj = '';
      this._chrome = null;
      this._attente = {};
      this._observateurs = [];
      this._ecouteurs = [];
      this._rafId = 0;
      

      this._vue = null;
      this._adresseLue = false;
      this._cibleAVenir = '';
      this._depuisChoix = false;
      this._retourSur = '';
    }

    connectedCallback() {
      if (this._initialise) return;
      this._initialise = true;

      if (!document.getElementById('rgl-style')) {
        const s = document.createElement('style');
        s.id = 'rgl-style';
        s.textContent = CSS;
        document.head.appendChild(s);
      }

      


      const langPosee = this._attente.lang !== undefined || this.hasAttribute('lang');
      Object.keys(this._attente).forEach(k => this._appliquer(k, this._attente[k]));
      this._attente = {};
      ['lang', 'maj', 'chrome'].forEach(k => { if (this.hasAttribute(k)) this._appliquer(k, this.getAttribute(k)); });
      if (!langPosee) this._lang = langueDeLaPage();

      this.innerHTML = '<article class="rgl"></article>';
      this._racine = this.querySelector('.rgl');
      this._rendre();
    }

    attributeChangedCallback(nom, avant, apres) {
      if (avant === apres) return;
      if (!this._initialise) { this._attente[nom] = apres; return; }
      this._appliquer(nom, apres);
      this._rendre();
    }

    _appliquer(nom, valeur) {
      const v = String(valeur == null ? '' : valeur).trim();
      if (nom === 'lang') this._lang = v.toLowerCase().indexOf('en') === 0 ? 'en' : 'fr';
      else if (nom === 'maj') this._maj = v;
      else if (nom === 'chrome') { const n = parseInt(v, 10); this._chrome = Number.isFinite(n) && n > 0 ? n : null; }
    }

    

    




    _haut() {
      if (this._chrome != null) return this._chrome;
      if (!document.querySelector('rdr-entete')) return 0;
      return window.matchMedia('(max-width: 750px)').matches ? 60 : 56;
    }

    disconnectedCallback() {
      if (this._rafId) cancelAnimationFrame(this._rafId);
      this._rafId = 0;
      this._observateurs.forEach(o => { try { o.disconnect(); } catch (e) {   } });
      this._observateurs = [];
      this._ecouteurs.forEach(([cible, type, fn]) => {
        try { cible.removeEventListener(type, fn); } catch (e) {   }
      });
      this._ecouteurs = [];
      this._initialise = false;
    }

    setLang(l) { this.setAttribute('lang', l); }

     
    _rendre() {
      if (!this._racine) return;
      this.disconnectedCallback();
      this._initialise = true;

      const T = I18N[this._lang] || I18N.fr;
      const lang = this._lang;
      const jour = aujourdhuiParis();
      const liste = this._reglements(jour);
      const plusieurs = liste.length > 1;
      this._racine.style.setProperty('--rgl-chrome', this._haut() + 'px');
      this._racine.setAttribute('lang', lang);

      


      if (!this._adresseLue) {
        this._adresseLue = true;
        const a = this._lireAdresse(liste);
        this._vue = plusieurs ? a.jeu : null;
        this._cibleAVenir = a.cible || (plusieurs ? '' : a.jeu || '');
      }

      

      const maj = this._maj || liste.map(r => r.version || '').sort().pop() || '';
      const ouvert = plusieurs ? liste.find(r => r.id === this._vue) : liste[0];
      if (plusieurs && !ouvert) this._vue = null;

      let corps;
      if (plusieurs && !ouvert) {
         
        corps = this._hero(T, maj) + this._choix(T, liste, lang, jour) + '<div class="rgl-index-pied">' + this._lies(T, lang) + '</div>';
      } else {
        


        const montres = ouvert ? [ouvert] : [];
        corps = (plusieurs
          ? '<nav class="rgl-fil"><a class="rgl-retour" href="' + esc(this._adresseDuChoix()) + '" data-retour>' + svg('arrowLeft') + esc(T.tous) + '</a></nav>' +
            '<h1 class="rgl-cache">' + esc(T.titreJeu(ouvert.nom)) + '</h1>'
          : this._hero(T, maj)) +
          '<div class="rgl-corps">' +
            this._sommaire(T, montres) +
            '<div class="rgl-lecture">' +
              (montres.length ? montres.map(r => this._reglement(r, T, lang, jour)).join('') : '<p class="rgl-vide">' + esc(T.vide) + '</p>') +
              this._lies(T, lang) +
            '</div>' +
          '</div>';
      }
      this._racine.innerHTML = '<div class="rgl-cadre">' + corps + '</div>';

      this._brancher(liste);
    }

    


    _reglements(jour) {
      const rang = { encours: 0, avenir: 1, termine: 2 };
      const liste = REGLEMENTS.filter(r => r.actif !== false && Array.isArray(r.articles) && r.articles.length &&
        /^\d{4}-\d{2}-\d{2}$/.test(String(r.publieLe || '')) && jour >= r.publieLe);
      return liste.map((r, i) => ({ r, i, st: statutDe(r, jour) })).sort((a, b) =>
        (rang[a.st] - rang[b.st]) ||
        (a.st === 'termine' ? String(b.r.fin).localeCompare(String(a.r.fin)) : String(a.r.debut).localeCompare(String(b.r.debut))) ||
        (a.i - b.i)).map(x => x.r);
    }

    


    _lireAdresse(liste) {
      let h = '';
      try {
        h = decodeURIComponent(String(window.location.hash || '').replace(/^#/, ''));
        if (!h) h = new URLSearchParams(window.location.search).get('jeu') || '';
      } catch (e) { h = ''; }
      for (const r of liste) {
        if (h === r.id) return { jeu: r.id, cible: '' };
        if (r.articles.some(a => idArticle(r, a) === h)) return { jeu: r.id, cible: h };
      }
      return { jeu: null, cible: '' };
    }

     
    _adresseDuChoix() {
      try {
        const p = new URLSearchParams(window.location.search);
        p.delete('jeu');
        const q = p.toString();
        return window.location.pathname + (q ? '?' + q : '');
      } catch (e) { return window.location.pathname; }
    }

    _choix(T, liste, lang, jour) {
      return '<section class="rgl-index" aria-label="' + esc(T.choixAria) + '">' +
        '<div>' +
          '<p class="rgl-index-titre">' + esc(T.nbJeux(liste.length)) + '</p>' +
          '<ul class="rgl-choix">' + liste.map(r => {
            const st = statutDe(r, jour);
            const periode = T.periode(dateLisible(r.debut, lang, r.debut.slice(0, 4) === r.fin.slice(0, 4)), dateLisible(r.fin, lang));
            return '<li><a class="rgl-choix-carte est-' + st + '" href="#' + esc(r.id) + '" data-jeu="' + esc(r.id) + '">' +
              '<span class="rgl-choix-haut"><span class="rgl-choix-badge">' + svg(r.icone) + '</span>' +
                '<span class="rgl-statut est-' + st + '">' + esc(T.statut[st]) + '</span></span>' +
              '<span class="rgl-choix-nature">' + esc((r.nature && (r.nature[lang] || r.nature.fr)) || '') + '</span>' +
              '<h2 class="rgl-choix-nom">' + esc(r.nom) + '</h2>' +
              '<span class="rgl-choix-dates">' + esc(periode) + '</span>' +
              '<span class="rgl-choix-lire">' + esc(T.lire) + svg('arrowRight') + '</span>' +
            '</a></li>';
          }).join('') + '</ul>' +
        '</div>' +
      '</section>';
    }

    

    _allerEnHaut() {
      const y = this._racine.getBoundingClientRect().top + window.scrollY - this._haut();
      window.scrollTo(0, Math.max(0, Math.round(y)));
    }

    

    _changerVue(id, cible) {
      const avant = this._vue;
      this._vue = id;
      this._cibleAVenir = cible || '';
      this._retourSur = id ? '' : (avant || '');
      this._rendre();
      if (cible) return;
      const carte = this._retourSur && this._racine.querySelector('.rgl-choix-carte[data-jeu="' + this._retourSur + '"]');
      const placer = () => {
        if (!this.isConnected) return;
        if (carte && carte.isConnected) carte.scrollIntoView({ block: 'center' });
        else this._allerEnHaut();
      };
      placer();
      if (carte) { try { carte.focus({ preventScroll: true }); } catch (e) {   } }
      




      requestAnimationFrame(placer);
      setTimeout(placer, 120);
    }

    _hero(T, maj) {
      return '<header class="rgl-hero">' +
        '<div class="rgl-hero-texte">' +
          '<p class="rgl-surtitre">' + esc(T.surtitre) + '</p>' +
          '<h1 class="rgl-titre">' + esc(T.titre) + '</h1>' +
          '<p class="rgl-sous">' + esc(T.sousTitre) + '</p>' +
          (maj ? '<p class="rgl-pastille">' + svg('clock') + '<span>' + esc(T.maj) + ' ' +
            '<time datetime="' + esc(maj) + '">' + esc(dateLisible(maj, this._lang)) + '</time></span></p>' : '') +
        '</div>' +
        '<div class="rgl-hero-icone">' + svg('scrollText') + '</div>' +
      '</header>';
    }

    


    _sommaire(T, liste) {
      return '<nav class="rgl-som' + (liste.length > 1 ? ' multi' : '') + '" aria-label="' + esc(T.sommaireAria) + '">' +
        '<p class="rgl-som-titre">' + esc(T.sommaire) + '</p>' +
        '<ul class="rgl-som-jeux">' + liste.map(r =>
          '<li class="rgl-som-jeu" data-jeu="' + esc(r.id) + '">' +
            '<a class="rgl-som-tete" href="#' + esc(r.id) + '" data-cible="' + esc(r.id) + '">' + svg(r.icone) +
              '<span class="rgl-som-lib">' + esc(r.nom) + '</span></a>' +
            '<ul class="rgl-som-liste">' + r.articles.map(a =>
              '<li><a class="rgl-som-lien" href="#' + esc(idArticle(r, a)) + '" data-cible="' + esc(idArticle(r, a)) + '">' +
                '<span class="rgl-som-num">' + esc(String(a.num).padStart(2, '0')) + '</span>' +
                svg(a.icone) +
                '<span class="rgl-som-lib" lang="fr">' + esc(a.court) + '</span>' +
              '</a></li>').join('') +
            '</ul>' +
          '</li>').join('') +
        '</ul>' +
      '</nav>';
    }

    _reglement(r, T, lang, jour) {
      const st = statutDe(r, jour);
      const F = T.fiche;
      const champ = (lib, val) => '<div class="rgl-fiche-champ"><span class="rgl-fiche-lib">' + esc(lib) + '</span><span class="rgl-fiche-val">' + val + '</span></div>';
      const periode = T.periode(dateLisible(r.debut, lang, r.debut.slice(0, 4) === r.fin.slice(0, 4)), dateLisible(r.fin, lang));
      const participer = r.participer && r.participer.href
        ? '<a href="' + esc(lien(r.participer.href, lang)) + '">' + esc(r.participer[lang] || r.participer.fr) + svg('arrowRight') + '</a>'
        : '';
      return '<div class="rgl-jeu" data-jeu="' + esc(r.id) + '">' +
        '<section class="rgl-jeu-intro" id="' + esc(r.id) + '">' +
          '<div class="rgl-jeu-tete">' +
            '<span class="rgl-jeu-badge">' + svg(r.icone) + '</span>' +
            '<div class="rgl-jeu-texte">' +
              '<span class="rgl-jeu-nature">' + esc((r.nature && (r.nature[lang] || r.nature.fr)) || '') + '</span>' +
              '<h2 class="rgl-jeu-titre">' + esc(r.nom) + '</h2>' +
            '</div>' +
            '<span class="rgl-statut est-' + st + '">' + esc(T.statut[st]) + '</span>' +
          '</div>' +
          '<div class="rgl-fiche">' +
            '<div class="rgl-fiche-champs">' +
              champ(F.organisateur, esc(r.organisateur)) +
              champ(F.periode, esc(periode)) +
              champ(F.participation, esc(T.gratuit)) +
              (participer ? champ(F.ouParticiper, participer) : '') +
            '</div>' +
            '<div class="rgl-fiche-pied">' +
              (r.version ? '<span class="rgl-fiche-version">' + svg('fileText') + esc(T.versionDu(dateLisible(r.version, lang))) + '</span>' : '') +
              (r.pdf ? '<a class="rgl-fiche-pdf" href="' + esc(r.pdf) + '" target="_blank" rel="noopener">' + svg('download') + esc(T.pdf) + '</a>' : '') +
            '</div>' +
          '</div>' +
          (T.avisLangue ? '<p class="rgl-avis">' + svg('alert') + '<span>' + esc(T.avisLangue) + '</span></p>' : '') +
        '</section>' +
        r.articles.map(a => this._article(r, a, T)).join('') +
      '</div>';
    }

    _article(r, a, T) {
      return '<section class="rgl-sec" id="' + esc(idArticle(r, a)) + '" lang="fr">' +
        '<div class="rgl-sec-tete">' +
          '<span class="rgl-badge">' + svg(a.icone) + '</span>' +
          '<h3 class="rgl-sec-titre"><span class="rgl-sec-num">' + esc(T.article + ' ' + a.num) + '</span>' + esc(a.titre) + '</h3>' +
        '</div>' +
        '<div class="rgl-carte">' + a.blocs.map(b => this._bloc(b)).join('') + '</div>' +
      '</section>';
    }

    

    _bloc(b) {
      if (typeof b === 'string') return '<p>' + html(b, 'fr') + '</p>';
      if (b.h3) return '<h4 class="rgl-h3">' + esc(b.h3) + '</h4>';
      if (b.ul) return '<ul class="rgl-puces">' + b.ul.map(x => '<li>' + html(x, 'fr') + '</li>').join('') + '</ul>';
      return '';
    }

    _lies(T, lang) {
      const L = T.lies;
      return '<aside class="rgl-lies">' +
        '<div class="rgl-lies-icone">' + svg('fileText') + '</div>' +
        '<div class="rgl-lies-corps">' +
          '<p class="rgl-lies-titre">' + esc(L.titre) + '</p>' +
          '<p>' + esc(L.texte) + '</p>' +
          '<div class="rgl-lies-liens">' + L.liens.map(l =>
            '<a href="' + esc(lien(l.href, lang)) + '">' + esc(l.libelle) + svg('arrowRight') + '</a>').join('') + '</div>' +
        '</div>' +
      '</aside>';
    }

     
    _brancher(liste) {
      const racine = this._racine;
      const plusieurs = (liste || []).length > 1;

      




      const surNav = (ev) => {
        const carte = ev.target.closest('.rgl-choix-carte');
        const retour = !carte && ev.target.closest('[data-retour]');
        if (!carte && !retour) return;
        if (ev.button > 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;    
        ev.preventDefault();
        if (carte) {
          const id = carte.getAttribute('data-jeu');
          try { history.pushState(null, '', '#' + id); } catch (e) {   }
          this._depuisChoix = true;
          this._changerVue(id, '');
          const t = racine.querySelector('.rgl-retour');
          if (t) { try { t.focus({ preventScroll: true }); } catch (e) {   } }
          return;
        }
        if (this._depuisChoix) { this._depuisChoix = false; history.back(); return; }
        try { history.pushState(null, '', this._adresseDuChoix()); } catch (e) {   }
        this._changerVue(null, '');
      };
      if (plusieurs) {
        racine.addEventListener('click', surNav);
        this._ecouteurs.push([racine, 'click', surNav]);
      }

       
      const surAdresse = () => {
        const a = this._lireAdresse(liste || []);
        if (plusieurs && a.jeu !== this._vue) {
          this._depuisChoix = a.jeu !== null && this._vue === null;
          this._changerVue(a.jeu, a.cible);
          return;
        }
        if (a.cible) {
          const c = racine.querySelector('#' + (window.CSS && window.CSS.escape ? window.CSS.escape(a.cible) : a.cible));
          if (c) c.scrollIntoView({ block: 'start' });
        }
      };
      window.addEventListener('popstate', surAdresse);
      this._ecouteurs.push([window, 'popstate', surAdresse]);
      window.addEventListener('hashchange', surAdresse);
      this._ecouteurs.push([window, 'hashchange', surAdresse]);
      const som = racine.querySelector('.rgl-som');
      const liens = Array.from(racine.querySelectorAll('.rgl-som-lien, .rgl-som-tete'));
      const groupes = Array.from(racine.querySelectorAll('.rgl-som-jeu'));
      const parId = new Map();
      liens.forEach(l => parId.set(l.getAttribute('data-cible'), l));
      

      const sections = Array.from(racine.querySelectorAll('.rgl-jeu-intro[id], .rgl-sec[id]')).filter(s => parId.has(s.id));

      const marquerDebord = () => {
        if (som) som.classList.toggle('deborde', som.scrollHeight > som.clientHeight + 1);
      };

      const paliers = (L) => {
        racine.classList.toggle('sous-900', L <= 900);
        racine.classList.toggle('sous-600', L <= 600);
        racine.classList.toggle('sous-420', L <= 420);
      };
      paliers(racine.getBoundingClientRect().width || window.innerWidth);
      if (typeof ResizeObserver === 'function') {
        const ro = new ResizeObserver(entrees => {
          for (const e of entrees) paliers(e.contentRect.width);
          marquerDebord();
        });
        ro.observe(racine);
        this._observateurs.push(ro);
      }

      let actif = null;
      const marquer = (id) => {
        if (id === actif) return;
        actif = id;
        liens.forEach(l => l.classList.remove('est-actif'));
        const l = parId.get(id);
        if (!l) return;
        l.classList.add('est-actif');
        const g = l.closest('.rgl-som-jeu');
        groupes.forEach(x => x.classList.toggle('est-ouvert', x === g));
        marquerDebord();
        suivre(l);
      };

       
      const suivre = (l) => {
        if (!som || som.scrollHeight <= som.clientHeight + 1) return;
        const lr = l.getBoundingClientRect();
        const sr = som.getBoundingClientRect();
        if (lr.top < sr.top + 4) som.scrollTop -= sr.top - lr.top + 12;
        else if (lr.bottom > sr.bottom - 4) som.scrollTop += lr.bottom - sr.bottom + 12;
      };

      

      const parIdSec = (id) => {
        try { return racine.querySelector('#' + (window.CSS && window.CSS.escape ? window.CSS.escape(id) : id)); } catch (e) { return null; }
      };
      const aller = (id, doux) => {
        const cible = id && parIdSec(id);
        if (!cible) return false;
        cible.scrollIntoView({ behavior: doux ? 'smooth' : 'auto', block: 'start' });
        marquer(cible.id);
        return true;
      };

      

      const surClic = (ev) => {
        const a = ev.target.closest('.rgl-som-lien, .rgl-som-tete');
        if (!a) return;
        const id = a.getAttribute('data-cible');
        if (!parIdSec(id)) return;
        ev.preventDefault();
        const doux = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        aller(id, doux);
        try { history.replaceState(null, '', '#' + id); } catch (e) {   }
      };
      if (som) {
        som.addEventListener('click', surClic);
        this._ecouteurs.push([som, 'click', surClic]);
      }

      


      const calcule = () => {
        if (!sections.length) return;
        const y = window.scrollY;
        const vue = window.innerHeight;
        const docH = document.documentElement.scrollHeight;
        const scrollMax = Math.max(0, docH - vue);
        const h = this._haut();
        let ligne = y + h + 24;
        const reste = scrollMax - y;
        if (reste < vue) {
          const p = Math.min(1, Math.max(0, (vue - reste) / vue));
          ligne += Math.max(0, vue - h - 24) * p;
        }
        let courant = sections[0];
        for (const s of sections) {
          const haut = s.getBoundingClientRect().top + y;
          if (haut <= ligne + 1) courant = s;
        }
        marquer(courant.id);
      };

      let enAttente = false;
      const demander = () => {
        if (enAttente) return;
        enAttente = true;
        this._rafId = requestAnimationFrame(() => {
          enAttente = false;
          this._rafId = 0;
          calcule();
        });
      };

      calcule();
      marquerDebord();
      window.addEventListener('scroll', demander, { passive: true });
      this._ecouteurs.push([window, 'scroll', demander]);
      const surRedim = () => { this._racine.style.setProperty('--rgl-chrome', this._haut() + 'px'); demander(); marquerDebord(); };
      window.addEventListener('resize', surRedim, { passive: true });
      this._ecouteurs.push([window, 'resize', surRedim]);

      




      const cible = this._cibleAVenir;
      this._cibleAVenir = '';
      {
        if (cible && parId.has(cible)) {
          





          let pose = -1;
          const recaler = () => {
            if (!this.isConnected) return;
            if (pose >= 0 && Math.abs(window.scrollY - pose) > 2) return;
            aller(cible, false);
            pose = window.scrollY;
          };
          requestAnimationFrame(() => requestAnimationFrame(recaler));
          try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(recaler)); } catch (e) {   }
          setTimeout(recaler, 600);
          setTimeout(recaler, 1500);
        }
      }
    }
  });
})();
})();
