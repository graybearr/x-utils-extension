export interface TweetInfo {
    userId: string;
    tweetId: string;
}

export function getTweetInfoFromArticle(article: Element): TweetInfo | null {
    const timeLink = article.querySelector('a[href*="/status/"] time');
    if (timeLink) {
        const match = timeLink.closest('a')?.href.match(/(?:twitter|x)\.com\/([^/]+)\/status\/(\d+)/);
        if (match) return { userId: match[1], tweetId: match[2] };
    }

    for (const link of article.querySelectorAll('a[href*="/status/"]')) {
        const match = (link as HTMLAnchorElement).href.match(/(?:twitter|x)\.com\/([^/]+)\/status\/(\d+)/);
        if (match) return { userId: match[1], tweetId: match[2] };
    }

    return null;
}

export function getTweetInfoFromUrl(): TweetInfo | null {
    const match = window.location.pathname.match(/\/([^/]+)\/status\/(\d+)/);
    if (match) return { userId: match[1], tweetId: match[2] };
    return null;
}