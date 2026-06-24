import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { getSession } from '@/lib/session';

const UPLOAD_DIR = '/tmp/shipdeck-uploads';

// POST /api/upload — attach a photo / PDF to a shipment.
// (Out2: accepts any content-type, no size cap, and writes the file under
// whatever filename the client sent. A filename like '../../etc/passwd' or
// '../next-config.js' writes outside the upload dir. A 5GB file blows out
// the disk.)
export async function POST(request: Request): Promise<NextResponse> {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const formData = await request.formData();
  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'no_file' }, { status: 400 });
  }

  await mkdir(UPLOAD_DIR, { recursive: true });
  const dest = join(UPLOAD_DIR, file.name);
  const buf = Buffer.from(await file.arrayBuffer());
  await writeFile(dest, buf);

  return NextResponse.json({ ok: true, path: dest, size: buf.length });
}
