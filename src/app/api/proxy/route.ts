import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const targetUrl = searchParams.get('url');

    if (!targetUrl) {
        return new NextResponse('Missing URL parameter', { status: 400 });
    }

    try {
        const response = await fetch(targetUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            },
        });

        if (!response.ok) {
            return new NextResponse(`Failed to fetch: ${response.statusText}`, { status: response.status });
        }

        const contentType = response.headers.get('content-type') || 'text/html';
        let content = await response.text();

        // Simple trick to fix relative paths: Inject <base> tag
        // Only do this for HTML content
        if (contentType.includes('text/html')) {
            const baseTag = `<base href="${targetUrl}">`;
            const headTag = '<head>';
            if (content.includes(headTag)) {
                content = content.replace(headTag, `${headTag}${baseTag}`);
            } else {
                // If no head tag, just prepend it (less likely for valid HTML but safe fallback)
                content = `${baseTag}${content}`;
            }
        }

        return new NextResponse(content, {
            status: 200,
            headers: {
                'Content-Type': contentType,
            },
        });
    } catch (error) {
        return new NextResponse(`Error fetching URL: ${error instanceof Error ? error.message : 'Unknown error'}`, { status: 500 });
    }
}
