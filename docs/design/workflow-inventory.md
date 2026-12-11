# Timeline workflow inventory

Derived November 20, 2026; updated December 11, 2026, from the
[proposed data model v3](Life%20Timeline%20App%20Draft%20Data%20Model%20%28MVP%29%20v3.md).
This user-workflow inventory is separate from the GitHub issue backlog.
These are planned flows, not a claim that they are implemented.
**Open** indicates that part of the behavior still needs a decision.
The data model remains the canonical source of product rules.

## Identity, timelines, and projects

| ID | Workflow |
| --- | --- |
| W01 | Start with Create Person then create its timeline, or Create timeline then select/create its Person/character subject (with optional `Person <-> Person` relationship types/subtypes that drive guided Relationship event prompts from `@timeline/shared`). A Person may precede a timeline; a completed timeline requires a subject. |
| W02 | Request and give consent to link a Person to a user account, without granting timeline access. |
| W03 | Add or edit a subject's birthdate (defaulting visibility to Only me in solo entry); confirm visibility when first sharing the timeline or inline on an already-shared timeline, and show only authorized derived ages and birthday markers. |
| W04 | Create a project and organize timelines within it. |
| W05 | Add another owner's timeline to a project with both owners' agreement; either owner may subsequently remove it. |
| W06 | Move a timeline between projects without changing its ownership or permissions. |
| W07 | Transfer project ownership: recipient accepts, contained timeline owners are notified, future-grant defaults require fresh authorization. |

## Creating and organizing content

| ID | Workflow |
| --- | --- |
| W08 | Use the same event editor from onboarding, a timeline, Add sub-event from a saved event, or a global menu command. Choose one type/template, title, details, people, place, tags, dates, and explicit visibility/placements. Choose/create a timeline and subject if needed; preserve the draft through setup. |
| W09 | Add an event to additional owned timelines; confirm any authorized audience expansion. |
| W10 | Remove a timeline placement without deleting the event's other placements. |
| W11 | Add a sub-event/memory from its containing event; confirm suggested people and independently choose placements/privacy. |
| W12 | Associate a sub-event with one or more containing events; change or detach individual links without changing the others. No user-facing depth limit; reject cycles across every path. |
| W13 | Add an event-attached note with "Only me" or "Timeline collaborators" visibility. |
| W14 | Add or replace media and edit captions under the applicable direct-edit/proposal rules. |
| W15 | Import content privately, then explicitly review it before sharing. **Detailed import experience is unspecified.** |

## Dates and browsing

| ID | Workflow |
| --- | --- |
| W16 | Enter a date/span in "When?", inspect its interpretation, resolve ambiguity, or explicitly retain unplaced wording. |
| W17 | Set date-order and seasonal preferences; override interpretation for an individual entry without reinterpreting saved dates. |
| W18 | Set independent endpoint precision and specified/unknown/ongoing ends; optionally confirm an inferred residence span or uncertain sequence. |
| W19 | Browse chronological type bands and a combined timeline without duplicating multi-timeline placements. |
| W20 | Filter across types and containing-event groups using tags. |
| W21 | Open immediate sub-events and drill down with path-based Back/context and an authorized Also part of... list. Open undated sub-event memories through the containing-event title icon or browse uncontained undated memories separately; never reveal hidden relationships/counts. |

## Collaboration and proposals

| ID | Workflow |
| --- | --- |
| W22 | Invite an account to a timeline and activate its selected role. **Invitation screens/mechanics remain open.** |
| W23 | Inspect and change roles across timelines using project bulk controls; explicitly configure future-timeline grants. |
| W24 | Submit a Contributor addition/edit and view its pending preview; revise the same request before acceptance. |
| W25 | Review the latest proposal and its before/after context; approve or decline. |
| W26 | Cancel a pending proposal, or handle an outdated/conflicted proposal without losing the submitted work. |
| W27 | Enable/disable future auto-approval; separately choose whether to accept an eligible backlog across authorized timelines. Handle partial results. |
| W28 | Promote a Contributor to Co-Author, accepting eligible pending proposals and surfacing blocked ones. |
| W29 | Downgrade/remove a collaborator while preserving pending proposals for Owner review. |
| W30 | Open permitted in-app notifications and act on review or consent requests without exposing restricted context. |

