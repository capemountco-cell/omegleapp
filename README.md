# Omegle

Build the first UX-working version of a random video chat app inspired by OmeTV, but do not clone its UI exactly.

Goal:

Create a mobile-first random video chat experience where users can:

1. Open the app without creating an account

2. Allow camera/microphone access

3. Choose basic filters

4. Start searching

5. Get matched into a live video chat

6. Skip to the next person

7. Report unsafe behavior

8. Use a safety layer powered by the Grok API

Design direction:

Use a premium, minimal, Apple-quality visual direction inspired by the existing product language in this codebase:

- large clear typography

- soft glass panels

- dark mode first

- smooth transitions

- minimal chrome

- rounded controls

- calm, modern, polished feel

- no clutter

- no cheap neon gaming aesthetic

- no direct OmeTV copy

Important:

This phase is mainly about getting the UX flow working. Do not overbuild visual polish yet. Create a clean, flexible foundation that can be refined later.

Core screens / states:

1. Landing / Permission Screen

- Full-screen dark background

- App name placeholder

- Short value prop:

  “Meet people around the world instantly.”

- Primary button: “Start Chatting”

- Secondary small links: Safety, Rules

- Do not require login

- When user taps Start Chatting, request camera and microphone permission

2. Camera Permission State

- If permission is granted, continue to setup

- If permission is denied, show a clear message:

  “Camera and microphone access are required to start a video chat.”

- Add button: “Try Again”

3. Setup / Filter Screen

Fields:

- I am: Male / Female / Other

- Match with: Everyone / Male / Female

- Age range: 18–24, 25–34, 35–44, 45+

- Country: All Countries / user country / selectable list

- Interests: chips such as Music, Gaming, Travel, Anime, Fitness, Movies, Art, Business, Languages

Rules:

- App must be 18+ only

- User must confirm:

  “I confirm I am at least 18 years old.”

- Start button disabled until age confirmation is checked

4. Searching Screen

- Show user’s own local camera preview

- Show animated “Finding someone…” state

- Show selected filters as small chips

- Add Cancel button

- Add mock matching logic for now if real backend is not ready

5. Video Chat Screen

- Full-screen video layout

- Remote video as primary area

- Local camera preview as floating rounded rectangle

- Bottom controls:

  Next

  Mute

  Camera On/Off

  Report

  End

- Show matched user metadata:

  Country

  Age range

  Shared interests

- Keep UI minimal and thumb-friendly on mobile

6. Report / Safety Modal

Report reasons:

- Nudity / sexual behavior

- Harassment

- Hate speech

- Spam / scam

- Underage user

- Violence / threat

- Other

When submitted:

- End the current chat

- Save/report the incident

- Show toast: “Report submitted. Thanks for helping keep the community safe.”

Safety / Grok API requirement:

Add a clean safety service abstraction for Grok-powered moderation.

Create:

- safetyService.ts

- grokModeration.ts

- reportService.ts

The implementation should be modular so Grok can analyze:

- text chat if added later

- report reasons

- user metadata

- snapshots/frame moderation if supported later

- suspicious session patterns

For now:

- Add placeholder Grok API integration using an environment variable:

  GROK_API_KEY

- Do not hardcode API keys

- Do not expose the key client-side

- All Grok calls must go through a server-side route or edge function

- If Grok is unavailable, fail gracefully and still allow manual reports

Add a server-side endpoint/function:

POST /api/moderate-session

Input:

{

  sessionId,

  reporterUserId,

  reportedUserId,

  reason,

  notes,

  metadata

}

Output:

{

  riskLevel: "low" | "medium" | "high",

  action: "none" | "warn" | "disconnect" | "ban_review",

  summary

}

Do not build full admin yet, but structure reports so an admin dashboard can be added later.

Architecture requirements:

- Keep video chat, matching, moderation, and UI components separated

- Do not mix moderation logic directly into React components

- Do not require account creation

- Use anonymous session IDs for guests

- Store guest preferences locally so the app remembers previous selections

- The user’s last selected gender, country, age range, and interests should persist

- Keep the system ready for optional accounts later

Guest-first behavior:

- No login wall

- No “create account” interruption

- Account is optional later for saved friends, premium filters, reputation, and subscriptions

- All basic UX should work as guest

Components to create or organize:

- VideoChatPage

- PermissionGate

- FilterSetup

- SearchingState

- VideoCallView

- LocalPreview

- BottomControls

- ReportModal

- SafetyReminder

- FilterChips

- GlassButton

- GlassPanel

UX details:

- Mobile-first

- Safe-area padding for iPhone

- Large tap targets

- Smooth transitions between states

- Clear loading/searching feedback

- Do not use tiny text

- Do not overcrowd the bottom controls

- Keep important actions reachable by thumb

Success criteria:

- I can open the app as a guest

- I can grant camera/mic access

- I can select filters

- The app remembers my filter choices

- I can start searching

- I can enter a video chat state

- I can skip/end/report

- Reports call the moderation abstraction

- Grok API key is server-side only

- The UI feels modern, dark, glassy, minimal, and premium enough for a first UX version

Do not:

- Do not clone OmeTV branding

- Do not copy OmeTV’s exact layout

- Do not add unnecessary social feed features

- Do not require login

- Do not build payments yet

- Do not overbuild admin tools yet

- Do not hardcode fake API keys

- Do not place moderation secrets on the client

- Do not introduce unnecessary dependencies unless needed

Before coding:

Audit the current project structure first.

Reuse existing components, styling conventions, routing, and state management where possible.

Avoid duplicate components or redundant systems.

Then implement the smallest clean production-ready version of this UX.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://omegleapp.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7220a759-5071-4d28-a6d3-60dff8817c5c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
