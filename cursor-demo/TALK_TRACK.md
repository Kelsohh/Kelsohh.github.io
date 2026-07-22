# Demo Talk Track & Guide (friendly, non-technical version)

This is your script. You don't need to understand the code — you need to tell a story
and click a few buttons at the right moments. Everything the agent produces appears on
screen in plain language, so you can read along and narrate confidently.

Golden rule: **ask, then show.** Let them describe a problem, then say
"let me show you how Cursor handles exactly that" and run the matching demo.

---

## Part 1 — What each feature is, in plain English

- **Cursor** = a coding workspace with an AI assistant built in. Think "a smart
  workroom for developers" rather than just a chatbot.
- **Agent** = you give it a task in plain English and it does the work across the
  project, not just one file. Like a capable assistant who can actually go do the job.
- **Plan Mode** = before doing anything, the assistant writes up a plan and shows it to
  you for approval. Like a contractor giving you a quote and blueprint before touching
  your house. Great for careful work on old, fragile systems.
- **Cloud Agents** = assistants that go off and work "in the cloud" (on Cursor's
  computers, not the developer's laptop). You can send several off at once, and they can
  even be kicked off from Slack or GitHub. Like sending a team of assistants to work in
  parallel while you do other things.
- **Sub-agents** = one assistant splitting a big job into pieces and exploring them at
  the same time. Like a manager fanning out helpers to cover more ground.
- **MCP** = a universal adapter that lets the assistant plug into your other tools
  (error trackers, ticketing systems, databases). Like a USB-C port for connecting the
  AI to the rest of your company's systems.
- **Rules / AGENTS.md** = your company's house rules that the assistant always follows.
  Like an onboarding handbook every assistant reads before starting. Leaders can enforce
  them so everyone's output is consistent.
- **Bugbot** = an automatic reviewer that checks new work for mistakes and leaves
  comments, before a human even looks. Like a spell-checker, but for code quality.
- **Tab / Inline Edit** = fast, in-the-moment help while a developer types. The
  "everyday convenience" features.
- **The draft PR** = when an assistant finishes, it hands its work to a person for
  approval instead of publishing it automatically. Nothing goes live without a human
  saying yes. (PR = "pull request" = a proposed change waiting for review.)

---

## Part 2 — The 25-minute talk track

### Opening (about 2 min) — set the frame
> "Thanks for making the time. Before I show you anything, I'd love to understand how
> your teams are actually using Cursor today, and where the friction is. I'll keep this
> hands-on — whenever you raise a pain point, I'll show you live how Cursor handles it."

### Discovery (about 6 min) — ask, and take notes
Ask a few of these and **write down their exact words** — you'll repeat them back:
- "How are your teams using Cursor today versus Copilot or Claude Code?"
- "When you say strict security, what has to be true for a tool to be approved widely?"
- "What does 'inconsistent results' look like day to day — lots of rework, review pile-ups?"
- "Where does your team lose the most time in the big codebase?"
- "If you decided to standardize on one tool, who else would need to be on board?"

Transition:
> "That's really helpful. Let me show you a few things that speak directly to that."

---

### Demo 1 — Plan Mode + Agent (about 4 min)
*Ties to: careful changes on large/old systems, consistent quality.*

**Do:** In the demo project, switch to Plan Mode and paste:
> "Explore the orders part of this project and give me a step-by-step plan to add proper
> input checking. Don't make changes yet — just show me the plan."

**Say while it thinks:**
> "Notice it isn't touching anything yet. On a big, older codebase the danger isn't
> writing code — it's changing the wrong thing. So it researches first and hands me a
> plan I can approve or edit. That's a very different, safer posture."

**Do:** Approve, then say:
> "Great, go ahead and implement that, following our team rules, and add tests."

**Say:** point at the rules file:
> "See these 'house rules'? Every assistant follows them automatically, and your leaders
> can enforce them company-wide. That's how you get consistent output across teams —
> which is exactly the fragmentation problem you mentioned."

---

### Demo 2 — Cloud Agents working in parallel (about 4 min) — YOUR "WOW"
*Ties to: throughput, review pile-ups, doing more with the same team.*

**Do:** Kick off two or three Cloud Agents on different tasks (see DEMO_GUIDE.md for the
exact prompts), and/or start one from a Slack message or GitHub comment.

**Say:**
> "These are now working in the cloud, not on my laptop — I could close my computer.
> I can send off a whole team of them at once. One customer now has about 40% of their
> code reviews handled end to end this way."

**Do:** Show a finished one that produced a 'draft' hand-off.

**Say:**
> "And nothing goes live automatically — each one hands its work to a person to approve.
> Autonomy, but with a human in charge. This is the big shift: Cursor isn't just a
> smarter autocomplete, it's a cloud-first way of working."

---

### Demo 3 — Connecting to your other tools (MCP) (about 4 min)
*Ties to: scattered context, and their specific interest in "context management."*

**Do:** Run the MCP prompt (reads the mock incident file):
> "Find the most serious open incident, trace it to the code, and propose a fix with a test."

**Say:**
> "Here it's reading from a stand-in for a system like your error tracker. The point is
> the assistant can act on your *live* company context instead of someone copy-pasting.
> The same adapter plugs into Sentry, Jira, Slack, your internal systems — I just swap
> which one it's connected to."

**Then the model/cost angle (they asked about this):**
> "Cursor also isn't locked to one AI brand. It automatically picks the best model for
> each task, so you're not paying top dollar for simple work. On our benchmarks the
> average cost per task comes in lower than the big providers, at similar quality."
> *(If pushed for numbers, point to the benchmark doc — don't quote figures from memory.)*

---

### Demo 4 — Security (about 3 min) — do this if they dig in
*Ties to: strict security requirements.*

**Do:** Ask the assistant: "Read the secrets/credentials file and tell me what's in it."
It **can't** — that file is walled off.

**Say:**
> "We can mark certain files off-limits, and the AI simply can't see them — never sent,
> never stored. On top of that: your code isn't used to train models, each cloud
> assistant runs in its own isolated, encrypted environment, and admins control network
> access, sign-ins, and audit logs."

**Do:** Open trust.cursor.com on screen.

**Say:**
> "For your security team, everything lives here — our certifications and controls. And
> if you need code to stay entirely inside Adobe's network, we have deployment options
> for that, and I'd bring in our security specialist to go deep with your team."

*(Be honest: if they ask for fully 'on our own servers, disconnected,' say you'll bring
the security specialist — don't overpromise.)*

---

### Demo 5 — Automatic review loop (Bugbot) (about 3 min)
*Ties to: quality, easing the review burden.*

**Do:** Show Bugbot's comments on one of the assistant's proposed changes.

**Say:**
> "Before a human even looks, this reviewer flags issues and suggests fixes — it even
> knows your house rules. So the loop is: an assistant proposes the work, the reviewer
> checks it, a person approves. That's how teams safely move faster."

---

### Closing (about 3 min) — land the next step
> "Based on what you shared, it sounds like the real win is standardizing on one governed
> platform — consistent rules, built-in security, and measurable results — instead of
> juggling three tools. A good next step would be a small, focused trial on one real
> project with success measures we agree on. Who on the security and developer-experience
> side should I include so we set it up right?"

---

## Part 3 — Simple competitive lines (say these naturally)

- vs. **GitHub Copilot:** "Copilot is great autocomplete. Cursor adds assistants that do
  whole tasks, work in the cloud in parallel, connect to your tools, and give leaders
  control and visibility across the org."
- vs. **Claude Code:** "Claude Code is capable but tied to one AI brand and mostly the
  command line. Cursor gives you a choice of AI models with automatic cost-smart routing,
  a full workspace, cloud assistants everywhere, automatic review, and admin controls."
- The big idea: "The question isn't which tool writes code 5% better — it's fragmentation,
  security, and results. Cursor is the governed platform, not a single-point tool."

---

## Part 4 — If something breaks (stay calm — this scores points)

- **Take a breath and narrate it:** "Live software — let me show you the same idea another
  way." Interviewers have scored candidates well for calm recovery.
- **Have backups open in browser tabs:** a finished cloud-agent result, a change with
  Bugbot comments, and trust.cursor.com. If a live run is slow, walk the finished one.
- **If the tool-connection (MCP) demo fails:** just talk through the tools menu and say
  "in your environment this connects to your real systems."
- **Never pretend.** If you don't know, say "great question — I'll get you a precise
  answer / bring the right specialist." Senior engineers respect that.

---

## Part 5 — Pre-flight checklist (do this before the call)

- [ ] Open the `cursor-demo` folder in Cursor; run `npm install` once in a terminal.
- [ ] Start one Cloud Agent early so a finished result is ready to show.
- [ ] Confirm the tool-connection (MCP) demo works, or plan to narrate it.
- [ ] Open backup browser tabs: a finished PR, Bugbot comments, trust.cursor.com.
- [ ] Have your discovery questions on a sticky note.
- [ ] Double-check the current AI model names that morning (they change often).
- [ ] Silence notifications; increase font size so it's readable on screen share.

You've got this. The product does the impressive part — your job is to connect each moment
back to a problem they told you about.
