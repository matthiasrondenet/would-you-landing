import type { Localized } from './types.ts';

interface DeleteCopy {
  documentTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lead: string;
  stepsKicker: string;
  stepsTitle: string;
  steps: string[];
  stepsNote: string;
  emailText: string;
  template: string;
  deletedTitle: string;
  deleted: string[];
  keptTitle: string;
  kept: string[];
  closing: string;
}

export const deleteAccount: Localized<DeleteCopy> = {
  en: {
    documentTitle: 'Delete your account — Would You',
    description: 'How to delete your Would You account and what happens to your data.',
    eyebrow: 'Account & data',
    title: 'Delete your Would You account',
    lead: 'You can delete your account and the data linked to it at any time, directly in the app.',
    stepsKicker: 'How it works',
    stepsTitle: 'In the app',
    steps: [
      'Open Would You and go to the Profile tab.',
      'Scroll to the bottom and tap “Delete account”.',
      'Confirm. The account is deleted immediately.',
    ],
    stepsNote:
      'No longer have access to the app? Email us with your nickname. We reply to explain how to confirm the account is yours (never send your recovery code in the first email), and finish the deletion within 30 days.',
    emailText: 'Our address',
    template:
      'Subject: Delete my Would You account\nMy nickname: …\nPlease delete my account and its data.',
    deletedTitle: 'What gets deleted',
    deleted: [
      'Your nickname, avatar and recovery code',
      'Your answers, XP and badges',
      'Your friends list and friend requests',
      'Your group memberships, and the groups where you were the only member',
    ],
    keptTitle: 'What is not affected',
    kept: [
      'Groups you own that have other members: the longest-standing member becomes the owner',
      'Short-term server logs, which expire on their own',
    ],
    closing:
      'Deletion cannot be undone, and a new account starts from zero. Details are in the privacy policy.',
  },
  fr: {
    documentTitle: 'Supprimer votre compte — Would You',
    description: 'Comment supprimer votre compte Would You et ce qui arrive à vos données.',
    eyebrow: 'Compte et données',
    title: 'Supprimer votre compte Would You',
    lead: 'Vous pouvez supprimer à tout moment votre compte et les données qui y sont liées, directement dans l’application.',
    stepsKicker: 'Comment faire',
    stepsTitle: 'Dans l’application',
    steps: [
      'Ouvrez Would You et allez dans l’onglet Profil (« Profile »).',
      'Faites défiler jusqu’en bas et touchez « Delete account ».',
      'Confirmez. Le compte est supprimé immédiatement.',
    ],
    stepsNote:
      'Vous n’avez plus accès à l’application ? Écrivez-nous en indiquant votre pseudo. Nous vous expliquons comment confirmer que le compte est bien le vôtre (n’envoyez jamais votre code de récupération dans le premier e-mail) et terminons la suppression sous 30 jours.',
    emailText: 'Notre adresse',
    template:
      'Objet : Supprimer mon compte Would You\nMon pseudo : …\nMerci de supprimer mon compte et ses données.',
    deletedTitle: 'Ce qui est supprimé',
    deleted: [
      'Votre pseudo, votre avatar et votre code de récupération',
      'Vos réponses, votre XP et vos badges',
      'Votre liste d’amis et vos demandes d’amis',
      'Vos appartenances à des groupes, et les groupes dont vous étiez le seul membre',
    ],
    keptTitle: 'Ce qui n’est pas touché',
    kept: [
      'Les groupes dont vous êtes propriétaire et qui ont d’autres membres : le plus ancien membre en devient propriétaire',
      'Les journaux serveur de courte durée, qui expirent d’eux-mêmes',
    ],
    closing:
      'La suppression est définitive, et un nouveau compte repart de zéro. Le détail est dans la politique de confidentialité.',
  },
};
