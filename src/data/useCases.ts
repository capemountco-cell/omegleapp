// Use-case landing pages served by /video-chat/$use. Add an entry here and the
// page, footer link, sitemap entry and llms.txt line all appear automatically.
import type { Faq } from "@/lib/seo";

export interface UseCase {
  slug: string;
  /** Short link text. */
  label: string;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  tips: [string, string, string];
  /** Suggested choices on the app's setup screen. */
  settings: { label: string; value: string }[];
  faqs: Faq[];
}

export const landingPath = (slug: string) => `/video-chat/${slug}`;

export const USE_CASES: UseCase[] = [
  {
    slug: "with-strangers",
    label: "Talk to strangers",
    keyword: "talk to strangers online",
    title: "Talk to Strangers Online, Video or Voice | Omegle",
    description:
      "Talk to strangers online, one to one and free. Use video or just your voice, skip any time, and keep your camera blurred until you're ready.",
    h1: "Talk to strangers online",
    intro:
      "Sometimes the best conversation of the week is with someone you will never meet again. Omegle pairs you with one stranger at a time, so it's a real conversation rather than a crowded room.",
    tips: [
      "Open with something you can both answer, like where they are and what time it is there.",
      "Give it thirty seconds before you skip. Most people are a little awkward at first.",
      "Leave the moment something feels off. You don't owe a stranger an explanation.",
    ],
    settings: [
      { label: "Match with", value: "Everyone" },
      { label: "Country", value: "All Countries" },
      { label: "Camera", value: "Privacy Mode, then Open Camera when you're ready" },
    ],
    faqs: [
      {
        q: "Can I talk to strangers without video?",
        a: "Yes. Choose Camera Off and you join with your voice only. There is no text chat at the moment, so you do need a microphone.",
      },
      {
        q: "Is it safe to talk to strangers on Omegle?",
        a: "It can be, if you stay careful. Keep your name, address, workplace and social accounts to yourself, never send money, and use Next or Report as soon as someone makes you uncomfortable.",
      },
      {
        q: "What do I say to a stranger?",
        a: "Keep it simple: ask what made them smile today, or what they are looking forward to this week. When a call connects, the app also suggests an opening question you can use.",
      },
      {
        q: "Will I be matched with the same stranger twice?",
        a: "It can happen, particularly at quiet times. Tap Next to move on.",
      },
    ],
  },
  {
    slug: "free-online-video-call",
    label: "Free online video call",
    keyword: "omegle video call free online",
    title: "Omegle Video Call: Free, Online and Live",
    description:
      "Start a free Omegle video call online. Live, one to one and in your browser, with nothing to download, no account and no time limit on calls.",
    h1: "Omegle video call, free and online",
    intro:
      "An Omegle video call is a live, one-to-one call with someone new. It opens in your browser, connects you directly to the other person, and lasts for as long as you both want to talk.",
    tips: [
      "Face a window or lamp. Light in front of you does more for your picture than a better camera.",
      "Use Wi-Fi if you can. The video adjusts to your connection, so a stronger signal looks sharper.",
      "Not sure about your sound? Run the mic test before your first call.",
    ],
    settings: [
      { label: "Camera", value: "Open Camera for a normal video call" },
      { label: "Match with", value: "Everyone" },
      { label: "Country", value: "All Countries, for the fastest match" },
    ],
    faqs: [
      {
        q: "Is an Omegle video call really free?",
        a: "Yes. Calls are free, and there is no charge per minute, no subscription and no card needed. Optional coins pay for extras only.",
      },
      {
        q: "Is there a time limit on calls?",
        a: "No. A call lasts until one of you taps Next or End, or the connection drops.",
      },
      {
        q: "Why is my video blurry?",
        a: "Check your camera mode first, because Privacy Mode blurs your picture on purpose. If you are on Open Camera, a slow connection is the likely cause, since the app lowers video quality to keep the call going.",
      },
      {
        q: "Can I video call more than one person at once?",
        a: "No. Every call is between two people. Tap Next to meet someone else.",
      },
    ],
  },
  {
    slug: "no-sign-up",
    label: "No sign-up video chat",
    keyword: "video chat without sign up",
    title: "Video Chat Without Sign-Up | Omegle",
    description:
      "Start a random video chat without signing up. No email, phone number or password: open the page, allow your camera and meet someone new.",
    h1: "Video chat without sign-up",
    intro:
      "You shouldn't have to hand over an email address to say hello. Here you go from opening the page to searching for a match without filling in a registration form.",
    tips: [
      "Use the same browser each time if you want your filters remembered.",
      "Allow the camera and microphone when asked, or the chat can't start.",
      "Using a shared computer? Clear this site's data when you finish to remove your saved choices.",
    ],
    settings: [
      { label: "Match with", value: "Everyone" },
      { label: "Country", value: "All Countries" },
      { label: "Interests", value: "Optional, skip them for the quickest setup" },
    ],
    faqs: [
      {
        q: "What do you store if there is no account?",
        a: "A random guest ID, the choices you make on the setup screen, your coin balance if you buy any, and reports that people submit. We also use analytics tools to count visits and page use. We don't ask for your name, email or phone number.",
      },
      {
        q: "Why do you ask my age range?",
        a: "The app is for adults only. You confirm you are 18 or over, and your age range is shown to your match.",
      },
    ],
  },
  {
    slug: "anonymous",
    label: "Anonymous video chat",
    keyword: "anonymous video chat",
    title: "Anonymous Video Chat With Blur | Omegle",
    description:
      "Anonymous video chat with a full camera blur. No name or account, and you choose if and when the other person sees you. Free, 18+ only.",
    h1: "Anonymous video chat",
    intro:
      "Talk first and decide later whether to be seen. Privacy Mode blurs your entire picture, not just the background, before it leaves your device.",
    tips: [
      "Check your camera mode on the setup screen, because choosing a gender can change the default.",
      "Your voice and what you say can identify you too, so keep local details vague.",
      "Watch for things in view, like post, uniforms or a window, before you switch to Open Camera.",
    ],
    settings: [
      { label: "Camera", value: "Privacy Mode or Camera Off" },
      { label: "Interests", value: "Broad ones, such as Music or Movies" },
      { label: "Country", value: "All Countries" },
    ],
    faqs: [
      {
        q: "What can the other person see about me?",
        a: "Your age range, the country setting you picked, any interests you have in common, and your video if you share it. They don't see a name, because we never ask for one.",
      },
      {
        q: "Am I completely anonymous?",
        a: "No online call is completely anonymous. Calls connect directly between browsers, so a technically skilled person could see your IP address, which can hint at your rough location. A VPN you trust can hide it.",
      },
      {
        q: "Can the other person turn off my blur?",
        a: "No. Your picture is blurred on your device before it is sent. It stays that way until you change your camera mode or accept a request to reveal both cameras.",
      },
    ],
  },
  {
    slug: "on-your-phone",
    label: "Random video chat on your phone",
    keyword: "random video chat on phone",
    title: "Random Video Chat on Your Phone | Omegle",
    description:
      "Random video chat on your phone with no app to install. Works in the mobile browser on iPhone and Android, with big thumb-friendly controls.",
    h1: "Random video chat on your phone",
    intro:
      "Omegle was designed for a phone screen first. It opens in your browser, fills the display with the call, and keeps Next, mute and camera under your thumb.",
    tips: [
      "Prop the phone at eye level instead of holding it. Your arm will thank you.",
      "Video uses a lot of data, so join Wi-Fi if your plan is limited.",
      "Wear headphones in shared spaces, both for privacy and for less echo.",
    ],
    settings: [
      { label: "Browser", value: "An up-to-date Safari on iPhone or Chrome on Android" },
      { label: "Camera", value: "Privacy Mode while you get settled" },
      { label: "Country", value: "All Countries" },
    ],
    faqs: [
      {
        q: "Is there an iPhone or Android app to install?",
        a: "No. It runs in your mobile browser, so there is nothing to download and nothing to update.",
      },
      {
        q: "Why won't my phone show the camera prompt?",
        a: "The permission was probably blocked earlier, or you opened the link inside another app. Open the page directly in Safari or Chrome, then allow camera and microphone in the site settings.",
      },
    ],
  },
  {
    slug: "language-practice",
    label: "Language practice video chat",
    keyword: "practice languages with strangers",
    title: "Practice Languages With Strangers | Omegle",
    description:
      "Practice languages with strangers over free video chat. Get tips for finding speakers, starting the chat and learning from short calls.",
    h1: "Practice languages with strangers",
    intro:
      "Classes teach you the grammar. A stranger teaches you what people actually say. Short, low-stakes calls are a good way to get used to real accents and real speed.",
    tips: [
      "Say which language you are learning in your first sentence, and offer to help with yours in return.",
      "Prepare three questions before you search, so you never freeze.",
      "Write down one new phrase after each call, before you tap Next.",
    ],
    settings: [
      { label: "Interests", value: "Languages and Travel" },
      { label: "Country", value: "All Countries, for the widest pool" },
      { label: "Camera", value: "Open Camera, because lips and gestures help" },
    ],
    faqs: [
      {
        q: "Can I choose which language my match speaks?",
        a: "No, there is no language filter. You can add Languages as an interest, which your match sees if they picked it too, and ask at the start of the call.",
      },
      {
        q: "Can I choose a country to find native speakers?",
        a: "You can pick from nine countries, but you are then only matched with people who picked the same one, so it is slower and doesn't guarantee a native speaker. All Countries usually finds someone faster.",
      },
    ],
  },
  {
    slug: "gamers",
    label: "Video chat for gamers",
    keyword: "video chat for gamers",
    title: "Video Chat for Gamers, No Sign-Up | Omegle",
    description:
      "A free video chat for gamers who want to talk to someone new between matches. Add Gaming as an interest and skip the server invites.",
    h1: "Video chat for gamers",
    intro:
      "Queue times, patch days, a game nobody in your group plays: all good reasons to talk to someone new. Add Gaming as an interest, and when your match has it too the app suggests a question to break the ice.",
    tips: [
      "Lead with what you're playing right now. It beats “what games do you like?”.",
      "Close other apps that use your camera, such as streaming or recording software.",
      "Don't trade usernames that link to your real name, and never share account logins.",
    ],
    settings: [
      { label: "Interests", value: "Gaming, plus Anime or Movies" },
      { label: "Match with", value: "Everyone" },
      { label: "Camera", value: "Camera Off works well if you want voice only" },
    ],
    faqs: [
      {
        q: "Will I only be matched with other gamers?",
        a: "No. Interests don't limit who you meet. If you both picked Gaming, the app shows it as something in common so you know where to start.",
      },
      {
        q: "Can I play while I chat?",
        a: "On a computer you can keep the call in a browser window next to your game. There is no screen sharing or overlay.",
      },
    ],
  },
  {
    slug: "music-fans",
    label: "Video chat for music fans",
    keyword: "video chat for music fans",
    title: "Video Chat for Music Fans, Free | Omegle",
    description:
      "Meet other music fans over free one-to-one video chat. Swap recommendations, talk gigs or play a song live, with no account needed.",
    h1: "Video chat for music fans",
    intro:
      "Recommendations hit differently when a person makes them. Add Music as an interest, meet someone new, and leave with a song you hadn't heard of.",
    tips: [
      "Ask for one song they would play to a stranger, then return the favour.",
      "Playing live? Run the mic test first and move back a little so you don't clip.",
      "Background music gets filtered out by noise suppression, so pause it and talk instead.",
    ],
    settings: [
      { label: "Interests", value: "Music and Art" },
      { label: "Country", value: "All Countries" },
      { label: "Camera", value: "Open Camera if you're performing" },
    ],
    faqs: [
      {
        q: "Can I play an instrument on a call?",
        a: "Yes, and voice comes through best. The microphone settings are tuned for speech, so loud or sustained notes may sound thinner to the other person than they do to you.",
      },
      {
        q: "Will I only meet people who picked Music?",
        a: "No. Anyone who fits your gender and country settings can be your match. If you share Music as an interest, you'll both see it.",
      },
    ],
  },
  {
    slug: "travelers",
    label: "Video chat for travelers",
    keyword: "talk to people from other countries",
    title: "Talk to People From Other Countries | Omegle",
    description:
      "Talk to people from other countries over free video chat. Get local tips before a trip, or travel from your sofa. No account, 18+ only.",
    h1: "Talk to people from other countries",
    intro:
      "A guidebook tells you what to see. Someone who lives there tells you what to skip. Leave the country setting open and find out who is awake on the other side of the world.",
    tips: [
      "Search at different times of day. The people online change with the time zones.",
      "Ask what visitors always get wrong about their city. Everyone has an answer.",
      "Don't share travel dates, hotel names or the fact that your home will be empty.",
    ],
    settings: [
      { label: "Country", value: "All Countries" },
      { label: "Interests", value: "Travel and Languages" },
      { label: "Match with", value: "Everyone" },
    ],
    faqs: [
      {
        q: "Can I pick the country I want to talk to?",
        a: "Partly. The setting covers nine countries and pairs you with people who chose the same one. It is based on what people select, not on their verified location.",
      },
      {
        q: "Which countries can I choose?",
        a: "The United States, the United Kingdom, Germany, France, Brazil, India, Japan, South Korea and Mexico, or All Countries. People elsewhere can still use the app with All Countries.",
      },
    ],
  },
  {
    slug: "with-a-pin",
    label: "Private video chat with a PIN",
    keyword: "private video chat with code",
    title: "Private Video Chat With a PIN Code | Omegle",
    description:
      "Start a private one-to-one video chat with a 6-digit PIN. Share your code, accept the request and connect directly, with no account needed.",
    h1: "Private video chat with a PIN code",
    intro:
      "Not every call has to be random. Each guest session has its own 6-digit PIN, so two people can connect directly without swapping phone numbers or making accounts.",
    tips: [
      "Your PIN appears once you've started your first search. Tap it to copy it.",
      "Both people should have the app open with the camera allowed before the code is used.",
      "Answer quickly. A request expires after about 30 seconds and can simply be sent again.",
    ],
    settings: [
      { label: "Who shares", value: "One person sends their PIN" },
      { label: "Who joins", value: "The other taps Join by PIN and enters it" },
      { label: "Camera", value: "Whatever suits you both" },
    ],
    faqs: [
      {
        q: "Can someone join my call just by having my PIN?",
        a: "No. They can only send a request, and you choose to accept or decline it. If you are already in a call, the request is declined for you.",
      },
      {
        q: "Can I use a PIN for a group call?",
        a: "No. Every call on Omegle is between two people.",
      },
    ],
  },
];

export const getUseCase = (slug: string) => USE_CASES.find((u) => u.slug === slug);
