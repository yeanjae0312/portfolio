(function () {
  // ----- 현재 보고 있는 섹션을 메뉴에 표시 -----
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = links
    .map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    })
    .filter(Boolean);
  if (!sections.length) return;

  function setCurrent(id) {
    links.forEach(function (link) {
      if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  // 화면 위쪽 30% 선을 지난 마지막 섹션이 현재 섹션이다.
  // 맨 아래까지 내리면 짧은 마지막 섹션은 그 선에 닿지 못하므로 따로 처리한다.
  function update() {
    var doc = document.documentElement;
    var atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
    var current = sections[0];

    if (atBottom) {
      current = sections[sections.length - 1];
    } else {
      var line = window.innerHeight * 0.3;
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= line) current = section;
      });
    }
    setCurrent(current.id);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      update();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', update);
  update();
})();

// ----- 캡처 이미지를 누르면 크게 보기 -----
(function () {
  var images = document.querySelectorAll('.shot img');
  if (!images.length || !window.HTMLDialogElement) return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', '이미지 크게 보기');
  var big = document.createElement('img');
  dialog.appendChild(big);
  document.body.appendChild(dialog);

  // 이미지든 바깥이든 누르면 닫는다. Esc 는 dialog 가 처리한다.
  dialog.addEventListener('click', function () {
    dialog.close();
  });

  function open(img) {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    dialog.classList.toggle('lightbox--long', !!img.closest('.shot--long'));
    dialog.scrollTop = 0;
    dialog.showModal();
  }

  Array.prototype.forEach.call(images, function (img) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', function () {
      open(img);
    });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(img);
      }
    });
  });
})();
