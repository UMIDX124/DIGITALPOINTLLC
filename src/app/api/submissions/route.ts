import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Auth check using environment variable
const getAdminKey = () => process.env.ADMIN_KEY;

export async function GET(request: NextRequest) {
  try {
    const adminKey = getAdminKey();
    
    // Return error if ADMIN_KEY not configured
    if (!adminKey) {
      console.error('ADMIN_KEY environment variable not set');
      return NextResponse.json(
        { success: false, message: 'Server configuration error' },
        { status: 500 }
      );
    }
    
    const urlKey = new URL(request.url).searchParams.get('key');

    if (urlKey !== adminKey) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const submissions = await db.auditSubmission.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      success: true,
      count: submissions.length,
      submissions,
    });
  } catch (error) {
    console.error('Error fetching submissions:', error);

    return NextResponse.json(
      { success: false, message: 'Error fetching submissions' },
      { status: 500 }
    );
  }
}
