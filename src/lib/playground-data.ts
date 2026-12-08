// SERVER-ONLY. Imported by src/app/api/playground/route.ts and nothing else.
// Evidence text, salted answer hashes and hints never reach the browser bundle.
// Generated data: answers exist here only as salted SHA-256 hashes.

export interface EvidenceFile { lines: string[]; requires?: string }
export const EVIDENCE: Record<string, EvidenceFile> = {
  "intake/seed-notes.txt": {
    "lines": [
      "SEED PHRASE REGISTER — case 001 training intake (simulated)",
      "",
      "2026-11-29 18:05Z  phrase v1: gl4ssharp",
      "2026-11-30 07:30Z  phrase v2: gl4ssharp-7",
      "",
      "The seed phrase fingerprints the true seized image (SHA-256).",
      "Which phrase governs is recorded in custody-log.txt, not here."
    ]
  },
  "intake/hashes.txt": {
    "lines": [
      "INTAKE SHEET — image digests, SHA-256 (simulated)",
      "",
      "usb-a.img  818263fe28e6c9ddb65663ae785c8bafa00e8ec62d6678a29c5b7ce701af9804",
      "usb-b.img  5a92ecf6d3a7dd39dfca0bc8056d281a7444d2931bdc74ed9bf33134b87bcbce",
      "cd-c.iso   57b324540cad3bbc27a39ec932228b20b1b482aebf7e24447d7a6342c3e894f2",
      "usb-d.img  44ef53240cda592458a970bf7c3e9537ba3c246c94fbdbd1c0218a36a3ef9bb3",
      "",
      "Only one digest fingerprints the seized evidence. Verify before you trust."
    ]
  },
  "intake/custody-log.txt": {
    "lines": [
      "CUSTODY LOG — all times UTC (simulated)",
      "",
      "2026-11-29 18:10Z  SIGN-OUT  o.verma   cd-c.iso    to: lab bench 2   [countersigned m.rao]",
      "2026-11-29 19:42Z  SIGN-IN   o.verma   cd-c.iso    from: lab bench 2 [countersigned m.rao]",
      "2026-11-30 02:15Z  SIGN-OUT  t.nair    cd-c.iso    to: courier       [NO COUNTERSIGN]",
      "2026-11-30 07:01Z  SIGN-OUT  o.verma   usb-b.img   to: lab bench 1   [countersigned m.rao]",
      "2026-11-30 07:28Z  AMENDMENT A-2: seed phrase v1 VOIDED (it leaked in the checkpoint ticket). v2 governs.",
      "2026-11-30 07:44Z  SIGN-IN   o.verma   usb-b.img   from: lab bench 1 [countersigned m.rao]",
      "2026-11-30 09:20Z  SIGN-IN   m.rao     cd-c.iso    from: courier     [received, not witnessed]"
    ]
  },
  "logs/tz-note.txt": {
    "lines": [
      "TIME NOTE (simulated)",
      "",
      "Office clock: IST (UTC+05:30).  Server logs: UTC.",
      "Quiet hours at the office: 23:00 to 05:00 IST.",
      "Service accounts are named svc-*; everything else is a person."
    ]
  },
  "logs/auth.log": {
    "lines": [
      "Nov 29 17:20:44 fileserver sshd[2101]: Accepted password for a.mehta from 10.0.0.14 port 52011",
      "Nov 29 17:55:02 fileserver sshd[2118]: Accepted publickey for svc-backup from 10.0.0.5 port 40112",
      "Nov 29 19:10:31 fileserver sshd[2203]: Failed password for admin from 185.220.14.9 port 39120",
      "Nov 29 19:10:49 fileserver sshd[2203]: Failed password for admin from 185.220.14.9 port 39144",
      "Nov 29 19:11:20 fileserver sshd[2209]: Failed password for root from 185.220.14.9 port 39188",
      "Nov 29 20:00:03 fileserver sshd[2250]: Accepted publickey for svc-backup from 10.0.0.5 port 40377",
      "Nov 29 21:41:30 fileserver sshd[4410]: Failed password for r.kapoor from 10.0.0.42 port 51102",
      "Nov 29 21:47:12 fileserver sshd[4417]: Accepted password for r.kapoor from 10.0.0.42 port 51122",
      "Nov 29 22:11:12 fileserver sshd[4417]: pam_unix(sshd:session): session closed for user r.kapoor",
      "Nov 29 23:40:05 fileserver sshd[4533]: Accepted password for s.iyer from 10.0.0.21 port 52204",
      "Nov 30 00:30:50 fileserver sshd[4533]: pam_unix(sshd:session): session closed for user s.iyer",
      "Nov 30 03:20:14 fileserver sshd[4701]: Accepted password for a.mehta from 10.0.0.14 port 52310",
      "Nov 30 05:20:41 fileserver sshd[4802]: Accepted password for r.kapoor from 10.0.0.42 port 51390",
      "Nov 30 08:31:09 fileserver sshd[4950]: Failed password for admin from 185.220.14.9 port 40012"
    ]
  },
  "devices/assets.csv": {
    "lines": [
      "serial,vendor,tag,status",
      "KINGSTON_9A2207BC,Kingston,IT-114,active",
      "KINGSTON_7F11D0A3,Kingston,IT-097,retired 2026-09-01",
      "VERBATIM_55C0DE19,Verbatim,IT-122,active"
    ]
  },
  "devices/mount-table.txt": {
    "lines": [
      "MOUNT TABLE — removable devices, all times UTC (simulated)",
      "",
      "2026-11-27 10:31Z  mount    KINGSTON_9A2207BC  drive D:  (authorised backup)",
      "2026-11-29 18:03Z  mount    PNY_00A1B2C3       drive G:  (visitor laptop, guest VLAN)",
      "2026-11-29 18:20Z  unmount  PNY_00A1B2C3       drive G:",
      "2026-11-29 21:50Z  mount    KINGSTON_9A2207BC  drive D:",
      "2026-11-29 21:52Z  mount    SANDISK_4C530119   drive E:",
      "2026-11-29 22:09Z  unmount  SANDISK_4C530119   drive E:",
      "2026-11-29 22:10Z  unmount  KINGSTON_9A2207BC  drive D:"
    ]
  },
  "devices/setupapi.log": {
    "lines": [
      "[Device Install Log — all times UTC] (simulated)",
      ">>> [Device Install - USBSTOR\\DISK&VEN_KINGSTON\\9A2207BC]  2026-08-14 08:02:11Z",
      ">>> [Device Install - USBSTOR\\DISK&VEN_SANDISK\\4C530119]   2026-11-26 14:12:40Z",
      ">>> [Device Install - USBSTOR\\DISK&VEN_PNY\\00A1B2C3]       2026-11-29 18:03:02Z",
      ">>> [Device Install - USBSTOR\\DISK&VEN_VERBATIM\\55C0DE19]  2026-10-05 09:30:44Z",
      "note: first install = the first time Windows ever saw the device."
    ]
  },
  "devices/copy-journal.txt": {
    "lines": [
      "COPY JOURNAL (simulated)",
      "",
      "21:50Z  copy  D:\\backup\\weekly.7z          KB=2048000   ok",
      "21:53Z  copy  E:\\a\\roster-final.xlsx       KB=184320    ok",
      "21:55Z  copy  E:\\a\\vendor-contracts.zip    KB=92160     ok",
      "21:58Z  copy  E:\\a\\board-minutes.pdf       KB=51200     ERROR 0x80070057 not copied",
      "22:01Z  copy  E:\\a\\payroll-q4.pdf          KB=20480     ok",
      "22:02Z  copy  F:\\mnt\\print-spool.tmp       KB=4096      ok",
      "unit: KB = 1024 bytes. 1 MB = 1024 KB."
    ]
  },
  "mail/message.eml": {
    "lines": [
      "Received: from mail-gw.example.net ([203.0.113.50]) by mx.local; Mon, 30 Nov 2026 03:33:40 +0530",
      "Received: from [10.0.0.42] (r-kapoor-ws) by mail-gw.example.net; Mon, 30 Nov 2026 03:33:12 +0530",
      "From: \"Facilities Desk\" <facilities@example.net>",
      "To: undisclosed-recipients",
      "Subject: notes",
      "Date: Sun, 29 Nov 2026 22:03:12 +0000",
      "X-Mailer: plainsend 2.1",
      "",
      "same place as before. the name is wrapped twice so the gateway",
      "does not flag it:",
      "",
      "  NmU2ZjcyNzQ2ODJkNjc2MTc0NjUyZDZjNmY2MzZiNjU3MjJkMzc=",
      "",
      "(simulated training excerpt — not real mail)"
    ]
  },
  "mail/footer.bin": {
    "requires": "m4.2",
    "lines": [
      "-- footer block, recovered after decode --",
      "pickup window opens (unix epoch, UTC): 1796096700",
      "bring nothing. leave nothing."
    ]
  },
  "image/carve-0x1f400.hex": {
    "lines": [
      "CARVE @ 0x1f400 — extension on disk: .jpg (simulated)",
      "00000000  25 50 44 46 2d 31 2e 37 0a 25 e2 e3 cf d3 0a 31  |%PDF-1.7.%.....1|",
      "00000010  20 30 20 6f 62 6a 0a 3c 3c 2f 54 79 70 65 2f 43  | 0 obj.<</Type/C|",
      "00000020  61 74 61 6c 6f 67 3e 3e 0a 70 61 79 72 6f 6c 6c  |atalog>>.payroll|",
      "00000030  20 65 78 63 65 72 70 74 3a 20 74 6f 74 61 6c 73  | excerpt: totals|",
      "00000040  20 77 69 74 68 68 65 6c 64                       | withheld|"
    ]
  },
  "image/journal.txt": {
    "lines": [
      "FS JOURNAL — unlink records (simulated)",
      "",
      "epoch=1795986627  unlink inode 4390  (cache tmp)",
      "epoch=1795990127  unlink inode 4412  (user file)",
      "epoch=1795990547  unlink inode 4419  (thumbnail)",
      "",
      "only inode 4412 held the data that matters; see slack.hex."
    ]
  },
  "image/slack.hex": {
    "requires": "m5.1",
    "lines": [
      "SLACK DIRECTORY RECORDS (simulated)",
      "",
      "INO 4390  name(utf-16le): 7e 00 74 00 6d 00 70 00 30 00 30 00 34 00 32 00",
      "INO 4412  name(utf-16le): 70 00 61 00 79 00 72 00 6f 00 6c 00 6c 00 2d 00 71 00 34 00 2e 00 70 00 64 00 66 00",
      "INO 4419  name(utf-16le): 74 00 68 00 75 00 6d 00 62 00 73 00 2e 00 64 00 62 00",
      "",
      "names are UTF-16LE: every other byte is 00. `hex -d` can read it."
    ]
  }
};
export const HASHES: Record<string, Array<{ salt: string; hashes: string[] }>> = {
  "m1": [
    {
      "salt": "4c431dd87e028184",
      "hashes": [
        "3aebf3e72c3018fc0efd6e59f0c13343131775b2638a3c275df8e85bcadc038c"
      ]
    },
    {
      "salt": "ee39307859649ef2",
      "hashes": [
        "8650a36699a9bc31c6381a4bc6e0d9c8a62c0d5f8407836f0658973575da73ee"
      ]
    },
    {
      "salt": "8c51210d7bb32d1d",
      "hashes": [
        "61085dcafbce2de2bce37652c4f4cfabab9badb3fd778b70995ed014006092e3"
      ]
    }
  ],
  "m2": [
    {
      "salt": "1679a296ec34d4c9",
      "hashes": [
        "5313c2c7b9e9eb6d8d6f64387ba373035cae9197964ddc1e4e29dcfeaa3ebea3"
      ]
    },
    {
      "salt": "1b73c4d59a3c683d",
      "hashes": [
        "05472eef0173af1c5f9f64e20f4e19cbda8e05abd1bb9d89a1c35e138c40848d"
      ]
    },
    {
      "salt": "984f527d1c5f0999",
      "hashes": [
        "85ed7b97205097547642338b1d519981223fc520494c50183d57f1cf8984fc82"
      ]
    }
  ],
  "m3": [
    {
      "salt": "1a0f6ac3684dbd49",
      "hashes": [
        "0ab76a461b5de00b65fc201e3bc7ebc89885e00c34a91f0ff3f989d7f445bc5d",
        "078e47bc364aad3a2aef20de63772a96b9802f136c26287a2d515f79632046e7",
        "118912e72b73d24a89c358a3a4a768457ca820e38a643b34543f715043dceda2"
      ]
    },
    {
      "salt": "913ccde8ee0e66ad",
      "hashes": [
        "a49a92116dded863fb86cdee709f8ea53e07fd5d952cd68cc0d68aa3957ab4f5",
        "d29f78c366089d319e546c89b365e32d77bac45091475ffc9610f6b36f15cfe5"
      ]
    },
    {
      "salt": "23b0fa71565792fc",
      "hashes": [
        "615d52df92ee1eff01284e32c39a3271eac02be823384bb42bdb84dadd1cb2e0",
        "0803a10838cf4d1884548801856424f807ac182f0ce145719fbdcaf097d828dd",
        "939e6e53bba03cf6fe68967bada238ea77cde776d54f94d979f3233f3bba0f31"
      ]
    }
  ],
  "m4": [
    {
      "salt": "45e08579c2cc30c3",
      "hashes": [
        "851f729de03501c488cae0f9c6ca52f2c41846fe221f9033fcb661b3b8c336ea"
      ]
    },
    {
      "salt": "13802194e706448c",
      "hashes": [
        "24110ba65df6d8b2911ae0a24df9fb68bd96306939a85baf3d18a945a37ad1ce"
      ]
    },
    {
      "salt": "f3a8211e4e5ae58c",
      "hashes": [
        "297e1dfcf9f17b59558896b2e1aef7251a1ce27d734d0c9951e45a3aa282ee0f",
        "ad4fb019fc0e993afbaaf8a2676cd7a7bc3a90273f37200ba33e80fc0161940c",
        "9e6ab9132906e996494886a218b4c7cf32b2c89f48882ad7e384c93b78ac619a"
      ]
    }
  ],
  "m5": [
    {
      "salt": "a0be4c8330bb2e12",
      "hashes": [
        "7de746d0da130cdecfabf8f9ebded6e31939d092192def0f4f4bff7527d01cfe"
      ]
    },
    {
      "salt": "9f1a3f0c4953bf0f",
      "hashes": [
        "59a23650f3867d9946347869a344ff43389cf732a5ee5d5a34cc23f4ff1e8bec"
      ]
    },
    {
      "salt": "c15e6c4cb4d9f1ce",
      "hashes": [
        "7094da9fa4af1f6277c94f758624d66758b4f3e098e215a4f86e51d3f4939f93",
        "eae5d30cdfc5e11b56cecccf92c270e11179bf449d9c641e92fa04a8e8654686"
      ]
    }
  ],
  "ctf": [
    {
      "salt": "1be6e9650a192503",
      "hashes": [
        "47abc1cc7ae745f8817254dd82d679eabcb6f2e2539b54baa15842c3a3f039f1"
      ]
    }
  ]
};
export const HINTS: Record<string, string[][]> = {
  "m1": [
    [
      "Hash both phrases from seed-notes.txt and compare each digest to hashes.txt.",
      "A phrase that was voided cannot fingerprint anything. Read the amendment."
    ],
    [
      "Look for the sign-out nobody witnessed.",
      "Chain of custody breaks where a countersign is missing."
    ],
    [
      "Use the hash command on: <your stage 1 answer>|<your stage 2 answer>. Submit the first 8 characters of the digest.",
      "Case does not matter, but the separator does."
    ]
  ],
  "m2": [
    [
      "The log is UTC. Convert to IST before judging quiet hours: epoch or add 5h30m.",
      "Service accounts and failed external attempts are not the answer."
    ],
    [
      "The pid sits in square brackets on the Accepted line.",
      "Not the Failed line before it. The Accepted one."
    ],
    [
      "Find the session closed line for the same pid. Subtract.",
      "Answer is whole minutes."
    ]
  ],
  "m3": [
    [
      "The session window from m2 is in UTC. Which mounts fall inside it?",
      "Cross-check each serial with assets.csv. Authorised devices in the window are noise."
    ],
    [
      "setupapi.log records the first install. Use that line, not the mount table.",
      "UTC, HH:MM."
    ],
    [
      "Only the rogue drive letter counts. Skip failed copies.",
      "Add KB, divide by 1024."
    ]
  ],
  "m4": [
    [
      "The bottom-most Received line is the earliest hop.",
      "The From name is cosmetic."
    ],
    [
      "Two layers. First base64, then hex. Try: base64 -d <text>, then hex -d <result>.",
      "Do both. A single decode leaves digits."
    ],
    [
      "Use epoch <number>, then convert UTC to IST.",
      "Format HH:MM, 24 hour."
    ]
  ],
  "m5": [
    [
      "magic <first bytes> names the real format. The extension lies.",
      "Read the first 4 bytes of the carve."
    ],
    [
      "Only inode 4412 matters. Decode that record with hex -d.",
      "Remove the 00 pairs and the rest is ASCII."
    ],
    [
      "epoch <number> for the inode 4412 unlink record. Give UTC HH:MM:SS.",
      "No date, just the time."
    ]
  ],
  "ctf": [
    [
      "Combine the five stage-3 answers: hash <a>|<b>|<c>|<d>|<e> in m1..m5 order. Flag is FX{ first 12 hex chars }.",
      "Use the canonical forms: 8 chars, minutes, MB, HH:MM, HH:MM:SS."
    ]
  ]
};
