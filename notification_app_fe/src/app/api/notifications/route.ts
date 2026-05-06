import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

function getToken() {
  try {
    const authPath = path.join(process.cwd(), '../authresponse.txt');
    const authData = JSON.parse(fs.readFileSync(authPath, 'utf8'));
    return authData.access_token;
  } catch (e) {
    console.error("Failed to read token", e);
    return "";
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page') || '1';
  const limit = searchParams.get('limit') || '10';
  const type = searchParams.get('notification_type') || '';

  let apiUrl = `http://20.207.122.201/evaluation-service/notifications?page=${page}&limit=${limit}`;
  if (type) apiUrl += `&notification_type=${type}`;

  const token = getToken();

  try {
    const res = await fetch(apiUrl, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (!res.ok) {
        return NextResponse.json({ error: 'Failed to fetch' }, { status: res.status });
    }
    
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
