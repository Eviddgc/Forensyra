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
      "usb-b.img  737287bb1383a4131136feaa83c5f4faa6dcba35dcc7c8584d8ff9346dcac312",
      "cd-c.iso   57b324540cad3bbc27a39ec932228b20b1b482aebf7e24447d7a6342c3e894f2",
      "usb-d.img  f9683f8d4674e76052fae4cb4c6470711f28090b9d8c5317f72bcce8d6da2b15",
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
      "same place and hour as before. wrapped twice so the gateway",
      "does not flag it:",
      "",
      "  NmU2ZjcyNzQ2ODJkNjc2MTc0NjUyZDZjNmY2MzZiNjU3MjJkMzcyMDQwMjAzMTM3MzkzNjMwMzkzNjM3MzAzMA==",
      "",
      "(simulated training excerpt — not real mail)"
    ]
  },
  "memory/pslist.txt": {
    "lines": [
      "PSLIST — memory image, workstation r-kapoor-ws (simulated)",
      "PID    PPID   NAME            START (UTC)",
      "4      0      System          2026-11-29T03:10:02Z",
      "540    4      smss.exe        2026-11-29T03:10:03Z",
      "612    540    services.exe    2026-11-29T03:10:09Z",
      "788    612    svchost.exe     2026-11-29T03:10:11Z",
      "904    612    svchost.exe     2026-11-29T03:10:12Z",
      "1012   612    svchost.exe     2026-11-29T03:10:13Z",
      "2088   540    winlogon.exe    2026-11-29T03:11:40Z",
      "2144   2088   explorer.exe    2026-11-29T03:11:44Z",
      "3012   2144   chrome.exe      2026-11-29T12:30:20Z",
      "3880   2144   svchost.exe     2026-11-29T21:48:30Z",
      "4012   3880   cmd.exe         2026-11-29T21:49:02Z",
      "4100   2144   notepad.exe     2026-11-29T21:55:10Z",
      "5120   612    svchost.exe     2026-11-29T21:47:05Z",
      "note: on a healthy Windows host, svchost.exe is started by services.exe."
    ]
  },
  "memory/netscan.txt": {
    "lines": [
      "NETSCAN (simulated)",
      "PROTO  LOCAL              FOREIGN              STATE        PID",
      "TCP    10.0.0.42:49790    198.51.100.23:80     TIME_WAIT    3880",
      "TCP    10.0.0.42:49812    198.51.100.77:4443   ESTABLISHED  3880",
      "TCP    10.0.0.42:50011    203.0.113.9:443      ESTABLISHED  3012",
      "TCP    10.0.0.42:50040    203.0.113.9:443      ESTABLISHED  3012",
      "TCP    10.0.0.42:445      10.0.0.5:51022       ESTABLISHED  904",
      "TCP    10.0.0.42:49999    192.0.2.14:8080      CLOSED       5120"
    ]
  },
  "memory/cmdline.txt": {
    "requires": "m8.1",
    "lines": [
      "CMDLINE (simulated)",
      "PID 3880  svchost.exe -k netsvcs -x emJiYWpyeXktMzc=",
      "PID 4012  cmd.exe /c whoami",
      "PID 5120  svchost.exe -k netsvcs -p",
      "the -x value is wrapped twice: base64 first, then a classic shift cipher."
    ]
  },
  "net/dns.txt": {
    "lines": [
      "DNS LOG — resolver, epoch seconds (simulated)",
      "EPOCH       CLIENT      QNAME                              ANSWER",
      "1795989000  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795989300  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795989600  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795989900  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795990200  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795990500  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795990800  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795991100  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795991400  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795991700  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795992000  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795992300  10.0.0.42   update-check.cdn-sync.example        203.0.113.88",
      "1795989040  10.0.0.5    pool.ntp.example                   192.0.2.123",
      "1795990064  10.0.0.5    pool.ntp.example                   192.0.2.123",
      "1795991088  10.0.0.5    pool.ntp.example                   192.0.2.123",
      "1795992112  10.0.0.5    pool.ntp.example                   192.0.2.123",
      "1795993136  10.0.0.5    pool.ntp.example                   192.0.2.123",
      "1795994160  10.0.0.5    pool.ntp.example                   192.0.2.123",
      "1795989077   10.0.0.21   cdn-sync-assets.example            203.0.113.99",
      "1795989910  10.0.0.21   cdn-sync-assets.example            203.0.113.99",
      "1795990203 10.0.0.42   wiki.example                       192.0.2.50"
    ]
  },
  "net/flows.txt": {
    "lines": [
      "FLOWS — outbound, epoch seconds (simulated)",
      "EPOCH       SRC         DST               PROTO  BYTES_OUT  BYTES_IN",
      "1795989005  10.0.0.42   203.0.113.88:443  tcp    4096       512",
      "1795989305  10.0.0.42   203.0.113.88:443  tcp    4096       480",
      "1795989330  10.0.0.21   203.0.113.88:443  tcp    900        300",
      "1795989400  10.0.0.42   203.0.113.99:443  tcp    8000       4000",
      "1795989605  10.0.0.42   203.0.113.88:443  tcp    4096       520",
      "1795989581  10.0.0.42   203.0.113.88:443  tcp    15728640   600",
      "1795989701  10.0.0.42   203.0.113.88:443  tcp    31457280   700",
      "1795990001  10.0.0.5    192.0.2.123:123   tcp    76         76"
    ]
  },
  "registry/run-keys.txt": {
    "lines": [
      "AUTORUNS EXPORT (simulated)",
      "HIVE  NAME               SIGNER               COMMAND",
      "HKCU  OneDrive           Microsoft (valid)    \"C:\\Program Files\\Microsoft OneDrive\\OneDrive.exe\" /background",
      "HKCU  Teams              Microsoft (valid)    \"C:\\Users\\r.kapoor\\AppData\\Local\\Microsoft\\Teams\\Update.exe\" --processStart Teams.exe",
      "HKCU  WinUpdateHelper    (unsigned)           \"C:\\Users\\r.kapoor\\AppData\\Roaming\\Microsoft\\Crypto\\upd32.exe\" -s",
      "HKCU  WinSvcCache       (unsigned)           \"C:\\Users\\r.kapoor\\AppData\\Local\\Temp\\svccache.exe\"",
      "HKLM  SecurityHealth     Microsoft (valid)    \"%windir%\\system32\\SecurityHealthSystray.exe\""
    ]
  },
  "registry/userassist.txt": {
    "lines": [
      "USERASSIST (values are ROT13 encoded, as Windows stores them) (simulated)",
      "P:\\Cebtenz Svyrf\\Zvpebfbsg Bssvpr\\ebbg\\Bssvpr16\\JVAJBEQ.RKR   count=31  focus=5400s",
      "P:\\Hfref\\e.xncbbe\\NccQngn\\Ebnzvat\\Zvpebfbsg\\Pelcgb\\hcq32.byq   count=2  focus=12s",
      "P:\\Hfref\\e.xncbbe\\NccQngn\\Ebnzvat\\Zvpebfbsg\\Pelcgb\\hcq32.rkr   count=7  focus=640s",
      "P:\\Jvaqbjf\\Flfgrz32\\abgrcnq.rkr   count=4  focus=90s",
      "P:\\Hfref\\e.xncbbe\\NccQngn\\Ybpny\\Grzc\\fippnpur.rkr   count=1  focus=3s",
      "decode with: rot13 <text>",
      "unsigned autoruns exist; the one that actually ran repeatedly is the one that matters."
    ]
  },
  "registry/key-meta.txt": {
    "requires": "m7.1",
    "lines": [
      "KEY METADATA (simulated)",
      "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
      "LastWrite (FILETIME, 100ns ticks since 1601-01-01 UTC): 134404624150000000",
      "tool: filetime <number>"
    ]
  },
  "mobile/messages.txt": {
    "lines": [
      "MESSAGES EXPORT — handset, local time +05:30 (simulated)",
      "ID  WHEN                 CONTACT         DELETED  BODY",
      "21  2026-11-29 18:02:11  +14155550177    1        pizza at 8? thin crust please",
      "22  2026-11-29 20:15:40  +14155550133    0        did you send the quarterly slides",
      "23  2026-11-29 21:50:05  +14155550142    1        pin dropped: 28.6139,77.2090 come alone",
      "24  2026-11-29 22:30:12  +14155550133    0        thanks, got them",
      "25  2026-11-30 00:05:09  +14155550177    0        ok see you there"
    ]
  },
  "mobile/photos-exif.txt": {
    "lines": [
      "EXIF DUMP (simulated)",
      "FILE          GPS                  DateTimeOriginal      OffsetTime",
      "IMG_5519.jpg  28.6193,77.2090      2026-11-29 19:40:02   +05:30",
      "IMG_5520.jpg  28.6139,77.2900      2026-11-29 20:11:48   +05:30",
      "IMG_5521.jpg  28.6139,77.2090      2026-11-30 03:12:40   +05:30",
      "IMG_5522.jpg  19.0760,72.8777      2026-11-30 09:30:15   +05:30",
      "note: EXIF time is the phone's local clock, not UTC."
    ]
  },
  "cloud/allowlist.txt": {
    "lines": [
      "ALLOWED SOURCE RANGES (simulated)",
      "10.0.0.0/8       office and VPN",
      "198.51.100.0/24  partner integration",
      "everything else is outside policy"
    ]
  },
  "cloud/audit.jsonl": {
    "lines": [
      "CLOUD AUDIT LOG, JSON lines (simulated)",
      "{\"eventTime\":\"2026-11-29T21:30:01Z\",\"eventName\":\"ListBuckets\",\"accessKeyId\":\"AKIAEXAMPLE3KQ77\",\"sourceIPAddress\":\"10.0.0.5\"}",
      "{\"eventTime\":\"2026-11-29T21:31:10Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLE3KQ77\",\"sourceIPAddress\":\"10.0.0.5\",\"bucket\":\"fx-public-site\",\"key\":\"index.html\"}",
      "{\"eventTime\":\"2026-11-29T21:52:00Z\",\"eventName\":\"ListBuckets\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\"}",
      "{\"eventTime\":\"2026-11-29T21:52:30Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-public-site\",\"key\":\"logo.png\"}",
      "{\"eventTime\":\"2026-11-29T21:52:41Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-public-site\",\"key\":\"about.html\"}",
      "{\"eventTime\":\"2026-11-29T21:53:10Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-payroll-archive\",\"key\":\"2026/roster.xlsx\"}",
      "{\"eventTime\":\"2026-11-29T21:53:20Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-payroll-archive\",\"key\":\"2026/q3.pdf\"}",
      "{\"eventTime\":\"2026-11-29T21:53:44Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-payroll-archive\",\"key\":\"2026/q4.pdf\",\"errorCode\":\"AccessDenied\"}",
      "{\"eventTime\":\"2026-11-29T21:53:55Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-payroll-archive\",\"key\":\"2026/roster.xlsx\"}",
      "{\"eventTime\":\"2026-11-29T21:54:02Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-payroll-archive\",\"key\":\"2026/bonus.csv\"}",
      "{\"eventTime\":\"2026-11-29T21:54:31Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-payroll-archive\",\"key\":\"2025/roster.xlsx\"}",
      "{\"eventTime\":\"2026-11-29T21:55:00Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-payroll-archive\",\"key\":\"2025/q4.pdf\"}",
      "{\"eventTime\":\"2026-11-29T21:55:19Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-payroll-archive\",\"key\":\"2024/summary.pdf\"}",
      "{\"eventTime\":\"2026-11-29T21:55:50Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\",\"sourceIPAddress\":\"192.0.2.66\",\"bucket\":\"fx-payroll-archive\",\"key\":\"legal/hold.pdf\",\"errorCode\":\"AccessDenied\"}",
      "{\"eventTime\":\"2026-11-29T22:10:00Z\",\"eventName\":\"GetObject\",\"accessKeyId\":\"AKIAEXAMPLE9ZV10\",\"sourceIPAddress\":\"198.51.100.5\",\"bucket\":\"fx-public-site\",\"key\":\"index.html\"}"
    ]
  },
  "image/pixels.txt": {
    "lines": [
      "PIXEL DUMP — first 32 pixels of row 0, R,G,B per pixel (simulated)",
      "146,37,50  81,93,139  145,231,86  188,175,1  247,116,215  252,173,22  231,231,168  195,208,187  202,175,40  30,3,172  169,131,126  197,1,59  185,66,177  65,216,87  166,163,48  171,232,23  136,186,137  90,221,82  95,112,40  81,184,126  160,0,33  31,237,188  118,60,200  257,18,34  196,19,190  227,65,0  233,86,42  52,194,26  70,240,24  164,90,25  196,179,109  39,67,222",
      "a colleague noted: the carrier is the red channel's lowest bit."
    ]
  },
  "image/meta.txt": {
    "lines": [
      "IMAGE COMMENT (simulated)",
      "comment: key=42   (note from the sender, unverified)"
    ]
  },
  "image/payload.hex": {
    "requires": "m10.1",
    "lines": [
      "PAYLOAD (simulated)",
      "2c 3b 2f 36 2e 77 63 77 3f 3b 29 2e",
      "single-byte xor. tool: xor <key hex> <hex bytes>"
    ]
  }
};
export const HASHES: Record<string, Array<{ salt: string; hashes: string[] }>> = {
  "m1": [
    {
      "salt": "45034396a10d41ee",
      "hashes": [
        "69064e69749e86d801eb869a8023f77a25a30c97c330582502aafa97a98ae4a8"
      ]
    },
    {
      "salt": "771067536c6f352b",
      "hashes": [
        "6b14e13d1f1b5729cdd768c0521e8ed91f6252113ffa58216ec6827d45e35554"
      ]
    }
  ],
  "m2": [
    {
      "salt": "096a2c30ff60a9c9",
      "hashes": [
        "757f448c7d5425bebb39043eb6402ebf5b2ed0b33750159f7bdb20cfd81f7a3a",
        "31d3f7c0fb63e7968f4b7375d85ba44710acde012ca302eda31015f3ec794ca7",
        "8c2f7a63a3179d93a1de70835d7f82c3344eff5fc18aa95f88d15cf10cef3790"
      ]
    },
    {
      "salt": "c12f1425f2b5953e",
      "hashes": [
        "210183ec1a4e042a74fbb8fda30982bb7b0b253e2bcda2bf2f808f513df26f50"
      ]
    }
  ],
  "m3": [
    {
      "salt": "18bbbc9f7fdc0ce2",
      "hashes": [
        "6796a7cd1f9501ba3bf56c4d976bf034a7c4f3f4f285a92520d68bffe1cfde5c"
      ]
    },
    {
      "salt": "7b1707dbcefa13ec",
      "hashes": [
        "4535e687b61e36ffbe5c4a8b34bcd14cb95f86e2a18a68c9929ed151ad2b4ef6"
      ]
    }
  ],
  "m4": [
    {
      "salt": "8e5713d7dce87d2c",
      "hashes": [
        "5bf560498d42534c7632e6966698a068bcacb7b13332927f7ed4871711846e27",
        "e34d0b38bc0e52b9f397f17e36eb27b337ecb8bfeee5e099c718039fc295d3e3",
        "e5f0a4078595d654648d234041411faf2ad88166d3095efb1e09f99e7ea655fc"
      ]
    },
    {
      "salt": "0f6bd7e4440ea937",
      "hashes": [
        "ec9800e89f37d3bfe3c6b866a2685b0ab37f7d36a0c9ac1a6a43d1cb85fed1b1",
        "34fad2b8b81766520c2f2b1833d1b48dc6b448de291f5523c4a8956fa8635c83",
        "fa05c6c8cf0144d17d017b100a30fc1700674e2aee029f9f1d48fe421d906a59"
      ]
    }
  ],
  "m5": [
    {
      "salt": "03266aef01945d21",
      "hashes": [
        "b3216656014d106b43159eeb42097885778e383d041d6c6cb77713cffa24d120"
      ]
    },
    {
      "salt": "8b76832780f272fd",
      "hashes": [
        "6416cf7612b4e59f5bccbec10aad5178cc8a6011dfb5885da84e084a84a909af",
        "0110f59ab172ef8bf39556bc09a3201e5666a4263e2686134fdd5aee8b0026cd",
        "ef26d7e5ad9bc075a6c2252721867d4cb5cfd5a44e2a84b03a6e0529a83e56c6"
      ]
    }
  ],
  "m6": [
    {
      "salt": "eab7a782e14c5def",
      "hashes": [
        "aa1dd107433b52e6c03d5cc1e8a2ca5c8a0847ca44cebf80737fb668b48a3f7a"
      ]
    },
    {
      "salt": "0e37fd1eedd1b581",
      "hashes": [
        "b18f19e12b18387dcebaacad51a979e972577b99028811e0b4e66697dcb39aa5"
      ]
    }
  ],
  "m7": [
    {
      "salt": "ed712c49edfff710",
      "hashes": [
        "97a1eb6f63b0b5b8354c0215da95fd65d4d5009110e852de0467c53341505839"
      ]
    },
    {
      "salt": "3fd7ef8d02a62815",
      "hashes": [
        "618a0a02acba69a29c5c3391f80304deb2124c00928cba0225f0e93b4fb42ab6",
        "e1762027f1a36f7389b5ae7a2edb5c9b613ec7d8679ffd0a402cdb76cb14ec48"
      ]
    }
  ],
  "m8": [
    {
      "salt": "6fec2365ca508cac",
      "hashes": [
        "2fc61ba617a469b2c5d903d5d0930c20cddb0b7ecb705b98629aeae2b7dfa246"
      ]
    },
    {
      "salt": "a057b000a629657d",
      "hashes": [
        "32d01e0eb24d98a00e89b418b83a750663c12a6d83ada28a5727ab40251da8e4"
      ]
    }
  ],
  "m9": [
    {
      "salt": "487237c967791df8",
      "hashes": [
        "5b3486e29ffd16cf20ac9b1698bd6af4f1632f7b6b92f15d901fffb6a98ba6d0"
      ]
    },
    {
      "salt": "1fc24a0cb1d0fefb",
      "hashes": [
        "fc2e136775ee1344855fa7ba5bc917a6a23f8cd04ef993fa002fd7ea6e9fa9e7"
      ]
    }
  ],
  "m10": [
    {
      "salt": "f5f8fb669f216682",
      "hashes": [
        "d966077725b9fd1da945fc884e8e4cd7022d05465a4c72a304e95aeb53b9c574",
        "e9fcdbbaa694bb09bf232c34ab864ef693eca98fe23a53d5bb913b16e6bf2c07"
      ]
    },
    {
      "salt": "e4c0c2915d341010",
      "hashes": [
        "dd44c72c3d07eebf30784b8476f52340e5d829211e1fdeba7c948ad40a550a3e"
      ]
    }
  ],
  "ctf": [
    {
      "salt": "548b6fd79cafdb4b",
      "hashes": [
        "a2229f981722bc0cfae97ee415277adf63eaf643c35e2e3fba4b5bdde89e4e23"
      ]
    }
  ]
};
export const HINTS: Record<string, string[][]> = {
  "m1": [
    [
      "The log is UTC. Convert to IST before judging quiet hours.",
      "Service accounts and failed external attempts are not the answer."
    ],
    [
      "Find the session closed line for the same pid as the accepted login. Subtract the times.",
      "Answer is whole minutes."
    ]
  ],
  "m2": [
    [
      "Filter by DELETED=1 and by what the body contains.",
      "A deleted pizza order is not the clue."
    ],
    [
      "Match the coordinates exactly, every digit. Near misses are decoys.",
      "Answer is the file name."
    ]
  ],
  "m3": [
    [
      "Hash both phrases from seed-notes.txt and compare each digest to hashes.txt.",
      "A voided phrase cannot fingerprint anything. Read the amendment."
    ],
    [
      "Find the sign-out nobody countersigned. Then hash <image label>|<that person>.",
      "Submit the first 8 characters of the digest."
    ]
  ],
  "m4": [
    [
      "Use the m1 session window in UTC. Which mounts fall inside it?",
      "Authorised devices in the window are noise. Cross-check assets.csv."
    ],
    [
      "Only the rogue drive letter counts. Skip failed copies.",
      "Add KB, divide by 1024."
    ]
  ],
  "m5": [
    [
      "The bottom-most Received line is the earliest hop.",
      "The From name is cosmetic."
    ],
    [
      "Two layers: base64 -d, then hex -d. The result ends in a number.",
      "epoch <number>, then convert UTC to IST. HH:MM."
    ]
  ],
  "m6": [
    [
      "Look for a domain queried at a steady interval. epoch deltas help.",
      "NTP also beats on a schedule. It is not the update-style domain."
    ],
    [
      "Sum BYTES_OUT from 10.0.0.42 to the beacon IP only.",
      "Other hosts and other IPs are noise."
    ]
  ],
  "m7": [
    [
      "Real software is signed. Then check which unsigned entry the rot13-encoded UserAssist shows running repeatedly.",
      "Answer is the value name."
    ],
    [
      "filetime <number> converts ticks to a date. Give UTC HH:MM:SS.",
      "key-meta.txt is sealed until stage 1."
    ]
  ],
  "m8": [
    [
      "Find the svchost.exe whose parent is not services.exe. Then read its ESTABLISHED line in netscan.",
      "Answer format: ip:port."
    ],
    [
      "Two decodes on the -x value: base64 -d first, then rot13.",
      "cmdline.txt is sealed until the previous mission is done."
    ]
  ],
  "m9": [
    [
      "Compare source IPs with allowlist.txt. Partner ranges are allowed.",
      "Answer is the access key id."
    ],
    [
      "Count distinct objects, not events. AccessDenied events carry an errorCode.",
      "Only the payroll bucket matters."
    ]
  ],
  "m10": [
    [
      "lsb -c 1 <all the numbers> pulls the red channel's lowest bits. Then bin -d <bits>.",
      "The message names the key."
    ],
    [
      "xor <key hex> <hex bytes> decodes the payload.",
      "Ignore the unverified comment in meta.txt."
    ]
  ],
  "ctf": [
    [
      "Join the ten stage-2 answers in order m1..m10 with a pipe. Hash that. Flag is FX{ first 12 hex }.",
      "Use the canonical forms you submitted."
    ]
  ]
};
