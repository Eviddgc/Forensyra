---
title: "Disk Imaging and Write Blockers Explained for Beginners"
description: "What a forensic disk image is, why investigators use a write blocker, and how hashing proves your copy matches the original. A plain-English guide for students."
date: 2026-12-04
status: "Published"
author: "FORENSYRA"
tags: ["Beginners", "Evidence handling", "Disk imaging", "Digital forensics"]
links: []
---

Before anyone analyses a drive, they make a copy of it. This guide explains what that copy is, why the original is protected while copying, and how you show the copy is exact.

## What is a forensic disk image?

A forensic image is a bit-for-bit copy of a storage device or partition. It captures every sector, including deleted files that have not been overwritten and empty-looking space, not just the files you can see in a folder. Dragging files to another drive is not imaging, because it misses all of that and can change timestamps.

Common image formats include raw (often called dd) and E01, which can add compression and case notes. Your tool's own documentation lists the formats it supports.

## Why use a write blocker?

Simply connecting a drive to a normal computer can change it. The operating system may write to the drive, update access times or mount it in a way that alters data. A write blocker sits between the drive and your computer and allows read commands only, so the original stays unchanged.

- A **hardware write blocker** is a small device placed between the drive and the computer.
- A **software write blocker** is a setting or tool that makes the drive read-only on the machine. It can be useful for practice, but follow your organisation's rules for real casework.

## How hashing proves the copy is exact

A hash is a fixed-length fingerprint of data. Hash the original (through the write blocker) and hash the image. If the two values match, the image is an exact copy. If one bit differs, the hash changes. Write both values in your notes. Read more in [what a hash proves](/writeups/what-a-hash-proves).

## A simple imaging routine

1. Photograph and describe the device, and note its make, model and serial number.
2. Connect it through a write blocker.
3. Create the image with a trusted imaging tool.
4. Hash the source and the image and compare the values.
5. Store the original safely and work only on copies of the image.
6. Log each step in your [chain of custody paperwork](/writeups/chain-of-custody-paperwork).

## Practise safely

Practise only on your own devices or on public, authorised datasets. See our [practice datasets](/resources/datasets) and the [ethics and legal page](/ethics). A good next read is the [beginner tools guide](/writeups/digital-forensics-tools-for-beginners).

## Frequently asked questions

### What is the difference between a copy and a forensic image?

A normal copy only moves the files you can see. A forensic image captures the whole device sector by sector, including deleted data that has not been overwritten.

### Do I always need a hardware write blocker?

For real evidence, follow the rules of your organisation or lab. For learning on public disk images you do not need one, because the image is already a file.

### Why do investigators hash both the drive and the image?

Matching hash values show the image is an exact copy, which lets others check your work later.
