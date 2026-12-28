import { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

// 개발 중 HMR로 모듈이 다시 로드되어도 연결을 재사용한다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

/** 링크 클릭 수를 1 늘린다. MONGODB_URI가 없으면 집계를 건너뛴다. */
export async function recordClick(linkId: string): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MONGODB_URI가 없어 클릭 수를 저장하지 않았습니다.");
    return;
  }

  try {
    const client = (globalForMongo.mongoClient ??= new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    }));
    await client
      .db(process.env.MONGODB_DB || "linknamu")
      .collection<ClickDoc>("clicks")
      .updateOne(
        { _id: linkId },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true },
      );
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
  }
}
