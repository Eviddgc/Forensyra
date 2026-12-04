// Case File 001 reference data for the unlocked page.
export const CASE001_QUESTIONS: string[] = [
  "What are the hash values (MD5 & SHA-1) of all images? Do the acquisition and verification hash values match?",
  "Identify the partition information of the PC image.",
  "Explain installed OS information in detail (OS name, install date, registered owner...).",
  "What is the timezone setting?",
  "What is the computer name?",
  "List all accounts in the OS except the system accounts (Administrator, Guest, systemprofile, LocalService, NetworkService): account name, login count, last logon date...",
  "Who was the last user to log on to the PC?",
  "When was the last recorded shutdown date/time?",
  "Explain the information of network interface(s) with an IP address assigned by DHCP.",
  "What applications were installed by the suspect after installing the OS?",
  "List application execution logs (executable path, execution time, execution count...).",
  "List all traces of system on/off and user logon/logoff (only 09:00-18:00 in the timezone from Q4).",
  "What web browsers were used?",
  "Identify directory/file paths related to web browser history.",
  "What websites was the suspect accessing? (timestamp, URL...)",
  "List all search keywords used in web browsers (timestamp, URL, keyword...).",
  "List all user keywords typed in the Windows Explorer search bar (timestamp, keyword).",
  "What application was used for e-mail communication? Where is the e-mail file located? What was the e-mail account used by the suspect?",
  "List all of the suspect's e-mails; if possible, identify deleted e-mails (timestamp, from, to, subject, body, attachment).",
  "List external storage devices attached to the PC.",
  "Identify all traces related to 'renaming' of files on the Windows Desktop (only 2015-03-23 to 2015-03-24).",
  "What is the IP address of the company's shared network drive?",
  "List all directories that were traversed in 'RM#2'.",
  "List all files that were opened in 'RM#2'.",
  "List all directories that were traversed in the company's network drive.",
  "List all files that were opened in the company's network drive.",
  "Find traces related to cloud services on the PC (service name, log files...).",
  "What files were deleted from Google Drive? Find the filename and modified timestamp.",
  "Identify account information for synchronizing Google Drive.",
  "What method (or software) was used for burning the CD-R?",
  "When did the suspect burn the CD-R? (It may be one or more times.)",
  "What files were copied from the PC to the CD-R?",
  "What files were opened from the CD-R?",
  "Identify all timestamps related to a resignation file on the Windows Desktop (a DOCX file in NTFS).",
  "How and when did the suspect print a resignation file?",
  "Where are the 'Thumbcache' files located?",
  "Identify traces related to confidential files stored in Thumbcache (include '256' only).",
  "Where are Sticky Note files located?",
  "Identify notes stored in the Sticky Note file.",
  "Was the 'Windows Search and Indexing' function enabled? How can you identify it?",
  "If enabled, what is the file path of the 'Windows Search' index database?",
  "What kinds of data were stored in the Windows Search database?",
  "Find traces of Internet Explorer usage stored in the Windows Search database (only 2015-03-22 to 2015-03-23).",
  "List the e-mail communication stored in the Windows Search database (only 2015-03-23 to 2015-03-24).",
  "List files and directories related to the Windows Desktop stored in the Windows Search database (\\Users\\informant\\Desktop\\).",
  "Where are Volume Shadow Copies stored? When were they created?",
  "Find traces related to the Google Drive service in Volume Shadow Copy.",
  "What are the differences between the current system image and its VSC?",
  "What files were deleted from Google Drive? Find deleted records of the cloud_entry table inside snapshot.db from the VSC (examine the SQLite database only; assume the text-based log file was wiped).",
  "Why can't we find Outlook's e-mail data in Volume Shadow Copy?",
  "Examine 'Recycle Bin' data on the PC.",
  "What anti-forensic actions were performed on the PC on the last day, 2015-03-25?",
  "Recover deleted files from USB drive 'RM#2'.",
  "What anti-forensic actions were performed on USB drive 'RM#2'?",
  "What files were copied from the PC to USB drive 'RM#2'?",
  "Recover hidden files from the CD-R 'RM#3'.",
  "How can you determine the proper original filenames prior to the renaming?",
  "What anti-forensic actions were performed on CD-R 'RM#3'?",
  "Create a detailed timeline of the data leakage process.",
  "List and explain the data leakage methodologies used by the suspect.",
  "Create a visual diagram summarizing the results."
];

