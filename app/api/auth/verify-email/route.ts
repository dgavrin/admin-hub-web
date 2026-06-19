import { NextRequest, NextResponse } from 'next/server';

function buildLoginRedirect(
  request: NextRequest,
  params: Record<string, string>,
) {
  const url = new URL('/login', request.url);
  Object.entries(params).forEach(([key, value]) =>
    url.searchParams.set(key, value),
  );

  return NextResponse.redirect(url);
}

function buildVerifyUrl(apiBaseUrl: string, token: string) {
  const normalizedBase = apiBaseUrl.endsWith('/')
    ? apiBaseUrl
    : `${apiBaseUrl}/`;

  const url = new URL('auth/verify-email', normalizedBase);
  url.searchParams.set('token', token);

  return url;
}

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token');

  if (!token) {
    return buildLoginRedirect(request, { emailVerifyError: 'missing_token' });
  }

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiBaseUrl) {
    return buildLoginRedirect(request, {
      emailVerifyError: 'misconfigured_frontend',
    });
  }

  try {
    const verifyUrl = buildVerifyUrl(apiBaseUrl, token);
    const response = await fetch(verifyUrl.toString(), {
      method: 'GET',
      cache: 'no-store',
    });

    if (response.ok) {
      return buildLoginRedirect(request, { emailVerified: '1' });
    }

    return buildLoginRedirect(request, {
      emailVerifyError: 'invalid_or_expired_token',
    });
  } catch {
    return buildLoginRedirect(request, {
      emailVerifyError: 'server_unreachable',
    });
  }
}
