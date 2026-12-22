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

export function getTranslationLang(article: Element): string | null {
    const text = article.querySelector('[data-testid="tweetText"]');
    if (!text || text.closest('article') !== article || text.closest('[role="link"], [data-testid="quoteTweet"]')) return null;

    // 번역된 본문 바로 앞에는 Grok 아이콘, 원문 언어, 원본 보기 버튼이 함께 표시됨
    const translation = text.previousElementSibling ?? text.parentElement?.previousElementSibling;
    if (!translation?.querySelector(':scope > svg path[d^="M12.745 20.54"]')) return null;
    if (!translation.querySelector(':scope > span')?.textContent?.trim()) return null;
    if (!translation.querySelector(':scope > button[aria-label]')) return null;

    const lang = text.getAttribute('lang')?.split('-')[0].toLowerCase();
    return lang && /^[a-z]{2}$/.test(lang) ? lang : null;
}

export function getTweetInfoFromUrl(): TweetInfo | null {
    const match = window.location.pathname.match(/\/([^/]+)\/status\/(\d+)/);
    if (match) return { userId: match[1], tweetId: match[2] };
    return null;
}
