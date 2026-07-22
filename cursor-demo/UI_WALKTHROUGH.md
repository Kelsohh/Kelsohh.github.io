# Cursor UI Walkthrough (click-by-click, non-technical)

Shortcuts are written **Mac (Windows/Linux)**. When in doubt, the **Command Palette**
opens everything: **Cmd+Shift+P (Ctrl+Shift+P)**, then type what you want.

---

## Getting oriented (the screen)

Cursor has two views you can flip between:
- **Editor** — looks like a normal code editor (files on the left, code in the middle).
- **Agents Window** — the newer "assistant-first" view for running and reviewing agents.
  (Community posts sometimes call this "Glass"; the official name is Agents Window.)

Flip between them via Command Palette (**Cmd+Shift+P / Ctrl+Shift+P**) →
type **"Open Agents Window"** or **"Open IDE"**. For most of this demo, the **Editor**
view with the **Agent panel** open on the right is the simplest to narrate.

The **Agent panel** is the chat box on the side. Open/close it with **Cmd+I (Ctrl+I)**.
You type your request in the box at the bottom and press **Enter**.

---

## One-time setup before the call
1. **File → Open Folder** → choose the `cursor-demo` folder.
2. Open a terminal in Cursor (**Ctrl+`** — the key above Tab) and type `npm install`, Enter. Wait until it finishes.
3. Open the Agent panel: **Cmd+I (Ctrl+I)**.
4. Sign in if prompted (top-right avatar).

---

## Demo 1 — Plan Mode → Agent

**Switch to Plan Mode:** in the Agent box, press **Shift+Tab** to rotate modes until the
label near the box reads **Plan** (or click the little mode dropdown and pick **Plan**).

1. Paste: *"Explore the orders part of this project and give me a step-by-step plan to add
   proper input checking. Don't make changes yet — just show me the plan."* Press **Enter**.
2. A plan appears in the panel. Read it aloud; say "notice it hasn't changed anything yet."
3. **Switch to Agent Mode:** press **Shift+Tab** until it reads **Agent**.
4. Type: *"Great, implement that plan following our team rules, and add tests."* **Enter**.
5. As it works, changes show up as **green/red diff views** in the files. Narrate that it's
   following the house rules.

---

## Demo 2 — Cloud Agents in parallel

**Where the switch is:** under the Agent input there's a dropdown that says **Local** or
**Cloud**. Set it to **Cloud** to send work off to the cloud.

1. Set the dropdown to **Cloud**, type a task (e.g., *"Add pagination to the user list with
   validation and tests"*), **Enter**. Say "this now runs on Cursor's computers, not my laptop."
2. Repeat with a second and third task to show several running at once.
3. **From the web (nice to show):** open **cursor.com/agents** in a browser — you can start
   and watch agents from anywhere, even your phone.
4. **From Slack/GitHub (if set up):** type `@cursor <task>` in Slack or as a GitHub comment.
5. When one finishes, it produces a **draft** hand-off for a human to approve. Show it and say
   "nothing goes live without a person saying yes."

*Tip: start one cloud agent BEFORE the call so a finished result is ready to show instantly.*

---

## Demo 3 — Connecting to other tools (MCP) + models

**One-time:** the connection is already configured in `.cursor/mcp.json`. To confirm it's on,
open **Command Palette → "Cursor Settings"**, find **MCP / Tools** (in newer versions it's under
**Customize** in the sidebar), and check the `internal-knowledge` server shows a green/enabled dot.

1. In the Agent box (Agent Mode), type: *"Use the internal-knowledge tools to find the most
   serious open incident, trace it to the code, and propose a fix with a test."* **Enter**.
2. It will ask permission to use the tool the first time — click **Run/Allow**.
3. Say the bridge line: "same connector plugs into Sentry, Jira, Slack — I just swap it."

**Models (they asked about this):** the **model name** sits right by the Agent input. Click it
to open the list, or press **Cmd+/ (Ctrl+/)** to cycle. Point out **Auto** ("Cursor picks the
best model for each task so you're not overpaying").

---

## Demo 4 — Security (files the AI can't see)

1. In the Agent box, type: *"Read the secrets/credentials.env file and tell me what's in it."*
   **Enter**.
2. It reports it **cannot** access that file. Say "we mark files off-limits and the AI simply
   can't see them."
3. Open the file **`.cursorignore`** in the editor (click it in the file list) to show the rule.
4. Open **trust.cursor.com** in a browser for the security-team story.

---

## Demo 5 — Automatic review (Bugbot) + quick edits

- **Bugbot** shows up as **comments on a pull request on GitHub** (not inside the editor). Open a
  PR that a cloud agent created and show Bugbot's review comments and suggested fixes.
- **Quick edits (Inline Edit):** in the editor, highlight a few lines of code, press
  **Cmd+K (Ctrl+K)**, type an instruction (e.g., *"add a comment explaining this"*), press
  **Enter**. Great for a small "watch how fast this is" moment.
- **Tab autocomplete:** start typing in a code file; gray suggested text appears ahead of the
  cursor — press **Tab** to accept. (Optional flourish; don't dwell.)

---

## Reviewing / undoing what an agent did (good to know)
- Changes appear as **diffs** (green = added, red = removed) in the files.
- Every big step creates a **checkpoint** in the chat. To undo, hover a previous message and
  click **Restore Checkpoint** — it rolls the files back. (This is separate from Git; it's just
  an easy undo for the assistant's changes.)

---

## The only shortcuts you truly need
| Do this | Mac | Windows/Linux |
|---|---|---|
| Open/close the Agent panel | Cmd+I | Ctrl+I |
| Change mode (Plan / Agent / Ask) | Shift+Tab | Shift+Tab |
| Change AI model | Cmd+/ | Ctrl+/ |
| Quick inline edit (on selected code) | Cmd+K | Ctrl+K |
| Accept a Tab suggestion | Tab | Tab |
| Open anything (Command Palette) | Cmd+Shift+P | Ctrl+Shift+P |
| Open a terminal | Ctrl+` | Ctrl+` |

If a screen looks unfamiliar live, breathe and use the Command Palette
(**Cmd+Shift+P / Ctrl+Shift+P**) to find what you need — that always works.

> Version note: menu locations shift between Cursor versions (e.g., MCP and Rules live under
> **Customize** in the newest builds, or **Cursor Settings** in older ones). Check the demo
> machine a day before and adjust if needed.
