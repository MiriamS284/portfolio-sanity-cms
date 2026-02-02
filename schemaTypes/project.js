export default {
  name: 'project',
  title: 'Project',
  type: 'document',

  fields: [
    {
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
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
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      description: 'Short one-liner about the project (max 80 characters)',
      validation: (Rule) => Rule.max(80),
    },
    {
      name: 'coverImage',
      title: 'Cover Image',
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
      name: 'images',
      title: 'Project Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
            },
            {
              name: 'caption',
              title: 'Caption',
              type: 'string',
            },
          ],
        },
      ],
      description: 'Screenshots, mockups, or other project images',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}],
      description: 'Detailed project description with rich text',
    },
    {
      name: 'technologies',
      title: 'Technologies Used',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        layout: 'tags', // Zeigt sie als Tags an
      },
      description: 'e.g. React, Next.js, Supabase, Tailwind CSS',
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
      type: 'string',
      description: 'e.g. Full-Stack Developer, Frontend Developer',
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
      type: 'string',
      description: 'e.g. Solo project, Team of 4',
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
              type: 'string',
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
            },
          ],
          preview: {
            select: {
              title: 'feature',
              subtitle: 'description',
            },
          },
        },
      ],
    },
    {
      name: 'challenges',
      title: 'Challenges & Solutions',
      type: 'array',
      of: [{type: 'block'}],
      description: 'What challenges did you face and how did you solve them?',
    },
    {
      name: 'links',
      title: 'Project Links',
      type: 'object',
      fields: [
        {
          name: 'live',
          title: 'Live URL',
          type: 'url',
          description: 'Link to the live project',
        },
        {
          name: 'github',
          title: 'GitHub URL',
          type: 'url',
          description: 'Link to the GitHub repository',
        },
        {
          name: 'demo',
          title: 'Demo Video URL',
          type: 'url',
          description: 'Link to a demo video (YouTube, Loom, etc.)',
        },
      ],
    },
    {
      name: 'featured',
      title: 'Featured Project',
      type: 'boolean',
      description: 'Show this project prominently on your portfolio',
      initialValue: false,
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Completed', value: 'completed'},
          {title: 'In Progress', value: 'in-progress'},
          {title: 'Maintained', value: 'maintained'},
          {title: 'Archived', value: 'archived'},
        ],
      },
      initialValue: 'completed',
    },
    {
      name: 'completedAt',
      title: 'Completed At',
      type: 'date',
      description: 'When was this project completed?',
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first (0, 1, 2, ...)',
      initialValue: 0,
    },
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'tagline',
      media: 'coverImage',
      featured: 'featured',
    },
    prepare(selection) {
      const {title, subtitle, featured} = selection
      return {
        title: featured ? `⭐ ${title}` : title,
        subtitle: subtitle,
      }
    },
  },

  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
    {
      title: 'Completion Date, New',
      name: 'completedAtDesc',
      by: [{field: 'completedAt', direction: 'desc'}],
    },
  ],
}
