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
      "usb-b.img  c980dc7d886ead7b16c75bf524728244be73befdfccfd5c81071fc0b5bbff65d",
      "cd-c.iso   57b324540cad3bbc27a39ec932228b20b1b482aebf7e24447d7a6342c3e894f2",
      "usb-d.img  5aa7895e3e53eb3f8260ce733d3d5bd4170c9718a32c6dd20cf1471db941ec6b",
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
      "214,114,87  165,228,151  165,108,54  22,119,19  217,84,157  68,148,210  53,153,91  225,229,165  88,76,103  220,55,42  127,11,161  181,169,177  91,198,225  241,195,97  64,82,86  101,39,175  102,30,55  34,81,25  209,49,95  129,143,224  128,191,3  139,219,162  88,114,226  227,97,225  128,200,218  125,100,4  243,17,130  92,46,15  102,138,236  68,190,134  56,177,1  97,56,192",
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
  },
  "logs/shell-history.txt": {
    "requires": "m1.2",
    "lines": [
      "BASH HISTORY — r.kapoor on fileserver, times UTC (simulated)",
      "",
      "2026-11-29 21:47:40  cd /srv/hr",
      "2026-11-29 21:48:02  tar czf /tmp/.c/notes-old.tgz /srv/hr/notes",
      "2026-11-29 21:49:15  tar czf /tmp/.c/pq4.tgz /srv/hr/payroll",
      "2026-11-29 21:50:31  ls -la /tmp/.c",
      "2026-11-29 21:51:03  rm /tmp/.c/notes-old.tgz",
      "2026-11-29 21:51:30  history -c",
      "",
      "the shell was told to forget. one archive survived the cleanup."
    ]
  },
  "logs/egress.log": {
    "requires": "m1.3",
    "lines": [
      "EGRESS LOG — outbound copies from fileserver, times UTC (simulated)",
      "",
      "2026-11-29 20:05:11  scp  svc-backup  weekly.7z   -> 10.0.0.5",
      "2026-11-29 21:52:08  scp  r.kapoor    pq4.tgz     -> 203.0.113.50",
      "2026-11-29 21:52:44  scp  r.kapoor    notes.txt   -> 10.0.0.14",
      "2026-11-30 03:30:19  scp  a.mehta     report.pdf  -> 198.51.100.9",
      "",
      "answer with the address that received the archive from the last stage."
    ]
  },
  "mobile/contacts.txt": {
    "requires": "m2.2",
    "lines": [
      "CONTACTS (simulated)",
      "+14155550177  Pizza Corner",
      "+14155550133  Priya (work)",
      "+14155550142  Marcus Vale",
      "+14155550188  Dentist Reception"
    ]
  },
  "mobile/calls.txt": {
    "requires": "m2.3",
    "lines": [
      "CALL LOG — handset, durations in seconds (simulated)",
      "ID  WHEN                 NUMBER         DIR       SECS",
      "1   2026-11-29 18:30:00  +14155550177   outgoing  41",
      "2   2026-11-29 19:55:12  +14155550142   incoming  94",
      "3   2026-11-29 21:10:30  +14155550133   outgoing  300",
      "4   2026-11-29 22:41:02  +14155550142   outgoing  212",
      "5   2026-11-30 01:12:44  +14155550142   incoming  66",
      "6   2026-11-30 02:00:00  +14155550188   missed    0",
      "",
      "add up every call with the number from the earlier clue."
    ]
  },
  "intake/courier-slips.txt": {
    "requires": "m3.2",
    "lines": [
      "COURIER SLIPS (simulated)",
      "",
      "2026-11-29 18:10Z  cd-c.iso   courier: SwiftRun   seal: SL-30044  signed: o.verma",
      "2026-11-30 02:15Z  cd-c.iso   courier: SwiftRun   seal: SL-40817  signed: t.nair  [no countersign]",
      "2026-11-30 07:01Z  usb-b.img  courier: in-house   seal: SL-40990  signed: o.verma",
      "",
      "the seal number of the transfer that broke the chain is the next clue."
    ]
  },
  "intake/seal-register.txt": {
    "requires": "m3.3",
    "lines": [
      "SEAL REGISTER (simulated)",
      "",
      "SL-30044  intact     checked 2026-11-29 19:40Z by o.verma",
      "SL-40817  BROKEN     found   2026-11-30 09:12Z by m.rao   replaced with SL-50219",
      "SL-40990  intact     checked 2026-11-30 07:44Z by o.verma",
      "",
      "the broken seal was replaced. which seal now closes the bag?"
    ]
  },
  "devices/lnk-records.txt": {
    "requires": "m4.2",
    "lines": [
      "SHORTCUT (LNK) RECORDS — opened files, times UTC (simulated)",
      "21:52Z  D:\\backup\\weekly.7z           opened by r.kapoor",
      "21:56Z  E:\\a\\roster-final.xlsx        opened by r.kapoor",
      "22:03Z  E:\\a\\wire-instructions.docx   opened by r.kapoor",
      "22:05Z  E:\\a\\payroll-q4.pdf           opened by r.kapoor",
      "22:06Z  E:\\a\\vendor-contracts.zip     opened by r.kapoor",
      "",
      "compare with copy-journal.txt: one opened document was never copied there."
    ]
  },
  "devices/checkout.csv": {
    "requires": "m4.3",
    "lines": [
      "serial,borrower,date,returned",
      "KINGSTON_9A2207BC,a.mehta,2026-08-14,no",
      "SANDISK_4C530119,i.bhatt,2026-11-26,no",
      "VERBATIM_55C0DE19,s.iyer,2026-10-05,yes"
    ]
  },
  "mail/locker-cam.txt": {
    "requires": "m5.2",
    "lines": [
      "LOCKER CAMERA — north gate locker 7, badge swipes, IST (simulated)",
      "2026-12-01 08:40  B-1004  door",
      "2026-12-01 09:14  B-3377  door",
      "2026-12-01 09:16  B-2291  locker-7 open",
      "2026-12-01 09:31  B-1004  door",
      "",
      "who opened locker 7 inside the pickup window (09:15 to 09:20)?"
    ]
  },
  "mail/badge-roster.csv": {
    "requires": "m5.3",
    "lines": [
      "badge,name,dept",
      "B-1004,a.mehta,IT",
      "B-2291,p.deshmukh,Facilities",
      "B-3377,s.iyer,Finance"
    ]
  },
  "net/tls-certs.txt": {
    "requires": "m6.2",
    "lines": [
      "TLS CERTIFICATES SEEN (simulated)",
      "IP              SELF-SIGNED  COMMON NAME",
      "203.0.113.9     no           mail.example.net",
      "203.0.113.88    yes          api-gw-sync.example",
      "203.0.113.99    no           cdn-sync-assets.example",
      "",
      "give the common name the beacon IP presented."
    ]
  },
  "net/passive-dns.txt": {
    "requires": "m6.3",
    "lines": [
      "PASSIVE DNS — everything that ever pointed at 203.0.113.88 (simulated)",
      "update-check.cdn-sync.example",
      "api-gw-sync.example",
      "api-gw-sync.example",
      "sync-node-7.example",
      "dl-cache-4.example",
      "dl-cache-4.example",
      "relay-eu.example",
      "",
      "how many distinct domains? repeats count once."
    ]
  },
  "registry/prefetch.txt": {
    "requires": "m7.2",
    "lines": [
      "PREFETCH — UPD32.EXE run times as FILETIME, shuffled (simulated)",
      "run: 134404637210000000",
      "run: 134404624400000000",
      "run: 134404631430000000",
      "tool: filetime <number>. when did it run FIRST? UTC, HH:MM:SS."
    ]
  },
  "registry/amcache.txt": {
    "requires": "m7.3",
    "lines": [
      "AMCACHE ENTRY (simulated)",
      "path: C:\\Users\\r.kapoor\\AppData\\Roaming\\Microsoft\\Crypto\\upd32.exe",
      "PE link time (unix epoch): 1793607240",
      "tool: epoch <number>. give the date, UTC, YYYY-MM-DD."
    ]
  },
  "memory/handles.txt": {
    "requires": "m8.2",
    "lines": [
      "HANDLES — PID 3880 (simulated)",
      "File   \\Windows\\System32\\en-US\\svchost.exe.mui   read",
      "File   \\Users\\Public\\cache.dat                     write",
      "File   \\Windows\\Fonts\\arial.ttf                    read",
      "Mutant Global\\fx-moon-lock                          -",
      "which file is open for write? file name only."
    ]
  },
  "memory/malfind.txt": {
    "requires": "m8.3",
    "lines": [
      "MALFIND — suspicious memory regions (simulated)",
      "PID 4100  start 0x00400000  size 0x2000    PAGE_READWRITE",
      "PID 3880  start 0x01a40000  size 0x40000   PAGE_EXECUTE_READWRITE",
      "PID 3012  start 0x02f10000  size 0x10000   PAGE_EXECUTE_READ",
      "how many bytes is the RWX region in PID 3880? decimal. tool: hex"
    ]
  },
  "cloud/iam-changes.txt": {
    "requires": "m9.2",
    "lines": [
      "IAM CHANGE EVENTS (simulated)",
      "{\"eventTime\":\"2026-11-20T10:02:00Z\",\"eventName\":\"CreateAccessKey\",\"userName\":\"svc-reports\",\"accessKeyId\":\"AKIAEXAMPLEHD42X\"}",
      "{\"eventTime\":\"2026-11-21T09:00:00Z\",\"eventName\":\"CreateAccessKey\",\"userName\":\"svc-backup\",\"accessKeyId\":\"AKIAEXAMPLE3KQ77\"}",
      "which IAM user owns the outside key?"
    ]
  },
  "cloud/policy-log.txt": {
    "requires": "m9.3",
    "lines": [
      "POLICY EVENTS (simulated)",
      "{\"eventTime\":\"2026-11-20T10:05:00Z\",\"eventName\":\"AttachUserPolicy\",\"userName\":\"svc-reports\",\"policyName\":\"PayrollReadAll\"}",
      "{\"eventTime\":\"2026-11-21T09:03:00Z\",\"eventName\":\"AttachUserPolicy\",\"userName\":\"svc-backup\",\"policyName\":\"BackupWrite\"}",
      "which policy was attached to the user from the earlier clue? name only."
    ]
  },
  "image/vault-ledger.txt": {
    "requires": "m10.2",
    "lines": [
      "LEDGER (simulated)",
      "vault-3-west   code: aGFyYm9y",
      "vault-9-east   code: bGFudGVybg==",
      "vault-2-north  code: b3JjaGFyZA==",
      "the payload names the vault. decode its code. tool: base64 -d"
    ]
  },
  "image/last-page.txt": {
    "requires": "m10.3",
    "lines": [
      "LAST PAGE (simulated)",
      "meeting city (shifted): xbpuv",
      "tool: rot13 <text>"
    ]
  }
};
export const HASHES: Record<string, Array<{ salt: string; hashes: string[] }>> = {
  "m1": [
    {
      "salt": "56ca8285327f2239",
      "hashes": [
        "e6ee18b730764294b481b4a4bf3ed33b4d4d64193af1d786f351175830f64a75"
      ]
    },
    {
      "salt": "3d4caab4c54c59e2",
      "hashes": [
        "bb30268361a7009707ca2e356c4cfdd39960f9e69a5b70c8624f3db0139e9b4f"
      ]
    },
    {
      "salt": "f58a1f5ae8dcc843",
      "hashes": [
        "5062640c6c72844442e7560eb08cfba10713f37d65e579e8303e09cc417dc839"
      ]
    },
    {
      "salt": "24b47861634f9a2d",
      "hashes": [
        "ee9f7f8613c8979b70fd0b1404b8c512e8bd3301f135368af0a1166dc55b8ade"
      ]
    }
  ],
  "m2": [
    {
      "salt": "803407865cbfcd11",
      "hashes": [
        "1857f64dbd2a3254ec1ed372f38e405143c2465d804f9804651c2e3806cfd90b",
        "3b4cf9f9fa4e32e06d44be447bd12126842c8e30a4fec648c2f69e19c4248bab",
        "befd2c93ccf94bb68d387e812f72df3e7493ab9ea6f4fb659f118164d1ed80e4"
      ]
    },
    {
      "salt": "6a57d8f06672d133",
      "hashes": [
        "5115d842706bbd9e13f3915a93c2c7871ac15aeabe0ae8f8c6906cd0002287a5"
      ]
    },
    {
      "salt": "9aeba4d433e0e8f1",
      "hashes": [
        "daa03191ce9f383b8aba4cfdd0b4f9fa33e1e8bd91b514c46d4fe9feb5c289e9"
      ]
    },
    {
      "salt": "b43e0bbbe5a2b864",
      "hashes": [
        "b9b81ed93bb1c4c2f8f97e18df222f8b85021d740bd5fe22ca552610df06940f"
      ]
    }
  ],
  "m3": [
    {
      "salt": "da2d5db7469ac013",
      "hashes": [
        "1517791eedc7e6d2e98e9e77c26b292ea14a5ff463e93b0699a02461c00e12d7"
      ]
    },
    {
      "salt": "9ec3062dfece1c8f",
      "hashes": [
        "26aa9cb7479e4d0e6637e2ecaad9a27a87e21ca0bbb9b2ac017196ef9ed5fd93"
      ]
    },
    {
      "salt": "4b5e82e5c4456a33",
      "hashes": [
        "967f1493607f07568739aac10a9a0b5553c2e6937e206014eb34c9eaa48d81ae"
      ]
    },
    {
      "salt": "10fb84d2a4774c40",
      "hashes": [
        "7b0064c2c5c17a5c3c3a50c66dbb3f551add7b3b8503c07c8effc857f7674eaf"
      ]
    }
  ],
  "m4": [
    {
      "salt": "ff0b6e1f6bace025",
      "hashes": [
        "02d7cf7e3678f58aca25f5576ad86d9a49666170e6d9b568da656661a5791716",
        "3bb0efaecf699972a5084ce7ba290ff904a4c4bfaaaef722f8b39c4e27161da5",
        "513ee1474f2915edef3f72910beb653886e7329664a0c76aaf50e37e956862e7"
      ]
    },
    {
      "salt": "57655c1bdbde6e02",
      "hashes": [
        "8fcde041b872c4e646c8deb1fff5ac3d0c1b39252b7a42f6a59d2668e1239117",
        "f2490c81829d7865bc349598f80a90679d132a1e18a7dfbf9ca0a06ffd1ed3aa",
        "2ff7d02d46dc973f4a39dd35b1c37160a24efb9ac297ae1ba682f8c334ea2a9f"
      ]
    },
    {
      "salt": "190d36dfc9f3c9bd",
      "hashes": [
        "61e3158834714f45537ddbe21ad2019d4e57639e631f0c9b119ee0bc16d077b9"
      ]
    },
    {
      "salt": "915ec3d7f43db5b5",
      "hashes": [
        "7c0fb3c4dd82f4327644ad4478b69972d9eb18c8b3c75c012e23797ac90fbf30"
      ]
    }
  ],
  "m5": [
    {
      "salt": "3b2946738664847d",
      "hashes": [
        "b4ba23c6d232f7548681627e564b5455ad02e11567a950912292151d1ce46f60"
      ]
    },
    {
      "salt": "5532f9b1a17f1f73",
      "hashes": [
        "acd9c21e857f7db6398d054acda52ae89108b3c1c6b4d4de6329ae2056ede8eb",
        "8ba86cbf6dbf315192c4d683f50cee7d8e50a70073dc42dc0444e4667a784702",
        "44efb9a86f06b30c81ffcaa7c263cd77dce3d8964c783bb107346cf04b6e9691"
      ]
    },
    {
      "salt": "460aa8ea945026be",
      "hashes": [
        "5e95c03ec2ed2976a3097765750b2ee10f0f2c9c0e1547cc67aa3c13b0d20b0c"
      ]
    },
    {
      "salt": "a27db62c320161b1",
      "hashes": [
        "f5c0f4881825f950b8aa30980711b5ce1a2c76b4719e1c1d90d5775296a54aae"
      ]
    }
  ],
  "m6": [
    {
      "salt": "09eefdd23c20639f",
      "hashes": [
        "2fac9be2c09c0ad12f7b2f2ae00b15cde02ffb656f7e89a734964fc9cb0f439d"
      ]
    },
    {
      "salt": "c1c41241e495f23f",
      "hashes": [
        "da92b2dbbc96ba6b4efc3859d041e268451d29e89ee4206baad09e0da5f8ebad"
      ]
    },
    {
      "salt": "129b6174080c523c",
      "hashes": [
        "82808ecaa48634a3fb6a0d69bdc73a757d3ffb701a1f6832e98615cc19c8f46d"
      ]
    },
    {
      "salt": "5ada2cfae4920ca9",
      "hashes": [
        "e85460c9a544b3769a98af1600c85c8b703eeeec7855115da2ee47437573fb98"
      ]
    }
  ],
  "m7": [
    {
      "salt": "799adc6bcd89d35b",
      "hashes": [
        "f020a30b5ca1f938730a54bdaa805ce3b3352533d2cc8161fdf1fc48dac302fb"
      ]
    },
    {
      "salt": "93eb405d310d5f7c",
      "hashes": [
        "950c8615d0cce7df0dbb50a3ab68aad01bc9bd8f8df200a122832fc6f5cf503d",
        "9ffa4a2107bf167640a7da4e3fc0f2b9defc82e4ffda5c13b889a895f27f9337"
      ]
    },
    {
      "salt": "4be1a3c841ca00ee",
      "hashes": [
        "80896186507a8f55c28da3e6887f75d940929d7fd610fb322c13e429bc127398",
        "3024186e6016d7821f6a0b5cdf71af0493b763b75c58b9a369b2aa393dc0ae51"
      ]
    },
    {
      "salt": "f55270cec3f34672",
      "hashes": [
        "638384491ed8e15e819c7df0b2b5fb7e50d53582562e4a526f0613ff30457940"
      ]
    }
  ],
  "m8": [
    {
      "salt": "123184495eadc395",
      "hashes": [
        "17687fa30a97663ff38ad7aeb39d1b4bb2fa624f5e4129ff1d00d0b2fcab2804"
      ]
    },
    {
      "salt": "dea8b7a9f66bc0bb",
      "hashes": [
        "e8629903f71cd063687c4100313a5db67b08d94c6e183fdb96cf36a49d62bf8b"
      ]
    },
    {
      "salt": "783e18fcd716d406",
      "hashes": [
        "f7d39808abf219fb0ab196c65045bd01fb17356fd39762902a759e824df09211"
      ]
    },
    {
      "salt": "7a112a90cbfb8f18",
      "hashes": [
        "e2dbd1564a87da89bab2ee60bc91ba101ef7852d489e7955bfe77dbc44a14f0c"
      ]
    }
  ],
  "m9": [
    {
      "salt": "92512fc3c8a5f094",
      "hashes": [
        "a6be3b1d1865b1eb4a31bc728a71bddfdd17aba5ec1dd20819230b4b91c9064b"
      ]
    },
    {
      "salt": "9f35e09f1418dd8c",
      "hashes": [
        "275a4531c668802068d7bd3cd9e27bf46b0c8a870b5820bd49a5b99db42e9fba"
      ]
    },
    {
      "salt": "dd1412cf1b31b93a",
      "hashes": [
        "09829756b4182ceb140cfeb61c5da0a9384d2af52689440e5fb5c16db1e4ace3"
      ]
    },
    {
      "salt": "553be5c0086dc507",
      "hashes": [
        "29624e4010adfe1112869587defaf9ab8984dfc2e2dd292cd368073d2785742a"
      ]
    }
  ],
  "m10": [
    {
      "salt": "31d6100673047e72",
      "hashes": [
        "46275601cd11c3f1e5a39e02cb9ea9efb0004ccb7cb1b3d6f4c204e664fdb6e5",
        "b8d24980d8b0b60bab670073ef16120da451f764da7d25aedc2e03923e45e869"
      ]
    },
    {
      "salt": "3ae550e7544c43a8",
      "hashes": [
        "bd50448844cd28af2d04c577feaa24d383eb642ab1c226c90029a7dcb2651f44"
      ]
    },
    {
      "salt": "601c3509d9d52068",
      "hashes": [
        "beb2119210dcf58882e553c18c2f251c60b78afaaad2929537551d66bb2c82ac"
      ]
    },
    {
      "salt": "f5943abe27c531bd",
      "hashes": [
        "6edde472c4ab442b136e493d82042c93111221f79fb5bfb85e5c6d5e3a76a0eb"
      ]
    }
  ],
  "ctf": [
    {
      "salt": "52b70d6158eb7e4a",
      "hashes": [
        "ff70dfd19896e56b2ca31bd4c2e15fcf54436f0963263a3fe514fff79151b68d"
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
    ],
    [
      "Open logs/shell-history.txt. Two archives were made. One was deleted.",
      "Answer is the file name only."
    ],
    [
      "Match the archive name in egress.log. Ignore internal 10.x destinations.",
      "Answer is an IP address."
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
    ],
    [
      "contacts.txt maps numbers to names. Use the number from stage 1.",
      "Answer is the saved name."
    ],
    [
      "Add the SECS of every call with that number, in and out.",
      "Missed calls count as zero."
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
    ],
    [
      "courier-slips.txt: find the transfer with no countersign. Read its seal.",
      "Answer looks like SL-12345."
    ],
    [
      "seal-register.txt: that seal is broken. Which seal replaced it?",
      "Answer looks like SL-12345."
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
    ],
    [
      "Compare lnk-records.txt with copy-journal.txt. Only E: matters.",
      "Answer is a file name."
    ],
    [
      "checkout.csv is keyed by serial. Use the serial from stage 1.",
      "Answer is the borrower id."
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
    ],
    [
      "Convert stage 2 to the minute: the pickup window opens then. Check the cam log.",
      "Answer looks like B-1234."
    ],
    [
      "badge-roster.csv maps badge ids to names.",
      "Answer is the name."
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
    ],
    [
      "tls-certs.txt: use the IP the infected host beaconed to (you found its domain earlier).",
      "Answer is a domain."
    ],
    [
      "Count unique lines in passive-dns.txt. A repeat is one domain.",
      "Answer is a number."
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
    ],
    [
      "Convert each FILETIME with the filetime tool. The smallest number is the first run.",
      "Answer HH:MM:SS UTC."
    ],
    [
      "epoch <number> gives the date. Use UTC.",
      "Answer YYYY-MM-DD."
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
    ],
    [
      "handles.txt: look at the access column.",
      "Answer is a file name only."
    ],
    [
      "malfind.txt: PID 3880, read the size. hex 40000 gives the decimal.",
      "Answer is a decimal number."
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
    ],
    [
      "iam-changes.txt: match the key id from stage 1.",
      "Answer is the user name."
    ],
    [
      "policy-log.txt: find the user from stage 3.",
      "Answer is the policy name."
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
    ],
    [
      "vault-ledger.txt: the payload from stage 2 names the vault. base64 -d its code.",
      "Answer is one word."
    ],
    [
      "last-page.txt: rot13 the shifted word.",
      "Answer is a city name."
    ]
  ],
  "ctf": [
    [
      "Join the ten stage-2 answers in order m1..m10 with a pipe. Hash that. Flag is FX{ first 12 hex }.",
      "Use the canonical forms you submitted."
    ]
  ]
};