export interface CaseDownload { file: string; size: string; sha1: string; url: string }
export const CASE001_DOWNLOADS: CaseDownload[] = [
  {
    "file": "PC - DD image (7z, part 1 of 3)",
    "size": "5.05 GB total (3 parts)",
    "sha1": "F07632FAA66A47088DEB07BDB45CC568E4BF650B",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.7z.001"
  },
  {
    "file": "PC - DD image (7z, part 2 of 3)",
    "size": "-",
    "sha1": "5DEE46ABF6FA833268E5AE199A13854CCF42689B",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.7z.002"
  },
  {
    "file": "PC - DD image (7z, part 3 of 3)",
    "size": "-",
    "sha1": "1687686F819092E05047F195F102D8FA0C38ED66",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.7z.003"
  },
  {
    "file": "PC - EnCase image E01 (part 1 of 4)",
    "size": "7.28 GB total (4 parts)",
    "sha1": "72432916933F5A309A8C456B40C9601D1F8D2A4F",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.E01"
  },
  {
    "file": "PC - EnCase image E02 (part 2 of 4)",
    "size": "-",
    "sha1": "0CAF4261ED8432A8B3BAA019B1B28FDF96F79130",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.E02"
  },
  {
    "file": "PC - EnCase image E03 (part 3 of 4)",
    "size": "-",
    "sha1": "BE836C891736C4C0C2253C6803399BF0F2A599BA",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.E03"
  },
  {
    "file": "PC - EnCase image E04 (part 4 of 4)",
    "size": "-",
    "sha1": "9159BFFD56097495F73FBBF967B75EB288B1E3DE",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.E04"
  },
  {
    "file": "RM#1 (authorized USB) - EnCase image",
    "size": "4 GB media, exFAT",
    "sha1": "FFD0F3CBA3DFE3291F786B845A06A8AA56C1CD8C",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%231/cfreds_2015_data_leakage_rm%231.E01"
  },
  {
    "file": "RM#2 (suspect USB) - DD image (7z)",
    "size": "219 MB compressed, 4 GB media, FAT32",
    "sha1": "DDFE97AA3D8D0B33CC6092123090A8154945F38E",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%232/cfreds_2015_data_leakage_rm%232.7z"
  },
  {
    "file": "RM#2 (suspect USB) - EnCase image",
    "size": "243 MB compressed, 4 GB media, FAT32",
    "sha1": "2228554CD6FDD3C85BB80E0A0CD7F21A2364DC99",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%232/cfreds_2015_data_leakage_rm%232.E01"
  },
  {
    "file": "RM#3 (CD-R) - RAW ISO + CUE (7z)",
    "size": "92.8 MB compressed, 700 MB media, UDF",
    "sha1": "13EEDDC40AD493022B22D7E0A6674DEF603F6247",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%233/cfreds_2015_data_leakage_rm%233_type1.7z"
  },
  {
    "file": "RM#3 (CD-R) - DD image (7z)",
    "size": "78.6 MB compressed, 700 MB media, UDF",
    "sha1": "AE26235F6FB5EDDFFB670DD060EF109EDA91EB8F",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%233/cfreds_2015_data_leakage_rm%233_type2.7z"
  },
  {
    "file": "RM#3 (CD-R) - EnCase image",
    "size": "90.2 MB compressed, 700 MB media, UDF",
    "sha1": "75C106FDB2FD2F8068190E951589FF1F9860257E",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%233/cfreds_2015_data_leakage_rm%233_type3.E01"
  },
  {
    "file": "Seed files (7z)",
    "size": "150 MB compressed",
    "sha1": "E79C8C245F990EA8E79D9A099B0AA7A1E78EC0DE",
    "url": "https://cfreds-archive.nist.gov/data_leakage_case/cfreds_2015_data_leakage_seed_files.7z"
  }
];
