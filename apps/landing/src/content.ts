export type Lang = 'en' | 'fr';
export const REPO = 'https://github.com/sammywasukundi/safroquest';
export const DOCS = (f: string) => `${REPO}/blob/main/docs/${f}`;

export interface Content {
  nav: { game: string; map: string; platforms: string; trust: string; developers: string; blog: string; faq: string; menu: string; toTop: string };
  hero: { badge: string; h1: [string, string, string]; lead: string; cta1: string; cta2: string; status: { label: string; live: boolean }[]; phone: { rank: string; level: string; xp: string; daily: string; seconds: string; streak: string; days: string } };
  numbers: { title: string; sub: string; items: { value: number; label: string; hint: string }[]; measuredTitle: string; measured: { k: string; v: string }[] };
  how: { title: string; sub: string; steps: { n: string; title: string; body: string }[]; learn: { q: string; opts: string[]; source: string }; prove: { xp: string; up: string; badge: string; soon: string }; build: { task: string; text: string; review: string; soon: string } };
  map: { title: string; sub: string; ranks: { name: string; levels: string; skill: string; boss: string }[] };
  ticker: { label: string; items: string[] };
  platforms: { title: string; sub: string; live: string; planned: string; items: { name: string; live: boolean; body: string }[] };
  trust: { title: string; sub: string; todayTitle: string; today: string[]; plannedTitle: string; planned: string[]; verifyTitle: string; verify: string[]; repoLabel: string };
  dev: { title: string; sub: string; terminal: string; copy: string; copied: string; docsTitle: string; docs: { label: string; file: string }[] };
  blog: { title: string; sub: string; all: string; read: string; min: string; back: string; empty: string };
  faq: { title: string; items: { q: string; a: string }[] };
  cta: { title: string; body: string; primary: string; secondary: string };
  footer: { project: string; resources: string; legal: string; issues: string; readme: string; license: string; note: string; rights: string };
}

