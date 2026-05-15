import { NextRequest, NextResponse } from "next/server";
import { compare, hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function PUT(request: NextRequest) {
  try {
    await requireAuth();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { currentPassword, newUsername, newPassword } = await request.json();

  if (!currentPassword) {
    return NextResponse.json({ error: "请输入当前密码" }, { status: 400 });
  }

  const user = await prisma.adminUser.findFirst();
  if (!user) {
    return NextResponse.json({ error: "用户不存在" }, { status: 404 });
  }

  const valid = await compare(currentPassword, user.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: "当前密码错误" }, { status: 401 });
  }

  const updateData: { username?: string; passwordHash?: string } = {};

  if (newUsername && newUsername !== user.username) {
    updateData.username = newUsername;
  }

  if (newPassword) {
    updateData.passwordHash = await hash(newPassword, 12);
  }

  if (Object.keys(updateData).length === 0) {
    return NextResponse.json({ error: "没有需要修改的内容" }, { status: 400 });
  }

  await prisma.adminUser.update({
    where: { id: user.id },
    data: updateData,
  });

  return NextResponse.json({ success: true });
}
