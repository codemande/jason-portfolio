// Writing. Each post is a list of blocks: p (paragraph), h (heading), code, list, note.
// Inline `code` inside text is written with backticks.

export const posts = [
  {
    slug: "theme-follows-the-system",
    title: "Making a theme follow the system setting, live",
    summary:
      "My site remembered the visitor's toggle forever and ignored the device. Fixing that took three attempts, and the last bug only appeared when I changed the system setting while the page was open.",
    date: "December 2026",
    minutes: 5,
    tags: ["Front end", "Browser APIs"],
    blocks: [
      {
        type: "p",
        text: "I wanted a simple behaviour for this portfolio: follow the device's light or dark setting, let the visitor override it with a toggle, and keep following the device if the setting changes while the page is open. It sounds like ten lines of code. It took three attempts, and each one failed in a different way.",
      },
      { type: "h", text: "Attempt one: remembering the toggle" },
      {
        type: "p",
        text: "The first version stored the visitor's choice in `localStorage`. That has an obvious flaw once you say it out loud: after one click on the toggle, the site never listens to the device again. Someone who toggled at night would still see the dark theme at noon on a laptop set to light. A remembered choice and a followed setting are two different features, and I had built the wrong one.",
      },
      {
        type: "p",
        text: "So the rule became: the device setting is the default, and a manual toggle is a temporary override for this tab only. It lives in `sessionStorage`, so it disappears with the tab. And if the visitor toggles to a theme that matches the device anyway, I store nothing at all, because there is nothing to override.",
      },
      {
        type: "code",
        label: "The toggle only stores an override when it differs from the device",
        text: `const device = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
if (next === device) sessionStorage.removeItem("theme");
else sessionStorage.setItem("theme", next);`,
      },
      { type: "h", text: "The flash problem" },
      {
        type: "p",
        text: "Reading the device setting inside a React effect means the first paint happens with the wrong theme, then flips. For a dark background that is a bright white flash, and it is the first thing a visitor sees. The fix is a tiny inline script in `index.html` that runs before React loads and sets `data-theme` on the root element. Everything else, including the CSS and the WebGL background, reads that one attribute.",
      },
      {
        type: "p",
        text: "The same script also deletes the old `localStorage` key. People who had visited the earlier version would otherwise keep a stale choice that no code reads any more.",
      },
      { type: "h", text: "Attempt two: following the device live" },
      {
        type: "p",
        text: "Next I made the page react to the system changing. `matchMedia` returns a list object that fires a `change` event, so the code listens for it and re-applies the theme. One decision here matters: when the device setting changes, it always wins over an earlier manual toggle. The visitor just told the operating system what they want, which is a newer and stronger signal than a click on my page ten minutes ago, so the handler clears the override first.",
      },
      {
        type: "code",
        label: "A change of the device setting clears the override, then syncs",
        text: `const mq = window.matchMedia("(prefers-color-scheme: light)");
const onChange = () => {
  sessionStorage.removeItem("theme");
  setTheme(mq.matches ? "light" : "dark");
};
mq.addEventListener("change", onChange);`,
      },
      { type: "h", text: "Attempt three: the bug I only found by testing it" },
      {
        type: "p",
        text: "This looked finished, and in a quick test it worked. Then I did the one thing I had not done: I left the page open, switched the operating system between light and dark, and watched. In some situations nothing happened. Browsers can skip or delay that event for a tab that is in the background, so a visitor who changes the setting and comes back to the tab sees the old theme.",
      },
      {
        type: "p",
        text: "The fix is a fallback. When the tab gets focus again, or becomes visible, the code re-reads the device setting and syncs. It only does this if there is no manual override, so it never fights a deliberate choice.",
      },
      {
        type: "code",
        label: "Re-check the device when the tab comes back, unless the visitor chose",
        text: `const onVisible = () => {
  if (sessionStorage.getItem("theme")) return;
  setTheme(mq.matches ? "light" : "dark");
};
window.addEventListener("focus", onVisible);
document.addEventListener("visibilitychange", onVisible);`,
      },
      { type: "h", text: "The background shader" },
      {
        type: "p",
        text: "The animated background is a WebGL shader with a dark and a light palette, so it also has to follow the theme. It does not receive React state. Each frame it reads the `data-theme` attribute and eases a `uLight` value toward zero or one, which gives a smooth fade between palettes instead of a hard cut. Having one source of truth in the DOM kept the shader, the CSS and the React toggle from drifting apart.",
      },
      { type: "h", text: "What I would still check" },
      {
        type: "list",
        items: [
          "Older Safari versions only support the legacy listener method on `matchMedia`, so I would test them on a real device.",
          "Storing the override per tab is a trade-off. A visitor who opens a second tab starts from the device setting again, which I consider correct, but some people would expect it to carry over.",
          "I have tested the behaviour in desktop browsers, not on a range of phones.",
        ],
      },
      {
        type: "note",
        text: "The lesson I took from this was not about theming. It was that an event listener you have not seen fail in a real situation is a guess. Each of my bugs showed up only when I used the feature the way a visitor would.",
      },
    ],
  },
  {
    slug: "two-tabs-one-refresh-token",
    title: "Two tabs, one refresh token: rotating sessions without logging people out",
    summary:
      "Rotating refresh tokens are safer, until two browser tabs refresh in the same second and one of them logs the whole account out. How I closed that gap without opening a hole.",
    date: "December 2026",
    minutes: 7,
    tags: ["Back end", "Security"],
    blocks: [
      {
        type: "p",
        text: "The admin API of the recruitment platform uses short-lived access tokens and longer-lived refresh tokens. The access token lasts 15 minutes. The refresh token lasts seven days, and it is rotated on every use: exchanging it returns a new one and retires the old one. Only a hash of each refresh token is stored. Each account is also limited to one live session, enforced with a `session_version` number on the user row that goes into every token.",
      },
      {
        type: "p",
        text: "That design is sound on paper. The interesting part is what happens when two browser tabs share one refresh token.",
      },
      { type: "h", text: "The race" },
      {
        type: "p",
        text: "Staff keep the dashboard open in several tabs. When the access token expires, two tabs can notice at nearly the same moment and both send the same refresh token. Rotation has to be atomic, so the update that retires a token only succeeds if the token is still active. One request wins. The other finds the token already retired and gets a 401.",
      },
      {
        type: "p",
        text: "A 401 on refresh is normally the correct answer. Here it is a disaster, because of what the dashboard does next: when a refresh fails, its cleanup posts a logout. Logout bumps `session_version`, which invalidates every token for the account. So an ordinary race between two tabs ended the user's session everywhere, including in the tab that had just won. From the user's side, the app logs them out at random.",
      },
      { type: "h", text: "The obvious fix, and why it is dangerous" },
      {
        type: "p",
        text: "The fix is a grace window. A token that rotation retired a few seconds ago can still be exchanged once more, for 30 seconds. The loser of the race gets a fresh pair and nobody is logged out.",
      },
      {
        type: "p",
        text: "The danger is the same sentence read the other way. A feature that lets retired tokens work again must never revive a token that was revoked on purpose. If someone logs out, changes a password or is suspended, their old refresh tokens must stay dead, grace window or not.",
      },
      { type: "h", text: "Two rules that keep it safe" },
      {
        type: "list",
        items: [
          "A timestamp, `revoked_at`, is written by rotation and by nothing else. Tokens killed by a login, a logout or a password change are revoked without it, so the grace query can never match them.",
          "Every event that must end a session bumps `session_version`, and the refresh handler checks the version before it looks at the grace window. A token rotated moments before a password change qualifies for the window, but its version is stale, so it was already rejected.",
        ],
      },
      {
        type: "code",
        label: "The rotation step, simplified",
        text: `-- 1. Try to retire the token atomically. Exactly one request gets a row back.
UPDATE refresh_tokens SET revoked = true, revoked_at = NOW()
WHERE token_hash = $1 AND user_id = $2 AND revoked = false AND expires_at > NOW();

-- 2. If it was already retired, accept it only if rotation retired it very recently.
SELECT 1 FROM refresh_tokens
WHERE token_hash = $1 AND user_id = $2
  AND revoked_at > NOW() - make_interval(secs => 30)
  AND expires_at > NOW();`,
      },
      {
        type: "p",
        text: "I wrote the reasoning into a comment directly above that query, including a warning not to set `revoked_at` anywhere else and not to add a session-ending event without a version bump. The safety of this feature depends on two rules in different files staying true, and a future change could break either one without any test failing. A comment is a weak guard, but it is better than leaving the next person to rediscover the problem.",
      },
      { type: "h", text: "Hashing: SHA-256, not bcrypt" },
      {
        type: "p",
        text: "Passwords get bcrypt. Refresh tokens do not, and there is a specific reason. bcrypt only reads the first 72 bytes of its input. A signed refresh token begins with the same header and the start of the same payload for a given user, so those first bytes are identical across all of that user's tokens. Hashed with bcrypt, any of their tokens would match any of their stored rows.",
      },
      {
        type: "p",
        text: "A refresh token is already a long, unguessable signed value, so a fast unsalted hash is the right tool. SHA-256 of the whole token also turns the lookup into a single indexed equality match instead of a loop of slow comparisons.",
      },
      {
        type: "p",
        text: "One more detail from the same area: each refresh token carries a random `jti` claim. HS256 signing is deterministic, so two tokens for the same user and session version created in the same second would otherwise be byte-for-byte identical, and the second insert would hit the unique index on the hash.",
      },
      { type: "h", text: "What this does not do" },
      {
        type: "list",
        items: [
          "It does not detect token theft by reuse. During the 30-second window a second holder of a just-rotated token can also get a new pair. The window is short, and the access token is short-lived, but it is a deliberate trade for not logging people out.",
          "It depends on the dashboard sending a refresh token it holds. If a tab is suspended for longer than seven days, the user simply signs in again.",
          "I would want a test that drives two truly concurrent refresh requests against a real database. My suites use in-memory fakes, which do not prove how the database behaves under real locking.",
        ],
      },
    ],
  },
  {
    slug: "retry-is-not-resubmission",
    title: "A retry is not a resubmission: telling them apart across two systems",
    summary:
      "Two organisations exchange applicants by signed messages that both sides retry. The hard part was not the signing. It was deciding when the same applicant arriving again means a new review.",
    date: "December 2026",
    minutes: 7,
    tags: ["Integration", "Distributed systems"],
    blocks: [
      {
        type: "p",
        text: "In the recruitment platform, an agency screens applicants and pushes the approved ones to its client's own system. The client's reviewers accept, reject or save each one, and the decision travels back to the agency. Neither side shares a database. Each side delivers its messages through an outbox with retries, so any message can arrive twice, late, or after something else happened.",
      },
      {
        type: "p",
        text: "Duplicate delivery is a solved problem when the duplicate is identical: give every message an event identifier and answer a repeated identifier with the stored response. I did that. The part that was not solved was a different case.",
      },
      { type: "h", text: "The case that broke the simple rule" },
      {
        type: "p",
        text: "A rejected applicant can legitimately come back. The agency may resubmit them with better documents, and the client should review them again as a fresh case. That arrives as a new push for the same applicant. But the agency also redelivers a push it believes was lost, and that arrives as a new push for the same applicant too, because a redelivery gets a new event identifier.",
      },
      {
        type: "p",
        text: "Seen from the receiving side, those two messages look the same. Same applicant, new identifier. One of them must reopen the decision. The other must change nothing. If the receiver reopens on every new identifier, a retry silently undoes a rejection. If it never reopens, genuine resubmissions are ignored.",
      },
      { type: "h", text: "Counting rounds" },
      {
        type: "p",
        text: "The identifier cannot carry the distinction, so the payload carries a counter, `resendCount`. It increases by exactly one for each genuine resubmission and stays unchanged on a redelivery. The receiver keeps the round of the last push it applied and compares.",
      },
      {
        type: "code",
        label: "The comparison, simplified",
        text: `// Higher round: a new review. Equal or lower: a redelivery or a stale push.
function isNewRound(existing, payload) {
  const incoming = pushRound(payload);          // null if missing
  return incoming === null
    ? Boolean(payload.resubmission)             // fall back to the explicit flag
    : incoming > storedRound(existing);         // missing stored round means 0
}`,
      },
      {
        type: "list",
        items: [
          "A rejected applicant with a higher round: archive the old decision into a history list, bump a resubmission count, reset to pending and take the new documents.",
          "A rejected applicant with an equal or lower round: touch nothing, not even the documents, because the rejection must keep describing the data it was made on. If the rejection callback to the agency failed, requeue it.",
          "An accepted or saved applicant: never modified. Only a push for the same round the client decided can requeue a callback that failed to deliver.",
        ],
      },
      { type: "h", text: "Why accepted is stricter than rejected" },
      {
        type: "p",
        text: "In the rejected case, an equal or lower round is treated as a redelivery. In the accepted case, only an equal round counts. They look inconsistent, and I left a comment telling the next person not to make them match. The reason is the cost of being wrong. The decision callback carries no round, so the agency applies it to whatever round it is on now. A wrongly delivered rejection can be recovered, because the agency can resubmit. An acceptance is final on the agency's side and locks the application. So for acceptance, the receiver insists that the push proves the agency is on the same round the reviewer accepted.",
      },
      { type: "h", text: "Always answer 200" },
      {
        type: "p",
        text: "Every one of those cases returns a success response, including the ones that change nothing. The sender retries any failure status, so refusing a redelivery would only make it retry until it gave up, and the failure would then invite a manual resend. Acknowledging the message and keeping the state unchanged ends the loop. Separately, an exact repeat of an event identifier is handled first and always returns the stored response, whatever the other rules say.",
      },
      {
        type: "p",
        text: "When the payload's own resubmission flag disagrees with what the applicant's state implies, the receiver logs a warning and trusts its own state. A flag is a claim from another system. The stored decision is the receiver's own record.",
      },
      { type: "h", text: "What I would still check" },
      {
        type: "list",
        items: [
          "My tests for this run against in-memory fakes of the database. They cover every branch above, but they cannot prove the row locking that keeps two simultaneous pushes from both reading the old state.",
          "Older records have no stored round, so the code treats them as round zero. That is correct because resends did not exist before the second payload version, but it is an assumption about history that I would document in the schema.",
        ],
      },
    ],
  },
];
