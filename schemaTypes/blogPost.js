export default {
  name: 'blogPost',
  title: 'Blog Post / Case Study',
  type: 'document',

  fields: [
    // ─── TITLE (DE/EN) ───
    {
      name: 'title',
      title: 'Title',
      type: 'object',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'string',
          validation: (Rule) => Rule.required().max(100),
        },
        {
          name: 'en',
          title: 'English',
          type: 'string',
          validation: (Rule) => Rule.required().max(100),
        },
      ],
      validation: (Rule) => Rule.required(),
    },

    // ─── SLUG ───
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title.de',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
      description: 'URL: /case-studies/dein-slug',
    },

    // ─── AUTHOR ───
    {
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{type: 'author'}],
      validation: (Rule) => Rule.required(),
    },

    // ─── MAIN IMAGE ───
    {
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'object',
          fields: [
            {name: 'de', title: 'Deutsch', type: 'string'},
            {name: 'en', title: 'English', type: 'string'},
          ],
          description: 'Wichtig für SEO und Accessibility',
        },
      ],
    },

    // ─── LEISTUNGSBEREICHE (Referenzen auf category) ───
    {
      name: 'categories',
      title: 'Leistungsbereiche',
      description: 'Zu welchen Leistungsbereichen gehört diese Case Study?',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'category'}],
        },
      ],
    },

    // ─── PUBLISHED AT ───
    {
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },

    // ─── EXCERPT (DE/EN) ───
    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'object',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'text',
          rows: 4,
          validation: (Rule) => Rule.max(200),
          description: 'Kurzbeschreibung für Vorschau-Karten (max. 200 Zeichen)',
        },
        {
          name: 'en',
          title: 'English',
          type: 'text',
          rows: 4,
          validation: (Rule) => Rule.max(200),
          description: 'Short description for preview cards (max. 200 characters)',
        },
      ],
    },

    // ─── BODY (DE/EN) ───
    {
      name: 'body',
      title: 'Body',
      type: 'object',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'array',
          of: [
            {
              type: 'block',
              styles: [
                {title: 'Normal', value: 'normal'},
                {title: 'H1', value: 'h1'},
                {title: 'H2', value: 'h2'},
                {title: 'H3', value: 'h3'},
                {title: 'H4', value: 'h4'},
                {title: 'Zitat', value: 'blockquote'},
              ],
              lists: [
                {title: 'Aufzählung', value: 'bullet'},
                {title: 'Nummeriert', value: 'number'},
              ],
              marks: {
                decorators: [
                  {title: 'Fett', value: 'strong'},
                  {title: 'Kursiv', value: 'em'},
                  {title: 'Code', value: 'code'},
                ],
                annotations: [
                  {
                    name: 'link',
                    type: 'object',
                    title: 'URL',
                    fields: [
                      {
                        name: 'href',
                        type: 'url',
                        title: 'URL',
                      },
                    ],
                  },
                ],
              },
            },
            {
              type: 'image',
              options: {hotspot: true},
              fields: [
                {
                  name: 'alt',
                  type: 'string',
                  title: 'Alt Text',
                },
                {
                  name: 'caption',
                  type: 'string',
                  title: 'Bildunterschrift',
                },
              ],
            },
            // Code Block Support
            {
              type: 'code',
              options: {
                language: 'javascript',
                languageAlternatives: [
                  {title: 'JavaScript', value: 'javascript'},
                  {title: 'TypeScript', value: 'typescript'},
                  {title: 'JSX', value: 'jsx'},
                  {title: 'CSS', value: 'css'},
                  {title: 'HTML', value: 'html'},
                  {title: 'Bash', value: 'bash'},
                  {title: 'JSON', value: 'json'},
                ],
                withFilename: true,
              },
            },
          ],
        },
        {
          name: 'en',
          title: 'English',
          type: 'array',
          of: [
            {
              type: 'block',
              styles: [
                {title: 'Normal', value: 'normal'},
                {title: 'H1', value: 'h1'},
                {title: 'H2', value: 'h2'},
                {title: 'H3', value: 'h3'},
                {title: 'H4', value: 'h4'},
                {title: 'Quote', value: 'blockquote'},
              ],
              lists: [
                {title: 'Bullet', value: 'bullet'},
                {title: 'Numbered', value: 'number'},
              ],
              marks: {
                decorators: [
                  {title: 'Strong', value: 'strong'},
                  {title: 'Emphasis', value: 'em'},
                  {title: 'Code', value: 'code'},
                ],
                annotations: [
                  {
                    name: 'link',
                    type: 'object',
                    title: 'URL',
                    fields: [
                      {
                        name: 'href',
                        type: 'url',
                        title: 'URL',
                      },
                    ],
                  },
                ],
              },
            },
            {
              type: 'image',
              options: {hotspot: true},
              fields: [
                {
                  name: 'alt',
                  type: 'string',
                  title: 'Alt Text',
                },
                {
                  name: 'caption',
                  type: 'string',
                  title: 'Caption',
                },
              ],
            },
            {
              type: 'code',
              options: {
                language: 'javascript',
                languageAlternatives: [
                  {title: 'JavaScript', value: 'javascript'},
                  {title: 'TypeScript', value: 'typescript'},
                  {title: 'JSX', value: 'jsx'},
                  {title: 'CSS', value: 'css'},
                  {title: 'HTML', value: 'html'},
                  {title: 'Bash', value: 'bash'},
                  {title: 'JSON', value: 'json'},
                ],
                withFilename: true,
              },
            },
          ],
        },
      ],
    },

    // ─── SEO (DE/EN) ───
    {
      name: 'seo',
      title: 'SEO Settings',
      type: 'object',
      fields: [
        {
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'object',
          fields: [
            {
              name: 'de',
              title: 'Deutsch',
              type: 'string',
              description: 'Überschreibt den Titel für Suchmaschinen',
            },
            {
              name: 'en',
              title: 'English',
              type: 'string',
              description: 'Override the title for search engines',
            },
          ],
        },
        {
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'object',
          fields: [
            {
              name: 'de',
              title: 'Deutsch',
              type: 'text',
              rows: 3,
            },
            {
              name: 'en',
              title: 'English',
              type: 'text',
              rows: 3,
            },
          ],
        },
      ],
      options: {
        collapsible: true,
        collapsed: true,
      },
    },
  ],

  // ─── PREVIEW ───
  preview: {
    select: {
      titleDe: 'title.de',
      titleEn: 'title.en',
      author: 'author.name',
      media: 'mainImage',
    },
    prepare(selection) {
      const {titleDe, titleEn, author} = selection
      return {
        ...selection,
        title: titleDe || titleEn || 'Kein Titel',
        subtitle: author ? `von ${author}` : 'Kein Author',
      }
    },
  },

  orderings: [
    {
      title: 'Neueste zuerst',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
    {
      title: 'Älteste zuerst',
      name: 'publishedAtAsc',
      by: [{field: 'publishedAt', direction: 'asc'}],
    },
  ],
}
