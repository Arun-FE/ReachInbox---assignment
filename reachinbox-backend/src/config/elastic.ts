import { Client } from "@elastic/elasticsearch";
import { log } from "../utils/logger";
import dotenv from "dotenv";
dotenv.config();

const node = process.env.ELASTIC_NODE || "http://localhost:9200";
export const esClient = new Client({ node });
export const EMAIL_INDEX = "emails";

export async function createEmailIndex() {
  try {
    const exists = await esClient.indices.exists({ index: EMAIL_INDEX });
    // client v8 returns { body: boolean } or boolean depending on version; handle both
    const doesExist = (exists as any).body ?? exists;
    if (!doesExist) {
      await esClient.indices.create({
        index: EMAIL_INDEX,
        body: {
          mappings: {
            properties: {
              accountId: { type: "keyword" },
              folder: { type: "keyword" },
              subject: { type: "text" },
              from: { type: "keyword" },
              to: { type: "keyword" },
              body_text: { type: "text" },
              date: { type: "date" },
              ai_label: { type: "keyword" },
              indexed_at: { type: "date" },
            },
          },
        },
      });
      log("Elasticsearch index created:", EMAIL_INDEX);
    } else {
      log("Elasticsearch index exists:", EMAIL_INDEX);
    }
  } catch (err) {
    log("Error creating index:", err);
    throw err;
  }
}

export async function searchEmails(query: any) {
  return esClient.search({ index: EMAIL_INDEX, ...query });
}
