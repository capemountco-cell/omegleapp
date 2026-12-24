// Copy for the public information pages. Every claim here describes behaviour
// that exists in the app; update it when the app changes.
import type { Faq, Step } from "@/lib/seo";

/** Last time the information pages were reviewed. Used as sitemap lastmod. */
export const CONTENT_UPDATED = "2026-12-24";

export const HOW_IT_WORKS_STEPS: Step[] = [
  {
    title: "Tap Start Chatting",
    text: "Open the home page on your phone or computer and tap Start Chatting. There is nothing to install and no account to create.",
  },
  {
    title: "Allow your camera and microphone",
    text: "Your browser asks for permission once. Both are needed to begin, but you choose what the other person sees in the next step.",
  },
  {
    title: "Set who you want to meet",
    text: "Choose who to match with and a country, then add your age range and any interests. Your choices are remembered on your device for next time.",
  },
  {
    title: "Pick your camera mode",
    text: "Open Camera shows you clearly, Privacy Mode blurs your whole picture, and Camera Off joins with audio only.",
  },
  {
    title: "Confirm you are 18 or older and search",
    text: "Tick the age box and tap Start Searching. You are paired with the person who has waited longest and fits both sets of filters.",
  },
  {
    title: "Talk, skip or end",
    text: "Tap Next to meet someone else, Report if someone breaks the rules, or End when you are done.",
  },
];

export const HOW_IT_WORKS_FAQS: Faq[] = [
  {
    q: "Do I need to download an app?",
    a: "No. Omegle.health runs in your web browser on phones, tablets and computers. It needs a camera, a microphone and a modern browser.",
  },
  {
    q: "How does matching work?",
    a: "The gender and country settings decide who you can be paired with, and they have to work for both people. Interests and age range are not filters: they are shown to your match as conversation starters.",
  },
  {
    q: "Why is my search taking a long time?",
    a: "Narrow filters mean fewer possible matches. Set Match with to Everyone and Country to All Countries for the widest pool. If you choose a specific country, you are only paired with people who chose the same one.",
  },
  {
    q: "What do I do if my camera is blocked?",
    a: "Open your browser's site settings for this page, set camera and microphone to Allow, then tap Try again. If only the sound is a problem, the mic test page shows whether your microphone is being picked up.",
  },
  {
    q: "Can I connect with a specific person?",
    a: "Yes. After your first search you get a 6-digit PIN. Share it, and when the other person enters it you can accept and connect directly instead of being matched at random.",
  },
];

export const WHY_POINTS: Step[] = [
  {
    title: "Free to talk",
    text: "Matching, video calls and skipping cost nothing, and there is no cap on how many chats you start. Coins are an optional extra.",
  },
  {
    title: "No account",
    text: "We don't ask for an email, a phone number or a social login. You use the app as a guest.",
  },
  {
    title: "You decide when to be seen",
    text: "Start with your picture blurred or your camera off, and switch it on during the call only if you want to.",
  },
  {
    title: "Calls go directly between browsers",
    text: "Video and audio travel peer to peer. We don't record them or keep a copy.",
  },
];

export interface ComparisonRow {
  feature: string;
  us: string;
  typical: string;
}

export const COMPARISON: ComparisonRow[] = [
  {
    feature: "Account",
    us: "None. You chat as a guest.",
    typical: "Varies. Some ask for an email, phone number or social login.",
  },
  {
    feature: "Price of a video chat",
    us: "Free, with no cap on the number of chats.",
    typical: "Often free to start, sometimes with limits or a subscription.",
  },
  {
    feature: "Gender and country settings",
    us: "Included for free.",
    typical: "Varies. Sometimes a paid feature.",
  },
  {
    feature: "Camera choice",
    us: "Open, blurred or off, and you can change it mid-call.",
    typical: "Usually on or off.",
  },
  {
    feature: "Installation",
    us: "Runs in the browser.",
    typical: "Browser, app store download, or both.",
  },
  {
    feature: "Meeting someone you know",
    us: "Share a 6-digit PIN to connect directly.",
    typical: "Usually random matches only.",
  },
];

