/** Evidence files from the official NIST CFReDS Data Leakage Case, with the hashes and links published in the case repository. */
export interface EvFile { name: string; size: string; sha: string; url: string; item: "pc" | "rm1" | "rm2" | "rm3" | "seed" }
export const CASE001_EVFILES: EvFile[] = [
 {
  "name": "PC - DD image (7z, part 1 of 3)",
  "size": "5.05 GB total (3 parts)",
  "sha": "F07632FAA66A47088DEB07BDB45CC568E4BF650B",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.7z.001",
  "item": "pc"
 },
 {
  "name": "PC - DD image (7z, part 2 of 3)",
  "size": "-",
  "sha": "5DEE46ABF6FA833268E5AE199A13854CCF42689B",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.7z.002",
  "item": "pc"
 },
 {
  "name": "PC - DD image (7z, part 3 of 3)",
  "size": "-",
  "sha": "1687686F819092E05047F195F102D8FA0C38ED66",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.7z.003",
  "item": "pc"
 },
 {
  "name": "PC - EnCase image E01 (part 1 of 4)",
  "size": "7.28 GB total (4 parts)",
  "sha": "72432916933F5A309A8C456B40C9601D1F8D2A4F",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.E01",
  "item": "pc"
 },
 {
  "name": "PC - EnCase image E02 (part 2 of 4)",
  "size": "-",
  "sha": "0CAF4261ED8432A8B3BAA019B1B28FDF96F79130",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.E02",
  "item": "pc"
 },
 {
  "name": "PC - EnCase image E03 (part 3 of 4)",
  "size": "-",
  "sha": "BE836C891736C4C0C2253C6803399BF0F2A599BA",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.E03",
  "item": "pc"
 },
 {
  "name": "PC - EnCase image E04 (part 4 of 4)",
  "size": "-",
  "sha": "9159BFFD56097495F73FBBF967B75EB288B1E3DE",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/pc/cfreds_2015_data_leakage_pc.E04",
  "item": "pc"
 },
 {
  "name": "RM#1 (authorized USB) - EnCase image",
  "size": "4 GB media, exFAT",
  "sha": "FFD0F3CBA3DFE3291F786B845A06A8AA56C1CD8C",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%231/cfreds_2015_data_leakage_rm%231.E01",
  "item": "rm1"
 },
 {
  "name": "RM#2 (suspect USB) - DD image (7z)",
  "size": "219 MB compressed, 4 GB media, FAT32",
  "sha": "DDFE97AA3D8D0B33CC6092123090A8154945F38E",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%232/cfreds_2015_data_leakage_rm%232.7z",
  "item": "rm2"
 },
 {
  "name": "RM#2 (suspect USB) - EnCase image",
  "size": "243 MB compressed, 4 GB media, FAT32",
  "sha": "2228554CD6FDD3C85BB80E0A0CD7F21A2364DC99",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%232/cfreds_2015_data_leakage_rm%232.E01",
  "item": "rm2"
 },
 {
  "name": "RM#3 (CD-R) - RAW ISO + CUE (7z)",
  "size": "92.8 MB compressed, 700 MB media, UDF",
  "sha": "13EEDDC40AD493022B22D7E0A6674DEF603F6247",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%233/cfreds_2015_data_leakage_rm%233_type1.7z",
  "item": "rm3"
 },
 {
  "name": "RM#3 (CD-R) - DD image (7z)",
  "size": "78.6 MB compressed, 700 MB media, UDF",
  "sha": "AE26235F6FB5EDDFFB670DD060EF109EDA91EB8F",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%233/cfreds_2015_data_leakage_rm%233_type2.7z",
  "item": "rm3"
 },
 {
  "name": "RM#3 (CD-R) - EnCase image",
  "size": "90.2 MB compressed, 700 MB media, UDF",
  "sha": "75C106FDB2FD2F8068190E951589FF1F9860257E",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/images/rm%233/cfreds_2015_data_leakage_rm%233_type3.E01",
  "item": "rm3"
 },
 {
  "name": "Seed files (7z)",
  "size": "150 MB compressed",
  "sha": "E79C8C245F990EA8E79D9A099B0AA7A1E78EC0DE",
  "url": "https://cfreds-archive.nist.gov/data_leakage_case/cfreds_2015_data_leakage_seed_files.7z",
  "item": "seed"
 }
];

export const CASE001_EVITEMS: Record<string, { label: string; detail: string }> = {
  pc: { label: "Personal computer (PC)", detail: "Windows 7 Ultimate SP1 virtual machine, NTFS, 20 GB HDD, 2 GB RAM. Acquired with FTK Imager / EnCase." },
  rm1: { label: "Removable media 1 (RM#1)", detail: "USB stick, 4 GB, exFAT. The company's authorized confidential-file USB." },
  rm2: { label: "Removable media 2 (RM#2)", detail: "USB stick, 4 GB, FAT32. The suspect's media, seized at the checkpoint." },
  rm3: { label: "Removable media 3 (RM#3)", detail: "CD-R, 700 MB, UDF. The suspect's media, seized at the checkpoint." },
  seed: { label: "Seed files", detail: "The confidential files stored on RM#1 and the company network drive (base files from the Govdocs1 corpus)." },
};

export type EvNeed = { item: "pc" | "rm1" | "rm2" | "rm3" | "seed"; why: string };
export interface EvRole { mode: "download" | "reference"; intro?: string; needs: EvNeed[] }

const ALL = (why: Record<string, string>): EvNeed[] => (["pc", "rm1", "rm2", "rm3", "seed"] as const).map((item) => ({ item, why: why[item] }));

