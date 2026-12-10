/**
 * Content collections: the site's editable content, checked against a schema
 * at build time. If an entry is missing something required (like alt text),
 * the build fails with a message that names the file and the field.
 *
 * GALLERY PIECES
 * One folder per gallery entry, in src/content/pieces/:
 *
 *   src/content/pieces/urchin-vase/
 *     index.md      the entry (fields below, then Jill's 1–2 lines)
 *     main.jpg      first photo listed = the photo shown in the gallery
 *     detail.jpg    any extra photos, listed in order
 *
 * The folder name becomes the web address: /work/urchin-vase.
 * Use lowercase words joined by hyphens.
 *
 * The schema is deliberately small, so a person or an agent can write an
 * entry from one photo and a short note. See src/content/pieces/README.md
 * for a copy-and-paste template.
 */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/** Categories a piece can be filed under. Gallery filters use these. */
/** Where a piece can be bought, or "example" if it can't. */
export const AVAILABILITY = ['studio', 'co-op', 'example'] as const;

export const CATEGORIES = ['vase', 'mug', 'plate', 'serving', 'ornament', 'other'] as const;

/**
 * Web addresses the gallery filters use under /work/. A piece folder can't
 * use one of these names, or the two pages would collide.
 */
export const RESERVED_SLUGS = ['available-now', 'vases', 'mugs'];

const pieces = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/pieces',
    // "urchin-vase/index.md" -> "urchin-vase"
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      /** What Jill calls it. Shown as the heading. e.g. "Urchin Vase" */
      name: z.string().min(1),

      /**
       * Where a visitor can get this exact piece. Decides the tag and the
       * one button on the piece page.
       *   studio:  available at Jill's studio  -> "Schedule studio visit"
       *   co-op:   available at Atlantic Beach Arts Market -> "See at Atlantic Beach Arts Market"
       *   example: sold, past or in-use work; shows the kind of thing she makes
       */
      availability: z.enum(AVAILABILITY),

      category: z.enum(CATEGORIES),

      /** Glaze color or finish, e.g. "Aqua". Leave out for in-use shots. */
      glaze: z.string().optional(),

      /** Clay body. Almost always porcelain. */
      material: z.string().default('porcelain'),

      /** Plain-language size, e.g. "about 7 in tall" or "12 oz". */
      size: z.string().optional(),

      /** Whole dollars. Leave out to show no price. */
      price: z.number().int().positive().optional(),

      /**
       * true when the photo shows pottery being used (flowers in a vase,
       * spoons in a crock) rather than a single piece on its own.
       */
      inUse: z.boolean().default(false),

      /** In-use shots only: which pieces are in the photo, e.g. "Seashell mugs". */
      shows: z.string().optional(),

      /** When the entry was added. Newest shows first. */
      added: z.coerce.date(),

      /**
       * At least one photo. The first is the main photo. Photos are never
       * cropped, so any shape works.
       */
      photos: z
        .array(
          z.object({
            src: image(),
            /**
             * Required. Describe what a sighted visitor would notice:
             * shape, color, texture, and what's in it or around it.
             */
            alt: z.string().min(10, 'Alt text should describe the photo in a short sentence.'),
            /** Short label under the thumbnail on the piece page, e.g. "Top" or "In use". */
            label: z.string().optional(),
          }),
        )
        .min(1),

      /** Optional per-piece text for the "How Jill made it" section. */
      howMade: z.string().optional(),

      /** Optional per-piece care text. Otherwise the standard care text shows. */
      care: z.string().optional(),

      /** Optional weight for the "Size and weight" section, e.g. "about 1 lb". */
      weight: z.string().optional(),
    }),
});

export const collections = { pieces };
