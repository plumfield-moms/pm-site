import { glob } from "astro/loaders"
import { defineCollection } from "astro:content"
import { bookReviewSchema } from "./types/schemas"

const bookReviews = defineCollection({
  loader: glob({
    base: "./src/collections/book-reviews/",
    pattern: ["**/*.{md,mdx}", "!**/AGENTS.md"],
  }),
  schema: bookReviewSchema,
})

export { bookReviews }
