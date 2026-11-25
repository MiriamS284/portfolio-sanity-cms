export default {
  name: 'gardenEntry',
  title: 'Garden Entry',
  type: 'document',

  fields: [
    // ═══ TITEL ═══
    {
      name: 'title_de',
      title: 'Title (Deutsch)',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    },
    {
      name: 'title_en',
      title: 'Title (English)',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title_en', // Slug basiert auf englischem Titel
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
      description: 'URL: /garden/your-slug-here',
    },
    {
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{type: 'author'}],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {hotspot: true},
      fields: [{name: 'alt', title: 'Alt Text', type: 'string'}],
    },
    {
      name: 'categories',
      title: 'Topics',
      type: 'array',
      of: [{type: 'reference', to: {type: 'category'}}],
    },

    // ═══ GARDEN-SPEZIFISCH ═══
    {
      name: 'growthStage',
      title: 'Growth Stage',
      type: 'string',
      options: {
        list: [
          {title: '🌱 Seedling', value: 'seedling'},
          {title: '🌿 Budding', value: 'budding'},
          {title: '🌳 Evergreen', value: 'evergreen'},
        ],
        layout: 'radio',
      },
      initialValue: 'seedling',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'plantedAt',
      title: 'Planted At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },
    {
      name: 'lastTended',
      title: 'Last Tended',
      type: 'datetime',
    },
    {
      name: 'connectedNotes',
      title: 'Connected Notes',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'gardenEntry'}]}],
    },

    // ═══ EXCERPT ═══
    {
      name: 'excerpt_de',
      title: 'Excerpt (Deutsch)',
      type: 'text',
      rows: 3,
    },
    {
      name: 'excerpt_en',
      title: 'Excerpt (English)',
      type: 'text',
      rows: 3,
    },

    // ═══ BODY ═══
    {
      name: 'body_de',
      title: 'Body (Deutsch)',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'H2', value: 'h2'},
            {title: 'H3', value: 'h3'},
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
                fields: [{name: 'href', type: 'url', title: 'URL'}],
              },
            ],
          },
        },
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            {name: 'alt', type: 'string', title: 'Alt Text'},
            {name: 'caption', type: 'string', title: 'Caption'},
          ],
        },
      ],
    },
    {
      name: 'body_en',
      title: 'Body (English)',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'H2', value: 'h2'},
            {title: 'H3', value: 'h3'},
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
                fields: [{name: 'href', type: 'url', title: 'URL'}],
              },
            ],
          },
        },
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            {name: 'alt', type: 'string', title: 'Alt Text'},
            {name: 'caption', type: 'string', title: 'Caption'},
          ],
        },
      ],
    },

    // ═══ SEO ═══
    {
      name: 'seo',
      title: 'SEO Settings',
      type: 'object',
      fields: [
        {name: 'metaTitle_de', title: 'Meta Title (DE)', type: 'string'},
        {name: 'metaTitle_en', title: 'Meta Title (EN)', type: 'string'},
        {name: 'metaDescription_de', title: 'Meta Description (DE)', type: 'text', rows: 3},
        {name: 'metaDescription_en', title: 'Meta Description (EN)', type: 'text', rows: 3},
      ],
      options: {collapsible: true, collapsed: true},
    },
  ],

  preview: {
    select: {
      title: 'title_en',
      growthStage: 'growthStage',
      author: 'author.name',
      media: 'mainImage',
    },
    prepare(selection) {
      const {title, growthStage, author} = selection
      const stageEmoji = {seedling: '🌱', budding: '🌿', evergreen: '🌳'}
      return {
        title: `${stageEmoji[growthStage] || '🌱'} ${title}`,
        subtitle: author && `by ${author}`,
      }
    },
  },

  orderings: [
    {
      title: 'Last Tended, New',
      name: 'lastTendedDesc',
      by: [{field: 'lastTended', direction: 'desc'}],
    },
    {
      title: 'Planted Date, New',
      name: 'plantedAtDesc',
      by: [{field: 'plantedAt', direction: 'desc'}],
    },
  ],
}
