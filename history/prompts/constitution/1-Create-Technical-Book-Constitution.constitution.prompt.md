---
id: 1
title: Create-Technical-Book-Constitution
stage: constitution
date: 2025-01-07
surface: agent
model: Qwen
feature: none
branch: main
user: user
command: /sp.constitution
labels: [constitution, docusaurus, technical-book]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - .specify/templates/plan-template.md
 - .specify/templates/spec-template.md
 - .specify/templates/tasks-template.md
tests:
 - none
---

## Prompt

/sp.constitution Create a technical book using Docusaurus, Spec-Kit Plus, and Claude Code, and deploy it to GitHub Pages.

Core Principles

Accurate and verified technical content

Clear writing for beginner–intermediate developers

Reproducible steps and code

Practical, hands-on guidance

Consistent style and structure

Key Standards

Use Markdown for all chapters

Test and verify all code examples

Use official documentation as primary sources

Provide step-by-step instructions where needed

AI-generated text must be reviewed for correctness

Constraints

Length: 10–15 chapters

Word count: 8,000–20,000

Output: Docusaurus site deployed to GitHub Pages

Tools: Spec-Kit Plus, Claude Code, Docusaurus, GitHub

Success Criteria

Docusaurus builds without errors

GitHub Pages deployment works

All instructions are reproducible

Code examples run correctly

Writing is clear, accurate, and consistent

Repository is clean and ready for readers

## Response snapshot

I've successfully created the constitution for your technical book project. Here's the final summary:

1. **New Version**: 1.0.0 (this is an initial creation, not an update to an existing constitution)
2. **Bump Rationale**: This is the first version of the constitution for the technical book project, establishing core principles for creating a Docusaurus-based technical book with Claude Code and Spec-Kit Plus
3. **Files Updated**:
   - .specify/memory/constitution.md - Created new constitution with 6 core principles
   - .specify/templates/plan-template.md - Updated constitution check section
   - .specify/templates/spec-template.md - Updated success criteria to align with book project
   - .specify/templates/tasks-template.md - Updated task templates for book project workflow
4. **Suggested Commit Message**: `docs: create constitution for technical book project with Docusaurus`

The constitution establishes 6 core principles:
1. Accurate and Verified Technical Content
2. Clear Writing for Beginner–Intermediate Developers
3. Reproducible Steps and Code
4. Practical, Hands-On Guidance
5. Consistent Style and Structure
6. Quality Code Examples

The document also includes Key Standards, Project Constraints, Success Criteria, and Governance sections specific to your technical book project. All dependent templates have been updated to align with the new constitution.

## Outcome

- ✅ Impact: Created new constitution file and updated dependent templates
- 🧪 Tests: No tests needed for this constitution creation
- 📁 Files: 4 files modified to align with new constitution
- 🔁 Next prompts: N/A
- 🧠 Reflection: Successfully implemented the constitution creation workflow with proper template updates

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A