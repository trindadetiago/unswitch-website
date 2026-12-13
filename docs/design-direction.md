# Landing direction

## References supplied by the user

- Town: https://landdding.com/l/town-com-04b4dae6
- Dust: https://landdding.com/l/slush-dust-tt-acb429d2
- Ample: https://land-book.com/websites/104120-ample-backing-better-energy-for-every-home
- Mistral: https://land-book.com/websites/104660-mistral-1-in-sovereign-ai-frontier-open-models-you-own

## Design translation

Town and Dust suggest more generous space, typographic scale and an opening with an asymmetric rhythm. Their serif treatments are not carried over: the user selected Commissioner and rejected serif typography.

Ample suggests explaining technology through ordinary situations and a warmer setting. For Unswitch, those situations are meetings, inboxes, notes and prepared documents.

Mistral suggests a clear relationship between strong type, framing and confident fields of color. The landing uses Unswitch’s own orange and gray rather than copying the reference palette, imagery or pixel motifs.

The first two references were reviewed from the galleries’ visual previews. The Landbook pages were inaccessible to automated HTTP retrieval; Ample and Mistral were also reviewed through their original sites and public visual material. These are design interpretations, not a claim that the new composition reproduces every reference.

## Fixed brand decisions

Original Unswitch mark, Commissioner, burnt orange #BC542D, warm gray #CEC9BC, Everyday corner sizes (10px surfaces and 2px controls), and round-cap 1.8-unit icons.

## Implementation

Native Next.js page with server-rendered content. Client behavior is limited to navigation, product examples, permission demonstration and installation platform selection. No accounts or model calls. No fabricated testimonials or adoption statistics. Earlier HTML references remain under public/reference/.

GitHub stays private and empty until the user asks for an initial push. All current work is local.

## Hero revision after feedback

The initial hero was rejected because it barely used the references’ compositions. The revision uses Town’s photo-in-type approach, Dust’s more open headline/supporting-copy rhythm, and Ample’s real-world warmth. The oversized symbol was removed from the hero. All photography is independent stock, not taken from the references.

Surface radii increased to 20px and primary control radii to 10px at the user’s request. The photo uses a 28px desktop crop, 20px on mobile. Commissioner and the orange/gray palette remain.

Photo: Andrew Neel, Unsplash, “A woman in a denim jacket drinking coffee while working on a laptop.”
Source: https://unsplash.com/photos/woman-working-on-laptop-in-workspace-QLqNalPe0RA
License: https://unsplash.com/license
Used as illustrative photography, not a testimonial or customer endorsement.

## Hero exploration — second round

User requested no stock photography, a stronger AI character, closer reference compositions, and at least a full viewport of presence. The isolated `/proto/heroes` route now holds four directions; the main landing remains unchanged while a direction is being chosen.

- Horizon: large offset typography above full-width orange/rust bands and precise curved linework. Mistral is the main compositional reference.
- Geometry: Dust-inspired staggered headline, supporting-copy/action row and four oversize geometric forms. Commissioner replaces the reference’s serif.
- Network: large offset type above a dotted workspace connecting tools, context and example results. Three task buttons change the sample result locally.
- Lattice: charcoal technical grid, oversized type and a layered wireform representing connected intelligence.

Each hero has a minimum height equal to the viewport minus the header. Smaller screens can grow vertically to keep text and controls usable. No photographic assets are imported by this round.
