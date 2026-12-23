// Washi Paper theme: swaps emoji in the app's text for small line icons, and drops the purely
// decorative ones (hearts, sparkles, party). Star ratings, check marks and the close × stay.
(function () {
  var P = {
    mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    speaker: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    pin: '<path d="M12 21s7-6.3 7-12a7 7 0 0 0-14 0c0 5.7 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    yen: '<path d="m6 4 6 8 6-8M12 12v8M8 13h8M8 16.5h8"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    share: '<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 13v6h14v-6"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h3"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 5 5"/>',
    hand: '<path d="M8 12V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.5-4a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    plane: '<path d="M3 14 21 6l-4 14-5-5-3 4v-5z"/>',
    train: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9.5" cy="14" r=".6"/><circle cx="14.5" cy="14" r=".6"/>',
    bowl: '<path d="M3 11h18a9 9 0 0 1-18 0zM8 11V4M12 11V3M16 11V5"/>',
    alert: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>',
    bag: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5h6v2"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>',
    keyboard: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"/>',
    slow: '<path d="M3 17h13a5 5 0 0 0-10-3"/><path d="M16 17c2 0 4-1 4-3h-4"/>'
  };
  var MAP = {
    '🎙': 'mic', '🎤': 'mic', '🔊': 'speaker', '🔈': 'speaker', '🧭': 'compass', '📷': 'camera', '📸': 'camera',
    '🌐': 'globe', '📋': 'copy', '📍': 'pin', '🔗': 'link', '🗺': 'map', '🗾': 'map', '🎬': 'film', '💴': 'yen',
    '✏': 'pencil', '✎': 'pencil', '📅': 'calendar', '🔒': 'lock', '📤': 'share', '🌙': 'moon', '💳': 'card',
    '👥': 'people', '🙋': 'hand', '🗣': 'chat', '💬': 'chat', '⛶': 'expand', '✈': 'plane', '🚆': 'train',
    '🚃': 'train', '🍜': 'bowl', '🍽': 'bowl', '⚠': 'alert', '🧳': 'bag', '🐢': 'slow', '⭐': 'star', '⌨': 'keyboard', '🤖': 'chat'
  };
  var DROP = '💛❤🎉✨👀🌸';  // decorative only
  var keys = Object.keys(MAP).concat(DROP.match(/./gu));
  var RE = new RegExp('(' + keys.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')\\uFE0F?\\s?', 'gu');
  var SKIP = {SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, TITLE: 1, CANVAS: 1, SVG: 1};

  function svg(name) {
    var s = document.createElement('span');
    s.className = 'wi'; s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<svg viewBox="0 0 24 24">' + P[name] + '</svg>';
    return s;
  }
  function fixText(t) {
    var v = t.nodeValue; if (!v || !RE.test(v)) return; RE.lastIndex = 0;
    var p = t.parentNode; if (!p || SKIP[p.nodeName.toUpperCase()] || (p.closest && p.closest('[contenteditable],.no-washi'))) return;
    var frag = document.createDocumentFragment(), last = 0, m, changed = false;
    while ((m = RE.exec(v))) {
      var e = m[1], name = MAP[e];
      if (m.index > last) frag.appendChild(document.createTextNode(v.slice(last, m.index)));
      if (name) frag.appendChild(svg(name));
      last = m.index + m[0].length; changed = true;
      // keep a space after a dropped emoji that sat between words
      if (!name && m.index > 0 && last < v.length && !/\s$/.test(v.slice(0, m.index))) frag.appendChild(document.createTextNode(' '));
    }
    if (!changed) return;
    if (last < v.length) frag.appendChild(document.createTextNode(v.slice(last)));
    p.replaceChild(frag, t);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1 || SKIP[root.nodeName.toUpperCase()]) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], n;
    while ((n = w.nextNode())) if (RE.test(n.nodeValue)) { RE.lastIndex = 0; list.push(n); }
    list.forEach(fixText);
    // aria-labels and titles stay readable without emoji
    if (root.querySelectorAll) root.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function (el) {
      ['aria-label', 'title', 'placeholder'].forEach(function (a) { var v = el.getAttribute(a); if (v && RE.test(v)) { RE.lastIndex = 0; el.setAttribute(a, v.replace(RE, '').trim()); } });
    });
  }
  var queued = [], timer = 0;
  function flush() { timer = 0; var q = queued; queued = []; q.forEach(walk); }
  function start() {
    walk(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') queued.push(m.target);
        else m.addedNodes.forEach(function (n) { queued.push(n); });
      });
      if (!timer) timer = requestAnimationFrame(flush);
    }).observe(document.body, {childList: true, subtree: true, characterData: true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
