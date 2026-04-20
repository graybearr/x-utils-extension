import { getTweetInfoFromArticle, getTweetInfoFromUrl, TweetInfo } from "../utils/tweet";
import { createMenuItem } from "../utils/menu";

function injectViewQuotesButton(menu: Element, capturedInfo: TweetInfo | null): void {
    if (menu.querySelector('[data-view-quote]')) return;

    const item = createMenuItem(menu, {
        dataAttr: 'data-view-quote',
        svgPath: 'M12 6c3.79 0 7.17 2.13 8.82 5.5C19.17 14.87 15.79 17 12 17s-7.17-2.13-8.82-5.5C4.83 8.13 8.21 6 12 6m0-2C7 4 2.73 7.11 1 11.5 2.73 15.89 7 19 12 19s9.27-3.11 11-7.5C21.27 7.11 17 4 12 4zm0 5c1.38 0 2.5 1.12 2.5 2.5S13.38 14 12 14s-2.5-1.12-2.5-2.5S10.62 9 12 9m0-2c-2.48 0-4.5 2.02-4.5 4.5S9.52 16 12 16s4.5-2.02 4.5-4.5S14.48 7 12 7z',
        label: chrome.i18n.getMessage('viewQuotesBtn'),
        onClick: () => {
            const info = capturedInfo ?? getTweetInfoFromUrl();
            if (info) {
                const path = `/${info.userId}/status/${info.tweetId}/quotes`;
                history.pushState(null, '', path);
                window.dispatchEvent(new PopStateEvent('popstate', { state: null }));
            }
        }
    });

    if (item) menu.appendChild(item);
}

export function initViewQuotes(cachedSettings: Record<string, boolean>): void {
    document.addEventListener('click', (e) => {
        if (!cachedSettings['viewquotes']) return;

        const btn = (e.target as HTMLElement).closest('button') as HTMLElement | null;
        if (!btn || !btn.matches('[data-testid="retweet"], [data-testid="unretweet"]')) return;

        const article = btn.closest('article');
        const capturedInfo = article ? getTweetInfoFromArticle(article) : null;

        let tries = 0;
        const interval = setInterval(() => {
            tries++;
            const menu = document.querySelector('[data-testid="Dropdown"]') || document.querySelector('[role="menu"]');
            if (menu) { clearInterval(interval); injectViewQuotesButton(menu, capturedInfo); }
            if (tries > 20) clearInterval(interval);
        }, 50);
    }, true);

}
