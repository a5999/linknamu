import { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

export type ClickCounts = Record<string, number>;

// 개발 중 HMR로 모듈이 다시 로드되어도 연결을 재사용한다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

/** clicks 컬렉션을 돌려준다. MONGODB_URI가 없으면 null. */
function getCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MONGODB_URI가 없어 클릭 수 기능을 건너뜁니다.");
    return null;
  }

  const client = (globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  }));
  return client.db(process.env.MONGODB_DB || "linknamu").collection<ClickDoc>("clicks");
}

/** 여러 링크의 클릭 수를 한 번에 가져온다. 기록이 없는 링크는 0이다. */
export async function getClickCounts(linkIds: string[]): Promise<ClickCounts> {
  const counts: ClickCounts = Object.fromEntries(linkIds.map((id) => [id, 0]));
  const docs = await getCollection()
    ?.find({ _id: { $in: linkIds } })
    .toArray();
  docs?.forEach(({ _id, count }) => (counts[_id] = count));
  return counts;
}

/** 링크 클릭 수를 1 늘린다. 실패해도 링크 이동을 막지 않는다. */
export async function recordClick(linkId: string): Promise<void> {
  try {
    await getCollection()?.updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
  }
}
