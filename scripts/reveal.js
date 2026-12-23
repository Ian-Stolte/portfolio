/* Fades elements in as they scroll into view
   Modes: default fades out again when scrolled past, "dim" only dims, "once" stays visible */
(function () {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var noIO = !('IntersectionObserver' in window);
    var HIDE_DELAY = 250; // ms before fading out, so quick scrolls don't flicker

    function reveal(nodes, options, mode) {
        if (!nodes.length) return;

        if (reduceMotion || noIO) {
            nodes.forEach(function (el) {
                el.classList.add('is-visible');
                if (mode === 'dim') el.classList.add('was-visible');
            });
            return;
        }

        var hideTimers = new WeakMap();

        var io = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                var el = entry.target;

                if (mode === 'once') {
                    if (!entry.isIntersecting) return;
                    el.classList.add('is-visible');
                    obs.unobserve(el);
                    return;
                }

                if (entry.isIntersecting) {
                    var pending = hideTimers.get(el);
                    if (pending) {
                        clearTimeout(pending);
                        hideTimers.delete(el);
                    }
                    el.classList.add('is-visible');
                    if (mode === 'dim') el.classList.add('was-visible');
                } else if (!hideTimers.has(el)) {
                    hideTimers.set(el, setTimeout(function () {
                        el.classList.remove('is-visible');
                        hideTimers.delete(el);
                    }, HIDE_DELAY));
                }
            });
        }, options);

        nodes.forEach(function (el) { io.observe(el); });
    }

    // Project cards
    reveal(document.querySelectorAll('.game-card'), {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.15
    });

    // About Me, which waits until it's further up the screen
    reveal(document.querySelectorAll('#aboutme'), {
        rootMargin: '0px 0px -25% 0px',
        threshold: 0
    });

    // Art page tiles
    reveal(document.querySelectorAll('.art-image'), {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.5
    }, 'dim');

    // Art page section headings
    reveal(document.querySelectorAll('.section-heading'), {
        rootMargin: '0px 0px -8% 0px',
        threshold: 1
    }, 'dim');
})();