export const CASE001_EVROLES: Record<string, EvRole> = {
  "01": { mode: "download", intro: "You review every role's findings, so you need access to the whole evidence set to spot-check any claim against its source.", needs: ALL({
    pc: "Check endpoint, cloud, network and timeline claims against the source image.",
    rm1: "Know what the authorized USB holds, so leaked files can be told apart from legitimate ones.",
    rm2: "Check claims about the suspect's USB, deleted files and anti-forensic actions.",
    rm3: "Check claims about the CD-R: hidden files, original filenames and burning traces.",
    seed: "Reference for the confidential files the case is about." }) },
  "02": { mode: "reference", intro: "You do not analyse evidence. You keep the shared download and verification tracker (who has which image, hash verified or not), so this is your tracking list. Files come from the Evidence Custodian.", needs: ALL({
    pc: "Tracker row: who holds the PC image and whether its hash is verified.",
    rm1: "Tracker row for the authorized USB image.",
    rm2: "Tracker row for the suspect USB image.",
    rm3: "Tracker row for the CD-R image.",
    seed: "Tracker row for the seed files." }) },
  "03": { mode: "reference", intro: "You review the evidence-handling and chain-of-custody records and do not analyse images. These hashes are what you check the records against. Files come from the Evidence Custodian.", needs: ALL({
    pc: "Check the custody record and hash-on-receipt entries for the PC image.",
    rm1: "Check the custody record for the authorized USB image.",
    rm2: "Check the custody record for the suspect USB image.",
    rm3: "Check the custody record for the CD-R image.",
    seed: "Check the custody record for the seed files." }) },
  "04": { mode: "download", intro: "You hold the masters. Download every item from NIST, verify each SHA-1 against the published value, and answer Question 1 (MD5 and SHA-1 of all images).", needs: ALL({
    pc: "Download, verify and keep as a read-only master. Issue working copies to roles.",
    rm1: "Download, verify and keep as a read-only master.",
    rm2: "Download, verify and keep as a read-only master.",
    rm3: "Download, verify and keep as a read-only master.",
    seed: "Download, verify and keep as a read-only master. Mobile analyst and Custodian use the seed hash list." }) },
  "05": { mode: "download", needs: [
    { item: "pc", why: "The Windows 7 PC is where the case is won: system, user, application, browser, e-mail, deleted data and anti-forensic traces (tasks 1 to 7)." },
    { item: "rm2", why: "Removable media on the PC, and anti-forensics on the suspect USB, jointly with the Mobile analyst (Q53 to Q55)." },
    { item: "rm3", why: "CD-R burning method and time, files copied and opened, and anti-forensics on the CD-R (Q30 to Q33, Q56 to Q58)." } ] },
  "06": { mode: "download", intro: "No network capture exists in this case. Your evidence is the PC image, where the network traces live.", needs: [
    { item: "pc", why: "Network interfaces and DHCP address (Q9), the shared drive IP (Q22), folders and files opened on the network drive (Q25 to Q26), and e-mail leaving the machine (Q18 to Q19)." } ] },
  "07": { mode: "download", intro: "No RAM dump exists in this case. You work from execution traces on disk.", needs: [
    { item: "pc", why: "Prefetch, userassist and shimcache show what ran and when (Q10 to Q11). Anti-forensic tools on the PC (Q52)." },
    { item: "rm2", why: "Anti-forensic tools and deleted files on the suspect USB, screened for anything malicious (Q54)." },
    { item: "rm3", why: "Anti-forensic tools on the CD-R (Q58)." } ] },
  "08": { mode: "download", needs: [
    { item: "pc", why: "The source for the actor profile (motivation, planning, concealment) and for the technique cards and leakage taxonomy (Q60). Seed file provenance is researched online from the Govdocs1 corpus, so no seed download is needed." } ] },
  "09": { mode: "download", intro: "You merge timestamps from every role into the master timeline, so you need the four images to check any timestamp at its source. Seed files are not needed.", needs: [
    { item: "pc", why: "Main source of timeline events, and the timezone setting (Q4)." },
    { item: "rm1", why: "Baseline timestamps for the authorized USB." },
    { item: "rm2", why: "Timestamps for what was copied to and deleted from the suspect USB." },
    { item: "rm3", why: "Timestamps for the CD-R burning and its files." } ] },
  "10": { mode: "download", needs: [
    { item: "pc", why: "Cloud service traces, Google Drive logs and sync account (Q27 to Q29), and the Volume Shadow Copies (Q46 to Q50)." } ] },
  "11": { mode: "download", needs: [
    { item: "pc", why: "Thumbcache files (Q36 to Q37), and images in the Recycle Bin and Volume Shadow Copies." },
    { item: "rm2", why: "Images recovered from the suspect USB: metadata, thumbnails and editing traces." },
    { item: "rm3", why: "Hidden files and original filenames on the CD-R (Q56 to Q57), with the Endpoint analyst." } ] },
  "12": { mode: "download", needs: [
    { item: "pc", why: "The bulky artefacts you triage with AI assistance: event logs, browser history, the Windows Search database and the cloud snapshot database." } ] },
  "13": { mode: "download", intro: "No phone exists in this case. You work the removable media and the seed files.", needs: [
    { item: "rm1", why: "What the authorized confidential files look like, so the team can recognise them elsewhere." },
    { item: "rm2", why: "Directories traversed and files opened (Q23 to Q24), deleted files (Q53), anti-forensic actions (Q54), what was copied from the PC (Q55)." },
    { item: "rm3", why: "Hidden files (Q56), original filenames before renaming (Q57), anti-forensic actions (Q58)." },
    { item: "seed", why: "The confidential seed files, to recognise them on the media." } ] },
};
