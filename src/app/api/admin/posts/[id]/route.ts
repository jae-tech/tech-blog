import { revalidatePath } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";
import {
  deletePost,
  PostInputSchema,
  updatePost,
  upsertTags,
} from "@/features/posts/post.mutations";
import { createClient } from "@/lib/supabase/server";

const IdSchema = z.string().uuid();

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await requireUser()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const { tagSlugs, ...rest } = body;

  const parsed = PostInputSchema.partial().safeParse(rest);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.message }, { status: 400 });
  }

  const post = await updatePost(id, parsed.data);
  // 상태만 바꾸는 요청(예: 발행 취소)은 tagSlugs를 보내지 않으므로 태그를 유지한다
  if (Array.isArray(tagSlugs)) {
    await upsertTags(id, tagSlugs);
  }

  revalidatePath("/", "layout");
  return NextResponse.json({ id: post.id });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await requireUser()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  if (!IdSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  await deletePost(id);
  revalidatePath("/", "layout");
  return new NextResponse(null, { status: 204 });
}
