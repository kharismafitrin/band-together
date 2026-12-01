import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
export async function POST(request: NextRequest){if(request.headers.get('origin')!==request.nextUrl.origin)return new NextResponse('Forbidden',{status:403});const {error}=await (await createClient()).auth.signOut({scope:'local'});if(error)return new NextResponse('Sign out failed',{status:500});return NextResponse.redirect(new URL('/login',request.url),303);}
