(() => {
  'use strict';

  const supportedPage = () => location.origin === 'https://www.chess.com' &&
    /^\/(?:events\/(?!embed(?:\/|$))[^/]+(?:\/[^/]+)*\/?|analysis\/?)$/.test(location.pathname);
  if (window.top !== window || location.origin !== 'https://www.chess.com') return;
  if (!supportedPage() && !/^\/events\/?$/.test(location.pathname)) return;

  function moveLabel(list, isEventReplay) {
    const active = list.querySelectorAll('.node-highlight-content.selected');
    if (active.length !== 1) return '';
    const move = active[0].closest('.node[data-node]');
    if (!move) return '';
    const white = move.classList.contains('white-move');
    if (white === move.classList.contains('black-move')) return '';
    const san = [...active[0].childNodes]
      .filter(node => node.nodeType === Node.TEXT_NODE)
      .map(node => node.textContent)
      .join('').trim();
    if (!/^(?:O-O(?:-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?)[+#]?$/.test(san)) return '';

    const row = move.parentElement;
    if (row.matches('.inline-move') && row.closest('.variation-line')) {
      return 'Variation · ' + san;
    }
    if (!move.classList.contains('main-line-ply') || !row.matches('.main-line-row')) return '';

    // Events can render the same game in the generic move list after a
    // variation. The route supplies game context and the row identifies its main line.
    if (!isEventReplay) return san;
    const number = Number(row.getAttribute('data-whole-move-number'));
    if (!Number.isSafeInteger(number) || number < 1) return '';
    return number + (white ? '. ' : '... ') + san;
  }

  const badge = document.createElement('div');
  badge.id = 'recap-move-counter';
  badge.setAttribute('aria-label', 'Selected chess move');
  Object.assign(badge.style, {
    position: 'fixed', display: 'none', pointerEvents: 'none',
    transform: 'translateX(-50%)', width: '144px', height: '30px',
    boxSizing: 'border-box', border: '1px solid var(--color-border-default, #ffffff1a)',
    borderRadius: '4px', background: 'var(--color-bg-container-light, #ffffff14)',
    color: 'var(--color-text-bolder, #ffffffd9)',
    fontFamily: 'var(--font-family-system, system-ui, sans-serif)', fontSize: '15px',
    fontWeight: '700', lineHeight: '28px', textAlign: 'center', whiteSpace: 'nowrap',
    fontVariantNumeric: 'tabular-nums'
  });

  const layoutObserver = new ResizeObserver(schedule);
  let observedBoard;
  let observedColumn;

  function trackLayout(board, column) {
    if (observedBoard === board && observedColumn === column) return;
    layoutObserver.disconnect();
    observedBoard = board;
    observedColumn = column;
    if (board) layoutObserver.observe(board);
    if (column) layoutObserver.observe(column);
  }

  function readPlacement() {
    if (!supportedPage()) {
      trackLayout(null, null);
      return;
    }

    const boards = document.querySelectorAll('#board-layout-chessboard wc-chess-board');
    const board = boards.length === 1 ? boards[0] : null;
    const layout = board?.closest('.board-layout-main');
    trackLayout(board, layout);
    const fullscreen = document.fullscreenElement;
    if (!board?.id || !layout || (fullscreen && !fullscreen.contains(layout))) return;
    if (!board.checkVisibility({ visibilityProperty: true })) return;

    const lists = [...document.querySelectorAll('wc-events-move-list, wc-move-list')]
      .filter(list => list.getAttribute('board-id') === board.id &&
        list.checkVisibility({ visibilityProperty: true, opacityProperty: true }));
    if (lists.length !== 1) return;
    const label = moveLabel(lists[0], location.pathname.startsWith('/events/'));
    if (!label) return;

    const rect = board.getBoundingClientRect();
    const column = layout.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = Math.ceil(rect.bottom) + 8;
    if (rect.width < 160 || rect.top >= innerHeight || rect.bottom <= 0 ||
        x - 72 < Math.max(0, column.left) ||
        x + 72 > Math.min(innerWidth, column.right)) return;

    const hitTest = (top, allowed) =>
      top + 30 <= Math.min(innerHeight, column.bottom) &&
      [x - 70, x, x + 70].every(left =>
        [top + 2, top + 15, top + 28].every(point =>
          allowed(document.elementFromPoint(left, point))));

    if (hitTest(y, hit => hit === layout)) {
      return { host: fullscreen || document.body, label, x, y };
    }

    // Standalone Analysis places a full-width player strip below the board.
    // Use its empty center only if its actual player content stays clear.
    if (location.pathname.startsWith('/events/')) return;
    const strip = layout.querySelector(':scope > #board-layout-player-bottom');
    if (!strip) return;
    const stripRect = strip.getBoundingClientRect();
    const stripY = Math.max(y, Math.ceil(stripRect.top + (stripRect.height - 30) / 2));
    if (stripY + 30 > stripRect.bottom) return;
    const emptyStrip = hit => strip.contains(hit) &&
      hit.matches('#board-layout-player-bottom, #player-bottom, .player-component, .player-tagline, wc-captured-pieces, wc-captured-pieces > div');
    if (!hitTest(stripY, emptyStrip)) return;
    const content = strip.querySelectorAll('img, a, button, [role="button"], [data-user-block-part], .captured-pieces-cpiece');
    const occupied = [...content].some(item => {
      const r = item.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.left < x + 72 && r.right > x - 72 &&
        r.top < stripY + 30 && r.bottom > stripY;
    });
    if (!occupied) return { host: fullscreen || document.body, label, x, y: stripY };
  }

  function refresh() {
    const placement = readPlacement();
    if (!placement) {
      badge.style.display = 'none';
      return;
    }
    const { host, label, x, y } = placement;
    if (badge.parentElement !== host) host.append(badge);
    if (badge.textContent !== label) badge.textContent = label;
    badge.style.left = x + 'px';
    badge.style.top = y + 'px';
    badge.style.display = 'block';
  }

  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      refresh();
    });
  }

  new MutationObserver(records => {
    if (records.some(record => record.target !== badge && !badge.contains(record.target))) schedule();
  }).observe(document.body, {
    subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['class', 'hidden', 'style', 'data-node', 'board-id', 'data-whole-move-number']
  });
  window.addEventListener('resize', schedule);
  window.addEventListener('scroll', schedule, true);
  document.addEventListener('fullscreenchange', schedule);
  document.addEventListener('transitionend', schedule, true);
  document.addEventListener('load', schedule, true);
  window.addEventListener('pageshow', schedule);
  window.addEventListener('popstate', schedule);
  if (typeof navigation !== 'undefined') {
    navigation.addEventListener('currententrychange', schedule);
  }
  schedule();
})();