const en: Content = {
  nav: { game: 'Game', map: 'Ranks', platforms: 'Platforms', trust: 'Trust', developers: 'Developers', blog: 'Blog', faq: 'FAQ', menu: 'Menu', toTop: 'Scroll to top' },
  hero: {
    badge: 'V1 · open source · Safrochain testnet',
    h1: ['Learn Safrochain.', 'Prove it.', 'Help build it.'],
    lead: 'A free game that turns the Safrochain documentation into quests, ranks and badges. No payment to play, and your keys never leave your device.',
    cta1: 'Run the V1', cta2: 'Read the blog',
    status: [{ label: 'Web app (local V1)', live: true }, { label: 'Telegram Mini App', live: false }, { label: 'On-chain badges', live: false }],
    phone: { rank: 'Explorer', level: 'Level', xp: 'XP', daily: 'Daily quest expires in', seconds: 's', streak: 'Streak', days: 'days' },
  },
  numbers: {
    title: 'Small numbers, all checkable',
    sub: 'We only publish numbers you can reproduce from the repository.',
    items: [
      { value: 17, label: 'starter questions', hint: 'bilingual, with sources' },
      { value: 10, label: 'attempts without a repeat', hint: 'enforced and tested' },
      { value: 0, label: 'secret phrases we hold', hint: 'generated and encrypted on your device' },
    ],
    measuredTitle: 'How these numbers are measured',
    measured: [
      { k: '17 starter questions', v: 'The count of published questions in apps/api/data/questions.seed.json. The running API reports it at /api/health. It is a starter bank, not a finished one.' },
      { k: '10 attempts without a repeat', v: 'The window is a constant (HISTORY_WINDOW). The test in apps/api/src/api.test.ts draws 2,000 questions in a row and fails if any question appears twice within 10 draws.' },
      { k: '0 secret phrases we hold', v: 'The phrase is generated in the browser and stored only as an encrypted blob in your browser storage. The API has no field to receive it. Open your browser network tab: only sign-in challenges and signatures are sent.' },
    ],
  },
  how: {
    title: 'One quest. Three different jobs.',
    sub: 'Every minute you play teaches you, proves something, and can help the ecosystem.',
    steps: [
      { n: '01', title: 'Learn', body: 'Short questions built from official sources. A question never comes back within 10 attempts, and the right answer always links to its source.' },
      { n: '02', title: 'Prove', body: 'Earn XP, levels and ranks from Explorer to Guardian. Rank badges will be recorded on-chain so anyone can verify them.' },
      { n: '03', title: 'Build', body: 'Translate documentation, review questions and test apps. Each contribution is credited to you, and reviewed before it counts.' },
    ],
    learn: { q: 'What does a wallet’s private key do?', opts: ['Signs transactions to prove you own the funds', 'Shows your balance to everyone', 'Speeds up the network'], source: 'Source: Blockchain basics' },
    prove: { xp: '+20 XP', up: 'Level up! Level 4 · Cosmonaut', badge: 'Cosmonaut badge', soon: 'Planned: minted on-chain' },
    build: { task: 'Translate into French', text: 'Never share your seed phrase with anyone.', review: 'Waiting for review', soon: 'Approved contributions earn +30 XP' },
  },
  map: {
    title: 'From first transaction to deployed contract',
    sub: 'Five ranks. Each one ends with a practical boss mission.',
    ranks: [
      { name: 'Explorer', levels: 'Levels 1–3', skill: 'Wallets, keys, transactions', boss: 'Create a wallet and send a test transaction' },
      { name: 'Cosmonaut', levels: 'Levels 4–6', skill: 'Cosmos SDK, staking, IBC', boss: 'Delegate on testnet and vote' },
      { name: 'Smith', levels: 'Levels 7–9', skill: 'Rust and CosmWasm', boss: 'Make a contract’s tests pass' },
      { name: 'Builder', levels: 'Levels 10–12', skill: 'Deploy and integrate', boss: 'Deploy a contract and call it from an app' },
      { name: 'Guardian', levels: 'Level 13+', skill: 'Review and secure', boss: 'Review a contract and publish a report' },
    ],
  },
  ticker: { label: 'Wallets and networks', items: ['Keplr', 'Leap', 'Cosmostation', 'EightSaf', 'Zunia', 'SafroQuest wallet', 'safro-testnet-1', 'safrochain-testnet-1', 'safrochain-1 (mainnet, later)', '12 or 24 words', 'ADR-036 sign-in'] },
  platforms: {
    title: 'Where you can play',
    sub: 'Honest status: what runs today and what is planned.',
    live: 'Available', planned: 'Planned',
    items: [
      { name: 'Web app (PWA)', live: true, body: 'Runs locally from the repository today. Installable on a phone, English and French, light and dark.' },
      { name: 'Back-office', live: true, body: 'Add and publish questions, review contributions, post announcements.' },
      { name: 'Telegram Mini App and bot', live: false, body: 'Sign in with Telegram, optional reminders. Needs an HTTPS host first.' },
      { name: 'Flutter mobile app', live: false, body: 'A native client on the same API, for app stores and biometrics.' },
    ],
  },
  trust: {
    title: 'Check it. Do not take our word.',
    sub: 'A learning game should earn trust, so here is what is real today.',
    todayTitle: 'Available today',
    today: ['Source code under the MIT licence', '25 automated tests, including wallet and signature checks', 'Self-custody: your phrase is encrypted on your device with your PIN', 'Sign-in by signature, with one-use challenges that expire in 5 minutes', 'Signature code cross-checked against Keplr’s and Zunia’s reference code'],
    plannedTitle: 'Planned, not done',
    planned: ['Tests with the Keplr, Leap, Cosmostation and Zunia extensions', 'On-chain XP registry and badges (contract written, not yet compiled)', 'Independent security review before any real funds', 'AI-assisted questions with human review', 'An official domain for the app'],
    verifyTitle: 'Verify the real SafroQuest',
    verify: ['The only official source is the repository below.', 'We will never ask for your secret phrase or PIN, in the app, in a group or in a message.', 'The app is free. If someone asks you to pay or “validate” your wallet, it is not us.'],
    repoLabel: 'Official repository',
  },
  dev: {
    title: 'Run it in three commands',
    sub: 'Node.js 20 or newer. The first account you create becomes admin in development.',
    terminal: 'git clone https://github.com/sammywasukundi/safroquest.git\ncd safroquest\nnpm install && npm run dev',
    copy: 'Copy', copied: 'Copied',
    docsTitle: 'Read the docs',
    docs: [{ label: 'Testing guide', file: 'TESTING.md' }, { label: 'Wallets', file: 'WALLETS.md' }, { label: 'Wallet verification', file: 'WALLET-VERIFICATION.md' }, { label: 'Notifications', file: 'NOTIFICATIONS.md' }, { label: 'V1 scope and limits', file: 'V1-SCOPE.md' }],
  },
  blog: { title: 'Blog', sub: 'Notes from building SafroQuest in the open.', all: 'All posts', read: 'Read', min: 'min read', back: 'Back to blog', empty: 'No posts yet.' },
  faq: {
    title: 'Questions, answered',
    items: [
      { q: 'Is SafroQuest an official Safrochain product?', a: 'No. It is an independent community project, proposed to the Safrochain ecosystem.' },
      { q: 'Do I need a wallet?', a: 'No. You can create a SafroQuest wallet in the app, with 12 or 24 words. You can also connect Keplr, Leap, Cosmostation, EightSaf or Zunia.' },
      { q: 'Is my secret phrase stored on a server?', a: 'No. It is generated and encrypted on your device. If you lose both the phrase and your device, nobody can recover it, so write it on paper.' },
      { q: 'Which wallets work today?', a: 'The embedded wallet and EightSaf (extension) are tested in a real browser. For Keplr, Leap, Cosmostation and Zunia, the signature code matches the reference code, but their real extension and phone flows are not tested yet. The status is on the verification page.' },
      { q: 'What is on the blockchain today?', a: 'Nothing yet. The V1 keeps XP in a local server. The on-chain registry and badges come next, after the contract is compiled and reviewed.' },
      { q: 'How can I help?', a: 'Open an issue for a bug or a wrong question, test a wallet and report the result, or translate a paragraph in the app’s community tab.' },
    ],
  },
  cta: { title: 'Run it. Break it. Tell us.', body: 'The V1 is a starting point. Try it, report what confuses you, and help turn the Safrochain docs into something people finish.', primary: 'Get the code', secondary: 'Open an issue' },
  footer: { project: 'Project', resources: 'Resources', legal: 'Legal', issues: 'Issues', readme: 'README', license: 'MIT licence', note: 'Independent community project. Not an official Safrochain product.', rights: '© 2026 Sammy Mumbere' },
};

