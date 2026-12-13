# Unswitch website

A local Next.js App Router website for Unswitch, developed from the approved brand and the user’s landing-page references.

## Local development

```sh
npm install
npm run dev -- --hostname 127.0.0.1
```

Open http://localhost:3000 in Safari. The server is local only.

```sh
npm run lint
npm run build
```

## Starting points

- `src/app/page.tsx`: native landing page.
- `src/components/`: brand, navigation, product examples, permissions and installation controls.
- `docs/design-direction.md`: reference links and design translation.
- `src/app/globals.css`: Commissioner and approved brand variables.
- `public/brand/`: original Unswitch symbol and Commissioner font.
- `/reference/unswitch-landing-v2.html`: the earlier landing concept.
- `/reference/unswitch-brand-guide.html`: final brand guide.
- `/reference/unswitch-app-preview.html`: app screenshot recreation.

The reference HTML is archived separately from the Next.js implementation. Its product examples are local demonstrations, with no connected model or account.

## Decisions to preserve

- Everyday, softened after feedback: 20px surfaces, 10px control corners, 1.8-unit round-cap icons.
- Commissioner as the primary typeface.
- Burnt orange `#BC542D`, warm gray `#CEC9BC`, paper `#F4F1E9`, charcoal `#252521`.
- Original Unswitch logo geometry, recolored orange.
- Avoid generic AI styling, serif type, floating decoration and default gradients.
- Open previews in Safari.

## GitHub

Remote: https://github.com/trindadetiago/unswitch-website

Created private and intentionally left empty. No commits or files have been pushed. Local work is ready to develop before the first push.
