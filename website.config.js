/**
 * Site description for the shared `website-deploy` tool (installed globally: `npm link` in the
 * website-deploy folder). Page generation, validators, sitemap/robots, previews, IndexNow,
 * Google Indexing API and Search Console reports all run through it; see its README.
 * URLs, languages, guide lists, IndexNow key and expected JSON-LD types come from build/constants.js.
 */
const constants = require('./build/constants');

module.exports = {
    build: {
        site: constants,
        siteName: 'Compress Video',
        ogLogo: `${constants.SITE_URL}img/app-icon.webp`,
        // Footer "Page last updated" on a guide or the hub is that page's own date, not the homepage date.
        guideFooterDate: 'page'
    },
    // og:image is 1026×539 (SHARED_SITE_META), not the tool's default 1200×630.
    preview: {
        width: Number(constants.SHARED_SITE_META.og_image_width),
        height: Number(constants.SHARED_SITE_META.og_image_height)
    }
};
