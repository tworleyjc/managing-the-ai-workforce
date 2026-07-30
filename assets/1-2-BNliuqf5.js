import{n as e,r as t}from"./lib-CviTlfFQ.js";var n=t();function r(t){let r={h2:`h2`,p:`p`,strong:`strong`,...e(),...t.components},{Artifact:i,Ask:o,Checkpoint:s,Explainer:c,Section:l,Shout:u}=r;return i||a(`Artifact`,!0),o||a(`Ask`,!0),s||a(`Checkpoint`,!0),c||a(`Explainer`,!0),l||a(`Section`,!0),u||a(`Shout`,!0),(0,n.jsxs)(n.Fragment,{children:[`
`,(0,n.jsxs)(l,{moment:`open`,children:[(0,n.jsx)(r.h2,{children:`Two Things That Write the Same Log Line`}),(0,n.jsx)(r.p,{children:`At 3:14am a service in the payments cluster stops responding. Ninety seconds later it is running
again, and a line appears in the operations channel saying so. Nobody was paged.`}),(0,n.jsx)(i,{source:`The operations channel, overnight`,children:(0,n.jsx)(r.p,{children:`03:14 payments-api restarted`})}),(0,n.jsx)(r.p,{children:`Two very different things could have written that line. One is a script somebody wrote four years
ago that watches for a failed health check and restarts the process. The other is AutoHeal, which
was told to keep the cluster healthy, checked three other things first, decided they were fine, and
restarted the service because that was what it concluded would work.`}),(0,n.jsx)(r.p,{children:`At 3:14am, with the service back up, the difference doesn't matter. It starts to matter the first
time the right move isn't a restart.`})]}),`
`,(0,n.jsxs)(l,{ground:`tint`,children:[(0,n.jsx)(r.h2,{children:`Where the Route Gets Chosen`}),(0,n.jsx)(c,{src:`/explainers/1-2-two-routes-one-log-line.mp4`,title:`Two routes, one log line`,replaces:`the section that walked the script and the agent one after the other, about 260 words`})]}),`
`,(0,n.jsxs)(l,{children:[(0,n.jsx)(r.h2,{children:`Two Things That Follow From Choosing the Route at 3am`}),(0,n.jsx)(r.p,{children:`Two things follow, and each one changes how you have to treat it.`}),(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`What it can reach matters more than what it was built for.`}),` A script touches the systems its
author wired into it, and that list is finite and readable. An agent uses whatever tools it holds,
in whatever combination the situation seems to call for, so the useful question about an agent is
`,(0,n.jsx)(r.strong,{children:`which tools it can call`}),`.`]}),(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`A bad decision looks like a completed job.`}),` A broken script stops, and the stopping is the alert.
An agent that reasons badly keeps going, finishes to its own satisfaction, and records that it did
the work.`]})]}),`
`,(0,n.jsxs)(l,{ground:`ocean`,image:{src:`/images/1-2-ghost.avif`,alt:`An empty operations room at night, one screen lit, nobody at the desk. Duotoned, ground only.`},children:[(0,n.jsx)(r.h2,{children:`Why You Cannot Approve an Agent by Watching What It Did`}),(0,n.jsx)(r.p,{children:`The way most organizations sign off on automation is to run it, watch what it does, and approve the
behavior they saw. That works on a script, because a script's behavior is the whole of its behavior.
What you watched is what it will keep doing until someone edits the file.`}),(0,n.jsx)(r.p,{children:`An agent gives you a sample. It handled the situations that came up during the test, using the
reasoning that seemed right at the time, and it will meet situations next month that nobody has seen
yet. A clean test tells you it behaved well on the cases you happened to give it. It doesn't tell
you what it will do at 3am on a failure that hasn't happened yet.`}),(0,n.jsx)(u,{children:`Ask what the worst thing it could do would be, given everything it is allowed to touch.`}),(0,n.jsx)(r.p,{children:`That question has a stable answer, and the behavior question doesn't.`})]}),`
`,(0,n.jsxs)(l,{ground:`tint`,children:[(0,n.jsx)(r.h2,{children:`Four Things Running in One Business, Sorted`}),(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`DealWatch`}),` watches the sales pipeline for deals going quiet and tells the account owner which
ones to call. It reads the CRM, the shared mailbox, and the meeting calendar, decides for itself
which silences are worth flagging, and sends what it concludes. Marcus Hale in RevOps asked for it.
It was given a goal, it picks its own route, and it holds its own set of tools, so it is an
`,(0,n.jsx)(r.strong,{children:`agent`}),`.`]}),(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`The helpdesk summaries`}),` the support lead switched on read a ticket thread and produce a paragraph
at the top of it. The vendor's model does the writing, but it is handed one thread and asked for one
thing every time, and it touches nothing except the thread in front of it. A person reads the
paragraph and decides what happens next. That is `,(0,n.jsx)(r.strong,{children:`automation`}),` with a model inside it.`]}),(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`The nightly job that pulls yesterday's failed logins and mails a report to security.`}),` Same query,
same recipients, same time, every night. There is no model anywhere in it and it has never made a
choice. It is a `,(0,n.jsx)(r.strong,{children:`script`}),`, and it is worth naming here because it will show up on the same inventory
as everything else and does not need the same treatment.`]}),(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Priya Raman's coding copilot`}),` takes an issue from the backlog and drafts the pull request. It
reads the repository, runs the tests, rewrites when they fail, and opens the request. It is signed
in as Priya, so every system it touches sees Priya, and anything she can reach it can reach. It is
an agent, and of the four it has the most reach.`]})]}),`
`,(0,n.jsxs)(l,{children:[(0,n.jsx)(r.h2,{children:`Four Questions That Settle an Unclear Description`}),(0,n.jsx)(r.p,{children:`Most descriptions you get won't be as clean as those four. Someone will tell you the finance team
"has an AI that handles reconciliation now," and that sentence covers a script, an agent, and
everything between. Four questions resolve it:`}),(0,n.jsx)(o,{blanks:!0,items:[`Was it given a goal or a procedure? If someone can show you the list of steps, it is automation. If the answer is what the thing is supposed to achieve, it is an agent.`,`Can it do something today that nobody wrote down? An agent can combine the tools it holds in an order its author never considered. A script cannot.`,`What is it allowed to touch, and who decided that? Ask for the list. If nobody can produce one, that is the finding, whatever the answer to the first two questions turns out to be.`,`Whose credentials does it use? If the answer is a person’s, then every record of what it did names that person, and the two are no longer separable.`]}),(0,n.jsx)(r.h2,{children:`What You Are Actually Sorting`}),(0,n.jsx)(r.p,{children:`People describe all four of those the same way, because a script and an agent produce the same tidy
line in the same channel and both get summarized as "it handles that now." What you are actually
sorting is whether the route was chosen in advance by a person or is being chosen at 3am by the
software. Once something chooses its own route, the only accurate description of what it might do is
a list of everything it can touch.`})]}),`
`,(0,n.jsx)(s,{lessonId:`1-2`,items:[`Tell an agent apart from ordinary automation, given a description of something running in a business.`,`Say why running an agent and approving the behavior you saw gives you a sample rather than the behavior.`,`Ask the four questions that settle it when the description you are given is vague.`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};