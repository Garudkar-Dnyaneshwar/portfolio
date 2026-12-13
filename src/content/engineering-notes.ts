import { portfolioPath } from '@/lib/portfolio-path';
const titleLead = 'How I doubled an image’s resolution';
const titleFinish = 'without moving the animation';

export type NotebookEntry = {
  slug: string;
  href: string;
  title: string;
  titleLead: string;
  titleFinish: string;
  summary: string;
  preview?: { src: string; width: number; height: number };
};

function makeEntry(
  slug: string,
  lead: string,
  finish: string,
  summary: string,
): NotebookEntry {
  return { slug, href: portfolioPath(`/notes/${slug}`), title: `${lead} ${finish}`, titleLead: lead, titleFinish: finish, summary };
}

export const careerChangeNote = makeEntry(
  'from-mechanical-engineering-to-software',
  'From Mechanical Engineering',
  'to my first software role',
  'If you’re moving into software, here’s one small project I’d start with.',
);

export const handoffNote = makeEntry(
  'start-with-the-handoff',
  'Start with the handoff',
  'people keep repeating',
  'When a request changes hands, I look for the first detail someone has to ask for again. Here’s how I test whether a shared record helps.',
);

export const visualStoryNote = makeEntry(
  'give-the-artwork-a-job',
  'Give the artwork',
  'a job',
  'I knew what the abstract 3D artwork meant because I’d helped build it. That made me ask what someone seeing the site for the first time would get from it.',
);

export const gradualMigrationNote = makeEntry(
  'moving-to-react-one-screen-at-a-time',
  'Moving to React',
  'one screen at a time',
  'I’ve moved legacy code to React and also added React screens inside existing apps. Here’s how I decide when to keep the old routing in place.',
);

export const cancellationNote = makeEntry(
  'what-happens-after-you-click-cancel',
  'What happens after',
  'you click Cancel?',
  'Here’s what I’d check when cancelling a slow export, from the worker and partial file to what the person waiting sees.',
);

export const requestTimeoutNote = makeEntry(
  'the-request-timed-out',
  'The request timed out.',
  'Did it go through?',
  'A report-ready email can be accepted even if the reply gets lost. Here’s how I check what happened before sending it again.',
);

export const backupRestoreNote = makeEntry(
  'can-i-restore-this-backup',
  'Can I actually',
  'restore this backup?',
  'I start with a small restore and one question. Could someone pick up the work from the files we got back?',
);

export const firestoreSummaryNote = makeEntry(
  'firestore-summary-documents',
  'When a Firestore summary',
  'is worth the extra write',
  'A compact overview can replace a page of document reads. The trade-off is keeping that second copy small, current, and easy to rebuild.',
);

export const savedChangeNote = makeEntry(
  'checking-a-save-from-the-reader-side',
  'How I check that a saved change',
  'reaches readers',
  'A database commit and a public read are two different checks. Here’s how I verify that a change reaches the pages that use it.',
);

export const autosaveNote = makeEntry(
  'uploads-and-autosave',
  'What a slow upload',
  'taught me about autosave',
  'An upload and a text edit can finish in either order. I use one save queue so they can land together while edits from another tab still get conflict protection.',
);

export const aiIndustryNote = makeEntry(
  'how-ai-changed-industry',
  'How AI changed',
  'the way industries work',
  'AI can make a first draft quicker to produce. The harder question is which jobs get easier all the way through.',
);

export const aiDevelopmentNote = makeEntry(
  'how-ai-changed-software-development',
  'When writing code',
  'gets faster',
  'AI can get me to a working draft sooner. I still judge the change by what it takes to review, release, and support it.',
);

export const aiManagementNote = makeEntry(
  'managing-a-team-that-builds-with-ai',
  'Managing a team',
  'that builds with AI',
  'A team can explore more options in less time. I want the reasoning behind the decision to travel with the work.',
);

export const aiDeliveryNote = makeEntry(
  'where-ai-helps-delivery-and-growth',
  'Where AI helps',
  'delivery and growth',
  'Time saved on a task matters when it removes a delay customers feel or gives the company room to serve them better.',
);

const footerComparison = {
  previous: portfolioPath('/images/notes/footer-road-previous.webp'),
  current: portfolioPath('/images/notes/footer-road-current.webp'),
  width: 1160,
  height: 580,
} as const;

export const footerImageNote = {
  ...makeEntry(
    'upgrading-an-image-without-moving-the-animation',
    titleLead,
    titleFinish,
    'The footer rider follows a road traced on the original image. Keeping that coordinate grid fixed let me upgrade the artwork without shifting the ride.',
  ),
  preview: {
    src: footerComparison.current,
    width: footerComparison.width,
    height: footerComparison.height,
  },
  comparison: footerComparison,
} as const;

export const notebookTopics: readonly { id: string; title: string; notes: readonly NotebookEntry[] }[] = [
  {
    id: 'career-and-teams',
    title: 'Career & teams',
    notes: [careerChangeNote, handoffNote, gradualMigrationNote],
  },
  {
    id: 'ai-and-work',
    title: 'AI & work',
    notes: [aiIndustryNote, aiDevelopmentNote, aiManagementNote, aiDeliveryNote],
  },
  {
    id: 'software-reliability',
    title: 'Software reliability',
    notes: [cancellationNote, requestTimeoutNote, backupRestoreNote, firestoreSummaryNote, savedChangeNote, autosaveNote],
  },
  {
    id: 'portfolio-craft',
    title: 'Portfolio craft',
    notes: [visualStoryNote, footerImageNote],
  },
];

export const engineeringNotes = notebookTopics.flatMap(({ notes }) => notes);
