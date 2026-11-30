# 55.land brand concept

## Direction

An English-only aerospace brand experience centered on P1 personal flight,
with C5 light cargo presented as the parallel program. The complete aircraft
collection now includes P1 Solo, P2, C5, C30 and S20 Shuttle, organized into
personal flight and cargo. Graphite, silver, white and restrained orange
define the visual system.

This is a design preview. All five products remain early-stage concepts.
P1 is the first focus and C5 is being explored in parallel; P2, C30 and S20
are presented as concept studies. The page deliberately omits range, speed, payload promises,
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

| File                           | Purpose                                                      |
| ------------------------------ | ------------------------------------------------------------ |
| index.html                     | Page structure and all English page copy                     |
| style.css                      | Responsive layout and visual system                          |
| app.js                         | Product dialogs, mobile navigation and local enquiry preview |
| img/p1-campaign-v2.webp        | P1 concept campaign image                                    |
| img/c5-campaign.webp           | C5 concept campaign image                                    |
| img/p2-campaign.webp           | P2 road and air concept campaign image                       |
| img/c30-campaign.webp          | C30 cargo concept campaign image                             |
| img/s20-campaign.webp          | S20 tail-sitter concept campaign image                       |
| img/s20-charging-campaign.webp | S20 connected ground charging concept campaign image         |

Original images remain in the repository for reference. The new page uses
the six campaign WebP images. The images are optimized for web delivery. Generated images are artistic visualizations based on the existing
aircraft reference images, not engineering drawings or evidence of built
aircraft. Aircraft geometry and details must be reviewed by the product team
before final use.

## Interaction scope

- All five aircraft cards open accessible native dialogs with model-specific
  imagery, English copy and an enquiry button that selects the correct model.
- The Aircraft navigation link opens the complete collection. All five
  concepts are visible in the page, with no carousel or filter hiding models.
- S20 emphasizes the aircraft-and-charging-station connection in its collection
  card and a dedicated feature section. Its detail dialog opens to the charging
  concept, with buttons to switch between charging and the standalone aircraft.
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
- All five product dialogs and model-specific enquiry selections were exercised
  in the browser. The mobile Aircraft collection link and Escape dismissal
  were checked. The existing English investment enquiry summary was also
  verified during the initial redesign.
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

The collection expansion uses img/stage-3.jpg for P2, img/stage-2.jpg for C30
and img/s20.jpg for S20. P2 preserves the enclosed two-seat, wheeled road/air
concept in a dark studio. C30 retains its cargo body, twin booms and skids.
S20 retains its upright tail-sitter silhouette. Both cargo additions use the
same light studio direction as C5. Performance data is intentionally absent.

## Artwork revision

The P1 upper tail and nose wordmarks have been enlarged and clarified to read
55.land. The updated image is p1-campaign-v2.webp; the initial campaign image
is retained for comparison.

## S20 charging revision

The owner identified the connected charging station as a core selling point.
The new artwork uses img/s20-charging.jpg as the structural reference and
img/s20-campaign.webp as the approved finish reference. Preserve the visible
cable connection to the lower fuselage, the charging pedestal and the upright
aircraft. No charging speed, compatibility, autonomy or deployment claims are
made. Full image-generation instructions are in ARTWORK_S20_CHARGING.md.

Verified the charging feature at desktop, 375px phone and 753px tablet widths.
Image switching works with pointer and keyboard input; S20 enquiries retain
the selected model, and opening P1 hides the S20-only image controls. The
charging image and cable remain uncropped at each reviewed width.
