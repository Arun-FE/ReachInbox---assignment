import { Request, Response } from "express";
import { esClient, EMAIL_INDEX } from "../config/elastic";
import { log } from "../utils/logger";

export async function listEmails(req: Request, res: Response) {
  try {
    const { q, folder, account } = req.query;
    const must: any[] = [];
    if (q)
      must.push({
        multi_match: { query: q, fields: ["body_text", "subject"] },
      });
    if (folder) must.push({ term: { folder: folder } });
    if (account) must.push({ term: { accountId: account } });

    const body: any = must.length
      ? { query: { bool: { must } } }
      : { query: { match_all: {} } };

    const result = await esClient.search({
      index: EMAIL_INDEX,
      query: body.query,
      size: 100,
    });
    const hits = (result as any).body?.hits?.hits || [];
    const docs = hits.map((h: any) => h._source || h);
    res.json(docs);
  } catch (err: any) {
    log("listEmails error", err);
    res.status(500).json({ error: err.message || err });
  }
}
