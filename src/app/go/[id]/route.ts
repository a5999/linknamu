import { after } from "next/server";
import { profile } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

/** 이동 없이 클릭 수만 집계한다. (메일 링크용) */
export async function POST(_request: Request, { params }: RouteContext<"/go/[id]">) {
  const { id } = await params;
  const link = profile.links.find((item) => item.id === id);
  if (!link) return new Response("Not Found", { status: 404 });

  after(() => recordClick(link.id));

  return new Response(null, { status: 204 });
}

export async function GET(_request: Request, { params }: RouteContext<"/go/[id]">) {
  const { id } = await params;
  const link = profile.links.find((item) => item.id === id);
  if (!link) return new Response("Not Found", { status: 404 });

  // 이동을 늦추지 않도록 응답을 보낸 뒤에 집계한다.
  after(() => recordClick(link.id));

  return new Response(null, {
    status: 302,
    headers: { Location: link.url, "Cache-Control": "no-store" },
  });
}
