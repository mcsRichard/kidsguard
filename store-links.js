// Visitors on Microsoft Edge get the Edge Add-ons listing instead of the
// Chrome Web Store one. Other browsers see the page unchanged.
(function () {
    if (!/\bEdg\//.test(navigator.userAgent)) return;

    var EDGE_URL = 'https://microsoftedge.microsoft.com/addons/detail/kidsguard-parental-cont/lappokkgnhalecdnimpggjkclkdonkch';

    document.querySelectorAll('a[href^="https://chromewebstore.google.com/"]').forEach(function (link) {
        link.href = EDGE_URL;
        // Only the text nodes, so icons inside the buttons stay as they are.
        var walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
        var node;
        while ((node = walker.nextNode())) {
            node.nodeValue = node.nodeValue
                .replace(/Chrome Web Store/g, 'Microsoft Edge Add-ons')
                .replace(/\bChrome\b/g, 'Edge');
        }
    });
})();
