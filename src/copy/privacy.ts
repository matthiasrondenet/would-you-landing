import type { DocCopy, Localized } from './types.ts';

export const privacy: Localized<DocCopy> = {
  en: {
    documentTitle: 'Privacy policy — Would You',
    description: 'What data Would You collects, why, who receives it and how you can delete it.',
    eyebrow: 'Legal',
    title: 'Privacy policy',
    lead: 'Would You is a “would you rather” game. There is no email, phone number or real name to give. Here is exactly what we keep, why, and who can see it.',
    tocLabel: 'On this page',
    updated: 'Last updated',
    tldr: {
      id: 'summary',
      title: 'The short version',
      items: [
        'No email, real name, phone number or location. You pick a nickname and an avatar.',
        'No ads, no analytics, no advertising id, and we never sell data.',
        'Results are shown as totals: the app does not show what a given player picked. In a small group, totals can still let others guess.',
        'You can delete your account and its data at any time, in the app.',
      ],
    },
    blocks: [
      {
        id: 'who',
        title: 'Who we are',
        paragraphs: [
          'Would You is published by YASD, which is responsible for the personal data handled through the app and this website. You can reach us at hello@yasd.io.',
          'This policy covers the Would You app on Android and this website.',
        ],
      },
      {
        id: 'collect',
        title: 'What our server keeps',
        paragraphs: ['This is what our server stores when you use the app.'],
        table: {
          head: ['Data', 'What it is and why', 'Kept for'],
          rows: [
            [
              'Nickname and avatar',
              'The nickname and the avatar you choose when you start. They let other players find you and recognise you.',
              'Until the account is deleted',
            ],
            [
              'Recovery code',
              'A short code generated for you. It is your only way to get back into your account on a new phone, so keep it private.',
              'Until the account is deleted',
            ],
            [
              'Your answers',
              'Which side you picked on each question, to compute results, including those of your groups, XP and badges.',
              'Until the account is deleted',
            ],
            [
              'Friends and groups',
              'Friend requests, including declined ones, your friends list, the groups you created or joined, their names and descriptions, invite codes and your role.',
              'Until the account is deleted. Removing a friend or leaving a group removes that link earlier; declined requests and answers given in a group are kept.',
            ],
            [
              'Dates',
              'When you created your account, answered a question, joined a group, sent or answered a friend request, or earned a badge.',
              'As long as the data they belong to',
            ],
            [
              'XP and badges',
              'Your experience points and the badges you unlocked.',
              'Until the account is deleted',
            ],
            [
              'Technical data',
              'Your IP address and request logs, used to protect the service from abuse (rate limiting) and to fix bugs.',
              'Short-term server logs',
            ],
          ],
        },
        after: [
          'We do not collect your email, real name, phone number, contacts, photos, precise location or microphone data.',
        ],
      },
      {
        id: 'device',
        title: 'What stays on your phone',
        items: [
          [{ strong: "Your account" }, " — your account identifier, nickname, avatar, XP, recovery code and sign-in token, kept in the secure storage of your phone so you stay signed in."],
          [{ strong: "Camera" }, " — only used when you scan a group QR code. Images are processed on the phone and never sent to us."],
          [{ strong: "Language" }, " — the language you play in, kept on the phone and sent with each request so questions come back translated."],
        ],
      },
      {
        id: 'use',
        title: 'How we use it',
        items: [
          [{ strong: "To run the game" }, " — show questions, count votes, give XP and badges."],
          [{ strong: "To power the social features" }, " — friends and groups."],
          [{ strong: "To protect the service" }, " — limit abuse and fix technical problems."],
        ],
        after: [
          'Results are totals only, like “58% picked Pizza”, for all players or for one group. The app does not show what a particular player picked, but in a very small group the totals can let members guess.',
        ],
      },
      {
        id: 'share',
        title: 'Who receives it',
        paragraphs: [
          'We never sell your data and we use no advertising or analytics service. Our server and its PostgreSQL database are run by a hosting provider (Railway) that processes the data only on our behalf.',
          'Any signed-in player can find you by searching part of your nickname, and then sees your nickname, avatar and XP. Your friends see them too. Members of your groups see your nickname, avatar, role and the date you joined.',
        ],
      },
      {
        id: 'keep',
        title: 'How long we keep it',
        paragraphs: [
          'We keep your data while your account exists. When you delete it in the app, the account, its answers, friends, group memberships and badges are removed from our database immediately. If you ask us by email, we do it within 30 days. A group you own that has other members is not deleted: the longest-standing member becomes its owner, and its name and description are kept. Server logs are kept for a short period only.',
        ],
      },
      {
        id: 'rights',
        title: 'Your rights',
        paragraphs: [
          'Under the GDPR you can access, correct, export or delete your data, and object to some processing. Write to hello@yasd.io and we reply within 30 days. You can also complain to your data protection authority (in France, the CNIL).',
          'To delete your account, use “Delete account” in the Profile tab of the app, or see the “Delete your account” page of this website.',
        ],
      },
      {
        id: 'kids',
        title: 'Young players',
        paragraphs: [
          'Would You is made for players aged 11 and over. Because we collect so little, no email or real name is ever needed. Under 15, a parent or guardian should agree to the use of the app. If you think a child gave us data without permission, write to us and we will delete it.',
        ],
      },
      {
        id: 'security',
        title: 'Security',
        paragraphs: [
          'Data travels over HTTPS and access to the server is restricted. No system is perfect, so keep your recovery code private.',
        ],
      },
      {
        id: 'changes',
        title: 'Changes to this policy',
        paragraphs: [
          'If we make changes, we update this page and the date at the top of it.',
        ],
      },
    ],
  },
  fr: {
    documentTitle: 'Politique de confidentialité — Would You',
    description:
      'Les données que Would You collecte, pourquoi, qui les reçoit et comment les supprimer.',
    eyebrow: 'Mentions légales',
    title: 'Politique de confidentialité',
    lead: 'Would You est un jeu du « tu préfères ? ». Aucun e-mail, numéro de téléphone ou vrai nom à fournir. Voici précisément ce que nous gardons, pourquoi, et qui peut le voir.',
    tocLabel: 'Sur cette page',
    updated: 'Dernière mise à jour',
    tldr: {
      id: 'summary',
      title: 'En bref',
      items: [
        'Pas d’e-mail, de vrai nom, de numéro de téléphone ni de localisation. Vous choisissez un pseudo et un avatar.',
        'Pas de publicité, pas d’analyse d’audience, pas d’identifiant publicitaire, et nous ne vendons jamais de données.',
        'Les résultats sont des totaux : l’application n’affiche pas le choix d’un joueur en particulier. Dans un petit groupe, les totaux peuvent tout de même le laisser deviner.',
        'Vous pouvez supprimer votre compte et ses données à tout moment, dans l’application.',
      ],
    },
    blocks: [
      {
        id: 'who',
        title: 'Qui sommes-nous',
        paragraphs: [
          'Would You est publié par YASD, responsable des données personnelles traitées via l’application et ce site. Vous pouvez nous écrire à hello@yasd.io.',
          'Cette politique couvre l’application Would You sur Android et ce site.',
        ],
      },
      {
        id: 'collect',
        title: 'Ce que notre serveur garde',
        paragraphs: ['Voici ce que notre serveur enregistre quand vous utilisez l’application.'],
        table: {
          head: ['Donnée', 'De quoi il s’agit et pourquoi', 'Conservée'],
          rows: [
            [
              'Pseudo et avatar',
              'Le pseudo et l’avatar choisis au démarrage. Ils permettent aux autres joueurs de vous trouver et de vous reconnaître.',
              'Jusqu’à la suppression du compte',
            ],
            [
              'Code de récupération',
              'Un court code généré pour vous. C’est le seul moyen de retrouver votre compte sur un nouveau téléphone : gardez-le secret.',
              'Jusqu’à la suppression du compte',
            ],
            [
              'Vos réponses',
              'Le côté choisi à chaque question, pour calculer les résultats, y compris ceux de vos groupes, l’XP et les badges.',
              'Jusqu’à la suppression du compte',
            ],
            [
              'Amis et groupes',
              'Les demandes d’amis, y compris refusées, votre liste d’amis, les groupes créés ou rejoints, leurs noms et descriptions, les codes d’invitation et votre rôle.',
              'Jusqu’à la suppression du compte. Retirer un ami ou quitter un groupe supprime ce lien plus tôt ; les demandes refusées et les réponses données dans un groupe sont conservées.',
            ],
            [
              'Dates',
              'La date de création du compte, de chaque réponse, de chaque arrivée dans un groupe, de chaque demande d’ami et de sa réponse, et de chaque badge obtenu.',
              'Aussi longtemps que les données concernées',
            ],
            [
              'XP et badges',
              'Vos points d’expérience et les badges débloqués.',
              'Jusqu’à la suppression du compte',
            ],
            [
              'Données techniques',
              'Votre adresse IP et les journaux de requêtes, utilisés pour protéger le service contre les abus (limitation de débit) et corriger les bugs.',
              'Journaux serveur de courte durée',
            ],
          ],
        },
        after: [
          'Nous ne collectons ni votre e-mail, ni votre vrai nom, ni votre numéro de téléphone, ni vos contacts, photos, localisation précise ou micro.',
        ],
      },
      {
        id: 'device',
        title: 'Ce qui reste sur votre téléphone',
        items: [
          [{ strong: "Votre compte" }, " — identifiant, pseudo, avatar, XP, code de récupération et jeton de connexion, gardés dans le stockage sécurisé du téléphone pour rester connecté."],
          [{ strong: "Caméra" }, " — utilisée uniquement pour scanner le QR code d’un groupe. Les images sont traitées sur le téléphone et jamais envoyées."],
          [{ strong: "Langue" }, " — la langue du jeu, gardée sur le téléphone et envoyée avec chaque requête pour recevoir les questions traduites."],
        ],
      },
      {
        id: 'use',
        title: 'Comment nous les utilisons',
        items: [
          [{ strong: "Faire fonctionner le jeu" }, " — afficher les questions, compter les votes, donner l’XP et les badges."],
          [{ strong: "Alimenter les fonctions sociales" }, " — amis et groupes."],
          [{ strong: "Protéger le service" }, " — limiter les abus et corriger les problèmes techniques."],
        ],
        after: [
          'Les résultats sont de simples totaux, comme « 58 % ont choisi Pizza », pour tous les joueurs ou pour un groupe. L’application n’affiche pas le choix d’un joueur en particulier, mais dans un très petit groupe les totaux peuvent permettre aux membres de le deviner.',
        ],
      },
      {
        id: 'share',
        title: 'Qui les reçoit',
        paragraphs: [
          'Nous ne vendons jamais vos données et n’utilisons aucun service de publicité ou d’analyse d’audience. Notre serveur et sa base PostgreSQL sont exploités par un hébergeur (Railway) qui traite les données uniquement pour notre compte.',
          'Tout joueur connecté peut vous trouver en cherchant une partie de votre pseudo, et voit alors votre pseudo, votre avatar et votre XP. Vos amis les voient aussi. Les membres de vos groupes voient votre pseudo, votre avatar, votre rôle et la date de votre arrivée.',
        ],
      },
      {
        id: 'keep',
        title: 'Combien de temps nous les gardons',
        paragraphs: [
          'Nous gardons vos données tant que votre compte existe. Quand vous le supprimez dans l’application, le compte, ses réponses, ses amis, ses appartenances à des groupes et ses badges sont retirés immédiatement de notre base de données. Si vous le demandez par e-mail, nous le faisons sous 30 jours. Un groupe dont vous êtes propriétaire et qui a d’autres membres n’est pas supprimé : le plus ancien membre en devient propriétaire, et son nom et sa description sont conservés. Les journaux serveur ne sont gardés que peu de temps.',
        ],
      },
      {
        id: 'rights',
        title: 'Vos droits',
        paragraphs: [
          'Selon le RGPD, vous pouvez accéder à vos données, les corriger, les exporter ou les supprimer, et vous opposer à certains traitements. Écrivez à hello@yasd.io, nous répondons sous 30 jours. Vous pouvez aussi saisir votre autorité de protection des données (en France, la CNIL).',
          'Pour supprimer votre compte, utilisez « Supprimer le compte » dans l’onglet Profil de l’application, ou consultez la page « Supprimer votre compte » de ce site.',
        ],
      },
      {
        id: 'kids',
        title: 'Jeunes joueurs',
        paragraphs: [
          'Would You est conçu pour les joueurs de 11 ans et plus. Comme nous collectons très peu, aucun e-mail ni vrai nom n’est jamais demandé. Avant 15 ans, un parent ou tuteur doit être d’accord avec l’usage de l’application. Si vous pensez qu’un enfant nous a transmis des données sans autorisation, écrivez-nous et nous les supprimerons.',
        ],
      },
      {
        id: 'security',
        title: 'Sécurité',
        paragraphs: [
          'Les données circulent en HTTPS et l’accès au serveur est restreint. Aucun système n’est parfait : gardez votre code de récupération secret.',
        ],
      },
      {
        id: 'changes',
        title: 'Modifications de cette politique',
        paragraphs: [
          'En cas de changement, nous mettons à jour cette page et la date affichée en haut.',
        ],
      },
    ],
  },
};
