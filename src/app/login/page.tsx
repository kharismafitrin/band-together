'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
export default function Login() {
 const [busy,setBusy]=useState(false); const [error,setError]=useState('');
 async function login(){setBusy(true);setError('');try {const {error}=await createClient().auth.signInWithOAuth({provider:'google',options:{redirectTo:window.location.origin+'/auth/callback'}});if(error)throw error;}catch{setError('Unable to sign in. Please try again.');setBusy(false);}}
 return <main className="min-h-screen grid place-items-center bg-[#FFFBF5] p-6 text-[#645064]"><section className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-sm"><div className="text-5xl">🐰🐥</div><h1 className="mt-5 text-3xl font-bold">Band Together</h1><p className="my-4">Two little learners, one big dream.</p><button disabled={busy} onClick={login} className="w-full rounded-2xl bg-[#F5D6E5] p-4 font-semibold disabled:opacity-50">{busy?'Connecting…':'Continue with Google'}</button>{error&&<p role="alert" className="mt-4">{error}</p>}</section></main>;
}
