import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { projects } from "@/lib/projects";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const projectParam = searchParams.get("project") || "";

  let slug = "balaji-imperial-corporate";
  let filename = "Balaji-Imperial-Corporate-Monograph.pdf";

  if (projectParam) {
    const matched = projects.find(
      (p) =>
        p.id.toLowerCase() === projectParam.toLowerCase() ||
        p.name.toLowerCase() === projectParam.toLowerCase() ||
        p.name.toLowerCase().includes(projectParam.toLowerCase())
    );

    if (matched) {
      slug = matched.id;
      filename = `${matched.name.replace(/[^a-zA-Z0-9]/g, "-")}-Architectural-Brochure.pdf`;
    }
  }

  const filePath = path.join(process.cwd(), "public", "brochures", `${slug}-brochure.pdf`);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "Brochure not found." }, { status: 404 });
  }

  const fileBuffer = fs.readFileSync(filePath);

  return new NextResponse(fileBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
