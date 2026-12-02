export default {
  name: 'project',
  title: 'Project',
  type: 'document',

  fields: [
    // ─── TITLE (DE/EN) ───
    {
      name: 'title',
      title: 'Project Title',
      type: 'object',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'en',
          title: 'English',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
      ],
      validation: (Rule) => Rule.required(),
    },

    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title.de',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },

    {
      name: 'tagline',
      title: 'Tagline',
      type: 'object',
      description: 'Short one-liner (max 80 characters)',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'string',
          validation: (Rule) => Rule.max(80),
        },
        {
          name: 'en',
          title: 'English',
          type: 'string',
          validation: (Rule) => Rule.max(80),
        },
      ],
    },

    // ─── PROBLEM & SOLUTION ───
    {
      name: 'problem',
      title: 'Problem',
      type: 'object',
      description: 'What problem does this project solve? (for cards)',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.max(200),
        },
        {
          name: 'en',
          title: 'English',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.max(200),
        },
      ],
    },
    {
      name: 'solution',
      title: 'Solution',
      type: 'object',
      description: 'How does this project solve it? (for cards)',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.max(200),
        },
        {
          name: 'en',
          title: 'English',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.max(200),
        },
      ],
    },

    // ─── TECH STACK (SHORT) ───
    {
      name: 'stack',
      title: 'Tech Stack (Short)',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Short list for cards (max 5, e.g. Next.js, TypeScript)',
      options: {
        layout: 'tags',
      },
      validation: (Rule) => Rule.max(5),
    },

    // ─── MEDIA ASSETS ───
    {
      name: 'mediaType',
      title: 'Primary Media Type',
      type: 'string',
      description: 'What to show on project cards?',
      options: {
        list: [
          {title: '🎨 Logo Only', value: 'logo'},
          {title: '📸 Screenshot', value: 'screenshot'},
          {title: '🎬 Demo GIF', value: 'gif'},
          {title: '🖼️ Logo + Screenshot', value: 'logo-screenshot'},
          {title: '📝 Text/Code', value: 'text'},
        ],
      },
      initialValue: 'screenshot',
    },

    {
      name: 'logo',
      title: 'Project Logo',
      type: 'image',
      description: 'Brand logo or project icon',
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
        },
      ],
    },

    {
      name: 'coverImage',
      title: 'Cover Image / Screenshot',
      type: 'image',
      description: 'Main project screenshot',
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
        },
      ],
    },

    {
      name: 'demoGif',
      title: 'Demo GIF',
      type: 'image',
      description: 'Animated GIF showing project in action',
      options: {
        accept: 'image/gif',
      },
    },

    {
      name: 'videoDemo',
      title: 'Video Demo',
      type: 'object',
      fields: [
        {
          name: 'url',
          title: 'Video URL',
          type: 'url',
          description: 'YouTube, Vimeo, or Loom',
        },
        {
          name: 'thumbnail',
          title: 'Custom Thumbnail',
          type: 'image',
        },
      ],
    },

    {
      name: 'images',
      title: 'Gallery',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'object',
              fields: [
                {name: 'de', title: 'Deutsch', type: 'string'},
                {name: 'en', title: 'English', type: 'string'},
              ],
            },
            {
              name: 'caption',
              title: 'Caption',
              type: 'object',
              fields: [
                {name: 'de', title: 'Deutsch', type: 'string'},
                {name: 'en', title: 'English', type: 'string'},
              ],
            },
          ],
        },
      ],
      description: 'Additional screenshots & mockups',
    },

    // ─── CONTENT ───
    {
      name: 'description',
      title: 'Description',
      type: 'object',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'array',
          of: [{type: 'block'}],
        },
        {
          name: 'en',
          title: 'English',
          type: 'array',
          of: [{type: 'block'}],
        },
      ],
    },

    {
      name: 'architecture',
      title: 'Architektur',
      type: 'object',
      description: 'Eine Zeile zur Architektur, wird auf der Referenzseite angezeigt',
      fields: [
        {name: 'de', title: 'Deutsch', type: 'string', validation: (Rule) => Rule.max(160)},
        {name: 'en', title: 'English', type: 'string', validation: (Rule) => Rule.max(160)},
      ],
    },

    {
      name: 'highlights',
      title: 'Technische Umsetzung',
      type: 'object',
      description: '3–6 Punkte in verständlicher Sprache, werden auf der Referenzseite angezeigt',
      fields: [
        {name: 'de', title: 'Deutsch', type: 'array', of: [{type: 'string'}], validation: (Rule) => Rule.max(6)},
        {name: 'en', title: 'English', type: 'array', of: [{type: 'string'}], validation: (Rule) => Rule.max(6)},
      ],
    },

    {
      name: 'technologies',
      title: 'Technologies (intern)',
      type: 'array',
      description: 'Vollständige Technikliste, wird nicht mehr angezeigt',
      of: [{type: 'string'}],
      options: {
        layout: 'tags',
      },
    },

    {
      name: 'projectType',
      title: 'Project Type',
      type: 'string',
      options: {
        list: [
          {title: 'Web Application', value: 'web-app'},
          {title: 'Mobile App', value: 'mobile-app'},
          {title: 'Website', value: 'website'},
          {title: 'API/Backend', value: 'api'},
          {title: 'Open Source', value: 'open-source'},
          {title: 'Client Work', value: 'client-work'},
        ],
      },
    },

    {
      name: 'role',
      title: 'Your Role',
      type: 'object',
      fields: [
        {name: 'de', title: 'Deutsch', type: 'string'},
        {name: 'en', title: 'English', type: 'string'},
      ],
    },

    {
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g. 3 months, 2 weeks',
    },

    {
      name: 'teamSize',
      title: 'Team Size',
      type: 'object',
      fields: [
        {name: 'de', title: 'Deutsch', type: 'string'},
        {name: 'en', title: 'English', type: 'string'},
      ],
    },

    {
      name: 'features',
      title: 'Key Features',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'feature',
              title: 'Feature',
              type: 'object',
              fields: [
                {name: 'de', title: 'Deutsch', type: 'string'},
                {name: 'en', title: 'English', type: 'string'},
              ],
            },
            {
              name: 'description',
              title: 'Description',
              type: 'object',
              fields: [
                {name: 'de', title: 'Deutsch', type: 'text', rows: 2},
                {name: 'en', title: 'English', type: 'text', rows: 2},
              ],
            },
          ],
          preview: {
            select: {
              titleDe: 'feature.de',
              titleEn: 'feature.en',
            },
            prepare({titleDe, titleEn}) {
              return {
                title: titleDe || titleEn || 'Feature',
              }
            },
          },
        },
      ],
    },

    {
      name: 'challenges',
      title: 'Challenges & Solutions',
      type: 'object',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'array',
          of: [{type: 'block'}],
        },
        {
          name: 'en',
          title: 'English',
          type: 'array',
          of: [{type: 'block'}],
        },
      ],
    },

    {
      name: 'learnings',
      title: 'Key Learnings',
      type: 'object',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'array',
          of: [{type: 'string'}],
        },
        {
          name: 'en',
          title: 'English',
          type: 'array',
          of: [{type: 'string'}],
        },
      ],
    },

    {
      name: 'results',
      title: 'Results',
      type: 'object',
      fields: [
        {name: 'de', title: 'Deutsch', type: 'text', rows: 3},
        {name: 'en', title: 'English', type: 'text', rows: 3},
      ],
    },

    // ─── LINKS ───
    {
      name: 'links',
      title: 'Links',
      type: 'object',
      fields: [
        {name: 'live', title: 'Live URL', type: 'url'},
        {name: 'github', title: 'GitHub', type: 'url'},
        {name: 'demo', title: 'Demo Video', type: 'url'},
      ],
    },

    // ─── CASE STUDY ───
    {
      name: 'caseStudy',
      title: 'Case Study',
      type: 'reference',
      to: [{type: 'blogPost'}],
      description: 'Ausführliche Case Study zu diesem Projekt (wird auf der Projektseite verlinkt)',
    },

    // ─── META ───
    {
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Production (Live)', value: 'prod'},
          {title: 'Development (WIP)', value: 'dev'},
          {title: 'Archived', value: 'archived'},
        ],
      },
      initialValue: 'dev',
    },
    {
      name: 'completedAt',
      title: 'Completed',
      type: 'date',
    },
    {
      name: 'year',
      title: 'Year',
      type: 'number',
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
      initialValue: 0,
    },
  ],

  preview: {
    select: {
      titleDe: 'title.de',
      titleEn: 'title.en',
      media: 'logo',
      coverImage: 'coverImage',
      featured: 'featured',
      mediaType: 'mediaType',
    },
    prepare({titleDe, titleEn, media, coverImage, featured, mediaType}) {
      const title = titleDe || titleEn
      const displayMedia = media || coverImage
      return {
        title: featured ? `⭐ ${title}` : title,
        subtitle: mediaType,
        media: displayMedia,
      }
    },
  },

  orderings: [
    {
      title: 'Featured First',
      name: 'featuredFirst',
      by: [
        {field: 'featured', direction: 'desc'},
        {field: 'order', direction: 'asc'},
      ],
    },
    {
      title: 'Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
}
