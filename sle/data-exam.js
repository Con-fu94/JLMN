// Exam-format content: test formats and score bands, reading question types,
// exam-style reading passages and "find the error" writing items. Loaded after data.js.
// All texts are original. Reading: first option correct. Find items: o = three underlined
// parts (in order, verbatim in s) + "Aucune correction"; a = index of the answer.
(function (D) {
// Score bands as reported by SLE preparation guides. Check the Public Service Commission site for current rules.
D.FORMAT = {
 read: {
  un: {q: 25, min: 45, bands: [["X", 0, 8], ["A", 9, 13], ["B", 14, 18], ["C", 19, 25]]},
  sup: {q: 60, count: 50, min: 90, bands: [["X", 0, 17], ["A", 18, 27], ["B", 28, 37], ["C", 38, 43], ["E", 44, 50]]}},
 write: {
  un: {q: 30, min: 45, bands: [["X", 0, 10], ["A", 11, 16], ["B", 17, 23], ["C", 24, 30]]},
  sup: {q: 65, count: 55, min: 90, bands: [["X", 0, 19], ["A", 20, 30], ["B", 31, 42], ["C", 43, 51], ["E", 52, 55]]}}
};

D.QTY = {
 but: ["But du texte", "Purpose of the text", "Choisissez l'idée qui couvre tout le texte. Si le texte parle de plusieurs sujets, la réponse la plus générale est souvent la bonne.", "Pick the idea that covers the whole text. If the text deals with several topics, the most general answer is often right."],
 resume: ["Résumé", "Summary", "Un résumé reste simple et général. Écartez les choix qui ne reprennent qu'un détail.", "A summary stays simple and general. Rule out choices that only repeat a detail."],
 detail: ["Information précise", "Specific information", "Retrouvez la phrase exacte. Attention aux dates, aux chiffres et aux personnes concernées.", "Find the exact sentence. Watch dates, numbers and who is concerned."],
 faux: ["Information fausse", "False statement", "Vérifiez chaque choix dans le texte. Le piège : un choix presque vrai, avec un mot qui change tout.", "Check each choice against the text. The trap: an almost-true choice with one word that changes everything."],
 sens: ["Sens d'une expression", "Meaning of an expression", "Relisez la phrase complète et remplacez l'expression par chaque choix.", "Reread the whole sentence and swap each choice in for the expression."],
 ton: ["Ton", "Tone", "Repérez le vocabulaire : formules de politesse, impératifs, mots d'émotion.", "Look at the wording: polite formulas, imperatives, emotional words."],
 infer: ["Déduction", "Inference", "La réponse n'est pas écrite mot à mot. Ne surinterprétez pas : restez au plus près du texte.", "The answer is not written word for word. Don't over-interpret: stay close to the text."]
};

D.RTIPS = [
 ["Texte court : lisez le texte, puis les questions. Texte long : lisez d'abord les questions et les choix.", "Short text: read the text, then the questions. Long text: read the questions and choices first."],
 ["Les questions suivent souvent l'ordre des paragraphes, mais pas toujours.", "Questions often follow the order of the paragraphs, but not always."],
 ["Méfiez-vous des petits mots : souvent / parfois, pouvoir / devoir, possible / certain, tous / certains.", "Watch the little words: souvent / parfois, pouvoir / devoir, possible / certain, tous / certains."],
 ["Chaque temps compte : vous pouvez ≠ vous pourriez; il faudra ≠ il faudrait.", "Every tense matters: vous pouvez ≠ vous pourriez; il faudra ≠ il faudrait."],
 ["Ne surinterprétez pas : un choix qui ajoute une précision absente du texte (« saisonniers », « tous ») est probablement faux.", "Don't over-interpret: a choice that adds a detail the text doesn't give ('seasonal', 'all') is probably wrong."],
 ["But et résumé : choisissez l'idée générale. Information précise : cherchez la phrase exacte.", "Purpose and summary: choose the general idea. Specific information: find the exact sentence."],
 ["Ne restez pas bloqué : environ 1 minute 45 par question en format non supervisé. Répondez à tout, il n'y a pas de pénalité.", "Don't get stuck: about 1 minute 45 per question in the unsupervised format. Answer everything, there is no penalty."]
];
D.WTIPS = [
 ["Deux formats : compléter la phrase (4 choix) et trouver la section soulignée qui contient une erreur, ou « aucune correction ».", "Two formats: complete the sentence (4 choices) and find the underlined section with an error, or 'no correction'."],
 ["« Aucune correction » est parfois la bonne réponse. Ne cherchez pas une erreur à tout prix.", "'No correction' is sometimes the right answer. Don't hunt for an error at any cost."],
 ["Lisez toute la phrase : l'accord dépend souvent d'un mot éloigné (le sujet, un COD placé avant).", "Read the whole sentence: agreement often depends on a word further away (the subject, an object placed before)."],
 ["Priorités : temps et modes, accords, pronoms (le / lui / en / y), relatifs (qui / que / dont / où), prépositions et anglicismes.", "Priorities: tenses and moods, agreement, pronouns (le / lui / en / y), relatives (qui / que / dont / où), prepositions and anglicisms."],
 ["Environ 1 minute 30 par question en format non supervisé.", "About 1 minute 30 per question in the unsupervised format."]
];

D.READ.push(
 {id: "a9", l: "A", k: "Courriel", t: "Objet : Pique-nique de l'équipe",
  x: "Bonjour à tous,\n\nLe pique-nique annuel de la Direction aura lieu le jeudi 20 juin, de 11 h 30 à 14 h, au parc situé derrière l'édifice. Le dîner est offert. Apportez seulement votre bouteille d'eau.\n\nEn cas de pluie, l'activité aura lieu à la cafétéria du rez-de-chaussée.\n\nPour nous aider à commander la bonne quantité de nourriture, répondez à ce courriel avant le 13 juin.\n\nMerci et à bientôt!\nLe comité social",
  g: {"aura lieu": "will take place", "le dîner": "lunch (in Canada)", "en cas de pluie": "if it rains", "rez-de-chaussée": "ground floor"},
  q: [
   {ty: "but", q: "Quel est le but de ce courriel?", o: ["Inviter les employés à un pique-nique.", "Annoncer la fermeture du parc.", "Demander de l'aide pour cuisiner.", "Présenter le nouveau comité social."], w: "Tout le courriel donne les détails du pique-nique."},
   {ty: "detail", q: "Que doivent apporter les employés?", o: ["Une bouteille d'eau.", "Leur dîner.", "Un dessert à partager.", "Rien du tout."], w: "« Apportez seulement votre bouteille d'eau. »"},
   {ty: "detail", q: "Que se passe-t-il s'il pleut?", o: ["L'activité a lieu à la cafétéria.", "L'activité est annulée.", "L'activité est reportée au 13 juin.", "Les employés dînent à leur bureau."], w: "« En cas de pluie, l'activité aura lieu à la cafétéria. »"},
   {ty: "detail", q: "Pourquoi faut-il répondre avant le 13 juin?", o: ["Pour commander assez de nourriture.", "Pour réserver le parc.", "Pour choisir le menu.", "Pour obtenir une place de stationnement."], w: "« ...commander la bonne quantité de nourriture »"}]},

 {id: "a10", l: "A", k: "Avis", t: "Nouvelles cartes d'accès",
  x: "Avis aux employés\n\nÀ partir du 3 mars, tous les employés devront utiliser une nouvelle carte d'accès pour entrer dans l'édifice. Les anciennes cartes ne fonctionneront plus après le 28 février.\n\nPour obtenir votre nouvelle carte, présentez-vous au bureau de la sécurité (salle 105) avec une pièce d'identité avec photo. Le bureau est ouvert du lundi au vendredi, de 8 h à 16 h.\n\nSi vous perdez votre carte, avisez la sécurité le jour même.",
  g: {"carte d'accès": "access card", "devront": "will have to", "pièce d'identité": "piece of ID", "le jour même": "the same day", "avisez": "notify"},
  q: [
   {ty: "resume", q: "Quel est le sujet principal de cet avis?", o: ["Le remplacement des cartes d'accès.", "Les heures du bureau de la sécurité.", "La perte des cartes d'identité.", "Le déménagement de l'édifice."], w: "L'avis explique le changement de carte et comment obtenir la nouvelle."},
   {ty: "detail", q: "Que faut-il apporter au bureau de la sécurité?", o: ["Une pièce d'identité avec photo.", "L'ancienne carte seulement.", "Une lettre du gestionnaire.", "Une photo récente."], w: "« ...avec une pièce d'identité avec photo »"},
   {ty: "faux", q: "Quelle information est fausse?", o: ["Le bureau de la sécurité est ouvert la fin de semaine.", "Les anciennes cartes ne fonctionneront plus en mars.", "Le bureau de la sécurité est à la salle 105.", "Il faut signaler une carte perdue le jour même."], w: "Le bureau est ouvert du lundi au vendredi."},
   {ty: "sens", q: "« Avisez la sécurité » veut dire :", o: ["Informez la sécurité.", "Remerciez la sécurité.", "Évitez la sécurité.", "Visitez la sécurité."], w: "Aviser = informer, prévenir."}]},

 {id: "a11", l: "A", k: "Note", t: "Message laissé sur votre bureau",
  x: "Bonjour Karim,\n\nMme Leblanc, du ministère des Finances, a téléphoné à 10 h 15. Elle voudrait déplacer votre rendez-vous de mardi à mercredi, à la même heure. Elle demande de la rappeler avant la fin de la journée pour confirmer.\n\nSon numéro : 613-555-0142.\n\nJe pars à 15 h aujourd'hui. Si tu as des questions, écris-moi par courriel.\n\nSophie",
  g: {"déplacer": "to move", "rappeler": "to call back", "la même heure": "the same time"},
  q: [
   {ty: "but", q: "Pourquoi Sophie a-t-elle laissé cette note?", o: ["Pour transmettre un message téléphonique.", "Pour annuler un rendez-vous.", "Pour inviter Karim à une réunion.", "Pour demander un congé."], w: "Elle transmet le message de Mme Leblanc."},
   {ty: "detail", q: "Que veut Mme Leblanc?", o: ["Changer la journée du rendez-vous.", "Changer l'heure du rendez-vous.", "Annuler le rendez-vous.", "Parler à Sophie."], w: "« ...déplacer votre rendez-vous de mardi à mercredi, à la même heure »"},
   {ty: "detail", q: "Quand Karim doit-il rappeler?", o: ["Avant la fin de la journée.", "Avant 10 h 15.", "Mardi.", "Mercredi matin."], w: "« ...la rappeler avant la fin de la journée »"},
   {ty: "ton", q: "Le ton de la note est :", o: ["Simple et amical.", "Fâché.", "Très officiel.", "Inquiet."], w: "Tutoiement, prénoms, phrases simples : ton amical."}]},

 {id: "b9", l: "B", k: "Courriel", t: "Objet : Nouvelle procédure de réservation des salles",
  x: "Bonjour à toutes et à tous,\n\nÀ compter du 1er octobre, la réservation des salles de réunion se fera uniquement au moyen de l'outil en ligne accessible depuis l'intranet. Les demandes envoyées par courriel au secrétariat ne seront plus traitées.\n\nCe changement vise à réduire les doubles réservations, qui ont causé plusieurs désagréments au cours des derniers mois. L'outil permet de voir en temps réel les salles disponibles et l'équipement de chacune (écran, caméra, tableau blanc).\n\nLes réservations de plus de quatre heures, ainsi que celles qui nécessitent un service de traiteur, devront toutefois être approuvées par votre gestionnaire.\n\nUne courte séance d'information en ligne sera offerte le 25 septembre à 13 h. Il n'est pas obligatoire d'y assister, mais nous vous le recommandons fortement.\n\nMerci de votre collaboration.\nLes Services administratifs",
  g: {"à compter du": "as of", "désagréments": "inconveniences", "en temps réel": "in real time", "traiteur": "caterer"},
  q: [
   {ty: "but", q: "Quel est le but principal de ce courriel?", o: ["Annoncer une nouvelle façon de réserver les salles.", "Inviter le personnel à une séance d'information.", "Se plaindre des doubles réservations.", "Présenter le nouvel équipement des salles."], w: "La séance et l'équipement sont des détails; le message porte sur la nouvelle procédure."},
   {ty: "detail", q: "Dans quel cas faut-il l'approbation du gestionnaire?", o: ["Pour une réunion de cinq heures.", "Pour toute réservation faite en ligne.", "Pour réserver une salle avec caméra.", "Pour une réunion de deux heures sans repas."], w: "« Les réservations de plus de quatre heures [...] devront être approuvées »"},
   {ty: "faux", q: "Quelle information est fausse?", o: ["Il faut obligatoirement assister à la séance d'information.", "L'outil montre l'équipement de chaque salle.", "Le secrétariat ne traitera plus les demandes par courriel.", "Il y a eu des doubles réservations dans les derniers mois."], w: "« Il n'est pas obligatoire d'y assister, mais nous vous le recommandons fortement. » Recommandé ≠ obligatoire."},
   {ty: "sens", q: "Dans le texte, « toutefois » pourrait être remplacé par :", o: ["cependant", "donc", "ensuite", "par exemple"], w: "Toutefois introduit une restriction : cependant."}]},

 {id: "b10", l: "B", k: "Note de service", t: "Mesures d'économie d'énergie",
  x: "Dans le cadre de son plan de développement durable, le Ministère mettra en place plusieurs mesures pour réduire sa consommation d'énergie de 15 % d'ici deux ans.\n\nDès le mois prochain, l'éclairage des aires communes s'éteindra automatiquement à 19 h. Le chauffage sera légèrement réduit la fin de semaine. Les employés sont invités à éteindre leur écran et à débrancher les appareils inutiles avant de quitter le bureau.\n\nPar ailleurs, les imprimantes individuelles seront progressivement retirées. Des imprimantes partagées, plus économiques, seront installées à chaque étage. Les employés qui ont besoin d'une imprimante pour des raisons d'accessibilité pourront en conserver une, sur demande.\n\nFinalement, un concours sera organisé entre les étages : celui qui aura le plus réduit sa consommation recevra un prix.",
  g: {"développement durable": "sustainable development", "aires communes": "common areas", "débrancher": "to unplug", "retirées": "removed"},
  q: [
   {ty: "resume", q: "Quel est le meilleur résumé du texte?", o: ["Le Ministère présente différentes mesures pour consommer moins d'énergie.", "Le Ministère remplace toutes les imprimantes du bâtiment.", "Le Ministère organise un concours entre les étages.", "Le Ministère réduit le chauffage pendant la semaine."], w: "Les imprimantes et le concours sont des parties du plan général."},
   {ty: "faux", q: "Quelle information est fausse?", o: ["Toutes les imprimantes individuelles disparaîtront sans exception.", "L'éclairage des aires communes s'éteindra à 19 h.", "Le Ministère vise une réduction de 15 %.", "Le chauffage baissera un peu la fin de semaine."], w: "Exception : les employés qui en ont besoin pour l'accessibilité pourront en garder une."},
   {ty: "detail", q: "Que doivent faire les employés avant de partir?", o: ["Éteindre leur écran et débrancher les appareils inutiles.", "Éteindre l'éclairage des aires communes.", "Baisser le chauffage de leur bureau.", "Rapporter leur imprimante."], w: "« Les employés sont invités à éteindre leur écran et à débrancher... »"},
   {ty: "sens", q: "« Par ailleurs » signifie :", o: ["De plus", "Par conséquent", "Au contraire", "Autrement dit"], w: "Par ailleurs ajoute une autre information : de plus."}]},

 {id: "b11", l: "B", k: "Courriel", t: "Objet : Votre demande de formation linguistique",
  x: "Bonjour Monsieur Gagnon,\n\nNous avons bien reçu votre demande de formation linguistique en français. Malheureusement, nous ne pouvons pas l'accepter pour la session d'automne, car tous les groupes de niveau intermédiaire sont complets.\n\nVotre nom a été ajouté à la liste d'attente. Si une place se libère, nous communiquerons avec vous au plus tard deux semaines avant le début des cours. Sinon, votre demande sera automatiquement reportée à la session d'hiver.\n\nEn attendant, nous vous suggérons d'utiliser la plateforme d'apprentissage en ligne, offerte gratuitement à tous les fonctionnaires. Votre gestionnaire peut aussi vous accorder une heure par semaine pour pratiquer, sur votre temps de travail.\n\nCordialement,\nL'équipe de la formation linguistique",
  g: {"liste d'attente": "waiting list", "se libère": "becomes available", "reportée": "postponed", "accorder": "to grant"},
  q: [
   {ty: "but", q: "Quel est le but de ce courriel?", o: ["Informer M. Gagnon que sa demande ne peut pas être acceptée pour l'automne.", "Inviter M. Gagnon à s'inscrire à la plateforme en ligne.", "Annuler la session d'hiver.", "Demander à M. Gagnon de passer un test de classement."], w: "La plateforme est une suggestion; le message principal est le refus pour l'automne."},
   {ty: "detail", q: "Que se passera-t-il si aucune place ne se libère?", o: ["La demande sera reportée à l'hiver.", "La demande sera annulée.", "M. Gagnon devra refaire une demande.", "M. Gagnon suivra un cours de niveau débutant."], w: "« Sinon, votre demande sera automatiquement reportée à la session d'hiver. »"},
   {ty: "infer", q: "Que peut-on conclure au sujet de l'heure de pratique hebdomadaire?", o: ["Elle dépend de l'accord du gestionnaire.", "Elle est obligatoire pour tous.", "Elle est offerte seulement l'hiver.", "Elle remplace la formation."], w: "« Votre gestionnaire peut aussi vous accorder... » : c'est possible, pas automatique."},
   {ty: "ton", q: "Le ton du courriel est :", o: ["Poli et aidant.", "Sec et autoritaire.", "Ironique.", "Familier."], w: "Formules de politesse et suggestions pour aider : poli et aidant."}]},

 {id: "b12", l: "B", k: "Bulletin", t: "Un nouveau programme de reconnaissance",
  x: "La Direction des ressources humaines lance cette année le programme « Bravo! », qui permet à chaque employé de souligner le travail d'un collègue.\n\nLe principe est simple : sur l'intranet, vous remplissez un court formulaire pour décrire une action ou une attitude qui mérite d'être reconnue. Le collègue reçoit un message de remerciement, et une copie est envoyée à son gestionnaire, à moins qu'il ait demandé le contraire.\n\nChaque trimestre, un comité choisira trois candidatures parmi les messages reçus. Les personnes sélectionnées seront invitées à un dîner avec la sous-ministre. Il ne s'agit pas d'une prime en argent : le but est avant tout de créer une culture de reconnaissance au quotidien.\n\nSelon un sondage mené l'an dernier, 62 % des employés estimaient que leurs efforts n'étaient pas suffisamment reconnus.",
  g: {"souligner": "to highlight, recognize", "à moins que": "unless", "sous-ministre": "deputy minister", "prime": "bonus"},
  q: [
   {ty: "but", q: "Pourquoi le Ministère lance-t-il ce programme?", o: ["Pour que les employés se sentent davantage reconnus.", "Pour récompenser les employés avec de l'argent.", "Pour évaluer le rendement des gestionnaires.", "Pour organiser des dîners plus souvent."], w: "Le sondage montre un manque de reconnaissance; le but est une culture de reconnaissance."},
   {ty: "faux", q: "Quelle information est fausse?", o: ["Les personnes sélectionnées reçoivent une prime.", "Le gestionnaire reçoit généralement une copie du message.", "Un comité fait une sélection chaque trimestre.", "Le formulaire se trouve sur l'intranet."], w: "« Il ne s'agit pas d'une prime en argent. »"},
   {ty: "sens", q: "« À moins qu'il ait demandé le contraire » signifie :", o: ["sauf s'il a refusé que son gestionnaire soit informé", "seulement s'il le demande", "même s'il refuse", "parce qu'il l'a demandé"], w: "À moins que = sauf si."},
   {ty: "detail", q: "Selon le sondage, combien d'employés trouvaient leurs efforts mal reconnus?", o: ["62 %", "38 %", "Trois par trimestre", "La majorité des gestionnaires"], w: "« 62 % des employés estimaient que leurs efforts n'étaient pas suffisamment reconnus. »"}]},

 {id: "b13", l: "B", k: "Courriel", t: "Objet : Changement d'horaire du service de dépannage",
  x: "Bonjour,\n\nÀ la suite des résultats du sondage sur la satisfaction des utilisateurs, le service de dépannage informatique modifiera ses heures d'ouverture à partir du lundi 4 novembre.\n\nLe service sera désormais ouvert de 7 h à 19 h en semaine, au lieu de 8 h à 17 h. En revanche, il ne sera plus offert le samedi matin, puisque très peu de demandes étaient reçues ce jour-là.\n\nEn dehors des heures d'ouverture, vous pourrez toujours soumettre une demande en ligne; elle sera traitée le jour ouvrable suivant. Pour les urgences touchant la sécurité des données, un numéro de garde demeure accessible jour et nuit.\n\nNous vous remercions de votre compréhension.",
  g: {"dépannage": "help desk, troubleshooting", "désormais": "from now on", "en revanche": "on the other hand", "de garde": "on call"},
  q: [
   {ty: "but", q: "Quel est le but de ce message?", o: ["Informer les utilisateurs des nouvelles heures du service de dépannage.", "Présenter les résultats d'un sondage.", "Annoncer la fermeture du service de dépannage.", "Expliquer comment protéger les données."], w: "Le sondage explique la raison; le but est d'annoncer le nouvel horaire."},
   {ty: "detail", q: "Pourquoi le service n'ouvrira-t-il plus le samedi?", o: ["Il y avait peu de demandes le samedi.", "Le personnel a refusé de travailler.", "Le sondage l'a demandé.", "Il ouvrira plutôt le dimanche."], w: "« ...puisque très peu de demandes étaient reçues ce jour-là »"},
   {ty: "faux", q: "Quelle information est fausse?", o: ["Il est impossible d'obtenir de l'aide la nuit, même en cas d'urgence.", "Le service ouvrira plus tôt le matin.", "On peut faire une demande en ligne en tout temps.", "Le nouvel horaire commence le 4 novembre."], w: "Un numéro de garde est accessible jour et nuit pour les urgences de sécurité."},
   {ty: "sens", q: "« En revanche » introduit :", o: ["une opposition", "une conséquence", "un exemple", "une conclusion"], w: "En revanche = par contre."}]},

 {id: "b14", l: "B", k: "Article", t: "Le bénévolat, une compétence?",
  x: "De plus en plus d'employeurs s'intéressent à l'expérience bénévole des candidats. Organiser une collecte de fonds, entraîner une équipe sportive ou siéger au conseil d'administration d'un organisme permet en effet de développer des compétences utiles au travail : l'organisation, le leadership, la communication.\n\nDans la fonction publique, certains ministères accordent même une journée de congé par année pour faire du bénévolat dans la communauté. Les employés qui en profitent disent souvent revenir motivés et fiers.\n\nToutefois, les spécialistes rappellent que le bénévolat ne doit pas devenir une obligation déguisée. Son intérêt vient justement du fait qu'il est librement choisi.",
  g: {"collecte de fonds": "fundraiser", "siéger": "to sit (on a board)", "déguisée": "disguised"},
  q: [
   {ty: "resume", q: "Quelle phrase résume le mieux le texte?", o: ["Le bénévolat développe des compétences, mais il doit rester un choix libre.", "Tous les ministères donnent un congé pour le bénévolat.", "Les employeurs exigent maintenant du bénévolat.", "Le bénévolat rend les employés fiers."], w: "Le texte présente les avantages, puis une nuance : le choix libre."},
   {ty: "faux", q: "Quelle information est fausse?", o: ["Tous les ministères accordent une journée de congé pour le bénévolat.", "Le bénévolat peut développer le leadership.", "Les employeurs s'y intéressent de plus en plus.", "Les spécialistes mettent en garde contre une obligation."], w: "« certains ministères », pas tous. Attention aux petits mots."},
   {ty: "sens", q: "Une « obligation déguisée » est :", o: ["une obligation présentée comme un libre choix", "une obligation légale", "un choix personnel", "une activité costumée"], w: "Déguisée = cachée sous une autre apparence."},
   {ty: "infer", q: "Selon le texte, pourquoi le bénévolat a-t-il de la valeur?", o: ["Parce qu'il est choisi librement.", "Parce qu'il est payé.", "Parce qu'il est obligatoire.", "Parce qu'il remplace la formation."], w: "« Son intérêt vient justement du fait qu'il est librement choisi. »"}]},

 {id: "c9", l: "C", k: "Note de service", t: "Révision du cadre de gestion des risques",
  x: "À la suite de la vérification interne menée l'automne dernier, le Comité de direction a approuvé une révision du cadre ministériel de gestion des risques. Le rapport de vérification, sans relever de lacune majeure, signalait que les risques étaient évalués de manière inégale d'une direction générale à l'autre, ce qui compliquait l'établissement des priorités à l'échelle du Ministère.\n\nLe cadre révisé introduit une grille d'évaluation commune, assortie d'une échelle de probabilité et d'incidence en cinq points. Chaque direction générale devra désormais mettre à jour son registre des risques deux fois par année plutôt qu'une, et désigner une personne-ressource chargée d'en assurer le suivi.\n\nSoucieux de ne pas alourdir indûment la charge administrative, le Comité a toutefois choisi de limiter l'exercice aux risques jugés élevés ou critiques; les autres pourront être consignés de façon sommaire. Une évaluation de la mise en œuvre est prévue dans dix-huit mois.",
  q: [
   {ty: "but", q: "Quel est l'objectif principal de la note?", o: ["Présenter une révision du cadre visant à uniformiser l'évaluation des risques.", "Signaler des lacunes majeures relevées par la vérification.", "Annoncer une réduction de la charge administrative.", "Désigner les personnes-ressources de chaque direction."], w: "La révision vise une évaluation commune; la vérification n'a relevé aucune lacune majeure."},
   {ty: "faux", q: "Quelle affirmation est inexacte?", o: ["Tous les risques devront être documentés en détail deux fois par année.", "Le registre sera mis à jour plus souvent qu'avant.", "La grille comporte une échelle en cinq points.", "La mise en œuvre sera évaluée dans un an et demi."], w: "Seuls les risques élevés ou critiques sont visés; les autres sont consignés sommairement."},
   {ty: "sens", q: "« Sans relever de lacune majeure » signifie que le rapport :", o: ["n'a pas constaté de faiblesse importante", "a constaté plusieurs faiblesses graves", "a refusé d'évaluer les lacunes", "a corrigé toutes les faiblesses"], w: "Relever une lacune = constater une faiblesse."},
   {ty: "infer", q: "Pourquoi le Comité limite-t-il l'exercice à certains risques?", o: ["Pour éviter d'augmenter inutilement le travail administratif.", "Parce que les autres risques ont disparu.", "Parce que la vérification l'exigeait.", "Pour réduire le nombre de directions générales."], w: "« Soucieux de ne pas alourdir indûment la charge administrative... »"}]},

 {id: "c10", l: "C", k: "Opinion", t: "Le bilinguisme, une affaire de culture plus que de règles",
  x: "On aurait tort de croire que la vitalité du français dans la fonction publique fédérale se mesure uniquement au nombre de postes bilingues. Certes, les exigences linguistiques demeurent un levier essentiel; encore faut-il que les employés aient réellement l'occasion d'utiliser leur seconde langue une fois l'évaluation réussie.\n\nOr, dans bien des équipes, l'anglais s'impose par défaut : les réunions commencent en français, puis glissent vers l'anglais dès qu'une personne hésite. Personne ne l'a décidé; c'est simplement plus commode. Résultat : des compétences durement acquises s'étiolent faute de pratique.\n\nInverser cette tendance ne requiert pas nécessairement de nouvelles règles. Il suffirait souvent que les gestionnaires donnent l'exemple, qu'ils alternent les langues en réunion et qu'ils valorisent les efforts plutôt que la perfection. La culture, plus que la contrainte, fera la différence.",
  q: [
   {ty: "resume", q: "Quelle est la thèse de l'auteur?", o: ["L'usage réel du français dépend surtout de la culture des équipes.", "Il faut augmenter le nombre de postes bilingues.", "Les évaluations linguistiques sont trop difficiles.", "Les réunions devraient se dérouler uniquement en français."], w: "« La culture, plus que la contrainte, fera la différence. »"},
   {ty: "sens", q: "« S'étiolent » signifie ici :", o: ["s'affaiblissent", "se renforcent", "se transforment", "se multiplient"], w: "Des compétences qui s'étiolent faute de pratique s'affaiblissent."},
   {ty: "faux", q: "Selon l'auteur, quelle affirmation est fausse?", o: ["Le passage à l'anglais en réunion résulte d'une décision officielle.", "Les exigences linguistiques restent utiles.", "Les gestionnaires peuvent influencer la situation.", "Valoriser les efforts aide plus que viser la perfection."], w: "« Personne ne l'a décidé; c'est simplement plus commode. »"},
   {ty: "infer", q: "Que sous-entend l'expression « encore faut-il que »?", o: ["Une condition nécessaire qui n'est pas toujours remplie.", "Une règle déjà appliquée partout.", "Une conséquence certaine.", "Une exception sans importance."], w: "Encore faut-il que = il faut aussi que (et ce n'est pas garanti)."}]},

 {id: "c11", l: "C", k: "Rapport", t: "Bilan du projet pilote de bureaux partagés",
  x: "Le projet pilote de bureaux partagés, mené pendant un an auprès de 300 employés, visait à évaluer si l'abandon des postes de travail attitrés permettait de réduire les coûts immobiliers sans nuire à la productivité.\n\nSur le plan financier, les résultats sont concluants : la superficie occupée a diminué de 28 %, ce qui représente des économies annuelles estimées à 1,2 million de dollars. Les données sur la productivité, quant à elles, ne révèlent aucune baisse mesurable.\n\nLe tableau est plus nuancé en ce qui concerne la satisfaction. Si les employés apprécient la flexibilité et la qualité des nouveaux espaces, plusieurs déplorent le temps perdu à chercher un poste libre en début de journée et le manque d'espaces de rangement. Les équipes dont le travail exige de nombreux échanges informels se disent par ailleurs moins soudées.\n\nLe rapport recommande d'élargir le modèle, à condition d'instaurer un système de réservation fiable et de prévoir des zones réservées aux équipes qui en ont besoin.",
  q: [
   {ty: "resume", q: "Quelle conclusion le rapport tire-t-il?", o: ["Le modèle peut être élargi, sous certaines conditions.", "Le projet doit être abandonné à cause de l'insatisfaction.", "Le modèle doit être adopté immédiatement sans changement.", "Les économies sont trop faibles pour justifier le projet."], w: "« Le rapport recommande d'élargir le modèle, à condition de... »"},
   {ty: "faux", q: "Quelle affirmation est inexacte?", o: ["La productivité a nettement diminué.", "Les coûts immobiliers ont baissé.", "Certaines équipes se sentent moins unies.", "Les employés apprécient la flexibilité."], w: "« ...ne révèlent aucune baisse mesurable. »"},
   {ty: "sens", q: "« Le tableau est plus nuancé » signifie que :", o: ["les résultats sont mitigés", "les résultats sont tous négatifs", "les résultats sont présentés dans un tableau", "les résultats sont excellents"], w: "Nuancé = ni entièrement positif ni entièrement négatif."},
   {ty: "detail", q: "Quel problème les employés mentionnent-ils?", o: ["Le temps perdu à trouver un poste libre.", "La mauvaise qualité des espaces.", "Le manque de flexibilité.", "La hausse des coûts."], w: "« ...le temps perdu à chercher un poste libre en début de journée »"}]}
);

const f = (l, t, s, p, a, w) => ({l, t, k: "find", s, o: [...p, "Aucune correction"], a, w});
D.WRITE.push(
 // A
 f("A", "Accord sujet-verbe", "Les employés de la Direction travaille au troisième étage depuis lundi.", ["Les employés", "travaille", "depuis lundi"], 1, "Le sujet est pluriel : les employés travaillent."),
 f("A", "Articles contractés", "Je vais à le bureau de poste avant la réunion de 10 h.", ["Je vais", "à le bureau", "la réunion"], 1, "À + le = au : au bureau de poste."),
 f("A", "Genre des noms", "Notre équipe a un nouveau système pour gérer les demandes.", ["Notre équipe", "un nouveau système", "les demandes"], 3, "La phrase est correcte : système est masculin."),
 f("A", "Négation", "Il n'y a pas des places libres dans la salle B ce matin.", ["Il n'y a pas", "des places", "ce matin"], 1, "Après une négation : pas de places."),
 f("A", "Passé composé", "Hier, nous avons envoyer le rapport à la directrice.", ["Hier,", "avons envoyer", "à la directrice"], 1, "Passé composé : avoir + participe passé : avons envoyé."),
 f("A", "Prépositions", "Ma collègue habite en Gatineau, mais elle travaille à Ottawa.", ["Ma collègue", "en Gatineau", "à Ottawa"], 1, "Devant une ville : à Gatineau."),
 f("A", "Futur", "La semaine prochaine, je serai en vacances et je reviendrai le 12.", ["je serai", "en vacances", "je reviendrai"], 3, "La phrase est correcte."),
 // B
 f("B", "Possessifs", "Les analystes ont présenté leur résultats au comité, puis ils ont répondu à ses questions.", ["leur résultats", "ont répondu", "à ses questions"], 0, "Résultats est pluriel : leurs résultats. (Ses questions = les questions du comité : correct.)"),
 f("B", "Infinitif ou participe", "Avant de quitter le bureau, n'oubliez pas de verrouillé votre poste et de ranger vos dossiers.", ["Avant de quitter", "de verrouillé", "de ranger"], 1, "Après de : infinitif. Verrouiller (comme vendre, pas vendu)."),
 f("B", "Construction du verbe", "Hier, j'ai téléphoné la cliente pour lui expliquer les nouvelles étapes du processus.", ["j'ai téléphoné la cliente", "lui expliquer", "les nouvelles étapes"], 0, "Téléphoner à quelqu'un : j'ai téléphoné à la cliente."),
 f("B", "Accord avec être", "Les deux gestionnaires sont arrivé en retard, car leur train était annulé.", ["sont arrivé", "leur train", "était annulé"], 0, "Être + sujet pluriel : sont arrivés."),
 f("B", "Pronoms relatifs", "Voici le document que j'ai besoin pour terminer mon analyse.", ["Voici", "que j'ai besoin", "pour terminer"], 1, "Avoir besoin de → dont j'ai besoin."),
 f("B", "Quand + futur", "Quand le rapport est prêt, je vous l'enverrai sans délai.", ["est prêt", "je vous l'enverrai", "sans délai"], 0, "Quand + futur : quand le rapport sera prêt."),
 f("B", "Subjonctif", "Il faut que nous finissons ce dossier avant que le directeur parte.", ["Il faut que", "nous finissons", "parte"], 1, "Il faut que + subjonctif : que nous finissions."),
 f("B", "Pronoms compléments", "J'ai parlé aux nouveaux employés et je leurs ai donné le guide d'accueil.", ["aux nouveaux employés", "je leurs ai donné", "d'accueil"], 1, "Leur pronom ne prend jamais de s : je leur ai donné."),
 f("B", "Anglicismes", "Nous devons rencontrer l'échéance du 15 mars pour le dépôt du rapport.", ["Nous devons", "rencontrer l'échéance", "pour le dépôt"], 1, "Anglicisme : respecter l'échéance."),
 f("B", "Hypothèse", "Si nous aurions plus de ressources, nous pourrions offrir le service en soirée.", ["Si nous aurions", "nous pourrions", "en soirée"], 0, "Jamais de conditionnel après si : si nous avions."),
 f("B", "Imparfait / passé composé", "Quand j'étais stagiaire, je préparais les procès-verbaux de toutes les réunions.", ["j'étais", "je préparais", "de toutes les réunions"], 3, "Phrase correcte : description et habitude au passé."),
 f("B", "Accord avec avoir", "Les propositions que vous avez envoyé seront étudiées par le comité.", ["que vous avez envoyé", "seront étudiées", "par le comité"], 0, "COD « que » (les propositions) avant avoir : envoyées."),
 f("B", "Depuis / pendant", "Elle travaille dans cette direction pendant quatre ans et elle connaît bien les dossiers.", ["Elle travaille", "pendant quatre ans", "connaît bien"], 1, "Action qui continue au présent : depuis quatre ans."),
 f("B", "Pronoms compléments", "Le formulaire? Je vous l'ai envoyé hier; vous en trouverez une copie dans votre boîte.", ["vous l'ai envoyé", "vous en trouverez", "dans votre boîte"], 3, "Phrase correcte : l' = le formulaire, en = de ce formulaire (une copie)."),
 f("B", "Mieux / meilleur", "Avec le nouveau logiciel, l'équipe travaille plus meilleur qu'avant.", ["Avec le nouveau logiciel", "plus meilleur", "qu'avant"], 1, "Adverbe : l'équipe travaille mieux."),
 f("B", "Tout / tous", "Tout les employés doivent suivre la formation sur la sécurité avant décembre.", ["Tout les employés", "doivent suivre", "avant décembre"], 0, "Masculin pluriel : tous les employés."),
 f("B", "Discours indirect", "La gestionnaire nous a dit qu'elle approuvera les congés la semaine suivante.", ["nous a dit", "qu'elle approuvera", "la semaine suivante"], 1, "Futur → conditionnel après un verbe au passé : qu'elle approuverait."),
 // C
 f("C", "Relatifs complexes", "Les raisons pour quoi le projet a été retardé n'ont jamais été expliquées.", ["pour quoi", "a été retardé", "n'ont jamais été expliquées"], 0, "Après une préposition : pour lesquelles."),
 f("C", "Pronominaux", "Les deux directrices se sont parlées longuement avant de prendre leur décision.", ["se sont parlées", "avant de prendre", "leur décision"], 0, "Parler à : pronom indirect, pas d'accord : se sont parlé."),
 f("C", "Concession", "Bien que les ressources sont limitées, l'équipe a atteint tous ses objectifs.", ["sont limitées", "a atteint", "tous ses objectifs"], 0, "Bien que + subjonctif : soient limitées."),
 f("C", "Ce que / ce dont", "Le sondage révèle ce dont les employés ont besoin et ce qu'ils souhaitent voir changer.", ["ce dont", "ont besoin", "ce qu'ils souhaitent"], 3, "Phrase correcte : avoir besoin de → ce dont; souhaiter quelque chose → ce que."),
 f("C", "Accord avec avoir", "Les mesures qu'a prises le Comité ont été bien accueillies par les employés.", ["qu'a prises", "ont été", "bien accueillies"], 3, "Phrase correcte : COD « que » (les mesures) avant avoir : prises."),
 f("C", "Hypothèse", "Si le Ministère avait consulté les régions, il aurait évité bien des critiques et il serait aujourd'hui mieux préparé.", ["avait consulté", "aurait évité", "il serait aujourd'hui"], 3, "Phrase correcte : hypothèse passée, puis conséquence présente (mixte)."),
 f("C", "Auquel / duquel", "Le comité à lequel j'ai été nommé se réunira au cours du mois prochain.", ["à lequel", "j'ai été nommé", "au cours du"], 0, "À + lequel = auquel."),
 f("C", "Connecteurs", "Grâce à la panne du serveur, nous avons perdu deux jours de travail.", ["Grâce à", "nous avons perdu", "deux jours"], 0, "Cause négative : à cause de la panne."),
 f("C", "Accord du participe", "Elle s'est rendue compte trop tard que les données avaient été modifiées.", ["s'est rendue compte", "avaient été", "modifiées"], 0, "Compte est le COD : elle s'est rendu compte."),
 // E
 f("E", "Concordance des temps", "Il était essentiel que les recommandations soient mises en œuvre avant que le rapport ne soit déposé.", ["soient mises", "en œuvre", "ne soit déposé"], 3, "Phrase correcte : subjonctif après il était essentiel que et avant que (ne explétif accepté)."),
 f("E", "Pronoms relatifs", "C'est une question à laquelle nous avons longuement réfléchi et dont la réponse demeure incertaine.", ["à laquelle", "réfléchi", "dont la réponse"], 3, "Phrase correcte : réfléchir à → à laquelle; la réponse de la question → dont."),
 f("E", "Participe passé", "Les heures supplémentaires qu'il a fallues pour terminer le projet n'ont pas été rémunérées.", ["qu'il a fallues", "pour terminer", "rémunérées"], 0, "Falloir est impersonnel : son participe est invariable (qu'il a fallu)."),
 f("E", "Mode après conjonction", "Après qu'il ait remis son rapport, le vérificateur a quitté ses fonctions.", ["Après qu'il ait remis", "son rapport", "a quitté ses fonctions"], 0, "Après que + indicatif : après qu'il eut remis (ou a remis).")
);
})(window.SLE_DATA);
