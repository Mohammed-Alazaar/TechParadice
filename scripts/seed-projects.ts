// Upserts only the WordPress client projects. Unlike `npm run seed`, it does
// not touch blog posts, services, or any other case study.
import dotenv from "dotenv"
dotenv.config({ path: ".env.local" })
dotenv.config()
import mongoose from "mongoose"
import CaseStudyModel from "../src/lib/models/CaseStudy"
import { wordpressProjects } from "./data/wordpress-projects"

const MONGODB_URI = process.env.MONGODB_URI
if (!MONGODB_URI) throw new Error("MONGODB_URI not set in .env.local")

async function run() {
  await mongoose.connect(MONGODB_URI!)
  const result = await CaseStudyModel.bulkWrite(
    wordpressProjects.map((study) => ({
      updateOne: { filter: { slug: study.slug }, update: { $set: study }, upsert: true },
    })),
  )
  console.log(
    `Projects: ${result.upsertedCount} created, ${result.modifiedCount} updated, ${result.matchedCount} matched`,
  )
  await mongoose.disconnect()
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
