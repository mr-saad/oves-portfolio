/**
 * Sanity Project Schema Definition
 * 
 * If you use Sanity Studio or Manage schema:
 * Document Type: project
 */
export default {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "desc",
      title: "Short Description",
      type: "text",
      rows: 2,
    },
    {
      name: "image",
      title: "Project Screenshot / Mockup",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "url",
      title: "Checkout / Live URL",
      type: "url",
    },
    {
      name: "order",
      title: "Display Order (1, 2, 3...)",
      type: "number",
      initialValue: 1,
    },
  ],
}
