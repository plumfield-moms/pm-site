import { z } from "astro/zod"

const bookReviewSchema = z.object({
  title: z.string(),
  author: z.array(z.string()),
})

export { bookReviewSchema }
