import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const cvs = {
  'ai-ml': {
    file: 'M_TAYYAB_AI_&_ML.pdf',
    downloadName: 'Muhammad_Tayyab_AI_ML_CV.pdf',
  },
  'it-support': {
    file: 'Muhammad_Tayyab_IT_Support_CV.pdf',
    downloadName: 'Muhammad_Tayyab_IT_Support_Security_CV.pdf',
  },
} as const;

export async function GET(request: Request) {
  const type = new URL(request.url).searchParams.get('type') ?? 'ai-ml';

  if (type !== 'ai-ml' && type !== 'it-support') {
    return new NextResponse('Invalid CV type', { status: 400 });
  }

  const cv = cvs[type];

  try {
    const filePath = path.join(process.cwd(), 'public', cv.file);
    
    if (!fs.existsSync(filePath)) {
      return new NextResponse('CV File not found', { status: 404 });
    }

    const fileBuffer = fs.readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Disposition': `attachment; filename="${cv.downloadName}"`,
        'Content-Type': 'application/pdf',
        'Content-Length': fileBuffer.byteLength.toString(),
        'Cache-Control': 'no-store, max-age=0, must-revalidate',
      },
    });
  } catch (error) {
    console.error("Error downloading CV:", error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
