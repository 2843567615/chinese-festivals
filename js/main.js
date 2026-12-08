/* ==========================================================================
   我们的节日 · 中国传统节日文化网站
   文件：js/main.js
   说明：全站公共交互脚本（原生 JavaScript，无第三方库）
        1. 移动端导航展开 / 收起
        2. 滚动时页头加阴影
        3. 元素滚动进入视口后渐显
        4. 返回顶部按钮
        5. 首页春节倒计时
        6. 诗词选项卡切换（支持键盘方向键）
        7. 背景音乐播放时唱片旋转
        8. 留言表单校验与本地存储
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 工具函数 ---------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ==========================================================
     1. 移动端导航
     ========================================================== */
  var navToggle = $('.nav-toggle');
  var mainNav = $('#mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var opened = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
      navToggle.textContent = opened ? '关闭 ✕' : '菜单 ☰';
    });

    // 点击导航链接后自动收起
    $$('.main-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '菜单 ☰';
      });
    });

    // 点击页面其它区域收起菜单
    document.addEventListener('click', function (e) {
      if (!mainNav.contains(e.target) && !navToggle.contains(e.target)) {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '菜单 ☰';
      }
    });
  }

  /* ==========================================================
     2. 滚动时页头加阴影 + 4. 返回顶部按钮显隐
     ========================================================== */
  var header = $('.site-header');
  var toTop = $('#toTop');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle('is-scrolled', y > 40);
    if (toTop) toTop.classList.toggle('is-visible', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================
     3. 元素滚动渐显（IntersectionObserver）
     ========================================================== */
  var revealItems = $$('.reveal');

  if ('IntersectionObserver' in window && revealItems.length) {
    // 只对「尚未进入视口」的元素预先隐藏，首屏内容直接可见
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal--armed');
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.88) {
        el.classList.add('reveal--armed');
        io.observe(el);
      } else {
        el.classList.add('is-in');
      }
    });

    // 兜底：3 秒后仍未触发的元素一律显示，避免极端情况内容不可见
    window.setTimeout(function () {
      $$('.reveal--armed').forEach(function (el) {
        el.classList.remove('reveal--armed');
        el.classList.add('is-in');
      });
    }, 3000);
  } else {
    // 不支持时直接显示，保证内容可见
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ==========================================================
     5. 春节倒计时
     ========================================================== */
  var cdEl = $('#countdown');
  if (cdEl) {
    // 2027 年春节：公历 2027-02-06（正月初一）
    var target = new Date('2027-02-06T00:00:00+08:00').getTime();

    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };

    var tick = function () {
      var diff = target - Date.now();
      if (diff <= 0) {
        cdEl.textContent = '春节已至，新年快乐';
        return;
      }
      var days = Math.floor(diff / 86400000);
      var hours = Math.floor(diff % 86400000 / 3600000);
      var mins = Math.floor(diff % 3600000 / 60000);
      var secs = Math.floor(diff % 60000 / 1000);
      cdEl.textContent = days + ' 天 ' + pad(hours) + ' 时 ' + pad(mins) + ' 分 ' + pad(secs) + ' 秒';
    };

    tick();
    setInterval(tick, 1000);
  }

  /* ==========================================================
     6. 诗词选项卡
     ========================================================== */
  var tabs = $$('.tab-btn');

  function activateTab(btn) {
    var panelId = btn.getAttribute('aria-controls');
    tabs.forEach(function (t) {
      var selected = t === btn;
      t.setAttribute('aria-selected', selected ? 'true' : 'false');
      var pane = document.getElementById(t.getAttribute('aria-controls'));
      if (pane) pane.classList.toggle('is-active', selected);
    });
    var target = document.getElementById(panelId);
    if (target) target.focus({ preventScroll: true });
  }

  tabs.forEach(function (btn, index) {
    btn.addEventListener('click', function () { activateTab(btn); });

    // 键盘左右方向键切换
    btn.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (next) {
        e.preventDefault();
        activateTab(next);
        next.focus();
      }
    });
  });

  /* ==========================================================
     7. 背景音乐：播放时唱片旋转
     ========================================================== */
  var audio = $('#bgm');
  var audioBox = $('#audioBox');

  if (audio && audioBox) {
    audio.volume = 0.45;   // 背景音乐音量调低，避免突兀
    audio.addEventListener('play', function () { audioBox.classList.add('is-playing'); });
    audio.addEventListener('pause', function () { audioBox.classList.remove('is-playing'); });
    audio.addEventListener('ended', function () { audioBox.classList.remove('is-playing'); });
  }

  /* ==========================================================
     8. 留言表单
     ========================================================== */
  var form = $('#messageForm');
  if (!form) return;

  var KEY = 'festivalNotes.v1';
  var msgBox = $('#formMsg');
  var listEl = $('#noteList');
  var countEl = $('#noteCount');

  function readNotes() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (err) {
      return [];
    }
  }

  function writeNotes(arr) {
    try {
      localStorage.setItem(KEY, JSON.stringify(arr));
    } catch (err) {
      // 隐私模式下可能写入失败，忽略即可
    }
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderNotes() {
    var notes = readNotes();
    if (countEl) countEl.textContent = notes.length;

    if (!notes.length) {
      listEl.innerHTML = '<li class="note-empty" style="border-left-color:transparent;background:transparent;">还没有留言，来写下第一条吧。</li>';
      return;
    }

    listEl.innerHTML = notes.map(function (n) {
      return '<li>' +
        '<div class="note-head"><b>' + escapeHTML(n.name) + '</b><span>' +
        escapeHTML(n.festival || '') + ' · ' + escapeHTML(n.time) + '</span></div>' +
        '<p style="margin:0;">' + escapeHTML(n.content) + '</p>' +
        '</li>';
    }).join('');
  }

  function showMsg(text, type) {
    msgBox.textContent = text;
    msgBox.className = 'msg ' + (type === 'ok' ? 'is-ok' : 'is-error');
  }

  renderNotes();

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = $('#name').value.trim();
    var email = $('#email').value.trim();
    var festival = $('#festival').value;
    var content = $('#content').value.trim();

    // 校验：称呼与留言必填，邮箱若填写需符合格式
    if (!name) {
      showMsg('请填写你的称呼。', 'err');
      $('#name').focus();
      return;
    }
    if (name.length > 20) {
      showMsg('称呼请控制在 20 个字以内。', 'err');
      $('#name').focus();
      return;
    }
    if (email && !/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(email)) {
      showMsg('邮箱格式似乎不正确，请检查后重试。', 'err');
      $('#email').focus();
      return;
    }
    if (content.length < 5) {
      showMsg('留言太短啦，至少写 5 个字吧。', 'err');
      $('#content').focus();
      return;
    }

    var notes = readNotes();
    notes.unshift({
      name: name,
      festival: festival,
      content: content,
      time: new Date().toLocaleString('zh-CN', { hour12: false })
    });
    // 最多保留 20 条，避免本地存储无限增长
    notes = notes.slice(0, 20);
    writeNotes(notes);
    renderNotes();

    form.reset();
    showMsg('留言已保存到本机，感谢你的分享！', 'ok');
  });

  var clearBtn = $('#clearNotes');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      if (!readNotes().length) {
        showMsg('当前还没有任何留言。', 'err');
        return;
      }
      if (window.confirm('确定要清空本机保存的全部留言吗？该操作不可撤销。')) {
        writeNotes([]);
        renderNotes();
        showMsg('已清空本机留言。', 'ok');
      }
    });
  }
})();