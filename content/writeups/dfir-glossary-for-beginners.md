---
title: "DFIR Glossary for Beginners: 25 Key Terms in Plain English"
description: "A plain-English glossary of digital forensics and incident response terms, from artefact and chain of custody to hash, timeline and volatility."
date: 2026-12-04
status: "Published"
author: "FORENSYRA"
tags: ["Beginners", "Glossary", "Digital forensics", "Incident response"]
links: []
---

New to digital forensics and incident response (DFIR)? These short definitions cover words you will meet in most guides and case reports.

## Evidence and handling

- **Evidence:** any digital item that may help show what happened, such as a drive, a log or a phone.
- **Artefact:** a trace left by activity, such as a browser history entry or a recent-files record.
- **Chain of custody:** the written record of who held the evidence, when and why. See [chain of custody paperwork](/writeups/chain-of-custody-paperwork).
- **Integrity:** evidence has not changed since collection.
- **Hash:** a fixed-length fingerprint of data. If the data changes, the hash changes ([what a hash proves](/writeups/what-a-hash-proves)).
- **Write blocker:** a device or setting that stops writes to a drive while it is read ([disk imaging explained](/writeups/disk-imaging-and-write-blockers-explained)).
- **Forensic image:** an exact sector-by-sector copy of a device.
- **Acquisition:** the act of collecting data from a device.
- **Order of volatility:** collecting the most short-lived data first ([guide](/writeups/order-of-volatility-in-practice)).
- **Volatile data:** data that disappears when power is lost, such as memory contents.

## Analysis

- **Timeline:** events from different sources placed in time order ([super timeline guide](/writeups/building-a-super-timeline)).
- **Metadata:** data about data, such as the created date of a file.
- **Log:** a recorded list of system or application events ([Windows logon events](/writeups/reading-windows-logon-events)).
- **Registry:** the Windows database of settings, which often holds useful traces.
- **Memory forensics:** analysis of a snapshot of a computer's RAM.
- **File carving:** recovering files from raw data without relying on the file system.
- **Network capture (PCAP):** a recording of network traffic.
- **Email header:** the technical lines showing how an email travelled ([how to read one](/writeups/anatomy-of-an-email-header)).

## Incident response

- **Incident:** an event that harms or threatens systems or data.
- **Triage:** quickly judging what matters most first.
- **Containment:** limiting the spread of an incident.
- **Indicator of compromise (IOC):** a clue, such as a file hash or IP address, linked to a known threat.
- **Threat intelligence:** information about attackers and their methods.
- **OSINT:** open-source intelligence, meaning information gathered from public sources.

## Reporting

- **Finding:** a conclusion supported by evidence ([writing findings that hold up](/writeups/writing-findings-that-hold-up)).
- **Limitation:** something you could not establish, stated honestly.
- **Reproducibility:** another person can follow your steps and reach the same result.

Next: the [student guide](/writeups/digital-forensics-for-students-india) and the [beginner tools guide](/writeups/digital-forensics-tools-for-beginners).
