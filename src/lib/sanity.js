import { createClient } from "@sanity/client"
import imageUrlBuilder from "@sanity/image-url"

export const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
export const dataset = import.meta.env.VITE_SANITY_DATASET || "production"

export const client = projectId
  ? createClient({
      projectId,
      dataset,
      useCdn: true,
      apiVersion: "2024-01-01",
    })
  : null

const builder = client ? imageUrlBuilder(client) : null

export function urlFor(source) {
  if (!builder || !source) return null
  return builder.image(source)
}
