import { NextRequest, NextResponse } from 'next/server';

// Simple rate limiting
const rateLimitMap = new Map<string, { count: number; lastRequest: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 3; // Max 3 requests per window

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  
  if (!record) {
    rateLimitMap.set(ip, { count: 1, lastRequest: now });
    return true;
  }
  
  if (now - record.lastRequest > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, lastRequest: now });
    return true;
  }
  
  if (record.count >= RATE_LIMIT_MAX) {
    return false;
  }
  
  record.count++;
  record.lastRequest = now;
  return true;
}

// Input sanitization
function sanitize(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim();
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';
    
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    
    // Sanitize and validate input
    const name = sanitize(body.name || '');
    const email = sanitize(body.email || '');
    const message = sanitize(body.message || '');
    const utmSource = body.utmSource ? sanitize(body.utmSource) : undefined;
    const utmMedium = body.utmMedium ? sanitize(body.utmMedium) : undefined;
    const utmCampaign = body.utmCampaign ? sanitize(body.utmCampaign) : undefined;

    // Validation
    if (!name || name.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid name' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { success: false, error: 'Message must be at least 10 characters' },
        { status: 400 }
      );
    }

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Add to CRM
    // For now, we'll just log it and return success
    
    console.log('Founder Contact Form Submission:', {
      name,
      email,
      message,
      utmSource,
      utmMedium,
      utmCampaign,
      timestamp: new Date().toISOString(),
      ip,
    });

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 500));

    return NextResponse.json({
      success: true,
      message: 'Message received! A founder will get back to you within 24 hours.',
    });

  } catch (error) {
    console.error('Founder contact form error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
