import { defineField, defineType } from "sanity"

export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "desc",
      title: "Short Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "image",
      title: "Project Screenshot / Mockup",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "url",
      title: "Checkout / Live URL",
      type: "url",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display Order (1, 2, 3...)",
      type: "number",
      initialValue: 1,
    }),
  ],
})