## Privacy, consent, and departure

| ID | Workflow |
| --- | --- |
| W31 | Create/edit one's own private event or note directly, without Owner approval. |
| W32 | At transfer/archive, authorize exclude-all/include-all/choose-specific inclusion of one's own private items. Transfer gives recipient-only read access; frozen retention requires separate authorization. No general private-item sharing or non-creator editing in MVP. |
| W33 | Change an item's privacy as its creator; explain that earlier exposure/copies cannot be recalled. |
| W34 | Request version/action/placement-specific privatization or deletion; eligible current editors with accepted authorship (creation or edits, including superseded edits) approve/decline. Refresh consent for material changes and recheck roles. |
| W35 | Handle a consent decline or three-day nonresponse: resend or explicitly override as Owner, with audit and notification. |
| W36 | Revoke timeline access and choose whether to grant an irrevocable frozen copy. |
| W37 | Access/export retained creator-private additions in Unattached private items (after revocation or when an Owner deletes the associated shared event without warning about hidden items) without copying/revealing the former event's title, dates, or timeline; convert to a standalone private Memory, re-attach, or delete. **Detailed layout remains open.** |

## Deletion, recovery, and export

| ID | Workflow |
| --- | --- |
| W38 | Delete an organizing event: deduplicate nested entries, preserve sub-events with multiple containers by default, warn about other authorized containing-event contexts when selecting them, choose affected placements, and obtain required consent. Containment-link removal, placement removal, and deletion are separate actions. |
| W39 | Recover deleted content from 30-day Trash or explicitly delete permanently with applicable consent. Restore placements separately with fresh access/structure checks. **Detailed recovery/purge mechanics remain open.** |
| W40 | Export as Owner/Co-Author: include authorized non-private content and optionally one's own private items; recipient Owners may also include entrusted transferred private items via a separate, off-by-default checkbox with a privacy reminder (preserving creator-private labels). Co-Authors never see or export Owner/entrusted private items. |
| W41 | Browse a granted frozen snapshot without editing, export, or live updates. **Snapshot and sender-archive export behavior are distinct.** |

## Transfer and events in common

| ID | Workflow |
| --- | --- |
| W42 | Initiate whole-timeline transfer; resolve pending proposals and obtain authorization for included private material. |
| W43 | Recipient accepts the handover and confirms continuing collaborator roles and project placement; refresh confirmation if relevant state changes. |
| W44 | Complete transfer atomically; preserve included containment links and leave sub-events independent where their containing events weren't transferred. |
| W45 | Browse the sender's frozen archive; compare it with the live timeline only where current access permits. |
| W46 | Send 1-hop accepted event-in-common updates from the edited timeline only under the source owner's destination role (never auto-relayed a second hop across owners); accept/decline proposals independently where applicable. |
| W47 | Compare baseline/current/incoming versions; keep yours, accept theirs, or combine with current authority. Conflicts pause automation; restored access offers catch-up, not backlog replay. Suppress declined or duplicate revisions. **Detailed merge UI remains open.** |

## Guest onboarding and account conversion

| ID | Workflow |
| --- | --- |
| W48 | Choose Create account or Try it first. Guest content is local to the browser or future native device storage, not account-saved. Explain local-loss risks without implying offline replication. |
| W49 | Preserve guest work through signup/verification, explicitly review its import and destination account, upload idempotently, and retain recoverable drafts until server acknowledgment. Never silently import guest data into a subsequent account on a shared device. |

## Cross-cutting paths easy to miss

Every relevant write flow also needs **failed-save/retry, uncertain server
acknowledgment, stale-version/conflict, access-changing-mid-action, and
reload/draft-recovery paths**. These are not separate features, but they must be
represented in the workflow designs.

The document does **not** fully specify account onboarding/recovery, invitation
delivery, or account deletion. Deferred legacy activation, fictional calendars,
story plotting, comparisons, and proposal-linked chat would require separate
future workflows.
