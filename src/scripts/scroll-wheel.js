/* ──────────────────────────────────────────────────────────────
   wickedagile — wheel streamliner. With scroll-snap:mandatory and the tall
   pinned sections (the IDE track, the article track, the about chapters), a
   mouse WHEEL pixel-scrolls slowly and feels endless. This converts a
   discrete wheel notch into a jump to the NEXT snap point — one section /
   package / article / chapter per notch, or one screen of a section taller
   than the window. Trackpad and momentum scrolling
   (small, dense deltas) are left to the native snap so they still feel good.
   Disabled under prefers-reduced-motion.
   ────────────────────────────────────────────────────────────── */
(function(){
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var COOLDOWN = 480, last = 0, animating = false;
  var SEL = '.snap-section,.ide-step,.art-step,.chapter.chapter-shell,.same-garden,.footer';

  /* every snap point, top to bottom: where it lands (top) and what it covers on the page (start to end).
     Points that land in the same place count once: the shortest wins, so a track gives way to its first step. */
  function snapPoints(){
    var pts = Array.prototype.slice.call(document.querySelectorAll(SEL)).map(function(el){
      var r = el.getBoundingClientRect(), sm = parseInt(getComputedStyle(el).scrollMarginTop, 10) || 0;
      return { top: Math.round(r.top + window.scrollY - sm), start: r.top + window.scrollY, end: r.bottom + window.scrollY };
    });
    pts.sort(function(a, b){ return a.top - b.top || a.end - b.end; });
    return pts.filter(function(p, i){ return i === 0 || p.top !== pts[i - 1].top; });
  }

  /* A section taller than the screen is read a screen at a time (less an overlap that clears the fixed
     topbar), stopping at its end; the next notch then leaves it. Going up mirrors it. */
  function go(dir){
    var pts = snapPoints(), y = window.scrollY, vh = window.innerHeight, page = Math.round(vh * .85);
    var cur = null, next = null, target, i;
    if(dir > 0){
      for(i = 0; i < pts.length; i++){ if(pts[i].top > y + 6){ next = pts[i]; break; } cur = pts[i]; }
      target = next ? next.top : document.body.scrollHeight;
      if(cur && cur.end > y + vh + 6 && !(next && next.start < y + vh)) target = Math.min(y + page, Math.round(cur.end - vh));
    } else {
      for(i = pts.length - 1; i >= 0; i--){ if(pts[i].top < y - 6){ cur = pts[i]; break; } }
      target = cur ? Math.max(cur.top, Math.min(y - page, Math.round(cur.end - vh))) : 0;
    }
    animating = true;
    window.scrollTo({ top: target, behavior: 'smooth' });
    window.setTimeout(function(){ animating = false; }, COOLDOWN);
  }

  window.addEventListener('wheel', function(e){
    /* mouse wheel = line/page deltaMode, or a large discrete pixel delta */
    var isWheel = e.deltaMode !== 0 || Math.abs(e.deltaY) >= 50;
    if(!isWheel) return;                                  /* trackpad → native snap */
    if(Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; /* horizontal intent */
    e.preventDefault();
    var now = Date.now();
    if(animating || now - last < COOLDOWN) return;
    last = now;
    go(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });
})();
