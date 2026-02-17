export default {
  name: 'codeSnippet',
  title: 'Code Snippet',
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
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'en',
          title: 'English',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
      ],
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

    // ─── DESCRIPTION (DE/EN) ───
    {
      name: 'description',
      title: 'Description',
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

    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'React Hooks', value: 'react-hooks'},
          {title: 'Utilities', value: 'utilities'},
          {title: 'Components', value: 'components'},
          {title: 'Functions', value: 'functions'},
          {title: 'CSS/Styling', value: 'css'},
          {title: 'API Integration', value: 'api'},
          {title: 'TypeScript', value: 'typescript'},
          {title: 'Performance', value: 'performance'},
        ],
      },
    },

    // ─── SNIPPET TYPE ───
    // Entscheidet: Single Code oder Multi-Panel (CodePen-Style)
    {
      name: 'snippetType',
      title: 'Snippet Type',
      type: 'string',
      options: {
        list: [
          {
            title: '📄 Single Code — Ein einzelner Code-Block (React, Node.js, etc.)',
            value: 'single',
          },
          {
            title: '🎨 Multi-Panel — HTML + CSS + JS wie CodePen',
            value: 'multi',
          },
        ],
        layout: 'radio',
      },
      initialValue: 'single',
      validation: (Rule) => Rule.required(),
    },

    // ─── SINGLE: Programming Language ───
    {
      name: 'language',
      title: 'Programming Language (Single Mode)',
      type: 'string',
      hidden: ({document}) => document?.snippetType === 'multi',
      options: {
        list: [
          {title: 'JavaScript', value: 'javascript'},
          {title: 'TypeScript', value: 'typescript'},
          {title: 'JSX/React', value: 'jsx'},
          {title: 'CSS', value: 'css'},
          {title: 'SCSS', value: 'scss'},
          {title: 'HTML', value: 'html'},
          {title: 'JSON', value: 'json'},
          {title: 'Bash', value: 'bash'},
        ],
      },
    },

    // ─── SINGLE: Main Code Block ───
    {
      name: 'code',
      title: 'Code (Single Mode)',
      type: 'code',
      hidden: ({document}) => document?.snippetType === 'multi',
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

    // ─── MULTI: HTML Panel ───
    {
      name: 'htmlCode',
      title: 'HTML Panel',
      type: 'code',
      hidden: ({document}) => document?.snippetType !== 'multi',
      options: {
        language: 'html',
        withFilename: false,
      },
      description: 'HTML Struktur',
    },

    // ─── MULTI: CSS Panel ───
    {
      name: 'cssCode',
      title: 'CSS Panel',
      type: 'code',
      hidden: ({document}) => document?.snippetType !== 'multi',
      options: {
        language: 'css',
        withFilename: false,
      },
      description: 'CSS Styling',
    },

    // ─── MULTI: JavaScript Panel ───
    {
      name: 'jsCode',
      title: 'JavaScript Panel',
      type: 'code',
      hidden: ({document}) => document?.snippetType !== 'multi',
      options: {
        language: 'javascript',
        withFilename: false,
      },
      description: 'JavaScript Logik',
    },

    // ─── LIVE PREVIEW ───
    {
      name: 'showLivePreview',
      title: 'Live Preview anzeigen?',
      type: 'boolean',
      description: 'Zeigt eine Live-Vorschau des HTML/CSS/JS Codes im Browser',
      hidden: ({document}) => document?.snippetType !== 'multi',
      initialValue: true,
    },

    // ─── TAGS ───
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
    },

    // ─── EXPLANATION (DE/EN) ───
    {
      name: 'explanation',
      title: 'Erklärung / Explanation',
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

    // ─── USAGE EXAMPLE ───
    {
      name: 'usage',
      title: 'Usage Example',
      type: 'code',
      options: {
        language: 'javascript',
        withFilename: true,
      },
      description: 'Zeigt wie man den Code verwendet',
    },

    // ─── DEPENDENCIES ───
    {
      name: 'dependencies',
      title: 'Dependencies',
      type: 'array',
      of: [{type: 'string'}],
      description: 'z.B. react, zod, framer-motion',
    },

    {
      name: 'difficulty',
      title: 'Difficulty Level',
      type: 'string',
      options: {
        list: [
          {title: 'Beginner', value: 'beginner'},
          {title: 'Intermediate', value: 'intermediate'},
          {title: 'Advanced', value: 'advanced'},
        ],
      },
    },

    {
      name: 'featured',
      title: 'Featured Snippet',
      type: 'boolean',
      initialValue: false,
    },

    {
      name: 'relatedSnippets',
      title: 'Related Snippets',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'codeSnippet'}]}],
    },

    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },
  ],

  // ─── PREVIEW ───
  preview: {
    select: {
      titleDe: 'title.de',
      titleEn: 'title.en',
      language: 'language',
      snippetType: 'snippetType',
      featured: 'featured',
      category: 'category',
    },
    prepare(selection) {
      const {titleDe, titleEn, language, snippetType, featured, category} = selection

      const languageEmoji = {
        javascript: '🟨 JS',
        typescript: '🔷 TS',
        jsx: '⚛️ React',
        css: '🎨 CSS',
        html: '🌐 HTML',
      }

      const typeLabel = snippetType === 'multi' ? '🎨 Multi-Panel' : '📄 Single'
      const title = titleDe || titleEn || 'Kein Titel'

      return {
        title: featured ? `⭐ ${title}` : title,
        subtitle: `${typeLabel} • ${languageEmoji[language] || language || ''} • ${category || 'Uncategorized'}`,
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
      title: 'Title A-Z',
      name: 'titleAsc',
      by: [{field: 'title.de', direction: 'asc'}],
    },
  ],
}
