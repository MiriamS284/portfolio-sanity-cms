export default {
  // Der "name" ist die interne ID - immer kleinbuchstaben, keine Leerzeichen
  name: 'author',

  // Der "title" wird im Studio angezeigt
  title: 'Author',

  // "type: document" bedeutet: Das ist ein Hauptinhalt (wie eine Tabelle in einer DB)
  type: 'document',

  // "fields" = die einzelnen Felder/Spalten
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string', // Einfacher Text
      validation: (Rule) => Rule.required(), // Pflichtfeld!
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug', // Slug = URL-freundlicher Text (z.B. "miriam-sparbrod")
      options: {
        source: 'name', // Wird automatisch aus "name" generiert
        maxLength: 96,
      },
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image', // Bild-Upload
      options: {
        hotspot: true, // Du kannst den Fokus-Punkt im Bild setzen
      },
    },
    {
      name: 'bio',
      title: 'Bio',
      type: 'array', // Array = mehrere Absätze möglich
      of: [
        {
          type: 'block', // "block" = Rich Text Editor (fett, kursiv, etc.)
        },
      ],
    },
    {
      name: 'email',
      title: 'Email',
      type: 'string',
    },
    {
      name: 'github',
      title: 'GitHub URL',
      type: 'url', // Validiert automatisch URLs
    },
    {
      name: 'linkedin',
      title: 'LinkedIn URL',
      type: 'url',
    },
  ],

  // "preview" bestimmt, wie es in der Liste angezeigt wird
  preview: {
    select: {
      title: 'name',
      media: 'image',
    },
  },
}
