// app/api/homepage/route.ts
import { NextResponse } from 'next/server';
import { getHomepageData } from '@/services/homepageService';

export async function GET() {
  try {
    const { panelMap, productMap } = await getHomepageData();

    return NextResponse.json({ success: true, panelMap, productMap });
  } catch (error) {
    console.error('Homepage API Error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch homepage data',
        error: (error as Error).message,
      },
      { status: 500 }
    );
  }
}
