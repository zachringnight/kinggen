export const runtime = 'edge';

export function GET() {
  const noIndex = process.env.NEXT_PUBLIC_NO_INDEX === 'true';
  const body = noIndex
    ? 'User-agent: *\nDisallow: /'
    : 'User-agent: *\nAllow: /';
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
