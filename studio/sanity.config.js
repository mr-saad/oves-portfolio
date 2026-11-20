import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { schemaTypes } from "./schemaTypes"

export default defineConfig({
  name: "default",
  title: "Oves Portfolio Studio",

  projectId: "3ztipfan",
  dataset: "production",

  plugins: [structureTool()],

  schema: {
    types: schemaTypes,
  },
})
