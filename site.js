(function () {
  var root = document.documentElement;
  var langBtn = document.querySelector('#lang-toggle');
  var themeBtn = document.querySelector('#theme-toggle');
  var dialog = document.querySelector('#qr-dialog');
  var qrImage = document.querySelector('#qr-image');
  var qrTitle = document.querySelector('#qr-title');

  var qrSources = { wechat: '/wechat-qr.webp', xiaohongshu: '/xiaohongshu-qr.webp', douyin: '/douyin-qr.webp' };
  var qrAlts = { wechat: '微信二维码', xiaohongshu: '小红书二维码', douyin: '抖音二维码' };
  var qrAltsEn = { wechat: 'WeChat QR code', xiaohongshu: 'Xiaohongshu QR code', douyin: 'Douyin QR code' };
  var qrDims = { wechat: [609, 900], xiaohongshu: [659, 900], douyin: [603, 900] };

  var stored = localStorage.getItem('jobo-theme');
  var dark = stored ? stored === 'dark' : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  var lang = localStorage.getItem('jobo-language') === 'en' ? 'en' : 'zh';
  var currentQr = null;

  function renderTheme() {
    root.dataset.theme = dark ? 'dark' : 'light';
    if (themeBtn) themeBtn.setAttribute('aria-label', dark ? (lang === 'zh' ? '切换到浅色' : 'Switch to light') : (lang === 'zh' ? '切换到深色' : 'Switch to dark'));
  }

  function renderLanguage() {
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-zh][data-en]').forEach(function (node) {
      if (node.children.length === 0) node.textContent = node.dataset[lang];
    });
    document.querySelectorAll('[data-alt-zh][data-alt-en]').forEach(function (node) {
      node.alt = lang === 'zh' ? node.dataset.altZh : node.dataset.altEn;
    });
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    var title = lang === 'zh' ? root.dataset.titleZh : root.dataset.titleEn;
    if (title) document.title = title;
    if (dialog && dialog.open && qrTitle) qrTitle.textContent = currentQr ? (lang === 'zh' ? qrAlts[currentQr] : qrAltsEn[currentQr]) : '';
    renderTheme();
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      dark = !dark;
      localStorage.setItem('jobo-theme', dark ? 'dark' : 'light');
      renderTheme();
    });
  }

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      lang = lang === 'zh' ? 'en' : 'zh';
      localStorage.setItem('jobo-language', lang);
      renderLanguage();
    });
  }

  if (dialog && qrImage && qrTitle) {
    document.querySelectorAll('[data-qr]').forEach(function (button) {
      button.addEventListener('click', function () {
        currentQr = button.dataset.qr;
        qrTitle.textContent = lang === 'zh' ? qrAlts[currentQr] : qrAltsEn[currentQr];
        qrImage.setAttribute('width', qrDims[currentQr][0]);
        qrImage.setAttribute('height', qrDims[currentQr][1]);
        qrImage.src = qrSources[currentQr];
        qrImage.alt = lang === 'zh' ? qrAlts[currentQr] : qrAltsEn[currentQr];
        dialog.showModal();
      });
    });
    var closeBtn = document.querySelector('#qr-close');
    if (closeBtn) closeBtn.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
  }

  renderLanguage();
})();
