// ===== 汉堡菜单（手机端） =====
(function () {
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('navLinks');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }
})();

// ===== 标签页切换 =====
(function () {
  var tabNavs = document.querySelectorAll('.tab-nav');
  tabNavs.forEach(function (nav) {
    nav.addEventListener('click', function (e) {
      var btn = e.target.closest('.tab-btn');
      if (!btn) return;

      var tabName = btn.getAttribute('data-tab');

      nav.querySelectorAll('.tab-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      var entries = nav.nextElementSibling;
      if (!entries) return;
      entries.querySelectorAll('.tab-panel').forEach(function (panel) {
        panel.classList.remove('active');
      });
      var target = entries.querySelector('#tab-' + tabName);
      if (target) target.classList.add('active');
    });
  });
})();

// ===== 折叠面板 =====
(function () {
  document.addEventListener('click', function (e) {
    var header = e.target.closest('.accordion-header');
    if (!header) return;
    var accordion = header.closest('.accordion');
    if (!accordion) return;
    accordion.classList.toggle('open');
  });
})();

// ===== 图片灯箱 =====
(function () {
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  if (!lightbox || !lightboxImg) return;

  document.addEventListener('click', function (e) {
    var img = e.target.closest('.entry-image');
    if (!img) return;
    var src = img.getAttribute('src');
    if (!src) return;
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  lightbox.addEventListener('click', function () {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
})();

// ===== 回到顶部 =====
(function () {
  var btn = document.getElementById('backTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ===== 轨迹卡片点击 =====
(function () {
  var grid = document.getElementById('trackGrid');
  if (!grid) return;

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.track-card');
    if (!card) return;
    var category = card.getAttribute('data-category');
    var detail = document.getElementById('detail-' + category);
    if (detail) {
      grid.style.display = 'none';
      detail.style.display = 'block';
    }
  });

  var backBtns = document.querySelectorAll('.track-detail .back-btn');
  backBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var detail = btn.closest('.track-detail');
      if (detail) detail.style.display = 'none';
      grid.style.display = 'grid';
    });
  });
})();

// ===== 日程任务清单 (localStorage) =====
(function () {
  var input = document.getElementById('taskInput');
  var addBtn = document.getElementById('taskAddBtn');
  var list = document.getElementById('taskList');
  if (!input || !addBtn || !list) return;

  var STORAGE_KEY = 'myworld_tasks';

  function loadTasks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveTasks(tasks) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) { /* localStorage not available */ }
  }

  var tasks = loadTasks();

  // 首次访问时初始化示例任务
  if (tasks.length === 0) {
    tasks = [
      { id: Date.now() - 400000, text: '整理本周穿搭照片', done: false },
      { id: Date.now() - 300000, text: '更新狗狗健康记录', done: true },
      { id: Date.now() - 200000, text: '写一篇菜谱记录', done: false },
      { id: Date.now() - 100000, text: '看一部新电影并写短评', done: false }
    ];
    saveTasks(tasks);
  }

  function render() {
    list.innerHTML = '';
    tasks.forEach(function (task) {
      var li = document.createElement('li');
      li.className = 'task-item' + (task.done ? ' done' : '');

      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'task-check';
      cb.checked = task.done;
      cb.addEventListener('change', function () {
        task.done = cb.checked;
        saveTasks(tasks);
        render();
      });

      var span = document.createElement('span');
      span.className = 'task-text';
      span.textContent = task.text;

      var del = document.createElement('button');
      del.className = 'task-del';
      del.textContent = '×';
      del.addEventListener('click', function () {
        tasks = tasks.filter(function (t) { return t.id !== task.id; });
        saveTasks(tasks);
        render();
      });

      li.appendChild(cb);
      li.appendChild(span);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  function addTask() {
    var text = input.value.trim();
    if (!text) return;
    tasks.push({ id: Date.now(), text: text, done: false });
    saveTasks(tasks);
    input.value = '';
    render();
  }

  addBtn.addEventListener('click', addTask);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') addTask();
  });

  render();
})();
