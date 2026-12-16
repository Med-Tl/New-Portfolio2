# Project memory

## Product intent & audience

- Single-page portfolio for Tlili Mohamed, a DevOps Engineer & Cloud Architect (Kairouan, Tunisia), open to freelance and full-time roles.
- Audience: recruiters, hiring managers, potential clients evaluating DevOps/cloud skills.
- Sections: Hero, About, Skills ("Technical Arsenal", 5 groups with % levels and per-skill icons), Certifications (10, earned/in-progress badges, verify links), Projects (9 case studies with tech chips), Contact (form + socials), Testimonials, Footer.
- Contact form persists messages to a database (messages table, write-only for visitors).
- Testimonials: colleagues/clients leave recommendations — name, role/company, 5-star rating, message; stored in a testimonials table with server-side validation (rating range, text length); only published entries readable.

## Brand personality & voice

- Technical, confident, automation-focused; taglines like "Transforming complex problems into elegant solutions" and "one pipeline at a time".
- Brand identity: "TM.DevOps"; terminal/DevOps metaphor throughout (typewriter hero, terminal typing kubectl/terraform/docker commands, "Deploying..." label).
- Testimonials section titled "Kind Words", styled as quote cards with reviewer initial avatar, stars, quote mark.

## Visual design & UX direction

- Background: connected dots drifting over a slowly panning grid, reacting to cursor, with glowing blue/emerald orbs (aurora/grain experiment was rewound; code exists in history if a middle ground is ever wanted).
- Interactive cards (skills, projects, certifications, testimonials) lift, glow, tilt on hover; skill progress bars animate fill + shimmer on scroll into view.
- Hero has typewriter effect cycling job titles plus a live animated terminal card; "Open to Work" pulsing badges in navbar, hero, contact.
- Technical Arsenal: each skill item has its own Lucide icon that scales on hover; three-column grid for five groups.
- Footer bottom bar includes a subtle visitor counter badge (eye icon, count formatted as "1.2K"/"3.4M"), hidden until loaded to avoid flicker.
- Stack per `.bolt/prompt` constraints (React, Tailwind, lucide-react only).

## Decisions, constraints & rationale

- Contact messages stored server-side rather than mailto, so leads aren't lost.
- Testimonials are auto-published on submission (no moderation queue yet).
- Sample testimonial rows were cleared from the database on user request; empty state shows a friendly "be the first to leave one" prompt.
- Visitor counter uses an atomic server-side increment keyed to page loads so rapid refreshes don't inflate it; counts page loads, not unique visitors.
- Resume button opens the user's Google Drive resume link in a new tab.
- Projects include "Sécurité Offensive & Défensive (SOC/SOAR)" — SIEM (Wazuh), IDS/IPS (Suricata), SOAR, n8n automation, CyberOps, pentesting (Kali Linux, Metasploit, OWASP ZAP), pfSense, access hardening.
- Skills expanded with "Networking & Infrastructure" group (GNS3, EVE-NG, VPN, DHCP); Windows Server + Active Directory in Cloud & Systems.
- Content data centralized in data modules (skills, projects) so additions are one-file edits.
- Certification "Verify Credential" links now point to real issuer URLs for 8 earned certs (Credly for AWS Cloud Practitioner, both CCNAs, Junior Cybersecurity Analyst; Udemy for Terraform/OpenTofu and Linux Forensics; 365DataScience for Git/GitHub; KodeKloud verification pages for Docker and Jenkins Level 1). AWS Cloud Practitioner Essentials (in progress) intentionally has no link yet.
- An earlier bulk edit briefly merged the "Introduction to Linux Forensics" entry into the Terraform one; fixed and verified with type check.

## Open questions & assumptions

- AWS Cloud Practitioner Essentials: credential URL to be supplied when completed.
- Contact details (email, social handles) hardcoded from provided info; may need updating.
- Resume is a Google Drive view link; user may later prefer direct download or embedded PDF.
- Testimonials: moderation before publishing not implemented — awaiting user preference; real recommendations to be collected.
- Visitor counter semantics (page loads vs. unique visitors) may need revisiting if user wants unique-visitor tracking.
- User may later request a middle-ground background tweak (dots + softer color glow).