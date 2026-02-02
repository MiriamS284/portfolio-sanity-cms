export default {
  name: 'codeSnippet',
  title: 'Code Snippet',
  type: 'document',

  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'e.g. "Custom React Hook for API Calls"',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'What does this code do? When would you use it?',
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
    {
      name: 'language',
      title: 'Programming Language',
      type: 'string',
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
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'code',
      title: 'Code',
      type: 'code', // ← SPEZIELLER TYPE! Für Code mit Syntax Highlighting
      options: {
        language: 'javascript',
        languageAlternatives: [
          {title: 'JavaScript', value: 'javascript'},
          {title: 'TypeScript', value: 'typescript'},
          {title: 'JSX', value: 'jsx'},
          {title: 'CSS', value: 'css'},
          {title: 'HTML', value: 'html'},
        ],
        withFilename: true, // Du kannst einen Dateinamen angeben!
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        layout: 'tags',
      },
      description: 'e.g. react, hooks, custom-hook, api, fetch',
    },
    {
      name: 'explanation',
      title: 'Detailed Explanation',
      type: 'array',
      of: [{type: 'block'}],
      description: 'Explain how the code works, line by line if needed',
    },
    {
      name: 'usage',
      title: 'Usage Example',
      type: 'code',
      options: {
        language: 'javascript',
        withFilename: true,
      },
      description: 'Show how to use this code snippet',
    },
    {
      name: 'dependencies',
      title: 'Dependencies',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Required npm packages, e.g. react, axios',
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
      description: 'Show this snippet on your homepage',
      initialValue: false,
    },
    {
      name: 'relatedSnippets',
      title: 'Related Snippets',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'codeSnippet'}],
        },
      ],
      description: 'Link to related code snippets',
    },
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },
  ],

  preview: {
    select: {
      title: 'title',
      language: 'language',
      featured: 'featured',
      category: 'category',
    },
    prepare(selection) {
      const {title, language, featured, category} = selection

      // Language Emojis für bessere Übersicht!
      const languageEmoji = {
        javascript: '🟨 JS',
        typescript: '🔷 TS',
        jsx: '⚛️ React',
        css: '🎨 CSS',
        html: '🌐 HTML',
      }

      return {
        title: featured ? `⭐ ${title}` : title,
        subtitle: `${languageEmoji[language] || language} • ${category || 'Uncategorized'}`,
      }
    },
  },

  orderings: [
    {
      title: 'Published Date, New',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
    {
      title: 'Title A-Z',
      name: 'titleAsc',
      by: [{field: 'title', direction: 'asc'}],
    },
  ],
}