export const WHY_FAQS: Faq[] = [
  {
    q: "Is Omegle.health really free?",
    a: "Yes. Random video chat, the gender and country settings, camera modes and PIN connections are all free. Optional coin packs from $0.99 to $9.99 pay for extras such as asking a match to turn both cameras on together.",
  },
  {
    q: "Do I have to buy coins to show my camera?",
    a: "No. You can switch your own camera to open, blurred or off at any time for free.",
  },
  {
    q: "Is Omegle.health safe?",
    a: "No random chat is risk free, because you are talking to strangers. You can skip, end or report anyone in one tap and start with your camera blurred. Never share your full name, address, phone number or social accounts.",
  },
  {
    q: "Who can use it?",
    a: "Adults only. You have to confirm that you are at least 18 before every search session, and under-18s are not allowed.",
  },
];

export const HOME_FAQS: Faq[] = [
  {
    q: "What is Omegle.health?",
    a: "Omegle.health is a free random video chat for adults. It pairs you with someone new for a one-to-one video call in your browser.",
  },
  {
    q: "Is it free, and do I need an account?",
    a: "It is free and there is no account. You don't need to give an email or phone number to start chatting.",
  },
  {
    q: "Is this the original Omegle?",
    a: "No. The original Omegle closed in November 2023. Omegle.health is an independent app and is not connected to omegle.com or the original team.",
  },
  {
    q: "Can I chat without showing my face?",
    a: "Yes. Privacy Mode blurs your whole picture and Camera Off joins with audio only. You can change it during a call.",
  },
  {
    q: "Are video chats recorded?",
    a: "Not by us. Video and audio go directly between the two browsers and we don't store them. We can't stop the other person from recording their own screen, so share with care.",
  },
];

/* ------------------------------ Answer pages ------------------------------ */

export interface AnswerPageData {
  path: string;
  /** Short label for the footer and breadcrumbs. */
  label: string;
  keyword: string;
  title: string;
  description: string;
  /** The question, used as the H1. */
  question: string;
  /** Direct answer. First thing on the page and the first FAQ entry. */
  answer: string;
  sections: { heading: string; body: string[] }[];
  sources?: { label: string; url: string }[];
  faqs: Faq[];
}

const CLOSURE_SOURCES = [
  {
    label: "NPR: Omegle shuts down (November 2023)",
    url: "https://www.npr.org/2023/11/09/1211807851/omegle-shut-down-leif-k-brooks",
  },
  {
    label: "NBC News: why Omegle shut down",
    url: "https://www.nbcnews.com/tech/social-media/omegle-shut-down-did-why-leif-k-brooks-shutdown-alternatives-rcna124393",
  },
];

