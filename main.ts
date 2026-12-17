// Cold Email Formula Any Sales Team Can Send — make.fun entry, v2.
// Writes one reusable, copy-paste formula (at most 1000 characters)
// to /output/entry.txt. Round 2 ranked the first draft low, so this
// version leads with a trigger, a visible symptom, hard numbers,
// a 12-minute ask with a concrete deliverable, and an easy no.
// Revised once for length before submitting.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `SUBJECTS: {{first_name}}, {{company}}'s {{pain}}? / quick idea, {{first_name}} / {{trigger}} -> {{outcome}}
Hi {{first_name}} - saw {{trigger: hiring 3 SDRs / new warehouse / Series B}} at {{company}}. Teams at that stage usually lose {{hours}} hrs/week to {{pain}}, and it shows up as {{visible symptom}}.
We help {{similar_company}} cut that by {{%}} with {{product}}: {{one-line mechanism}}, live in {{days}} days, no rip-and-replace - it plugs into {{tool_they_use}}.
Worth a 12-min look {{day}}? I'll bring the exact {{deliverable}} for {{company}}, not a deck. Timing off? Reply "later" and I'll check back in {{month}}.
- {{your_name}}, {{title}} | trusted by {{proof: 400+ ops teams}}
P.S. Not your area? Point me to whoever owns {{pain}} and I'll owe you one.
FOLLOW-UP (day 3): {{first_name}}, closing the loop - send the 2-min teardown of how {{similar_company}} did it, or drop it? "Send" / "drop" both work.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
