export default {
  name: 'gardenEntry',
  title: 'Garden Entry',
  type: 'document',

  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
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
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        },
      ],
    },
    {
      name: 'categories',
      title: 'Topics',
      type: 'array',
      of: [{type: 'reference', to: {type: 'category'}}],
      description: 'Thematische Kategorien',
    },

    // ═══ GARDEN-SPEZIFISCH ═══

    {
      name: 'growthStage',
      title: 'Growth Stage',
      type: 'string',
      options: {
        list: [
          {
            title: '🌱 Seedling - Neue Idee, Rohnotiz',
            value: 'seedling',
          },
          {
            title: '🌿 Budding - In Entwicklung, wird gepflegt',
            value: 'budding',
          },
          {
            title: '🌳 Evergreen - Ausgereift & etabliert',
            value: 'evergreen',
          },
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
      description: 'Wann wurde diese Idee gepflanzt?',
      initialValue: () => new Date().toISOString(),
    },
    {
      name: 'lastTended',
      title: 'Last Tended',
      type: 'datetime',
      description: 'Wann wurde dieser Eintrag zuletzt gepflegt/aktualisiert?',
    },
    {
      name: 'connectedNotes',
      title: 'Connected Notes',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'gardenEntry'}],
        },
      ],
      description: 'Vernetze verwandte Gedanken & Ideen',
    },

    // ═══ STANDARD FELDER ═══

    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      description: 'Kurze Zusammenfassung (150-200 Zeichen)',
    },
    {
      name: 'body',
      title: 'Body',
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
      name: 'seo',
      title: 'SEO Settings',
      type: 'object',
      fields: [
        {
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'string',
        },
        {
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
          rows: 3,
        },
      ],
      options: {
        collapsible: true,
        collapsed: true,
      },
    },
  ],

  preview: {
    select: {
      title: 'title',
      growthStage: 'growthStage',
      author: 'author.name',
      media: 'mainImage',
    },
    prepare(selection) {
      const {title, growthStage, author} = selection
      const stageEmoji = {
        seedling: '🌱',
        budding: '🌿',
        evergreen: '🌳',
      }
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