export const ANSWER_PAGES = {
  stillExist: {
    path: "/does-omegle-still-exist",
    label: "Does Omegle still exist?",
    keyword: "does omegle still exist",
    title: "Does Omegle Still Exist? | Omegle.health",
    description:
      "No, the original Omegle closed in November 2023. See what loads at omegle.com now, and how to use a free random video chat today.",
    question: "Does Omegle still exist?",
    answer:
      "No, the original Omegle no longer exists. Its founder, Leif K-Brooks, closed it in November 2023 after 14 years.",
    sections: [
      {
        heading: "What about the omegle.com address?",
        body: [
          "The address loads a website again as of December 2026. A working address does not mean the original service returned: the version that closed in 2023, run by its founder, has not come back.",
          "We have no connection to whatever runs at that address, so check who operates it before you turn on a camera there.",
        ],
      },
      {
        heading: "What you are looking at now",
        body: [
          "Omegle.health is a separate, independent app for random one-to-one video chat. It is free, needs no account and is for adults aged 18 and over.",
          "The basic idea will feel familiar: you are paired with a stranger, you talk, and you skip when you want to meet someone else.",
        ],
      },
    ],
    sources: CLOSURE_SOURCES,
    faqs: [
      {
        q: "Is Omegle.health the same as the old Omegle?",
        a: "No. It is a different app, built separately, with no link to the original company or its founder.",
      },
      {
        q: "Does Omegle.health have text chat?",
        a: "Not at the moment. It is video and voice only, though you can switch your camera off and just talk.",
      },
    ],
  },
  whatHappened: {
    path: "/what-happened-to-omegle",
    label: "What happened to Omegle?",
    keyword: "what happened to omegle",
    title: "What Happened to Omegle? | Omegle.health",
    description:
      "Omegle shut down in November 2023. Its founder said running it was no longer sustainable. A short, sourced timeline of what happened.",
    question: "What happened to Omegle?",
    answer:
      "Omegle shut down in November 2023 because its founder, Leif K-Brooks, said running it was no longer sustainable, financially or psychologically.",
    sections: [
      {
        heading: "A short timeline",
        body: [
          "2009: Leif K-Brooks launches Omegle at the age of 18. The idea is simple: get paired with a stranger and talk.",
          "November 2023: Omegle closes after 14 years. K-Brooks replaces the site with a long farewell letter.",
        ],
      },
      {
        heading: "Why it closed",
        body: [
          "The closure came shortly after Omegle agreed to settle a lawsuit brought by a young woman who said the site had matched her with an abuser when she was a child.",
          "In the letter, K-Brooks acknowledged that some people had used Omegle to commit “unspeakably heinous crimes”, and described the cost and stress of fighting misuse.",
        ],
      },
      {
        heading: "What that means for random chat",
        body: [
          "Talking to strangers on camera carries real risk, and it is not for children. Omegle.health is 18+ only, puts Report and Next within reach during every call, and lets you keep your camera blurred or off.",
        ],
      },
    ],
    sources: CLOSURE_SOURCES,
    faqs: [
      {
        q: "When did Omegle shut down?",
        a: "In November 2023, 14 years after it launched in 2009.",
      },
      {
        q: "Did the original Omegle team make this app?",
        a: "No. Omegle.health is independent and is not run by Leif K-Brooks or anyone from the original service.",
      },
    ],
  },
  login: {
    path: "/omegle-login",
    label: "Can I still log in to Omegle?",
    keyword: "omegle login",
    title: "Omegle Login: Can You Still Log In? | Omegle.health",
    description:
      "No, you can't log in to the original Omegle, which closed in 2023. Omegle.health has no login at all: open it and start a video chat as a guest.",
    question: "Can I still log in to Omegle?",
    answer:
      "No, you can't log in to the original Omegle, because it closed in November 2023. Omegle.health has no login either: you open it and chat as a guest.",
    sections: [
      {
        heading: "Can old chats be recovered?",
        body: [
          "Not through us. Omegle.health is a separate service and has never had access to chats, saved logs or any other data from the original Omegle.",
          "Be careful with any site that asks for a password or a payment to restore an old Omegle account.",
        ],
      },
      {
        heading: "How Omegle.health works without an account",
        body: [
          "Your browser stores a random guest ID and your last filter choices on your device. We never ask for an email, a phone number or a password.",
          "Because the guest ID lives in your browser, clearing your site data or changing device starts you fresh. That includes any coins you have bought, so keep that in mind before you clear it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a password for Omegle.health?",
        a: "No. There are no accounts and no passwords. If a page asks for your Omegle.health password, it isn't ours.",
      },
      {
        q: "Will it remember my settings?",
        a: "Yes, on the same browser. Your filters and camera mode are saved on your device. You confirm your age again each time you come back.",
      },
    ],
  },
  free: {
    path: "/is-omegle-free",
    label: "Is Omegle.health free?",
    keyword: "is omegle free",
    title: "Is Omegle Free? What It Costs | Omegle.health",
    description:
      "Yes, video chat on Omegle.health is free, with no account and no cap on chats. See exactly what optional coins cost and what they are for.",
    question: "Is Omegle.health free?",
    answer:
      "Yes, Omegle.health is free. Matching, video calls, skipping, filters and camera modes cost nothing, and you don't need a card or an account.",
    sections: [
      {
        heading: "What is optional",
        body: [
          "Coins are a one-time purchase, not a subscription. The packs are 25 coins for $0.99, 150 coins for $4.99 and 400 coins for $9.99.",
          "One use is a Mutual Reveal Request, which costs 10 coins and asks your match to turn both cameras on together. If they decline or don't answer, the coins are returned.",
        ],
      },
      {
        heading: "What you never have to pay for",
        body: [
          "Starting a chat, moving to the next person, choosing who to match with, picking a country, blurring your camera, connecting by PIN, and reporting someone.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a subscription?",
        a: "No. There is no subscription and no trial that turns into one. Coin packs are single purchases.",
      },
      {
        q: "Was the original Omegle free?",
        a: "Yes, the original Omegle was free to use before it closed in November 2023. Omegle.health is a separate service.",
      },
    ],
  },
} satisfies Record<string, AnswerPageData>;

export const ANSWER_PAGE_LIST: AnswerPageData[] = Object.values(ANSWER_PAGES);
