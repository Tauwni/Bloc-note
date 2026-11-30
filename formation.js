'use strict';
/* =========================================================
   Bloc Note · Onglet Formation : cours CFE et acomptes d'IS
   Rédaction pédagogique. Les montants qui changent chaque
   année sont signalés « à vérifier ».
   ========================================================= */
(() => {
  const C = {
    clair: t => `<div class="fbox clair"><b>💡 En clair</b>${t}</div>`,
    ex: (titre, t) => `<div class="fbox ex"><b>🧮 Exemple${titre ? ' : ' + titre : ''}</b>${t}</div>`,
    piege: t => `<div class="fbox piege"><b>⚠️ Piège fréquent</b>${t}</div>`,
    retenir: items => `<div class="fbox retenir"><b>📌 À retenir</b><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`,
    verif: t => `<div class="fbox verif"><b>🔎 À vérifier chaque année</b>${t}</div>`
  };

  const COURSES = [
    {
      id: 'cfe', title: 'La CFE expliquée simplement', short: 'CFE', icon: '🏢', color: '#5b5bd6',
      intro: 'La cotisation foncière des entreprises : qui la paie, comment elle est calculée, et comment contrôler un avis avant de l’envoyer au client.',
      chapters: [
        {
          t: '1. C’est quoi, la CFE ?', h: `
          <p>La <b>CFE</b> (cotisation foncière des entreprises) est un <b>impôt local</b> payé par les entreprises. « Local » veut dire qu’il finance la <b>commune</b> (ou l’intercommunalité, appelée EPCI) où l’entreprise exerce son activité.</p>
          <p>C’est un peu la « taxe d’habitation des entreprises » : on paie parce qu’on occupe des locaux sur un territoire et qu’on profite de ses services (routes, éclairage, ramassage des déchets…).</p>
          ${C.clair('La CFE, c’est une taxe annuelle que l’entreprise paie à sa commune, calculée surtout à partir de la valeur de ses locaux.')}
          <p>La CFE fait partie d’un ensemble appelé <b>CET</b> (contribution économique territoriale), qui comprend :</p>
          <ul><li>la <b>CFE</b>, due par presque toutes les entreprises ;</li><li>la <b>CVAE</b> (cotisation sur la valeur ajoutée), qui ne concerne que les entreprises au chiffre d’affaires plus élevé et qui est en cours de suppression progressive.</li></ul>
          ${C.retenir(['Impôt <b>local</b>, payé à la commune / l’EPCI.', 'Lié aux <b>locaux</b> utilisés pour l’activité.', 'Payé <b>chaque année</b>, sur avis d’imposition.'])}`
        },
        {
          t: '2. Qui doit la payer ?', h: `
          <p>Sont concernées les entreprises et personnes qui exercent <b>une activité professionnelle non salariée</b>, <b>à titre habituel</b>, <b>au 1er janvier</b> de l’année d’imposition. Peu importe la forme : société, entreprise individuelle, micro-entrepreneur, profession libérale…</p>
          <p>Trois idées à comprendre :</p>
          <ul>
            <li><b>Non salariée</b> : un salarié ne paie pas de CFE ; c’est l’entreprise qui la paie.</li>
            <li><b>Habituelle</b> : une activité régulière, pas une opération ponctuelle.</li>
            <li><b>Au 1er janvier</b> : on regarde la situation au 1er janvier de l’année. Une entreprise qui cesse son activité en cours d’année reste en principe redevable de la CFE de l’année (avec des possibilités de réduction selon les cas, à vérifier).</li>
          </ul>
          ${C.clair('Si l’entreprise exerce une activité régulière au 1er janvier, elle doit en principe la CFE de l’année.')}
          ${C.piege('Une entreprise qui travaille « à domicile » ou chez ses clients sans local dédié n’est pas forcément dispensée : elle peut être imposée à la <b>cotisation minimum</b> (voir chapitre 5).')}
          ${C.retenir(['Activité <b>non salariée</b>, <b>habituelle</b>, existante <b>au 1er janvier</b>.', 'Toutes les formes d’entreprise sont concernées, y compris les micro-entrepreneurs.'])}`
        },
        {
          t: '3. Création d’entreprise : les premières années', h: `
          <p>Une entreprise qui démarre bénéficie d’un régime favorable :</p>
          <ol>
            <li><b>Année de création</b> : <b>pas de CFE</b>. Logique : au 1er janvier, l’entreprise n’existait pas encore.</li>
            <li><b>Année suivante</b> : la <b>base d’imposition est réduite de moitié</b>.</li>
            <li>Ensuite : imposition normale.</li>
          </ol>
          <p>Pour en bénéficier, l’entreprise doit avoir déposé une <b>déclaration initiale (formulaire 1447-C-SD)</b>, en principe <b>avant le 31 décembre de l’année de création</b>. Elle sert à décrire les locaux utilisés.</p>
          ${C.ex('création en cours d’année', '<p>Une SARL est créée le 15 avril 2025.</p><ul><li>CFE 2025 : <b>aucune</b> (année de création).</li><li>CFE 2026 : <b>base réduite de 50 %</b>.</li><li>CFE 2027 : <b>normale</b>.</li></ul>')}
          ${C.piege('Ne pas confondre l’exonération de l’année de création (automatique si la déclaration est faite) avec d’autres exonérations qui dépendent de l’activité, de la zone ou d’une décision de la commune.')}
          ${C.retenir(['Année de création : <b>0 €</b>.', 'Année N+1 : base <b>divisée par 2</b>.', 'Formulaire <b>1447-C-SD</b> pour la création, <b>1447-M-SD</b> pour signaler une modification.'])}`
        },
        {
          t: '4. Comment est calculée la CFE ?', h: `
          <p>Le calcul tient en une formule :</p>
          <div class="fformula">CFE = <b>base d’imposition</b> × <b>taux</b> voté par la commune / l’EPCI<br><small>(+ éventuels frais et taxes additionnelles)</small></div>
          <h4>La base d’imposition</h4>
          <p>C’est la <b>valeur locative</b> des biens soumis à la taxe foncière que l’entreprise a utilisés pour son activité. La valeur locative est, en simplifiant, le loyer théorique annuel que l’administration attribue au local.</p>
          <p>On ne regarde pas l’année en cours mais une <b>période de référence</b> : en principe l’<b>avant-dernière année (N-2)</b>. Pour la CFE 2026, on regarde donc en principe les locaux utilisés en 2024.</p>
          <h4>Le taux</h4>
          <p>Il est voté chaque année par la commune ou l’intercommunalité. Il varie donc d’une ville à l’autre et d’une année à l’autre.</p>
          ${C.ex('calcul simple', '<p>Valeur locative du local retenue : <b>4 000 €</b>. Taux voté : <b>25 %</b>.</p><p>CFE ≈ 4 000 × 25 % = <b>1 000 €</b>, plus les frais de gestion figurant sur l’avis.</p>')}
          ${C.clair('Plus le local a de valeur et plus le taux de la commune est élevé, plus la CFE est chère.')}
          ${C.retenir(['Base = <b>valeur locative</b> des locaux.', 'Période de référence = en principe <b>N-2</b>.', 'Taux = voté <b>localement</b>, il peut changer chaque année.'])}`
        },
        {
          t: '5. La cotisation minimum (base minimum)', h: `
          <p>Problème : une entreprise sans local, ou avec un tout petit local, aurait une CFE quasi nulle. Pour l’éviter, la loi prévoit une <b>base minimum</b>.</p>
          <p>Si la valeur locative réelle est inférieure à cette base minimum, c’est la base minimum qui est retenue. On parle alors de <b>cotisation minimum</b>.</p>
          <h4>Comment est fixée la base minimum ?</h4>
          <ul>
            <li>Elle dépend du <b>chiffre d’affaires (ou des recettes) hors taxes</b> de la période de référence (en principe <b>N-2</b>).</li>
            <li>La loi fixe des <b>tranches de chiffre d’affaires</b>, avec pour chacune un montant minimum et maximum.</li>
            <li>Chaque commune choisit son montant <b>à l’intérieur de la fourchette</b>.</li>
          </ul>
          <table class="ftable"><thead><tr><th>CA HT de N-2</th><th>Fourchette de base minimum (2026, à vérifier)</th></tr></thead>
          <tbody><tr><td>≤ 5 000 €</td><td><b>Exonération de cotisation minimum</b></td></tr>
          <tr><td>jusqu’à 10 000 €</td><td>environ 250 € à 597 €</td></tr>
          <tr><td>10 001 € à 32 600 €</td><td>environ 250 € à 1 194 €</td></tr>
          <tr><td>32 601 € à 100 000 €</td><td>tranche supérieure (montants revalorisés chaque année)</td></tr>
          <tr><td>100 001 € à 250 000 €</td><td>tranche supérieure</td></tr>
          <tr><td>250 001 € à 500 000 €</td><td>tranche supérieure</td></tr>
          <tr><td>plus de 500 000 €</td><td>tranche la plus haute</td></tr></tbody></table>
          ${C.verif('Les montants des tranches sont <b>revalorisés chaque année</b> et le montant exact dépend de la <b>délibération de la commune</b>. Toujours vérifier le barème de l’année (fiche CFE de service-public / impots.gouv) avant de conclure à une anomalie.')}
          ${C.piege('Un CA ≤ 5 000 € exonère de la <b>cotisation minimum</b>, mais <b>pas forcément de toute la CFE</b> : si l’entreprise a un vrai local avec une valeur locative, elle peut rester imposée sur cette valeur.')}
          ${C.ex('entreprise sans local', '<p>Consultante qui travaille chez elle. CA HT 2024 : <b>28 000 €</b>. Pas de local professionnel.</p><p>Pour la CFE 2026, elle est dans la tranche « 10 001 à 32 600 € ». Sa commune a voté une base de, par exemple, 900 €. Avec un taux de 25 % : CFE ≈ <b>225 €</b> + frais.</p>')}
          ${C.retenir(['Base minimum = plancher lié au <b>CA de N-2</b>.', 'CA ≤ 5 000 € : <b>pas de cotisation minimum</b>.', 'Montants : <b>barème de l’année</b> + <b>vote de la commune</b>.'])}`
        },
        {
          t: '6. Exonérations et réductions', h: `
          <p>Certaines entreprises ne paient pas ou paient moins. On distingue :</p>
          <ul>
            <li><b>Les exonérations de droit</b> : prévues par la loi, elles s’appliquent automatiquement si les conditions sont remplies (certaines activités, par exemple).</li>
            <li><b>Les exonérations facultatives</b> : la commune ou l’EPCI <b>décide</b> de les accorder par une délibération (certaines zones, certaines activités). Elles ont souvent une <b>durée limitée</b> et demandent une <b>démarche</b>.</li>
            <li><b>Les réductions</b> : par exemple la réduction de moitié de la base l’année qui suit la création.</li>
          </ul>
          ${C.clair('Avant de dire « le client devrait être exonéré », il faut vérifier : la loi le prévoit-elle ? La commune l’a-t-elle voté ? Les conditions et les délais sont-ils respectés ?')}
          ${C.piege('Une exonération accordée une année n’est pas acquise pour toujours : il faut vérifier que les <b>conditions sont toujours remplies</b> et que la <b>durée</b> n’est pas terminée.')}
          ${C.retenir(['Exonération <b>de droit</b> = loi. <b>Facultative</b> = décision locale.', 'Vérifier <b>conditions</b>, <b>durée</b> et <b>formalités</b>.'])}`
        },
        {
          t: '7. L’avis, le calendrier et le paiement', h: `
          <p>La CFE ne se calcule pas soi-même : l’administration envoie un <b>avis d’imposition</b>, uniquement <b>en ligne</b>, dans l’<b>espace professionnel</b> de l’entreprise sur impots.gouv.fr.</p>
          <ul>
            <li><b>Mise à disposition de l’avis</b> : en général <b>en novembre</b>.</li>
            <li><b>Date limite de paiement</b> : en principe <b>le 15 décembre</b> (la date exacte figure sur l’avis).</li>
            <li><b>Acompte</b> : si la CFE de l’année précédente était élevée (en principe ≥ 3 000 €), un <b>acompte</b> est demandé en juin.</li>
            <li><b>Paiement</b> : <b>obligatoirement dématérialisé</b> : prélèvement à l’échéance, prélèvement mensuel ou paiement en ligne.</li>
          </ul>
          ${C.piege('Toujours reprendre la <b>date d’échéance et le montant directement sur l’avis</b>, pas sur un modèle ou un tableau de l’année précédente.')}
          ${C.retenir(['Avis <b>en ligne</b>, espace professionnel.', 'Paiement en principe au <b>15 décembre</b>, de façon <b>dématérialisée</b>.', 'Mensualisation possible.'])}`
        },
        {
          t: '8. Contrôler un avis CFE, pas à pas', h: `
          <p>Avant de transmettre l’avis au client, le cabinet le contrôle. Voici une méthode simple, dans l’ordre :</p>
          <ol>
            <li><b>Récupérer les pièces</b> : avis de l’année et de l’année précédente, dossier permanent, informations récentes du client (déménagement, fermeture, nouvelle activité…).</li>
            <li><b>Vérifier l’identité</b> : nom, SIREN, SIRET, adresse, commune d’imposition. Un avis par établissement : pas d’oubli, pas de doublon.</li>
            <li><b>Vérifier l’assujettissement</b> : l’entreprise devait-elle payer ? Année de création ? Année suivante (base réduite de moitié) ? Exonération ?</li>
            <li><b>Vérifier la base</b> : les locaux sont-ils les bons ? Surface, usage, changement de local ? Si cotisation minimum : le CA de référence et la tranche sont-ils corrects ?</li>
            <li><b>Vérifier le calcul</b> : comparer les taux avec N-1, vérifier les frais, l’acompte déjà payé, le net à payer.</li>
            <li><b>Comparer N / N-1</b> : calculer la variation et <b>l’expliquer</b> (base, taux, exonération, nouvel établissement…).</li>
            <li><b>Conclure</b> : transmission autorisée, avec réserve, ou bloquée en attendant une réponse.</li>
            <li><b>Tracer</b> : archiver l’avis, la fiche de contrôle, les échanges et la preuve d’envoi.</li>
          </ol>
          ${C.ex('variation à expliquer', '<p>CFE 2025 : 820 €. CFE 2026 : 1 040 € (+27 %).</p><p>Causes possibles : hausse du taux voté par la commune, déménagement dans un local plus grand, fin d’une exonération, passage dans une tranche de CA supérieure pour la cotisation minimum… Il faut <b>trouver la cause</b> avant d’envoyer l’avis.</p>')}
          ${C.piege('Faire une réclamation <b>ne suspend pas automatiquement</b> le paiement. Pour ne pas payer tout de suite, il faut demander expressément un <b>sursis de paiement</b> et en vérifier les conditions. Ne jamais dire au client qu’il peut attendre sans confirmation.')}
          ${C.retenir(['Pièces → identité → assujettissement → base → calcul → comparaison N-1 → conclusion → archivage.', 'Une <b>variation importante</b> doit toujours être expliquée.'])}`
        },
        {
          t: '9. Lexique CFE', h: `
          <dl class="flex">
            <dt>Avis d’imposition</dt><dd>Document de l’administration qui indique le montant à payer et la date limite.</dd>
            <dt>Base d’imposition</dt><dd>Montant sur lequel on applique le taux (ici, la valeur locative).</dd>
            <dt>Valeur locative</dt><dd>Loyer annuel théorique que l’administration attribue à un local.</dd>
            <dt>Base minimum</dt><dd>Plancher de base, fixé selon le chiffre d’affaires, pour les entreprises sans local ou avec un petit local.</dd>
            <dt>Période de référence</dt><dd>Année dont on regarde les données, en principe N-2.</dd>
            <dt>EPCI</dt><dd>Intercommunalité (communauté de communes, d’agglomération…).</dd>
            <dt>Délibération</dt><dd>Décision votée par le conseil municipal ou intercommunal (taux, base minimum, exonérations).</dd>
            <dt>SIE</dt><dd>Service des impôts des entreprises : l’interlocuteur fiscal de l’entreprise.</dd>
            <dt>Dégrèvement</dt><dd>Réduction ou annulation d’un impôt déjà mis en recouvrement.</dd>
            <dt>Sursis de paiement</dt><dd>Possibilité, sur demande, de ne pas payer la somme contestée pendant l’examen de la réclamation.</dd>
          </dl>`
        }
      ],
      quiz: [
        ['Une entreprise créée en mars 2026 paie-t-elle la CFE 2026 ?', 'Non : c’est l’année de création, elle n’existait pas au 1er janvier.'],
        ['Que se passe-t-il l’année qui suit la création ?', 'La base d’imposition est réduite de moitié.'],
        ['Quelle période de référence regarde-t-on en principe ?', 'L’avant-dernière année : N-2.'],
        ['Un CA de 4 000 € exonère-t-il de toute CFE ?', 'Non : il exonère de la cotisation minimum, mais une vraie valeur locative peut rester imposée.'],
        ['Qui fixe le taux de CFE ?', 'La commune ou l’intercommunalité (EPCI), chaque année.'],
        ['Une réclamation suspend-elle le paiement ?', 'Non, pas automatiquement : il faut demander un sursis de paiement.'],
        ['Où récupère-t-on l’avis CFE ?', 'En ligne, dans l’espace professionnel sur impots.gouv.fr.']
      ],
      sources: [['Bercy Infos – Tout savoir sur la CFE', 'https://www.economie.gouv.fr/entreprises/gerer-sa-fiscalite-et-ses-impots/autres-impots-et-taxes/tout-savoir-sur-la-cotisation-fonciere-des-entreprises-cfe'], ['Service-public – CFE à domicile ou chez les clients', 'https://entreprendre.service-public.gouv.fr/vosdroits/F32389?profil=societe']]
    },
    {
      id: 'is', title: 'Les acomptes d’IS expliqués simplement', short: 'Acomptes d’IS', icon: '🧾', color: '#34c759',
      intro: 'Pourquoi une société paie son impôt en avance, comment on calcule chaque acompte, quand on paie, et comment éviter les pénalités.',
      chapters: [
        {
          t: '1. Rappel : c’est quoi, l’IS ?', h: `
          <p>L’<b>impôt sur les sociétés (IS)</b> est l’impôt payé par les sociétés (SAS, SARL, SA…) sur leur <b>bénéfice</b>. Le bénéfice, c’est en simplifiant : <b>produits − charges</b> de l’exercice, après quelques retraitements fiscaux.</p>
          <ul>
            <li><b>Taux normal</b> : 25 %.</li>
            <li><b>Taux réduit</b> de 15 % sur une première tranche de bénéfice pour les PME qui remplissent les conditions (chiffre d’affaires, capital…).</li>
          </ul>
          ${C.verif('Les taux et les seuils du taux réduit (ainsi que d’éventuelles contributions exceptionnelles pour les très grandes entreprises) peuvent évoluer avec les lois de finances : à vérifier pour l’année concernée.')}
          ${C.clair('L’IS, c’est l’impôt de la société sur ce qu’elle a gagné pendant l’exercice.')}
          ${C.retenir(['IS = impôt sur le <b>bénéfice</b> des sociétés.', 'Taux normal 25 %, taux réduit 15 % pour les PME éligibles.'])}`
        },
        {
          t: '2. Pourquoi des acomptes ?', h: `
          <p>Le bénéfice n’est connu qu’<b>après la clôture</b> de l’exercice. Plutôt que d’attendre et de tout payer d’un coup, l’État demande à la société de payer <b>en avance, en 4 fois</b>, pendant l’exercice : ce sont les <b>acomptes</b>.</p>
          <p>Après la clôture, on calcule l’impôt réel et on fait la différence : c’est le <b>solde</b>.</p>
          ${C.clair('Les acomptes, c’est comme payer son impôt « au fil de l’eau », sur la base de l’année passée, puis on régularise à la fin.')}
          <div class="fformula">IS réel de l’exercice − acomptes déjà versés = <b>solde à payer</b> (ou <b>excédent à récupérer</b>)</div>
          ${C.retenir(['4 acomptes pendant l’exercice.', 'Un <b>solde</b> après la clôture pour régulariser.'])}`
        },
        {
          t: '3. Qui doit verser des acomptes ?', h: `
          <p>Toute société soumise à l’IS, <b>sauf</b> dans ces cas :</p>
          <ul>
            <li>L’<b>IS de référence</b> (celui du dernier exercice clos) est <b>inférieur à 3 000 €</b> : pas d’acompte, tout est payé avec le solde.</li>
            <li><b>Premier exercice</b> d’une société nouvelle : il n’y a pas encore d’exercice de référence, donc pas d’acompte.</li>
          </ul>
          ${C.ex('seuil des 3 000 €', '<p>Société A : IS du dernier exercice = <b>2 400 €</b> → <b>aucun acompte</b>, elle paie tout au solde.</p><p>Société B : IS du dernier exercice = <b>12 000 €</b> → <b>4 acomptes</b>.</p>')}
          ${C.piege('Le seuil de 3 000 € s’apprécie sur l’<b>impôt de l’exercice de référence</b>, pas sur le bénéfice ni sur le chiffre d’affaires.')}
          ${C.retenir(['IS de référence <b>&lt; 3 000 €</b> : pas d’acompte.', 'Premier exercice : pas d’acompte.'])}`
        },
        {
          t: '4. Calculer un acompte', h: `
          <p>Chaque acompte est égal à <b>un quart (25 %) de l’IS de référence</b>.</p>
          <div class="fformula">Acompte = <b>IS de référence ÷ 4</b></div>
          <p>L’<b>IS de référence</b> est l’impôt calculé sur le bénéfice du <b>dernier exercice clos</b>, aux taux applicables (normal et réduit), avant imputation des crédits d’impôt.</p>
          ${C.ex('société classique', '<p>Exercice 2025 (clos le 31/12/2025) : bénéfice imposable 100 000 €, PME éligible au taux réduit.</p><ul><li>Part à 15 % (tranche réduite, ici 42 500 €) : 6 375 €</li><li>Part à 25 % (57 500 €) : 14 375 €</li><li><b>IS de référence = 20 750 €</b></li></ul><p>Chaque acompte 2026 = 20 750 ÷ 4 = <b>5 187,50 €</b>.</p><p><small>Le seuil du taux réduit utilisé ici est indicatif : à vérifier pour l’année.</small></p>')}
          <h4>Exercice de référence qui ne dure pas 12 mois</h4>
          <p>Si l’exercice de référence est plus court ou plus long que 12 mois, le bénéfice est <b>ramené à 12 mois</b> pour calculer les acomptes.</p>
          ${C.ex('exercice de 18 mois', '<p>Bénéfice sur 18 mois : 90 000 €. Bénéfice ramené à 12 mois : 90 000 × 12 / 18 = <b>60 000 €</b>. On calcule l’IS de référence sur 60 000 €.</p>')}
          <h4>Le décalage du 1er acompte</h4>
          <p>Au moment du <b>1er acompte</b>, l’impôt du dernier exercice n’est souvent pas encore calculé (la liasse n’est pas déposée). On le calcule alors sur l’<b>avant-dernier exercice</b>, puis on <b>régularise avec le 2e acompte</b> une fois le bon montant connu.</p>
          ${C.retenir(['Acompte = <b>¼ de l’IS de référence</b>.', 'Exercice ≠ 12 mois : bénéfice <b>ramené à 12 mois</b>.', '1er acompte parfois sur N-2, <b>régularisé au 2e</b>.'])}`
        },
        {
          t: '5. Le calendrier des paiements', h: `
          <p>Les acomptes sont dus le <b>15 du 3e, 6e, 9e et 12e mois</b> de l’exercice. Pour un exercice calendaire (1er janvier → 31 décembre) :</p>
          <table class="ftable"><thead><tr><th>Acompte</th><th>Date limite</th></tr></thead><tbody>
          <tr><td>1er</td><td>15 mars</td></tr><tr><td>2e</td><td>15 juin</td></tr><tr><td>3e</td><td>15 septembre</td></tr><tr><td>4e</td><td>15 décembre</td></tr>
          <tr><td><b>Solde</b></td><td><b>15 mai de l’année suivante</b> (15 du 4e mois après la clôture)</td></tr></tbody></table>
          ${C.piege('Si le 15 tombe un week-end ou un jour férié, la date limite est reportée au jour ouvré suivant (par exemple le 16 mars 2026). Et pour un exercice <b>non calendaire</b>, les dates se calculent à partir de la date de clôture.')}
          ${C.ex('clôture au 30 juin', '<p>Exercice du 1er juillet au 30 juin : acomptes au <b>15 septembre</b>, <b>15 décembre</b>, <b>15 mars</b> et <b>15 juin</b>. Solde le <b>15 octobre</b>.</p>')}
          ${C.retenir(['Exercice calendaire : 15/03, 15/06, 15/09, 15/12.', 'Solde : 15 du 4e mois après la clôture (15 mai si clôture au 31/12).'])}`
        },
        {
          t: '6. Formulaires et paiement', h: `
          <ul>
            <li><b>2571</b> : le <b>relevé d’acompte</b>, à remplir pour chaque acompte.</li>
            <li><b>2572</b> : le <b>relevé de solde</b>, après la clôture.</li>
            <li>Le paiement se fait <b>obligatoirement en ligne</b> (télérèglement), depuis l’espace professionnel ou via le logiciel du cabinet (EDI).</li>
          </ul>
          ${C.clair('Pour chaque acompte : on remplit le 2571 et on paie en ligne. Après la clôture : 2572 et paiement du solde.')}
          ${C.retenir(['<b>2571</b> = acompte. <b>2572</b> = solde.', 'Paiement <b>dématérialisé obligatoire</b>.'])}`
        },
        {
          t: '7. Moduler ou ne pas verser un acompte', h: `
          <p>Si la société prévoit que son impôt de l’année en cours sera <b>plus faible</b> que celui de l’année passée (baisse d’activité, pertes…), elle peut <b>réduire ou ne pas verser</b> un acompte, sous sa responsabilité.</p>
          <p>Règle simple : la société peut arrêter de verser des acomptes si ceux <b>déjà versés</b> couvrent l’impôt qu’elle estime devoir pour l’exercice.</p>
          ${C.ex('dispense du 4e acompte', '<p>IS de référence : 20 000 € → acomptes de 5 000 €.</p><p>Après 3 acomptes (15 000 € versés), la société estime que son IS de l’année sera de <b>14 000 €</b>. Les acomptes déjà versés couvrent l’impôt estimé : elle peut se dispenser du 4e acompte.</p>')}
          ${C.piege('C’est risqué : si l’estimation est trop basse et que l’impôt réel dépasse de plus de 10 % les acomptes versés, la société s’expose à une <b>majoration de 5 %</b> et à des <b>intérêts de retard</b> sur la somme manquante. Il faut donc une <b>estimation sérieuse et documentée</b>, validée par le responsable.')}
          ${C.verif('Les <b>très grandes entreprises</b> (chiffre d’affaires de plusieurs centaines de millions d’euros) ont des règles spéciales pour le dernier acompte, calculé sur une estimation de l’impôt de l’année en cours (planchers de 95 % ou 98 % de l’impôt estimé selon la taille). Ne concerne pas les PME.')}
          ${C.retenir(['Modulation possible <b>à la baisse</b>, sous la responsabilité de la société.', 'Erreur de plus de 10 % : <b>majoration 5 % + intérêts</b>.'])}`
        },
        {
          t: '8. Le solde, l’excédent et les crédits d’impôt', h: `
          <p>Après la clôture, on calcule l’<b>IS réel</b> de l’exercice et on le compare aux acomptes versés :</p>
          <ul>
            <li><b>IS réel &gt; acomptes</b> : la société paie la différence (le <b>solde</b>) avec le 2572.</li>
            <li><b>IS réel &lt; acomptes</b> : la société a trop payé. L’<b>excédent</b> lui est <b>remboursé</b> (en principe dans les 30 jours de la déclaration) ou peut être imputé sur le prochain acompte.</li>
          </ul>
          <p>Les <b>crédits d’impôt</b> (crédit d’impôt recherche, mécénat…) s’imputent en principe sur l’impôt lors du <b>solde</b>.</p>
          ${C.ex('excédent', '<p>Acomptes versés : 20 000 €. IS réel : 16 500 €. Excédent : <b>3 500 €</b> à récupérer.</p>')}
          ${C.retenir(['Solde = IS réel − acomptes.', 'Excédent <b>remboursable</b> ou imputable sur le prochain acompte.'])}`
        },
        {
          t: '9. La contribution sociale sur l’IS', h: `
          <p>Les sociétés dont l’IS dépasse <b>763 000 €</b> paient en plus une <b>contribution sociale de 3,3 %</b> sur la partie de l’impôt au-delà de ce montant. Elle se paie aussi en <b>4 acomptes</b> aux mêmes dates, plus un solde.</p>
          ${C.clair('C’est un « supplément » qui ne concerne que les grosses sociétés. La plupart des clients PME ne sont pas concernés.')}
          ${C.retenir(['IS &gt; 763 000 € : contribution de <b>3,3 %</b>.', 'Mêmes dates que les acomptes d’IS.'])}`
        },
        {
          t: '10. Retards et pénalités', h: `
          <ul>
            <li><b>Paiement en retard</b> : <b>majoration de 5 %</b> + <b>intérêts de retard</b> (0,20 % par mois).</li>
            <li><b>Modulation excessive</b> (voir chapitre 7) : mêmes sanctions sur la somme manquante.</li>
          </ul>
          ${C.piege('Un acompte oublié coûte vite cher : toujours tenir un <b>tableau de suivi</b> des acomptes par client (montant, date limite, date de paiement, preuve).')}
          ${C.retenir(['Retard : <b>5 % + 0,20 %/mois</b>.', 'Un <b>tableau de suivi</b> évite les oublis.'])}`
        },
        {
          t: '11. Méthode de contrôle d’un acompte', h: `
          <ol>
            <li><b>Identifier l’exercice de référence</b> (dernier exercice clos) et sa durée.</li>
            <li><b>Récupérer le bénéfice</b> et calculer l’<b>IS de référence</b> (taux normal et réduit).</li>
            <li><b>Vérifier le seuil</b> : IS de référence ≥ 3 000 € ?</li>
            <li><b>Calculer l’acompte</b> : ¼ de l’IS de référence, avec régularisation éventuelle au 2e acompte.</li>
            <li><b>Vérifier la date limite</b> selon la date de clôture.</li>
            <li><b>Envisager une modulation</b> uniquement avec une estimation sérieuse, validée.</li>
            <li><b>Préparer le 2571</b>, faire valider le montant par le client, puis <b>télépayer</b>.</li>
            <li><b>Archiver</b> la preuve et <b>mettre à jour</b> le tableau de suivi.</li>
          </ol>
          ${C.retenir(['Référence → seuil → calcul → date → modulation ? → 2571 → paiement → archivage.'])}`
        },
        {
          t: '12. Lexique IS', h: `
          <dl class="flex">
            <dt>Exercice</dt><dd>Période comptable (souvent 12 mois) au terme de laquelle on calcule le résultat.</dd>
            <dt>Clôture</dt><dd>Dernier jour de l’exercice (souvent le 31 décembre).</dd>
            <dt>Exercice de référence</dt><dd>Dernier exercice clos, qui sert à calculer les acomptes.</dd>
            <dt>IS de référence</dt><dd>Impôt calculé sur le bénéfice de l’exercice de référence.</dd>
            <dt>Acompte</dt><dd>Paiement en avance d’une partie de l’impôt.</dd>
            <dt>Solde</dt><dd>Paiement final de régularisation après la clôture.</dd>
            <dt>Modulation</dt><dd>Réduction ou suppression d’un acompte quand l’impôt estimé baisse.</dd>
            <dt>Liasse fiscale</dt><dd>Ensemble des déclarations de résultat déposées après la clôture.</dd>
            <dt>2571 / 2572</dt><dd>Relevé d’acompte / relevé de solde de l’IS.</dd>
            <dt>Télérèglement</dt><dd>Paiement en ligne obligatoire de l’impôt.</dd>
          </dl>`
        }
      ],
      quiz: [
        ['Combien d’acomptes d’IS par an ?', 'Quatre, plus un solde après la clôture.'],
        ['Combien représente chaque acompte ?', 'Un quart (25 %) de l’IS de référence.'],
        ['IS du dernier exercice : 2 500 €. Faut-il verser des acomptes ?', 'Non : il est inférieur à 3 000 €, tout est payé au solde.'],
        ['Dates des acomptes pour une clôture au 31 décembre ?', '15 mars, 15 juin, 15 septembre, 15 décembre ; solde le 15 mai suivant.'],
        ['Exercice de référence de 6 mois avec 30 000 € de bénéfice : base pour les acomptes ?', '30 000 × 12 / 6 = 60 000 € (bénéfice ramené à 12 mois).'],
        ['Quel formulaire pour un acompte ? Pour le solde ?', '2571 pour l’acompte, 2572 pour le solde.'],
        ['Que risque-t-on si on module trop les acomptes ?', 'Une majoration de 5 % et des intérêts de retard sur la somme manquante.']
      ],
      sources: [['impots.gouv – Puis-je modifier mes acomptes d’IS ?', 'https://www.impots.gouv.fr/professionnel/questions/puis-je-modifier-mes-acomptes-dimpot-sur-les-societes'], ['Bercy Infos – Impôt sur les sociétés', 'https://www.economie.gouv.fr/entreprises/impot-societes-is']]
    }
  ];

  /* ---------- Fiche de calculs avec calculatrices ---------- */
  const eur = n => isFinite(n) ? n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €' : '—';
  const pct = n => isFinite(n) ? n.toLocaleString('fr-FR', { maximumFractionDigits: 2 }) + ' %' : '—';
  const inp = (k, label, val = '', suf = '€', type = 'number') => `<label class="ci"><span>${label}</span><span class="cin"><input type="${type}" inputmode="decimal" step="any" data-k="${k}" value="${val}">${suf ? `<i>${suf}</i>` : ''}</span></label>`;
  const calc = (id, inputs) => `<div class="fcalc" data-calc="${id}"><b class="fct">🧮 Calculatrice</b><div class="cgrid">${inputs}</div><div class="cres" data-res></div></div>`;
  const F = f => `<div class="fformula">${f}</div>`;
  const CALCS = {
    cfe: v => { const base = Math.max(v.vl || 0, v.ca > 5000 ? (v.bm || 0) : 0) * (v.crea ? 0.5 : 1), c = base * (v.taux || 0) / 100; return `Base retenue : <b>${eur(base)}</b>${v.ca > 5000 && (v.bm || 0) > (v.vl || 0) ? ' (base minimum)' : ''}<br>CFE (hors frais) : <b>${eur(c)}</b>`; },
    var: v => { const d = (v.n || 0) - (v.n1 || 0), p = v.n1 ? d / v.n1 * 100 : NaN; const a = Math.abs(p); return `Écart : <b>${eur(d)}</b> · Variation : <b>${pct(p)}</b><br>${isFinite(p) ? (a >= 20 ? '🔴 Variation forte : à expliquer avant envoi' : a >= 10 ? '🟠 Variation notable : chercher la cause' : '🟢 Variation faible') : ''}<br><small>Seuils 10 % / 20 % : seuils d’alerte internes, pas légaux.</small>`; },
    acfe: v => { const n1 = v.n1 || 0; return n1 >= 3000 ? `Acompte de juin : <b>${eur(n1 / 2)}</b> (50 % de la CFE N-1)` : `CFE N-1 < 3 000 € : <b>pas d’acompte</b>.`; },
    is: v => { const b = v.b || 0, seuil = v.s || 42500, r = v.pme ? Math.min(b, seuil) : 0, n = Math.max(0, b - r), is = r * 0.15 + n * 0.25; return `Part à 15 % : ${eur(r)} → ${eur(r * 0.15)}<br>Part à 25 % : ${eur(n)} → ${eur(n * 0.25)}<br>IS : <b>${eur(is)}</b>`; },
    pro: v => { const r = (v.b || 0) * 12 / (v.m || 12); return `Bénéfice ramené à 12 mois : <b>${eur(r)}</b>`; },
    acpt: v => { const is = v.is || 0; return is < 3000 ? `IS de référence < 3 000 € : <b>pas d’acompte</b>, tout au solde.` : `Chaque acompte : <b>${eur(is / 4)}</b><br>Total des 4 acomptes : ${eur(is)}`; },
    regul: v => { const a2 = (v.isn || 0) / 2 - (v.a1 || 0); return `2e acompte = ${eur(v.isn || 0)} × 50 % − ${eur(v.a1 || 0)} = <b>${eur(a2)}</b>${a2 < 0 ? '<br>Négatif : le 1er acompte a été trop élevé, rien à verser au 2e (excédent imputé ensuite).' : ''}`; },
    solde: v => { const s = (v.is || 0) - (v.ac || 0) - (v.ci || 0); return s >= 0 ? `Solde à payer : <b>${eur(s)}</b> (2572)` : `Excédent à récupérer : <b>${eur(-s)}</b>`; },
    css: v => { const is = v.is || 0, c = Math.max(0, is - 763000) * 0.033; return c ? `Contribution sociale : <b>${eur(c)}</b><br>Acompte trimestriel : ${eur(c / 4)}` : `IS ≤ 763 000 € : <b>pas de contribution sociale</b>.`; },
    mod: v => { const ok = (v.ac || 0) >= (v.est || 0), lim = (v.ac || 0) * 1.1; return `${ok ? '🟢 Acomptes versés ≥ IS estimé : dispense possible du prochain acompte.' : '🔴 Acomptes versés < IS estimé : il faut continuer à verser.'}<br>Si l’IS réel dépasse <b>${eur(lim)}</b> (acomptes + 10 %), risque de majoration de 5 % + intérêts.`; },
    pen: v => { const m = v.m || 0, maj = (v.s || 0) * 0.05, int = (v.s || 0) * 0.002 * m; return `Majoration 5 % : ${eur(maj)}<br>Intérêts (0,20 % × ${m} mois) : ${eur(int)}<br>Total pénalités : <b>${eur(maj + int)}</b>`; },
    cal: v => {
      if (!v.d) return 'Indique la date de clôture.';
      const end = new Date(v.d + 'T12:00'); if (isNaN(end)) return '—';
      const start = new Date(end); start.setFullYear(end.getFullYear() - 1); start.setDate(start.getDate() + 1);
      const f = d => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      const at = (m) => { const d = new Date(start.getFullYear(), start.getMonth() + m - 1, 15, 12); return f(d); };
      const solde = end.getMonth() === 11 ? new Date(end.getFullYear() + 1, 4, 15, 12) : new Date(end.getFullYear(), end.getMonth() + 4, 15, 12);
      return `Exercice de 12 mois se terminant le ${f(end)} :<br>1er acompte : <b>${at(3)}</b><br>2e acompte : <b>${at(6)}</b><br>3e acompte : <b>${at(9)}</b><br>4e acompte : <b>${at(12)}</b><br>Solde : <b>${f(solde)}</b><br><small>Si la date tombe un week-end ou un jour férié : report au jour ouvré suivant.</small>`;
    }
  };
  const CALC_COURSE = {
    id: 'calc', title: 'Fiche de calculs CFE et IS', short: 'Calculs', icon: '🧮', color: '#ff9500',
    intro: 'Toutes les formules à connaître, avec un exemple et une calculatrice pour chacune.',
    chapters: [
      { t: 'CFE 1. Le montant de la CFE', h: `${F('CFE = <b>base retenue × taux</b> (+ frais de gestion)')}
        <p>Base retenue = la plus grande entre la <b>valeur locative</b> et la <b>base minimum</b> (sauf si CA N-2 ≤ 5 000 €). L’année qui suit la création, la base est <b>divisée par 2</b>.</p>
        <div class="fbox ex"><b>🧮 Exemple</b>Valeur locative 1 200 €, base minimum de la commune 900 €, taux 25 % → base 1 200 € → CFE = <b>300 €</b>.</div>
        ${calc('cfe', inp('vl', 'Valeur locative', 1200) + inp('bm', 'Base minimum (commune)', 900) + inp('ca', 'CA HT de N-2', 40000) + inp('taux', 'Taux voté', 25, '%') + `<label class="ci cchk"><input type="checkbox" data-k="crea"><span>Année suivant la création (base ÷ 2)</span></label>`)}` },
      { t: 'CFE 2. La variation N / N-1', h: `${F('Variation (%) = <b>(CFE N − CFE N-1) ÷ CFE N-1 × 100</b>')}
        <div class="fbox ex"><b>🧮 Exemple</b>820 € → 1 040 € : (1 040 − 820) ÷ 820 × 100 = <b>+26,8 %</b> → à expliquer.</div>
        ${calc('var', inp('n1', 'CFE N-1', 820) + inp('n', 'CFE N', 1040))}` },
      { t: 'CFE 3. L’acompte de CFE', h: `${F('Si CFE N-1 ≥ 3 000 € : acompte de juin = <b>50 % de la CFE N-1</b>')}
        <p>Le solde est ensuite payé à l’échéance de décembre.</p>
        ${calc('acfe', inp('n1', 'CFE de l’année précédente', 4200))}` },
      { t: 'IS 1. Calculer l’impôt sur les sociétés', h: `${F('IS = <b>part réduite × 15 %</b> + <b>reste du bénéfice × 25 %</b>')}
        <p>Le taux réduit de 15 % s’applique jusqu’à <b>42 500 €</b> de bénéfice pour les PME éligibles (seuil à vérifier pour l’année).</p>
        <div class="fbox ex"><b>🧮 Exemple</b>Bénéfice 100 000 € : 42 500 × 15 % = 6 375 € + 57 500 × 25 % = 14 375 € → IS = <b>20 750 €</b>.</div>
        ${calc('is', inp('b', 'Bénéfice imposable', 100000) + inp('s', 'Seuil du taux réduit', 42500) + `<label class="ci cchk"><input type="checkbox" data-k="pme" checked><span>PME éligible au taux réduit</span></label>`)}` },
      { t: 'IS 2. Ramener un exercice à 12 mois', h: `${F('Bénéfice sur 12 mois = <b>bénéfice × 12 ÷ durée de l’exercice (en mois)</b>')}
        <div class="fbox ex"><b>🧮 Exemple</b>90 000 € sur 18 mois → 90 000 × 12 ÷ 18 = <b>60 000 €</b>.</div>
        ${calc('pro', inp('b', 'Bénéfice de l’exercice', 90000) + inp('m', 'Durée de l’exercice', 18, 'mois'))}` },
      { t: 'IS 3. Le montant d’un acompte', h: `${F('Acompte = <b>IS de référence ÷ 4</b> &nbsp;·&nbsp; seulement si IS de référence ≥ 3 000 €')}
        ${calc('acpt', inp('is', 'IS de référence', 20750))}` },
      { t: 'IS 4. Régulariser au 2e acompte', h: `<p>Quand le 1er acompte a été calculé sur l’avant-dernier exercice (N-2), on corrige au 2e :</p>
        ${F('2e acompte = <b>IS du dernier exercice × 50 %</b> − <b>1er acompte versé</b>')}
        <div class="fbox ex"><b>🧮 Exemple</b>1er acompte versé (sur N-2) : 4 000 €. IS du dernier exercice : 20 000 €. 2e acompte = 10 000 − 4 000 = <b>6 000 €</b>. Puis 3e et 4e : 5 000 € chacun.</div>
        ${calc('regul', inp('isn', 'IS du dernier exercice clos', 20000) + inp('a1', '1er acompte déjà versé', 4000))}` },
      { t: 'IS 5. Le calendrier des acomptes', h: `<p>Acomptes le <b>15 du 3e, 6e, 9e et 12e mois</b> de l’exercice. Solde le <b>15 du 4e mois</b> après la clôture (<b>15 mai</b> pour une clôture au 31 décembre).</p>
        ${calc('cal', inp('d', 'Date de clôture', '2026-12-31', '', 'date'))}` },
      { t: 'IS 6. Le solde ou l’excédent', h: `${F('Solde = <b>IS réel − acomptes versés − crédits d’impôt</b>')}
        <p>Positif : on paie le solde (2572). Négatif : excédent remboursé ou imputé sur le prochain acompte.</p>
        ${calc('solde', inp('is', 'IS réel de l’exercice', 18000) + inp('ac', 'Acomptes versés', 20000) + inp('ci', 'Crédits d’impôt imputables', 0))}` },
      { t: 'IS 7. Peut-on moduler ?', h: `${F('Dispense possible si <b>acomptes déjà versés ≥ IS estimé de l’exercice</b>')}
        <p>Risque : si l’IS réel dépasse de plus de <b>10 %</b> les acomptes versés → majoration de 5 % + intérêts de retard.</p>
        ${calc('mod', inp('ac', 'Acomptes déjà versés', 15000) + inp('est', 'IS estimé de l’exercice', 14000))}` },
      { t: 'IS 8. La contribution sociale', h: `${F('Contribution sociale = <b>3,3 % × (IS − 763 000 €)</b>')}
        ${calc('css', inp('is', 'IS de l’exercice', 1000000))}` },
      { t: 'Pénalités de retard', h: `${F('Pénalités = <b>somme due × 5 %</b> + <b>somme due × 0,20 % × nombre de mois de retard</b>')}
        <div class="fbox ex"><b>🧮 Exemple</b>Acompte de 5 000 € payé avec 2 mois de retard : 250 € + 20 € = <b>270 €</b>.</div>
        ${calc('pen', inp('s', 'Somme payée en retard', 5000) + inp('m', 'Mois de retard', 2, 'mois'))}` }
    ],
    quiz: [
      ['Bénéfice de 60 000 €, PME : quel IS ?', '42 500 × 15 % + 17 500 × 25 % = 6 375 + 4 375 = 10 750 €.'],
      ['IS de référence 10 750 € : montant de chaque acompte ?', '10 750 ÷ 4 = 2 687,50 €.'],
      ['CFE 1 500 € puis 1 800 € : variation ?', '(1 800 − 1 500) ÷ 1 500 = +20 %.'],
      ['Acomptes versés 12 000 €, IS réel 9 000 € : que se passe-t-il ?', 'Excédent de 3 000 € à récupérer.']
    ],
    sources: [['impots.gouv – Acomptes d’IS', 'https://www.impots.gouv.fr/professionnel/questions/puis-je-modifier-mes-acomptes-dimpot-sur-les-societes'], ['Bercy Infos – CFE', 'https://www.economie.gouv.fr/entreprises/gerer-sa-fiscalite-et-ses-impots/autres-impots-et-taxes/tout-savoir-sur-la-cotisation-fonciere-des-entreprises-cfe']]
  };
  COURSES.push(CALC_COURSE);
  function runCalcs(root = document) {
    root.querySelectorAll('.fcalc').forEach(box => {
      const v = {};
      box.querySelectorAll('[data-k]').forEach(i => { v[i.dataset.k] = i.type === 'checkbox' ? i.checked : i.type === 'date' ? i.value : parseFloat(String(i.value).replace(',', '.')); });
      try { box.querySelector('[data-res]').innerHTML = CALCS[box.dataset.calc](v); } catch (e) { box.querySelector('[data-res]').textContent = '—'; }
    });
  }

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const prog = () => { try { return JSON.parse(localStorage.getItem('bn-formation') || '{}'); } catch (e) { return {}; } };
  const setProg = o => { try { localStorage.setItem('bn-formation', JSON.stringify(o)); } catch (e) { /* */ } };
  const st = { course: null, q: '' };

  function home() {
    const p = prog();
    if (st.q.trim().length >= 2) return results();
    return `<div class="fadein stagger">
      <header class="head"><div><h1>Formation</h1><p>Des cours simples pour comprendre et retenir</p></div></header>
      <div class="toolbar"><label class="search"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg><input id="fq" type="search" placeholder="Chercher : base minimum, 2571, création…" value="${esc(st.q)}" autocomplete="off"></label></div>
      <div class="fcourses">${COURSES.map(c => {
        const done = (p[c.id] || []).length, tot = c.chapters.length;
        return `<button class="card fcourse" data-act="fOpen" data-id="${c.id}" style="--fc:${c.color}">
          <span class="fic">${c.icon}</span><div><b>${esc(c.title)}</b><span>${esc(c.intro)}</span>
          <div class="fprog"><i style="width:${Math.round(done / tot * 100)}%"></i></div><small>${done}/${tot} chapitres lus · ${c.quiz.length} questions de révision</small></div></button>`;
      }).join('')}</div>
      <p class="fnote">Ces cours sont des fiches pédagogiques simplifiées. Les montants qui changent chaque année (barèmes, seuils, dates) sont signalés : vérifie-les toujours sur impots.gouv.fr ou avec ton responsable avant de les appliquer à un dossier.</p>
    </div>`;
  }
  function results() {
    const q = norm(st.q.trim()), out = [];
    COURSES.forEach(c => c.chapters.forEach((ch, i) => {
      const txt = strip(ch.h), n = norm(txt), k = n.indexOf(q), inTitle = norm(ch.t).includes(q);
      if (k < 0 && !inTitle) return;
      const from = Math.max(0, k - 60), snip = k < 0 ? txt.slice(0, 140) : (from ? '…' : '') + txt.slice(from, k + q.length + 90) + '…';
      out.push({ c, i, ch, snip });
    }));
    const hl = s => { const n = norm(s), k = n.indexOf(q); return k < 0 ? esc(s) : esc(s.slice(0, k)) + '<mark>' + esc(s.slice(k, k + q.length)) + '</mark>' + esc(s.slice(k + q.length)); };
    return `<div class="fadein">
      <header class="head"><div><h1>Formation</h1><p>${out.length} résultat${out.length > 1 ? 's' : ''} pour « ${esc(st.q)} »</p></div></header>
      <div class="toolbar"><label class="search"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg><input id="fq" type="search" placeholder="Chercher…" value="${esc(st.q)}" autocomplete="off"></label></div>
      ${out.length ? `<div class="fres">${out.map(r => `<button class="card fhit" data-act="fGo" data-id="${r.c.id}" data-ch="${r.i}"><small style="color:${r.c.color}">${r.c.icon} ${esc(r.c.short)}</small><b>${hl(r.ch.t)}</b><span>${hl(r.snip)}</span></button>`).join('')}</div>` : `<div class="card empty"><b>Rien trouvé</b><span>Essaie un autre mot (ex : « exonération », « solde », « N-2 »).</span></div>`}
    </div>`;
  }
  function course() {
    const c = COURSES.find(x => x.id === st.course), p = prog(), read = new Set(p[c.id] || []);
    return `<div class="fadein fcoursev" style="--fc:${c.color}">
      <button class="link fback" data-act="fBack">‹ Tous les cours</button>
      <header class="fhead"><span class="fic big">${c.icon}</span><div><h1>${esc(c.title)}</h1><p>${esc(c.intro)}</p></div></header>
      <nav class="ftoc">${c.chapters.map((ch, i) => `<a href="#fch${i}" data-act="fJump" data-ch="${i}" class="${read.has(i) ? 'read' : ''}">${read.has(i) ? '✓ ' : ''}${esc(ch.t)}</a>`).join('')}<a data-act="fJump" data-ch="quiz">🎯 Questions de révision</a></nav>
      ${c.chapters.map((ch, i) => `<section class="card fch" id="fch${i}"><h2>${esc(ch.t)}</h2>${ch.h}
        <div class="fchfoot"><button class="btn sm ${read.has(i) ? '' : 'primary'}" data-act="fRead" data-ch="${i}">${read.has(i) ? '✓ Lu' : 'Marquer comme lu'}</button>
        <button class="btn sm" data-act="fNote" data-ch="${i}">📝 Copier dans mes notes</button></div></section>`).join('')}
      <section class="card fch" id="fchquiz"><h2>🎯 Questions de révision</h2><p>Réfléchis à la réponse, puis touche la question pour la voir.</p>
        ${c.quiz.map(([q, a]) => `<details class="fq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
      <p class="fnote">Pour aller plus loin : ${c.sources.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>
    </div>`;
  }
  const view = () => { setTimeout(() => runCalcs(), 0); return st.course ? course() : home(); };

  function act(a, el) {
    const c = COURSES.find(x => x.id === (el.dataset.id || st.course));
    if (a === 'fOpen') { st.course = el.dataset.id; window.BN_render(); scrollTo({ top: 0 }); }
    else if (a === 'fBack') { st.course = null; window.BN_render(); scrollTo({ top: 0 }); }
    else if (a === 'fGo') { st.course = el.dataset.id; st.q = ''; window.BN_render(); setTimeout(() => document.getElementById('fch' + el.dataset.ch)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); }
    else if (a === 'fJump') { document.getElementById('fch' + el.dataset.ch)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else if (a === 'fRead') {
      const p = prog(), s = new Set(p[c.id] || []), i = +el.dataset.ch;
      s.has(i) ? s.delete(i) : s.add(i); p[c.id] = [...s]; setProg(p);
      const y = scrollY; window.BN_render(); scrollTo({ top: y });
    }
    else if (a === 'fNote') {
      const ch = c.chapters[+el.dataset.ch];
      const html = window.cleanHTML(`<h2>${esc(ch.t)}</h2>` + ch.h.replace(/<div class="fbox (\w+)"><b>([^<]*)<\/b>/g, '<blockquote><b>$2</b><br>').replace(/<\/div>/g, '</blockquote>').replace(/<div class="fformula">/g, '<blockquote>'));
      window.BN_addNote({ title: `${c.short} – ${ch.t.replace(/^\d+\.\s*/, '')}`, html, catName: c.id === 'cfe' ? 'Formation CFE' : 'Formation IS' });
    }
  }
  function input(e) {
    if (e.target.id !== 'fq') return;
    st.q = e.target.value;
    const pos = e.target.selectionStart;
    window.BN_render();
    const f = document.getElementById('fq'); if (f) { f.focus(); try { f.setSelectionRange(pos, pos); } catch (x) { /* */ } }
  }
  const calcInput = e => { const box = e.target.closest('.fcalc'); if (box) runCalcs(box.parentNode); };
  window.BNFormation = { view, act, input, calcInput, list: COURSES };
})();
