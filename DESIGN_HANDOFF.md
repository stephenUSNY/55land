# 55.land brand concept

## Direction

An English-only aerospace brand experience centered on P1 personal flight,
with C5 light cargo presented as the parallel program. Graphite, silver,
white and restrained orange define the visual system.

This is a design preview. Both products remain concepts undergoing feasibility
exploration. The page deliberately omits range, speed, payload promises,
pricing, delivery dates, certification claims, factory locations, financial
projections and unverified partner names.

## Shared code

- Repository: stephenUSNY/55land
- Design branch: codex/p1-c5-brand-concept
- Baseline: 83e50ca
- Private visual preview: https://fiftyfive-concept.stephenny.chatgpt.site
- Production domain remains managed by the existing repository deployment.

The branch contains the complete static website at the repository root.
No framework, package installation, build process or API key is required.
Continue on this branch or create a follow-up branch from its latest commit.
Keep changes reviewable through the pull request rather than overwriting
concurrent work.

## Files

| File                 | Purpose                                                      |
| -------------------- | ------------------------------------------------------------ |
| index.html           | Page structure and all English page copy                     |
| style.css            | Responsive layout and visual system                          |
| app.js               | Product dialogs, mobile navigation and local enquiry preview |
| img/p1-campaign-v2.webp | P1 concept campaign image                                    |
| img/c5-campaign.webp | C5 concept campaign image                                    |

Original images remain in the repository for reference. The new page uses
only the two campaign WebP images. The images are optimized for web delivery. Generated images are artistic visualizations based on the existing
P1 and C5 reference images, not engineering drawings or evidence of built
aircraft. Aircraft geometry and details must be reviewed by the product team
before final use.

## Interaction scope

- P1 and C5 buttons open accessible native dialogs.
- Partner rows open a topic-specific enquiry form.
- Required name, email and message fields use native browser validation.
- The form prepares a local text summary and supports copying and editing.
- It does not transmit enquiries, write personal data to local storage,
  charge deposits, subscribe visitors or claim a successful submission.
- Language switching and all Chinese copy have been removed.
- Keyboard Escape, dialog close controls, visible focus and reduced motion
  are supported.

Before public release, replace the local enquiry preview with a verified
delivery destination or backend, establish the corresponding data-handling
copy, and replace preview-specific messaging. Do not invent an email address.
Confirm the final brand copy and conceptual imagery with the owner.

## Verification

- JavaScript syntax and Git whitespace checks passed.
- Local image references and in-page anchor targets were checked.
- Source content was checked for Chinese text; none is present.
- Browser review covered desktop, 375px phone and 753px tablet content widths.
- Product dialogs, mobile menu and English investment enquiry summary were
  exercised in the browser.
- Mobile image aspect ratios and horizontal overflow were checked.

## Artwork direction

The built-in image generator was used with the existing img/p1.jpg and
img/stage-1.jpg as references.

- P1: preserve the single open cockpit, four ducted lift fans, rear pusher,
  swept wing and tail arrangement. Present graphite carbon, titanium and
  orange details in a dark architectural studio with a narrow daylight
  horizon. Keep negative space for website typography.
- C5: preserve the compact cargo fuselage, high fixed wing, four lift
  propellers on twin booms, inverted-V tail, rear pusher and skids. Render
  pearl white, graphite and orange in a light industrial studio.

Images are optimized into WebP without changing their composition.

## Artwork revision

The P1 upper tail and nose wordmarks have been enlarged and clarified to read
55.land. The updated image is p1-campaign-v2.webp; the initial campaign image
is retained for comparison.
