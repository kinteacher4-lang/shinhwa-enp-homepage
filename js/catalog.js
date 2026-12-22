/* 제품소개(products)·제품설치사진(gallery) 공용 동작 */
(function () {
    var $ = function (id) { return document.getElementById(id); };
    var clearHash = function () { history.replaceState(null, '', location.pathname + location.search); };
    var setup = function (dlg) {
        dlg.addEventListener('click', function (e) {
            if (e.target === dlg || e.target.closest('.dh .x')) dlg.close();
        });
        dlg.addEventListener('close', function () { document.body.style.overflow = ''; clearHash(); });
    };
    var open = function (dlg) {
        if (!dlg.open) dlg.showModal();
        document.body.style.overflow = 'hidden';
    };

    var detail = $('detail');
    if (detail) {
        setup(detail);
        // 도면은 상세 창을 열 때만 불러와 본문 글꼴이 적용되도록 페이지에 직접 넣는다
        var loadSvg = function (box) {
            fetch(box.dataset.svg).then(function (r) {
                if (!r.ok) throw new Error(r.status);
                return r.text();
            }).then(function (t) { box.innerHTML = t; }).catch(function () {
                box.innerHTML = '<img src="' + box.dataset.svg + '" alt="">';
            });
        };
        var showProduct = function (id) {
            var t = $('d-' + id);
            if (!t) return;
            $('detailName').textContent = t.dataset.name;
            $('detailBody').replaceChildren(t.content.cloneNode(true));
            $('detailBody').querySelectorAll('[data-svg]').forEach(loadSvg);
            open(detail);
            detail.scrollTop = 0;
        };
        document.querySelectorAll('.cat-card').forEach(function (a) {
            a.addEventListener('click', function (e) {
                e.preventDefault();
                history.replaceState(null, '', a.getAttribute('href'));
                showProduct(a.dataset.p);
            });
        });
        var tabs = $('catTabs').children;
        var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) {
                if (!e.isIntersecting) return;
                Array.prototype.forEach.call(tabs, function (b) {
                    var on = b.dataset.c === e.target.id;
                    b.classList.toggle('on', on);
                    if (on) $('catTabs').scrollTo({ left: b.offsetLeft - 60, behavior: 'smooth' });
                });
            });
        }, { rootMargin: '-30% 0px -60% 0px' });
        document.querySelectorAll('.cat').forEach(function (s) { io.observe(s); });
        var fromHash = function () { showProduct(location.hash.slice(1)); };
        window.addEventListener('hashchange', fromHash);
        fromHash();
    }

    var viewer = $('viewer');
    if (viewer) {
        setup(viewer);
        var strip = $('viewStrip'), total = 0;
        var pos = function () { return Math.round(strip.scrollLeft / (strip.clientWidth || 1)); };
        var count = function () { $('viewCount').textContent = (pos() + 1) + ' / ' + total; };
        var go = function (d) { strip.scrollTo({ left: (pos() + d) * strip.clientWidth, behavior: 'smooth' }); };
        var cards = document.querySelectorAll('.cat-card'), fileTabs = $('fileTabs');
        var filter = function (c) {
            $('galTabs').querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.c === c); });
            cards.forEach(function (a) { a.hidden = c !== 'all' && a.dataset.c !== c; });
            if (fileTabs) {
                fileTabs.querySelectorAll('button').forEach(function (b) { b.classList.remove('on'); });
                $('galPanel').hidden = false;
                $('filePanel').hidden = true;
            }
        };
        // 목록을 내려 보던 중에 메뉴를 바꾸면 새 목록의 처음부터 보이게 한다
        var toTop = function () {
            var m = $('gallery');
            if (m.getBoundingClientRect().top < 0) m.scrollIntoView({ behavior: 'instant' });
        };
        var showPhotos = function (a) {
            var title = a.querySelector('strong').textContent, list = JSON.parse(a.dataset.i);
            total = list.length;
            $('viewName').textContent = title;
            strip.replaceChildren.apply(strip, list.map(function (x, i) {
                var im = new Image(x[1], x[2]);
                if (i) im.loading = 'lazy';
                im.src = x[0];
                im.alt = title + ' ' + (i + 1);
                if (!x[3]) return im;
                // 조감도처럼 실제 사진이 아닌 그림은 설명을 함께 보여 준다
                var f = document.createElement('figure'), c = document.createElement('figcaption');
                im.alt = title + ' ' + x[3];
                c.textContent = x[3];
                f.append(im, c);
                return f;
            }));
            $('viewPrev').hidden = $('viewNext').hidden = total < 2;
            open(viewer);
            strip.scrollLeft = 0;
            count();
        };
        $('galTabs').addEventListener('click', function (e) {
            var b = e.target.closest('button');
            if (!b) return;
            filter(b.dataset.c);
            toTop();
        });
        // PR Center: 아랫줄(자료실) 버튼을 누르면 설치사진 대신 자료 목록을 보여 준다
        if (fileTabs) fileTabs.addEventListener('click', function (e) {
            if (!e.target.closest('button')) return;
            $('galTabs').querySelectorAll('button').forEach(function (b) { b.classList.remove('on'); });
            $('galPanel').hidden = true;
            $('filePanel').hidden = false;
            toTop();
        });
        cards.forEach(function (a) {
            a.addEventListener('click', function (e) {
                e.preventDefault();
                history.replaceState(null, '', a.getAttribute('href'));
                showPhotos(a);
            });
        });
        strip.addEventListener('scroll', count, { passive: true });
        $('viewPrev').addEventListener('click', function () { go(-1); });
        $('viewNext').addEventListener('click', function () { go(1); });
        viewer.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(e.key === 'ArrowLeft' ? -1 : 1); }
        });
        var openHash = function () {
            var a = location.hash && $('c-' + location.hash.slice(1));
            if (a) { filter(a.dataset.c); showPhotos(a); }
        };
        window.addEventListener('hashchange', openHash);
        openHash();
    }
})();
