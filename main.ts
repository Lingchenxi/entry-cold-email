// Cold Email Formula Any Sales Team Can Send — make.fun entry.
// Writes one reusable, copy-paste formula (1-1000 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `SUBJECT (pick one): {{first_name}}, quick idea for {{company}} / Saw {{trigger}} - worth 2 minutes? / {{pain}} at {{company}}?
OPENER: Hi {{first_name}} - saw {{specific_trigger: new hire, launch, post}} at {{company}}. Most {{role}}s tell us {{pain}} quietly eats {{hours}} hours a week.
BODY: We help teams like {{similar_company}} fix that with {{product}}: {{one concrete outcome, with a number}}. No rip-and-replace - it plugs into {{tool_they_use}} and pays for itself if it saves one {{unit}} a month.
CTA: Open to a 15-minute look on {{day}}? If it is not relevant, reply "no" and I will close the loop.
- {{your_name}}, {{title}}
FOLLOW-UP (3 days later): {{first_name}}, floating this up - worth a look, or should I send the 2-minute teardown of how {{similar_company}} did it instead? Either way, one word works: yes or no.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
