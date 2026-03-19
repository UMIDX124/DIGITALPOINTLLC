import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Simple in-memory rate limiting (per IP)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 5; // 5 requests
const RATE_WINDOW = 60 * 60 * 1000; // 1 hour in ms

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return true;
  }
  
  if (record.count >= RATE_LIMIT) {
    return false;
  }
  
  record.count++;
  return true;
}

// Simple input sanitization
function sanitizeInput(input: string | undefined | null): string | null {
  if (!input) return null;
  // Remove potential script injection
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim()
    .slice(0, 5000); // Limit length
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';
    
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, message: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }
    
    const body = await request.json();
    
    // Validate required fields (only name, email, bottleneck required)
    if (!body.name || !body.email || !body.bottleneck) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email address' },
        { status: 400 }
      );
    }
    
    // Save form submission to database with sanitized inputs
    const submission = await db.auditSubmission.create({
      data: {
        name: sanitizeInput(body.name) || '',
        email: sanitizeInput(body.email) || '',
        company: sanitizeInput(body.company),
        website: sanitizeInput(body.website),
        businessType: sanitizeInput(body.businessType),
        adSpend: sanitizeInput(body.adSpend),
        teamSize: sanitizeInput(body.teamSize),
        bottleneck: sanitizeInput(body.bottleneck),
        services: body.services?.map((s: string) => sanitizeInput(s)).filter(Boolean).join(',') || null,
        notes: sanitizeInput(body.notes) || '',
        utmSource: sanitizeInput(body.utmSource),
        utmMedium: sanitizeInput(body.utmMedium),
        utmCampaign: sanitizeInput(body.utmCampaign),
      },
    });
    
    console.log('Audit form submission saved:', submission.id);
    
    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Audit request received successfully',
      id: submission.id,
    });
    
  } catch (error) {
    console.error('Audit form error:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred while processing your request',
      },
      { status: 500 }
    );
  }
}
