export interface Case001Role { n: string; name: string; folder: string; drives: boolean; mission: string; tasks: string[]; evidence: string[]; files: string[] }
export const CASE001_ROLES: Case001Role[] = [
  {
    "n": "01",
    "name": "Lead Forensic Investigator",
    "folder": "01 - Lead Forensic Investigator",
    "drives": true,
    "mission": "Own the investigation end to end: assign the official case questions, review every role's findings, resolve conflicts, and sign off the final report. You are the quality gate - no finding ships without evidence behind it.",
    "tasks": [
      "Assign the official case questions (see the case page) across roles and keep the question-to-owner map current.",
      "Set the analysis ground rules with the Legal Advisor and Evidence Custodian (hashing, working copies, documentation standards).",
      "Run the review at the end of each stage: each role defends its findings against the evidence.",
      "Resolve conflicting interpretations between roles - the evidence decides, not seniority.",
      "Assemble and approve the final report and the visual summary diagram before release.",
      "Only after the case closes: compare findings against NIST's official answer key (link in lead-only-answer-key-and-hints.md) and record what the team missed and why."
    ],
    "evidence": [
      "PC image",
      "RM#1 USB",
      "RM#2 USB",
      "RM#3 CD-R",
      "Seed files"
    ],
    "files": [
      "README.md",
      "evidence.md",
      "lead-only-answer-key-and-hints.md"
    ]
  },
  {
    "n": "02",
    "name": "Coordinator & Operations Coordinator",
    "folder": "02 - Coordinator & Operations Coordinator",
    "drives": true,
    "mission": "Make the case run on rails: schedule, task board, meeting notes, and follow-ups, so the 13 roles always know what is due and when.",
    "tasks": [
      "Set up the case task board (one card per official case question, with owner and status).",
      "Run the case plan: kickoff, check-ins at the end of each stage, and the final 60-minute review meeting once the report is ready (self-paced, no fixed dates).",
      "Take minutes at every meeting: decisions, action items, owners, deadlines.",
      "Chase blockers daily - a role stuck on a tool or artefact is your problem to unblock.",
      "Keep the shared download/verification tracker (who has which image, hash verified or not)."
    ],
    "evidence": [
      "PC image",
      "RM#1 USB",
      "RM#2 USB",
      "RM#3 CD-R",
      "Seed files"
    ],
    "files": [
      "README.md",
      "evidence.md"
    ]
  },
  {
    "n": "03",
    "name": "Legal & Digital Evidence Advisor",
    "folder": "03 - Legal & Digital Evidence Advisor",
    "drives": true,
    "mission": "Keep the investigation defensible: define the evidence-handling rules, map the suspect's actions to the company policies he violated, and review every finding for admissibility.",
    "tasks": [
      "Draft the case evidence-handling policy: acquisition, verification (hash on receipt, hash before analysis), working copies only, documentation of every action.",
      "Map each finding to the company security policies in the scenario (5 policies listed in the case page) - which were violated, and what proves it.",
      "Write the authority and scope note: what an investigator may and may not do with this evidence.",
      "Review the chain-of-custody records kept by the Evidence Custodian and flag every gap.",
      "Review the final report's legal language: every claim must cite an artefact, a timestamp, and a method."
    ],
    "evidence": [
      "PC image",
      "RM#1 USB",
      "RM#2 USB",
      "RM#3 CD-R",
      "Seed files"
    ],
    "files": [
      "README.md",
      "evidence.md"
    ]
  },
  {
    "n": "04",
    "name": "Evidence Custodian & Chain-of-Custody Lead",
    "folder": "04 - Evidence Custodian & Chain-of-Custody Lead",
    "drives": true,
    "mission": "Guard the evidence: acquire, hash, log and store every image so the team can prove the evidence was never altered.",
    "tasks": [
      "Download every image from the official NIST source and record SHA-1 of each file against the published values (see your evidence manifest).",
      "Open a chain-of-custody record per item (PC, RM#1, RM#2, RM#3, seed files) and keep it current - use the template in this folder.",
      "Answer official case Question 1: report MD5 & SHA-1 of all images and confirm acquisition vs verification hashes match.",
      "Issue working copies to roles and log every issue and return.",
      "Maintain the evidence store layout and the read-only master copies."
    ],
    "evidence": [
      "PC image",
      "RM#1 USB",
      "RM#2 USB",
      "RM#3 CD-R",
      "Seed files"
    ],
    "files": [
      "README.md",
      "chain-of-custody-log-template.md",
      "evidence.md"
    ]
  },
  {
    "n": "05",
    "name": "Endpoint Forensics Analyst",
    "folder": "05 - Endpoint Forensics Analyst",
    "drives": true,
    "mission": "Own the Windows 7 PC image: this is where the case is won. System, user, application, browser, e-mail, deleted data, and anti-forensic traces on the endpoint are yours.",
    "tasks": [
      "OS and system: partition info, OS install details, timezone, computer name, user accounts, last logon, last shutdown (Questions 2-8).",
      "Applications: what the suspect installed after OS setup and all execution traces (Q10-11); system on/off and logon/logoff 09:00-18:00 (Q12).",
      "Browsers: which browsers, history paths, visited sites, search keywords, and Windows Explorer search terms (Q13-17).",
      "E-mail: which client, where the file lives, the account used, and every e-mail incl. deleted ones - examine the OST file (Q18-19).",
      "Removable media on the PC: external devices attached (Q20), file renaming traces on the Desktop 2015-03-23/24 (Q21), CD-R burning method/time and files copied/opened (Q30-33), resignation file timestamps and printing (Q34-35).",
      "Artefact mines: Thumbcache (Q36-37), Sticky Notes (Q38-39), Windows Search database incl. IE and e-mail traces and Desktop records (Q40-45), Recycle Bin (Q51).",
      "Anti-forensics on the PC on 2015-03-25 (Q52) and on RM#2 (Q53-55) and RM#3 (Q56-58) jointly with the Mobile Device Forensics Analyst."
    ],
    "evidence": [
      "PC image",
      "RM#2 USB",
      "RM#3 CD-R"
    ],
    "files": [
      "README.md",
      "evidence.md"
    ]
  },
  {
    "n": "06",
    "name": "Network Forensics Analyst",
    "folder": "06 - Network Forensics Analyst",
    "drives": false,
    "mission": "Supporting role - this case has no packet capture. Reconstruct the network side from the endpoint: interfaces, the company shared drive, and every network path the data took.",
    "tasks": [
      "Document the network interfaces and the DHCP-assigned IP address (Q9) and the shared network drive IP (Q22).",
      "Reconstruct every directory traversed and file opened on the company network drive (Q25-26).",
      "Support the e-mail investigation with the network perspective: what left the machine, where to (with the Endpoint Analyst's OST findings, Q18-19).",
      "Map the leakage channels the scenario describes (e-mail, cloud storage, USB/CD) to the artefacts other roles found - produce the 'leakage paths' summary for the final diagram.",
      "Write the supporting-role note: what network evidence would have existed (firewall, proxy, DLP logs) and how it would corroborate - this trains real-case thinking without inventing evidence."
    ],
    "evidence": [
      "PC image"
    ],
    "files": [
      "README.md",
      "evidence.md"
    ]
  },
  {
    "n": "07",
    "name": "Memory & Malware Analysis Analyst",
    "folder": "07 - Memory & Malware Analysis Analyst",
    "drives": false,
    "mission": "Supporting role - this case has no RAM dump. Reconstruct runtime behaviour from on-disk artefacts and screen everything recovered for malware.",
    "tasks": [
      "Identify the suspect's post-install applications and execution traces (Q10-11) with a runtime focus: prefetch, userassist, shimcache - what ran, when, how often.",
      "Identify the anti-forensic tools used on the PC, RM#2 and RM#3 (supporting Q52, Q54, Q58): name the tool, the artefacts that prove it, and what it did.",
      "Screen recovered/deleted files (from RM#2, Recycle Bin, VSC) for anything malicious or packed - state method and result, even if clean.",
      "Write the supporting-role note: what a memory image would have added (running processes, injected code, open handles, passwords) and where those traces leak onto disk."
    ],
    "evidence": [
      "PC image",
      "RM#2 USB"
    ],
    "files": [
      "README.md",
      "evidence.md"
    ]
  },
  {
    "n": "08",
    "name": "Threat Intelligence & OSINT Analyst",
    "folder": "08 - Threat Intelligence & OSINT Analyst",
    "drives": true,
    "mission": "Give the case context: profile the insider's tradecraft, research every tool and technique the team finds, and build the threat picture for the final report.",
    "tasks": [
      "Build the actor profile from the evidence: motivation, planning, concealment behaviour, anti-forensic awareness - cite artefacts, never guess.",
      "Research the seed files' provenance (Govdocs1 corpus - link in case page) and explain how they were used to mask the leak.",
      "For every tool or technique other roles identify (wiping, renaming, cloud sync, CD burning), produce a one-page technique card: what it is, how investigators detect it, counter-artefacts.",
      "Classify the leakage methodologies (Q60) into a clean taxonomy for the final report.",
      "OSINT discipline note: document what may and may not be looked up about real people/entities - this case's persons are fictional."
    ],
    "evidence": [
      "PC image"
    ],
    "files": [
      "README.md",
      "evidence.md"
    ]
  },
  {
    "n": "09",
    "name": "Timeline & Forensic Reporting Analyst",
    "folder": "09 - Timeline & Forensic Reporting Analyst",
    "drives": true,
    "mission": "Turn everyone's findings into the story: one master timeline, one visual summary, and the final report that a court or a manager can read.",
    "tasks": [
      "Build the master forensic timeline of the data leakage process (Q59): every event with timestamp, source artefact, and owning role - use the CSV template in this folder.",
      "Resolve timezone handling up front (Q4) so every role's timestamps align - document the rule you applied.",
      "Produce the visual summary diagram (Q61): actors, devices, channels, and the leak path, from evidence only.",
      "Assemble the final report from role submissions; enforce the template in this folder so every claim cites an artefact and a method.",
      "Run the final 60-minute review: walk the timeline, role by role, and record challenges and answers."
    ],
    "evidence": [
      "PC image",
      "RM#1 USB",
      "RM#2 USB",
      "RM#3 CD-R",
      "Seed files"
    ],
    "files": [
      "README.md",
      "evidence.md",
      "timeline-template.csv"
    ]
  },
  {
    "n": "10",
    "name": "Cloud Forensics Analyst",
    "folder": "10 - Cloud Forensics Analyst",
    "drives": false,
    "mission": "Supporting role - no cloud server access here. Recover the cloud story from local artefacts: Google Drive sync traces on the PC and inside Volume Shadow Copies.",
    "tasks": [
      "Find all cloud service traces on the PC: service names, log files, sync folders (Q27).",
      "Identify what was deleted from Google Drive - filename and modified timestamp from the transaction log (Q28) - and the sync account identity (Q29).",
      "Mine Volume Shadow Copies: where they live, when created (Q46), Google Drive traces inside VSC (Q47), differences between the live image and VSC (Q48).",
      "Recover deleted cloud_entry records from snapshot.db in the VSC using the DDL hint (Q49) - SQLite only, the text log was wiped.",
      "Explain why Outlook e-mail data is absent from the VSC (Q50), and write the supporting-role note: what provider-side cloud logs would add in a real case."
    ],
    "evidence": [
      "PC image"
    ],
    "files": [
      "README.md",
      "evidence.md"
    ]
  },
  {
    "n": "11",
    "name": "Multimedia Forensics Analyst",
    "folder": "11 - Multimedia Forensics Analyst",
    "drives": false,
    "mission": "Supporting role - images and optical media are your beat: thumbnail caches, picture metadata, and the CD-R's hidden content.",
    "tasks": [
      "Locate the Thumbcache files and identify confidential-file traces stored in them (the '256' entries) (Q36-37).",
      "Examine images recovered by other roles (RM#2, Recycle Bin, VSC): metadata, thumbnails, editing traces - report what each image proves.",
      "Support the CD-R investigation (with the Endpoint Analyst): recover hidden files from RM#3 (Q56) and determine original filenames before renaming (Q57).",
      "Produce the visual exhibits for the final report: thumbnail sheets and image exhibits, each with source artefact and hash.",
      "Write the supporting-role note: what photo/video/audio evidence would change in a multimedia-heavy case."
    ],
    "evidence": [
      "PC image",
      "RM#3 CD-R"
    ],
    "files": [
      "README.md",
      "evidence.md"
    ]
  },
  {
    "n": "12",
    "name": "AI Forensics & AI Security Analyst",
    "folder": "12 - AI Forensics & AI Security Analyst",
    "drives": false,
    "mission": "Supporting role - use AI to accelerate the team responsibly, and study how AI changes this kind of case. Every AI-assisted output must be verified against raw evidence by a human.",
    "tasks": [
      "Build AI-assisted triage for bulky artefacts (event logs, browser history, Windows Search DB): propose candidate answers, then verify each against the raw artefact before it enters any report.",
      "Draft the team's AI usage policy: what may be sent to an AI tool (public case data only), verification rules, and disclosure of AI assistance in reports.",
      "Automate the boring parts with scripts (e.g. parsing snapshot.db cloud_entry records, timeline CSV merges) - share them in this folder with usage notes.",
      "Write the AI-security annex for the final report: how AI could help or harm this exact investigation (data exfiltration risk, hallucinated findings, deepfake exhibits)."
    ],
    "evidence": [
      "PC image"
    ],
    "files": [
      "README.md",
      "evidence.md"
    ]
  },
  {
    "n": "13",
    "name": "Mobile Device Forensics Analyst",
    "folder": "13 - Mobile Device Forensics Analyst",
    "drives": false,
    "mission": "Supporting role - there is no phone in this case. Own the removable media instead: RM#1, RM#2 and RM#3 are small-device forensics - file systems, deleted data, anti-forensics.",
    "tasks": [
      "Examine RM#1 (the authorized USB, exFAT) and the seed files: what legitimate confidential files look like, so the team can recognize them elsewhere.",
      "Examine RM#2 (suspect USB, FAT32): directories traversed and files opened (Q23-24), recover deleted files (Q53), identify anti-forensic actions (Q54), and prove what was copied from the PC (Q55).",
      "Examine RM#3 (CD-R, UDF): recover hidden files (Q56), determine original filenames before renaming (Q57), identify anti-forensic actions (Q58).",
      "Document file-system behaviour per media: FAT32 vs exFAT vs UDF - timestamps, deletion artefacts, and what survives.",
      "Write the supporting-role note: how these same techniques transfer to phone acquisitions (file-system artefacts, deleted records, app databases)."
    ],
    "evidence": [
      "RM#1 USB",
      "RM#2 USB",
      "RM#3 CD-R",
      "Seed files"
    ],
    "files": [
      "README.md",
      "evidence.md"
    ]
  }
];