const fr: Content = {
  nav: { game: 'Jeu', map: 'Rangs', platforms: 'Plateformes', trust: 'Confiance', developers: 'Développeurs', blog: 'Blog', faq: 'FAQ', menu: 'Menu', toTop: 'Retour en haut' },
  hero: {
    badge: 'V1 · open source · testnet Safrochain',
    h1: ['Apprends Safrochain.', 'Prouve-le.', 'Aide à la construire.'],
    lead: 'Un jeu gratuit qui transforme la documentation de Safrochain en quêtes, rangs et badges. Aucun paiement pour jouer, et vos clés ne quittent jamais votre appareil.',
    cta1: 'Lancer la V1', cta2: 'Lire le blog',
    status: [{ label: 'Application web (V1 locale)', live: true }, { label: 'Mini App Telegram', live: false }, { label: 'Badges sur la blockchain', live: false }],
    phone: { rank: 'Explorateur', level: 'Niveau', xp: 'XP', daily: 'La quête du jour expire dans', seconds: 's', streak: 'Série', days: 'jours' },
  },
  numbers: {
    title: 'De petits chiffres, tous vérifiables',
    sub: 'Nous ne publions que des chiffres que vous pouvez reproduire depuis le dépôt.',
    items: [
      { value: 17, label: 'questions de départ', hint: 'bilingues, avec sources' },
      { value: 10, label: 'tentatives sans répétition', hint: 'imposé et testé' },
      { value: 0, label: 'phrases secrètes détenues', hint: 'générées et chiffrées sur votre appareil' },
    ],
    measuredTitle: 'Comment ces chiffres sont mesurés',
    measured: [
      { k: '17 questions de départ', v: 'Le nombre de questions publiées dans apps/api/data/questions.seed.json. L’API en marche le renvoie sur /api/health. C’est une banque de départ, pas une banque terminée.' },
      { k: '10 tentatives sans répétition', v: 'La fenêtre est une constante (HISTORY_WINDOW). Le test de apps/api/src/api.test.ts tire 2 000 questions de suite et échoue si une question réapparaît dans les 10 tirages suivants.' },
      { k: '0 phrase secrète détenue', v: 'La phrase est générée dans le navigateur et stockée uniquement sous forme chiffrée dans le stockage de votre navigateur. L’API n’a aucun champ pour la recevoir. Ouvrez l’onglet réseau : seuls des défis de connexion et des signatures sont envoyés.' },
    ],
  },
  how: {
    title: 'Une quête. Trois métiers différents.',
    sub: 'Chaque minute de jeu vous apprend quelque chose, prouve quelque chose, et peut aider l’écosystème.',
    steps: [
      { n: '01', title: 'Apprendre', body: 'Des questions courtes construites à partir de sources officielles. Une question ne revient jamais avant 10 tentatives, et la bonne réponse renvoie toujours à sa source.' },
      { n: '02', title: 'Prouver', body: 'Gagnez de l’XP, des niveaux et des rangs, d’Explorateur à Gardien. Les badges de rang seront inscrits sur la blockchain pour que chacun puisse les vérifier.' },
      { n: '03', title: 'Construire', body: 'Traduisez la documentation, relisez des questions et testez des applications. Chaque contribution vous est attribuée et relue avant de compter.' },
    ],
    learn: { q: 'À quoi sert la clé privée d’un wallet ?', opts: ['Elle signe les transactions pour prouver que les fonds vous appartiennent', 'Elle affiche votre solde à tout le monde', 'Elle accélère le réseau'], source: 'Source : Bases de la blockchain' },
    prove: { xp: '+20 XP', up: 'Niveau supérieur ! Niveau 4 · Cosmonaute', badge: 'Badge Cosmonaute', soon: 'Prévu : émis sur la blockchain' },
    build: { task: 'Traduire en français', text: 'Ne partagez jamais votre phrase secrète.', review: 'En attente de relecture', soon: 'Une contribution approuvée rapporte +30 XP' },
  },
  map: {
    title: 'De la première transaction au contrat déployé',
    sub: 'Cinq rangs. Chacun se termine par une mission de boss pratique.',
    ranks: [
      { name: 'Explorateur', levels: 'Niveaux 1–3', skill: 'Wallets, clés, transactions', boss: 'Créer un wallet et envoyer une transaction de test' },
      { name: 'Cosmonaute', levels: 'Niveaux 4–6', skill: 'Cosmos SDK, staking, IBC', boss: 'Déléguer sur testnet et voter' },
      { name: 'Forgeron', levels: 'Niveaux 7–9', skill: 'Rust et CosmWasm', boss: 'Faire passer les tests d’un contrat' },
      { name: 'Bâtisseur', levels: 'Niveaux 10–12', skill: 'Déployer et intégrer', boss: 'Déployer un contrat et l’appeler depuis une app' },
      { name: 'Gardien', levels: 'Niveau 13+', skill: 'Relire et sécuriser', boss: 'Relire un contrat et publier un rapport' },
    ],
  },
  ticker: { label: 'Wallets et réseaux', items: ['Keplr', 'Leap', 'Cosmostation', 'EightSaf', 'Zunia', 'Wallet SafroQuest', 'safro-testnet-1', 'safrochain-testnet-1', 'safrochain-1 (mainnet, plus tard)', '12 ou 24 mots', 'Connexion ADR-036'] },
  platforms: {
    title: 'Où jouer',
    sub: 'Statut honnête : ce qui fonctionne aujourd’hui et ce qui est prévu.',
    live: 'Disponible', planned: 'Prévu',
    items: [
      { name: 'Application web (PWA)', live: true, body: 'Fonctionne en local depuis le dépôt. Installable sur téléphone, français et anglais, clair et sombre.' },
      { name: 'Back-office', live: true, body: 'Ajouter et publier des questions, relire les contributions, publier des annonces.' },
      { name: 'Mini App et bot Telegram', live: false, body: 'Connexion avec Telegram, rappels facultatifs. Demande d’abord un hébergement en HTTPS.' },
      { name: 'Application mobile Flutter', live: false, body: 'Un client natif sur la même API, pour les stores et la biométrie.' },
    ],
  },
  trust: {
    title: 'Vérifiez. Ne nous croyez pas sur parole.',
    sub: 'Un jeu d’apprentissage doit mériter la confiance : voici ce qui est réel aujourd’hui.',
    todayTitle: 'Disponible aujourd’hui',
    today: ['Code source sous licence MIT', '25 tests automatisés, dont des contrôles de wallet et de signature', 'Auto-garde : votre phrase est chiffrée sur votre appareil par votre PIN', 'Connexion par signature, avec des défis à usage unique qui expirent en 5 minutes', 'Code de signature comparé au code de référence de Keplr et de Zunia'],
    plannedTitle: 'Prévu, pas fait',
    planned: ['Tests avec les extensions Keplr, Leap, Cosmostation et Zunia', 'Registre d’XP et badges sur la blockchain (contrat écrit, pas encore compilé)', 'Revue de sécurité indépendante avant tout fonds réel', 'Questions assistées par IA avec relecture humaine', 'Un domaine officiel pour l’application'],
    verifyTitle: 'Vérifier le vrai SafroQuest',
    verify: ['La seule source officielle est le dépôt ci-dessous.', 'Nous ne demanderons jamais votre phrase secrète ou votre PIN, ni dans l’application, ni dans un groupe, ni dans un message.', 'L’application est gratuite. Si quelqu’un vous demande de payer ou de « valider » votre wallet, ce n’est pas nous.'],
    repoLabel: 'Dépôt officiel',
  },
  dev: {
    title: 'Lancez-le en trois commandes',
    sub: 'Node.js 20 ou plus récent. En développement, le premier compte créé devient administrateur.',
    terminal: 'git clone https://github.com/sammywasukundi/safroquest.git\ncd safroquest\nnpm install && npm run dev',
    copy: 'Copier', copied: 'Copié',
    docsTitle: 'Lire la documentation',
    docs: [{ label: 'Guide de test', file: 'TESTING.md' }, { label: 'Wallets', file: 'WALLETS.md' }, { label: 'Vérification des wallets', file: 'WALLET-VERIFICATION.md' }, { label: 'Notifications', file: 'NOTIFICATIONS.md' }, { label: 'Périmètre et limites de la V1', file: 'V1-SCOPE.md' }],
  },
  blog: { title: 'Blog', sub: 'Notes de construction de SafroQuest, en public.', all: 'Tous les articles', read: 'Lire', min: 'min de lecture', back: 'Retour au blog', empty: 'Aucun article pour le moment.' },
  faq: {
    title: 'Questions, réponses',
    items: [
      { q: 'SafroQuest est-il un produit officiel de Safrochain ?', a: 'Non. C’est un projet communautaire indépendant, proposé à l’écosystème Safrochain.' },
      { q: 'Ai-je besoin d’un wallet ?', a: 'Non. Vous pouvez créer un wallet SafroQuest dans l’application, avec 12 ou 24 mots. Vous pouvez aussi connecter Keplr, Leap, Cosmostation, EightSaf ou Zunia.' },
      { q: 'Ma phrase secrète est-elle stockée sur un serveur ?', a: 'Non. Elle est générée et chiffrée sur votre appareil. Si vous perdez la phrase et l’appareil, personne ne peut la récupérer : notez-la sur papier.' },
      { q: 'Quels wallets fonctionnent aujourd’hui ?', a: 'Le wallet intégré et EightSaf (extension) sont testés dans un vrai navigateur. Pour Keplr, Leap, Cosmostation et Zunia, le code de signature correspond au code de référence, mais leurs vrais parcours (extension et téléphone) ne sont pas encore testés. Le statut est sur la page de vérification.' },
      { q: 'Qu’y a-t-il sur la blockchain aujourd’hui ?', a: 'Rien pour l’instant. La V1 garde l’XP sur un serveur local. Le registre et les badges sur la blockchain viennent ensuite, après compilation et relecture du contrat.' },
      { q: 'Comment aider ?', a: 'Ouvrez un ticket pour un bug ou une question fausse, testez un wallet et rapportez le résultat, ou traduisez un paragraphe dans l’onglet Communauté de l’application.' },
    ],
  },
  cta: { title: 'Lancez-le. Cassez-le. Dites-le-nous.', body: 'La V1 est un point de départ. Essayez-la, signalez ce qui vous trouble, et aidez à transformer la documentation de Safrochain en quelque chose que l’on termine.', primary: 'Récupérer le code', secondary: 'Ouvrir un ticket' },
  footer: { project: 'Projet', resources: 'Ressources', legal: 'Mentions', issues: 'Tickets', readme: 'README', license: 'Licence MIT', note: 'Projet communautaire indépendant. Pas un produit officiel de Safrochain.', rights: '© 2026 Sammy Mumbere' },
};

export const content: Record<Lang, Content> = { en, fr };
