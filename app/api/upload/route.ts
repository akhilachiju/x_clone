import { NextRequest, NextResponse } from 'next/server';
import { uploadToS3, initializeS3 } from '@/lib/s3';

export async function POST(request: NextRequest) {
  try {
    await initializeS3();
    
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const key = `${Date.now()}-${file.name}`;
    const result = await uploadToS3(buffer, key, file.type);
    
    console.log('Upload result:', { key, result });
    
    return NextResponse.json({ url: key, key });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
