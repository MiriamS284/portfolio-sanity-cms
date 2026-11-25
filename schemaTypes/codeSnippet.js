export default {
  name: 'codeSnippet',
  title: 'Code Snippet (GitHub)',
  type: 'document',

  fields: [
    // ─── ICON/EMOJI ───
    {
      name: 'icon',
      title: 'Icon / Emoji',
      type: 'string',
      description: '📄 PDF | 📝 Form | 🎨 Animation | 🔌 API | ⚡ Hook | 🧩 Component',
      validation: (Rule) => Rule.required().max(2),
    },

    // ─── TITLE (DE/EN) ───
    {
      name: 'title',
      title: 'Title',
      type: 'object',
      fields: [
        {name: 'de', title: 'Deutsch', type: 'string', validation: (Rule) => Rule.required()},
        {name: 'en', title: 'English', type: 'string', validation: (Rule) => Rule.required()},
      ],
    },

    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title.de', maxLength: 96},
      validation: (Rule) => Rule.required(),
    },

    // ─── CATEGORY & USE CASE ───
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: '⚛️ React Hooks', value: 'react-hooks'},
          {title: '🧩 Components', value: 'components'},
          {title: '📝 Forms & Validation', value: 'forms'},
          {title: '📄 PDF Generation', value: 'pdf'},
          {title: '🔌 API Integration', value: 'api'},
          {title: '🎨 Animations', value: 'animations'},
          {title: '⚡ Performance', value: 'performance'},
          {title: '🛠️ Utilities', value: 'utilities'},
          {title: '📊 Data Visualization', value: 'dataviz'},
          {title: '🔐 Authentication', value: 'auth'},
        ],
      },
      validation: (Rule) => Rule.required(),
    },

    {
      name: 'useCase',
      title: 'Use Case',
      type: 'string',
      description: 'Wofür wird das verwendet? z.B. "Rechnungen generieren", "API Calls verwalten"',
    },

    // ─── DESCRIPTION (DE/EN) ───
    {
      name: 'description',
      title: 'Short Description',
      type: 'object',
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

    // ─── GITHUB LINK ───
    {
      name: 'githubUrl',
      title: 'GitHub Repository URL',
      type: 'url',
      validation: (Rule) =>
        Rule.required().uri({
          scheme: ['https'],
          allowRelative: false,
        }),
      description: 'https://github.com/miriamsparbrod/code-snippets/tree/main/snippets/...',
    },

    // ─── DEMO LINKS ───
    {
      name: 'demoLinks',
      title: 'Demo Links (Optional)',
      type: 'object',
      fields: [
        {
          name: 'liveDemoUrl',
          title: 'Live Demo URL',
          type: 'url',
          description: 'z.B. Vercel Deploy, CodeSandbox',
        },
        {
          name: 'codepenUrl',
          title: 'CodePen URL',
          type: 'url',
          description: 'Falls auf CodePen verfügbar',
        },
        {
          name: 'stackblitzUrl',
          title: 'StackBlitz URL',
          type: 'url',
          description: 'Falls auf StackBlitz verfügbar',
        },
      ],
      options: {
        collapsible: true,
        collapsed: true,
      },
    },

    // ─── DEMO GIF ───
    {
      name: 'demoGif',
      title: 'Demo GIF',
      type: 'image',
      options: {
        accept: 'image/gif,image/png',
      },
      description: 'Animiertes Demo-GIF (max. 5MB, optimiert)',
      validation: (Rule) => Rule.required(),
    },

    // ─── SCREENSHOT (Fallback) ───
    {
      name: 'screenshot',
      title: 'Screenshot (Fallback)',
      type: 'image',
      options: {hotspot: true},
      description: 'Static Screenshot als Fallback',
    },

    // ─── HIGHLIGHTS / KEY FEATURES (DE/EN) ───
    {
      name: 'highlights',
      title: 'Key Features / Highlights',
      type: 'object',
      fields: [
        {
          name: 'de',
          title: 'Deutsch',
          type: 'array',
          of: [{type: 'string'}],
          description: 'Max. 5-6 Features',
          validation: (Rule) => Rule.max(6),
        },
        {
          name: 'en',
          title: 'English',
          type: 'array',
          of: [{type: 'string'}],
          validation: (Rule) => Rule.max(6),
        },
      ],
      description: 'z.B. "Live Preview", "PDF Download", "TypeScript Support"',
    },

    // ─── TECHNOLOGIES / STACK ───
    {
      name: 'technologies',
      title: 'Technologies Used',
      type: 'array',
      of: [{type: 'string'}],
      description: 'React, TypeScript, Zod, Framer Motion, etc.',
      validation: (Rule) => Rule.required().min(1),
    },

    // ─── DEPENDENCIES ───
    {
      name: 'dependencies',
      title: 'NPM Dependencies',
      type: 'object',
      fields: [
        {
          name: 'required',
          title: 'Required',
          type: 'array',
          of: [{type: 'string'}],
          description: 'z.B. react, zod, framer-motion',
        },
        {
          name: 'devDependencies',
          title: 'Dev Dependencies (optional)',
          type: 'array',
          of: [{type: 'string'}],
          description: 'z.B. @types/react, typescript',
        },
      ],
      options: {
        collapsible: true,
        collapsed: true,
      },
    },

    // ─── INSTALLATION SNIPPET ───
    {
      name: 'installCommand',
      title: 'Installation Command',
      type: 'string',
      description: 'z.B. "npm install react zod" (wird als Code-Block angezeigt)',
      placeholder: 'npm install react zod framer-motion',
    },

    // ─── TAGS ───
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'Suchbegriffe: pdf, invoice, form, validation, hook, api, etc.',
    },

    // ─── DIFFICULTY ───
    {
      name: 'difficulty',
      title: 'Difficulty Level',
      type: 'string',
      options: {
        list: [
          {title: '🟢 Beginner', value: 'beginner'},
          {title: '🟡 Intermediate', value: 'intermediate'},
          {title: '🔴 Advanced', value: 'advanced'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },

    // ─── FILE SIZE / LOC ───
    {
      name: 'stats',
      title: 'Code Stats (Optional)',
      type: 'object',
      fields: [
        {
          name: 'linesOfCode',
          title: 'Lines of Code (approx.)',
          type: 'number',
          description: 'Ungefähre Anzahl der Codezeilen',
        },
        {
          name: 'fileSize',
          title: 'File Size',
          type: 'string',
          description: 'z.B. "12 KB", "350 lines"',
        },
      ],
      options: {
        collapsible: true,
        collapsed: true,
      },
    },

    // ─── REAL-WORLD USAGE ───
    {
      name: 'usedIn',
      title: 'Used In (Optional)',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Wo wird das verwendet? z.B. "Portfolio Website", "Client Project XY"',
      options: {
        collapsible: true,
        collapsed: true,
      },
    },

    // ─── BROWSER SUPPORT ───
    {
      name: 'browserSupport',
      title: 'Browser Support (Optional)',
      type: 'object',
      fields: [
        {
          name: 'modern',
          title: 'Modern Browsers',
          type: 'boolean',
          description: 'Chrome, Firefox, Safari, Edge (latest)',
          initialValue: true,
        },
        {
          name: 'ie11',
          title: 'IE11 Support',
          type: 'boolean',
          initialValue: false,
        },
        {
          name: 'mobile',
          title: 'Mobile Support',
          type: 'boolean',
          initialValue: true,
        },
      ],
      options: {
        collapsible: true,
        collapsed: true,
      },
    },

    // ─── FEATURED ───
    {
      name: 'featured',
      title: 'Featured Snippet',
      type: 'boolean',
      description: 'Zeige auf Homepage / Featured Section',
      initialValue: false,
    },

    // ─── PUBLISHED AT ───
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },

    // ─── LAST UPDATED ───
    {
      name: 'lastUpdated',
      title: 'Last Updated (Optional)',
      type: 'datetime',
      description: 'Wann wurde der Code zuletzt geupdatet?',
    },
  ],

  // ─── PREVIEW ───
  preview: {
    select: {
      titleDe: 'title.de',
      titleEn: 'title.en',
      icon: 'icon',
      media: 'demoGif',
      category: 'category',
      featured: 'featured',
      difficulty: 'difficulty',
    },
    prepare(selection) {
      const {titleDe, titleEn, icon, category, featured, difficulty} = selection
      const title = titleDe || titleEn || 'Kein Titel'

      const difficultyEmoji = {
        beginner: '🟢',
        intermediate: '🟡',
        advanced: '🔴',
      }

      return {
        title: `${icon || '📦'} ${featured ? '⭐ ' : ''}${title}`,
        subtitle: `${difficultyEmoji[difficulty] || ''} ${category || 'Uncategorized'}`,
        media: selection.media,
      }
    },
  },

  orderings: [
    {
      title: 'Featured zuerst',
      name: 'featuredFirst',
      by: [
        {field: 'featured', direction: 'desc'},
        {field: 'publishedAt', direction: 'desc'},
      ],
    },
    {
      title: 'Neueste zuerst',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
    {
      title: 'Nach Kategorie',
      name: 'categoryAsc',
      by: [
        {field: 'category', direction: 'asc'},
        {field: 'publishedAt', direction: 'desc'},
      ],
    },
  ],
}
