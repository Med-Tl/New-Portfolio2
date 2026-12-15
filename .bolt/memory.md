# Project memory

## Product intent & audience

- Single-page portfolio for Tlili Mohamed, a DevOps Engineer & Cloud Architect (Kairouan, Tunisia), open to freelance and full-time roles.
- Audience: recruiters, hiring managers, potential clients evaluating DevOps/cloud skills.
- Sections: Hero, About, Skills ("Technical Arsenal", 5 groups with % levels and per-skill icons), Certifications (10, earned/in-progress badges, verify links), Projects (9 case studies with tech chips), Contact (form + socials), Testimonials, Footer.
- Contact form persists messages to a database (messages table, write-only for visitors).
- Testimonials: section between Contact and footer where colleagues/clients leave recommendations — name, role/company, 5-star rating, message; stored in a testimonials table with server-side validation (rating range, text length); only published entries readable.

## Brand personality & voice

- Technical, confident, automation-focused; taglines like "Transforming complex problems into elegant solutions" and "one pipeline at a time".
- Brand identity: "TM.DevOps"; terminal/DevOps metaphor throughout (typewriter hero, terminal typing kubectl/terraform/docker commands, "Deploying..." label).
- Testimonials section titled "Kind Words", styled as quote cards with reviewer initial avatar, stars, quote mark.

## Visual design & UX direction

- Background replaced (per user: avoid generic "AI particle network" look; wants human, lively color): aurora-style backdrop of six large color fields (coral, amber, emerald, sky, rose, turquoise) drifting on winding paths, breathing in size, leaning toward cursor like ink in water; fine film-grain overlay for hand-made feel; dark veils for text contrast; rendered at low resolution and smoothed up for performance. Intensity/speed/palette tunable on request.
- Interactive cards (skills, projects, certifications, testimonials) lift, glow, tilt on hover; skill progress bars animate fill + shimmer on scroll into view.
- Hero has typewriter effect cycling job titles plus a live animated terminal card; "Open to Work" pulsing badges in navbar, hero, contact.
- Technical Arsenal: each skill item has its own Lucide icon that scales on hover; three-column grid for five groups.
- Footer bottom bar includes a subtle visitor counter badge (eye icon, count formatted as "1.2K"/"3.4M"), hidden until loaded to avoid flicker.
- Stack per `.bolt/prompt` constraints (React, Tailwind, lucide-react only).

## Decisions, constraints & rationale

- Contact messages stored server-side rather than mailto, so leads aren't lost.
- Testimonials are auto-published on submission (no moderation queue yet); moderation is a known possible future switch.
- Sample testimonial rows were cleared from the database on user request; empty state shows a friendly "be the first to leave one" prompt.
- Visitor counter uses an atomic server-side increment keyed to page loads so rapid refreshes don't inflate it; counts page loads, not unique visitors.
- Resume button opens the user's Google Drive resume link in a new tab.
- Projects include "Sécurité Offensive & Défensive (SOC/SOAR)" — SIEM (Wazuh), IDS/IPS (Suricata), SOAR, n8n automation, CyberOps, pentesting (Kali Linux, Metasploit, OWASP ZAP), pfSense, access hardening.
- Skills expanded with "Networking & Infrastructure" group (GNS3, EVE-NG, VPN, DHCP); Windows Server + Active Directory in Cloud & Systems.
- Content data centralized in data modules (skills, projects) so additions are one-file edits.

## Open questions & assumptions

- Certifications: "Verify Credential" links point to issuer credentials (URLs to confirm/attach).
- Contact details (email, social handles) hardcoded from provided info; may need updating.
- Resume is a Google Drive view link; user may later prefer direct download or embedded PDF.
- Testimonials: moderation before publishing not implemented — awaiting user preference; table currently empty of samples; real recommendations to be collected.
- Visitor counter semantics (page loads vs. unique visitors) may need revisiting if user wants unique-visitor tracking.
- Aurora background intensity/speed/palette may need tuning after user feedback.