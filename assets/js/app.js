/**
 * DH101 Portfolio Application Logic
 * Author: Isabel Tse
 * Minimalist, Accessible, Offline-Ready Architecture
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // Lightweight Zero-Dependency Markdown Parser
  // --------------------------------------------------------------------------
  function parseMarkdown(md) {
    if (!md) return '';
    
    // Normalize newlines
    let src = md.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

    // Escape HTML special characters inside code fences first
    const codeBlocks = [];
    src = src.replace(/```([a-z0-9_-]*)\n([\s\S]*?)```/gi, (match, lang, code) => {
      const id = `__CODE_BLOCK_${codeBlocks.length}__`;
      const escapedCode = code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      codeBlocks.push(`<pre><code class="language-${lang || 'plaintext'}">${escapedCode}</code></pre>`);
      return id;
    });

    // Escape inline code
    const inlineCodes = [];
    src = src.replace(/`([^`]+)`/g, (match, code) => {
      const id = `__INLINE_CODE_${inlineCodes.length}__`;
      const escaped = code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      inlineCodes.push(`<code>${escaped}</code>`);
      return id;
    });

    // Tables
    src = src.replace(/(?:^|\n)(\|.+?\|\n\|[-:| ]+\|\n(?:\|.+?\|\n?)+)/g, (match, tableText) => {
      const rows = tableText.trim().split('\n');
      if (rows.length < 2) return match;
      
      const headerRow = rows[0].replace(/^\||\|$/g, '').split('|').map(c => `<th>${c.trim()}</th>`).join('');
      let tbody = '';
      
      for (let i = 2; i < rows.length; i++) {
        if (!rows[i].trim()) continue;
        const cols = rows[i].replace(/^\||\|$/g, '').split('|').map(c => `<td>${c.trim()}</td>`).join('');
        tbody += `<tr>${cols}</tr>`;
      }
      return `\n<table><thead><tr>${headerRow}</tr></thead><tbody>${tbody}</tbody></table>\n`;
    });

    // Blockquotes
    src = src.replace(/(?:^|\n)>[ ]?([\s\S]*?)(?=\n\n|\n[^\t >]|$)/g, (match, quoteText) => {
      const cleanText = quoteText.replace(/\n>[ ]?/g, '\n');
      return `\n<blockquote><p>${cleanText.trim().replace(/\n/g, '<br>')}</p></blockquote>\n`;
    });

    // Headings
    src = src.replace(/^#### (.*?)$/gm, '<h4>$1</h4>');
    src = src.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
    src = src.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
    src = src.replace(/^# (.*?)$/gm, '<h1>$1</h1>');

    // Horizontal Rule
    src = src.replace(/^(?:---|\*\*\*|___)$/gm, '<hr>');

    // Unordered lists & Task lists
    src = src.replace(/(?:^|\n)((?:[-*] .*\n?)+)/g, (match, list) => {
      const items = list.trim().split('\n').map(line => {
        let content = line.replace(/^[-*] /, '');
        // Task checkboxes
        if (/^\[x\] /i.test(content)) {
          content = `<input type="checkbox" checked disabled> ` + content.slice(4);
        } else if (/^\[ \] /i.test(content)) {
          content = `<input type="checkbox" disabled> ` + content.slice(4);
        }
        return `<li>${content}</li>`;
      }).join('');
      return `\n<ul>${items}</ul>\n`;
    });

    // Ordered lists
    src = src.replace(/(?:^|\n)((?:\d+\. .*\n?)+)/g, (match, list) => {
      const items = list.trim().split('\n').map(line => {
        const content = line.replace(/^\d+\. /, '');
        return `<li>${content}</li>`;
      }).join('');
      return `\n<ol>${items}</ol>\n`;
    });

    // Bold & Italics
    src = src.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
    src = src.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    src = src.replace(/\*(.*?)\*/g, '<em>$1</em>');
    src = src.replace(/_([^_]+)_/g, '<em>$1</em>');

    // Images & Links
    src = src.replace(/!\[([^\]]*)\]\((\.\.\/)+([^)]+)\)/g, '![$1]($3)');
    src = src.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">');
    src = src.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="inline-link" target="_blank" rel="noopener">$1</a>');

    // Paragraphs: split by double newlines
    const parts = src.split(/\n{2,}/);
    const html = parts.map(part => {
      const trimmed = part.trim();
      if (!trimmed) return '';
      // Don't wrap already block-level elements
      if (/^(<h[1-6]|<ul|<ol|<table|<blockquote|<pre|<hr|__CODE_BLOCK_)/i.test(trimmed)) {
        return trimmed;
      }
      return `<p>${trimmed.replace(/\n/g, '<br>')}</p>`;
    }).join('\n');

    // Restore inline codes & code blocks
    let output = html;
    inlineCodes.forEach((code, idx) => {
      output = output.replace(`__INLINE_CODE_${idx}__`, code);
    });
    codeBlocks.forEach((block, idx) => {
      output = output.replace(`__CODE_BLOCK_${idx}__`, block);
    });

    return output;
  }

  // --------------------------------------------------------------------------
  // Theme Management (Light / Dark Mode)
  // --------------------------------------------------------------------------
  const ThemeManager = {
    STORAGE_KEY: 'dh101-theme',
    
    init() {
      const savedTheme = localStorage.getItem(this.STORAGE_KEY);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const theme = savedTheme || (prefersDark ? 'dark' : 'light');
      this.applyTheme(theme);

      const toggleBtn = document.getElementById('theme-toggle-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => this.toggleTheme());
      }

      // Listen for OS scheme changes if user hasn't set an explicit preference
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem(this.STORAGE_KEY)) {
          this.applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    },

    applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      const label = document.getElementById('theme-toggle-label');
      const icon = document.getElementById('theme-icon');
      
      if (theme === 'dark') {
        if (label) label.textContent = 'Light';
        if (icon) {
          icon.innerHTML = `<path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`;
        }
      } else {
        if (label) label.textContent = 'Dark';
        if (icon) {
          icon.innerHTML = `<path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" stroke="currentColor" stroke-width="1.8" fill="none"/>`;
        }
      }
    },

    toggleTheme() {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      this.applyTheme(next);
      localStorage.setItem(this.STORAGE_KEY, next);
    }
  };

  // --------------------------------------------------------------------------
  // Navigation & Tab Controller
  // --------------------------------------------------------------------------
  const NavigationController = {
    tabs: ['overview', 'makes', 'reflections', 'pages', 'course-takeaways', 'cv', 'how-i-use-ai'],
    currentTab: 'overview',

    init() {
      // Tab click events
      document.querySelectorAll('.nav-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const tab = btn.getAttribute('data-tab');
          if (tab) {
            this.switchTab(tab);
            window.location.hash = tab;
          }
        });
      });

      // Quick-action buttons with data-navigate
      document.addEventListener('click', (e) => {
        const target = e.target.closest('[data-navigate]');
        if (target) {
          e.preventDefault();
          const route = target.getAttribute('data-navigate');
          this.navigateTo(route);
        }
      });

      // Handle direct hash navigation and back/forward browser navigation
      window.addEventListener('hashchange', () => this.handleHashRoute());
      this.handleHashRoute();
    },

    handleHashRoute() {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) {
        this.switchTab('overview', false);
        return;
      }

      const parts = hash.split('/');
      const primary = parts[0];
      const sub = parts[1];
      const viewParam = parts[2];

      if (this.tabs.includes(primary)) {
        this.switchTab(primary, false);

        // Sub-routes for deep links (e.g. #makes/week01, #makes/week04/reflection, #reflections/week03, #pages/about)
        if (primary === 'makes' && sub) {
          const make = SITE_CONTENT.makes.find(m => m.id === sub || `week${m.weekNumber}` === sub || `week0${m.weekNumber}` === sub);
          if (make) {
            const makeView = (viewParam === 'reflection' || viewParam === 'full') ? viewParam : 'artifact';
            ReaderModal.openItem('make', make, SITE_CONTENT.makes, makeView);
          }
        } else if (primary === 'reflections' && sub) {
          const ref = SITE_CONTENT.reflections.find(r => `week${r.weekNumber}` === sub || `week0${r.weekNumber}` === sub);
          if (ref) {
            const readerIsOpen = ReaderModal.overlay && ReaderModal.overlay.classList.contains('active');
            if (readerIsOpen && ReaderModal.currentType === 'reflection') {
              ReaderModal.openItem('reflection', ref, SITE_CONTENT.reflections);
            } else {
              if (readerIsOpen) ReaderModal.close();
              this.showReflectionWeek(ref.weekNumber);
            }
          }
        } else if (primary === 'pages' && sub) {
          PagesManager.selectPage(sub);
        }
      } else {
        this.switchTab('overview', false);
      }
    },

    switchTab(tabId, updateHash = true) {
      if (!this.tabs.includes(tabId)) return;
      this.currentTab = tabId;

      // Update Tab Buttons
      document.querySelectorAll('.nav-tab-btn').forEach(btn => {
        const isActive = btn.getAttribute('data-tab') === tabId;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      // Update Tab Panels
      document.querySelectorAll('.tab-content-panel').forEach(panel => {
        const isActive = panel.id === `tab-panel-${tabId}`;
        panel.classList.toggle('active', isActive);
      });

      if (updateHash) {
        window.location.hash = tabId;
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    navigateTo(route) {
      window.location.hash = route;
    },

    showReflectionWeek(weekNumber) {
      ReflectionsManager.selectedWeek = 'All';
      ReflectionsManager.searchQuery = '';
      const searchInput = document.getElementById('reflections-search-input');
      if (searchInput) searchInput.value = '';
      ReflectionsManager.renderWeekJumpBar();
      ReflectionsManager.renderReflections();
      window.requestAnimationFrame(() => {
        document.getElementById(`reflection-week-${weekNumber}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  // --------------------------------------------------------------------------
  // Reader View Modal Controller
  // --------------------------------------------------------------------------
  const ReaderModal = {
    overlay: null,
    titleEl: null,
    bodyEl: null,
    copyBtn: null,
    prevBtn: null,
    nextBtn: null,
    counterEl: null,
    typePillEl: null,
    crosslinkEl: null,
    subtabsEl: null,
    reflectionBadgeEl: null,
    currentRawMarkdown: '',
    currentType: 'make', // 'make' | 'reflection'
    currentMakeView: 'artifact', // 'artifact' | 'reflection' | 'full'
    currentList: [],
    currentIndex: -1,

    init() {
      this.overlay = document.getElementById('reader-modal-overlay');
      this.titleEl = document.getElementById('reader-modal-title');
      this.bodyEl = document.getElementById('reader-modal-body');
      const closeBtn = document.getElementById('reader-modal-close');
      const bottomCloseBtn = document.getElementById('reader-modal-bottom-close');
      this.copyBtn = document.getElementById('reader-modal-copy');
      this.prevBtn = document.getElementById('reader-modal-prev');
      this.nextBtn = document.getElementById('reader-modal-next');
      this.counterEl = document.getElementById('reader-modal-counter');
      this.typePillEl = document.getElementById('reader-modal-type-pill');
      this.crosslinkEl = document.getElementById('reader-modal-crosslink-container');
      this.subtabsEl = document.getElementById('reader-subtabs');
      this.reflectionBadgeEl = document.getElementById('reader-reflection-badge');

      if (closeBtn) closeBtn.addEventListener('click', () => this.close());
      if (bottomCloseBtn) bottomCloseBtn.addEventListener('click', () => this.close());
      if (this.copyBtn) this.copyBtn.addEventListener('click', () => this.copyMarkdown());

      if (this.subtabsEl) {
        this.subtabsEl.querySelectorAll('.reader-subtab-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const view = btn.getAttribute('data-make-view');
            if (view) {
              this.switchMakeView(view, true);
            }
          });
        });
      }

      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', () => this.prevItem());
      }
      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', () => this.nextItem());
      }

      if (this.overlay) {
        this.overlay.addEventListener('click', (e) => {
          if (e.target === this.overlay) {
            this.close();
          }
        });
      }

      document.addEventListener('keydown', (e) => {
        if (!this.overlay || !this.overlay.classList.contains('active')) return;
        if (e.key === 'Escape') {
          this.close();
        } else if (e.key === 'ArrowLeft') {
          this.prevItem();
        } else if (e.key === 'ArrowRight') {
          this.nextItem();
        }
      });
    },

    getArtifactMarkdown(make) {
      if (!make || !make.markdown) return '';
      let md = make.markdown;
      md = md.replace(/\n+## Weekly Reflection(?: \(Reflection \d+\))?[\s\S]*?(?=\n+## (?!Weekly Reflection)|\n+---\n|$)/, '');
      md = md.replace(/\n+## Reflection\n[\s\S]*?(?=\n+## Attribution)/, '');
      return md;
    },

    getReflectionMatch(make) {
      if (!make) return null;
      const targetNum = make.reflection ? make.reflection.number : make.weekNumber;
      return SITE_CONTENT.reflections.find(r => r.weekNumber === targetNum) || null;
    },

    getMakeHash(make, view) {
      if (!make) return 'makes';
      if (view === 'reflection' || view === 'full') {
        return `makes/${make.id}/${view}`;
      }
      return `makes/${make.id}`;
    },

    switchMakeView(view, updateHash = true) {
      if (this.currentType !== 'make' || this.currentIndex < 0) return;
      const current = this.currentList[this.currentIndex];
      if (!current) return;
      this.renderMakeView(current, view);
      if (updateHash) {
        window.location.hash = this.getMakeHash(current, this.currentMakeView);
      }
    },

    renderMakeView(current, requestedView = 'artifact') {
      const hasReflection = Boolean(current.reflection && current.reflection.markdown);
      const view = requestedView === 'full' ? 'full' : 'artifact';
      this.currentMakeView = view;

      if (this.subtabsEl) {
        this.subtabsEl.hidden = !hasReflection;
        if (this.reflectionBadgeEl) {
          this.reflectionBadgeEl.textContent = hasReflection ? `Reflect ${current.reflection.number}` : '';
        }
        this.subtabsEl.querySelectorAll('.reader-subtab-btn').forEach(btn => {
          const isActive = btn.getAttribute('data-make-view') === view;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
      }

      let mdToRender = current.markdown;
      let extraClass = '';

      if (view === 'full' || (view === 'artifact' && hasReflection)) {
        mdToRender = this.getArtifactMarkdown(current);
        this.currentRawMarkdown = mdToRender;
      } else {
        this.currentRawMarkdown = current.markdown;
      }

      if (this.bodyEl) {
        this.bodyEl.innerHTML = `<div class="markdown-content${extraClass}">${parseMarkdown(mdToRender)}</div>`;
        this.bodyEl.scrollTop = 0;
      }

      // Keep make readers focused on their artifact and notes.
      if (this.crosslinkEl) {
        this.crosslinkEl.innerHTML = '';
      }
    },

    openItem(type, item, list, makeView = 'artifact') {
      if (!this.overlay || !item) return;
      this.currentType = type;
      this.currentList = (list && list.length) ? list : (type === 'make' ? SITE_CONTENT.makes : SITE_CONTENT.reflections);
      this.currentIndex = this.currentList.findIndex(x => x === item || x.id === item.id || (type === 'reflection' && x.weekNumber === item.weekNumber));
      if (this.currentIndex === -1) this.currentIndex = 0;

      const current = this.currentList[this.currentIndex];

      if (this.typePillEl) {
        this.typePillEl.textContent = type === 'make' 
          ? `Make · Week ${String(current.weekNumber).padStart(2, '0')}` 
          : `Reflection · Week ${String(current.weekNumber).padStart(2, '0')}`;
      }

      const displayTitle = type === 'make'
        ? `Week ${current.weekNumber}: ${current.title}`
        : `Reflection #${current.weekNumber} · Week ${current.weekNumber}: ${current.title}`;

      if (this.titleEl) this.titleEl.textContent = displayTitle;

      // Update Prev / Next buttons and counter
      if (this.counterEl) {
        this.counterEl.textContent = `${this.currentIndex + 1} / ${this.currentList.length}`;
      }
      if (this.prevBtn) {
        this.prevBtn.disabled = this.currentIndex <= 0;
      }
      if (this.nextBtn) {
        this.nextBtn.disabled = this.currentIndex >= this.currentList.length - 1;
      }

      if (type === 'make') {
        this.renderMakeView(current, makeView);
      } else {
        if (this.subtabsEl) this.subtabsEl.hidden = true;
        this.currentRawMarkdown = current.markdown;
        if (this.bodyEl) {
          this.bodyEl.innerHTML = `<div class="markdown-content reflection-reading-view">${parseMarkdown(current.markdown)}</div>`;
          this.bodyEl.scrollTop = 0;
        }
        if (this.crosslinkEl) {
          const matchMake = SITE_CONTENT.makes.find(m =>
            (m.reflection && m.reflection.number === current.weekNumber)
          );
          if (matchMake) {
            this.crosslinkEl.innerHTML = `
              <button class="reader-crosslink-btn" id="crosslink-to-make">
                <span>🎨 View Week ${matchMake.weekNumber} Studio Make</span>
                <span style="opacity: 0.8; font-size: 0.78rem;">(${matchMake.title}) →</span>
              </button>
            `;
            const crossBtn = document.getElementById('crosslink-to-make');
            if (crossBtn) {
              crossBtn.addEventListener('click', () => {
                NavigationController.switchTab('makes', false);
                ReaderModal.openItem('make', matchMake, SITE_CONTENT.makes, 'artifact');
                window.location.hash = `makes/${matchMake.id}`;
              });
            }
          } else {
            this.crosslinkEl.innerHTML = '';
          }
        }
      }

      this.overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    },

    open(title, markdown) {
      if (!this.overlay) return;
      if (this.subtabsEl) this.subtabsEl.hidden = true;
      this.currentRawMarkdown = markdown;
      if (this.titleEl) this.titleEl.textContent = title;
      if (this.bodyEl) {
        this.bodyEl.innerHTML = `<div class="markdown-content">${parseMarkdown(markdown)}</div>`;
        this.bodyEl.scrollTop = 0;
      }
      if (this.crosslinkEl) this.crosslinkEl.innerHTML = '';
      if (this.counterEl) this.counterEl.textContent = '';
      if (this.prevBtn) this.prevBtn.disabled = true;
      if (this.nextBtn) this.nextBtn.disabled = true;
      this.overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    },

    prevItem() {
      if (this.currentIndex > 0) {
        const prev = this.currentList[this.currentIndex - 1];
        if (this.currentType === 'make') {
          this.openItem(this.currentType, prev, this.currentList, this.currentMakeView);
          window.location.hash = this.getMakeHash(prev, this.currentMakeView);
        } else {
          this.openItem(this.currentType, prev, this.currentList);
          window.location.hash = `reflections/week${prev.weekNumber}`;
        }
      }
    },

    nextItem() {
      if (this.currentIndex < this.currentList.length - 1) {
        const next = this.currentList[this.currentIndex + 1];
        if (this.currentType === 'make') {
          this.openItem(this.currentType, next, this.currentList, this.currentMakeView);
          window.location.hash = this.getMakeHash(next, this.currentMakeView);
        } else {
          this.openItem(this.currentType, next, this.currentList);
          window.location.hash = `reflections/week${next.weekNumber}`;
        }
      }
    },

    close() {
      if (!this.overlay) return;
      this.overlay.classList.remove('active');
      document.body.style.overflow = '';
      if (this.copyBtn) this.copyBtn.textContent = 'Copy Markdown';
    },

    copyMarkdown() {
      if (!this.currentRawMarkdown) return;
      navigator.clipboard.writeText(this.currentRawMarkdown).then(() => {
        if (this.copyBtn) {
          const original = this.copyBtn.textContent;
          this.copyBtn.textContent = 'Copied!';
          setTimeout(() => {
            this.copyBtn.textContent = original;
          }, 2000);
        }
      });
    }
  };

  // --------------------------------------------------------------------------
  // Makes Section Controller
  // --------------------------------------------------------------------------
  const MakesManager = {
    currentCategory: 'All',
    selectedWeek: 'All',
    searchQuery: '',

    init() {
      this.renderWeekJumpBar();
      this.renderFilterChips();
      this.renderMakes();

      const searchInput = document.getElementById('makes-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          this.searchQuery = e.target.value.toLowerCase().trim();
          this.renderMakes();
        });
      }
    },

    renderWeekJumpBar() {
      const container = document.getElementById('makes-week-jump-bar');
      if (!container) return;

      const weeks = ['All', ...SITE_CONTENT.makes.map(m => m.weekNumber)];
      container.innerHTML = `
        <span class="week-jump-label">Filter Week:</span>
        ${weeks.map(w => `
          <button class="week-jump-btn ${String(this.selectedWeek) === String(w) ? 'active' : ''}" data-week="${w}">
            ${w === 'All' ? 'All Makes' : `W${String(w).padStart(2, '0')}`}
          </button>
        `).join('')}
      `;

      container.querySelectorAll('.week-jump-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const w = btn.getAttribute('data-week');
          this.selectedWeek = w === 'All' ? 'All' : parseInt(w, 10);
          container.querySelectorAll('.week-jump-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.renderMakes();
        });
      });
    },

    renderFilterChips() {
      const container = document.getElementById('makes-filter-chips');
      if (!container) return;

      const categories = ['All', ...new Set(SITE_CONTENT.makes.map(m => m.category))];
      container.innerHTML = categories.map(cat => `
        <button class="chip ${cat === this.currentCategory ? 'active' : ''}" data-category="${cat}">
          ${cat}
        </button>
      `).join('');

      container.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
          this.currentCategory = chip.getAttribute('data-category');
          container.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          this.renderMakes();
        });
      });
    },

    renderMakes() {
      const container = document.getElementById('makes-grid');
      if (!container) return;

      const filtered = SITE_CONTENT.makes.filter(item => {
        const matchesCategory = this.currentCategory === 'All' || item.category === this.currentCategory;
        const matchesWeek = this.selectedWeek === 'All' || item.weekNumber === this.selectedWeek;
        const query = this.searchQuery;
        const matchesQuery = !query || 
          item.title.toLowerCase().includes(query) ||
          item.summary.toLowerCase().includes(query) ||
          item.tags.some(t => t.toLowerCase().includes(query)) ||
          item.markdown.toLowerCase().includes(query);

        return matchesCategory && matchesWeek && matchesQuery;
      });

      if (filtered.length === 0) {
        container.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-tertiary);">
            No makes found matching the selected filters. 
            <button class="btn btn-secondary" style="margin-left: 0.5rem; display: inline-flex;" id="reset-makes-btn">Reset Filters</button>
          </div>
        `;
        const resetBtn = document.getElementById('reset-makes-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            this.currentCategory = 'All';
            this.selectedWeek = 'All';
            this.searchQuery = '';
            const searchInput = document.getElementById('makes-search-input');
            if (searchInput) searchInput.value = '';
            this.renderWeekJumpBar();
            this.renderFilterChips();
            this.renderMakes();
          });
        }
        return;
      }

      container.innerHTML = filtered.map(make => {
        return `
          <article class="item-card" data-make-id="${make.id}">
            <div class="item-card-top">
              <div class="item-card-meta">
                <span class="week-pill">Week ${String(make.weekNumber).padStart(2, '0')}</span>
                <span class="status-badge">${make.category}</span>
              </div>
              <h3 class="item-card-title">${make.title}</h3>
              <p class="item-card-snippet">${make.summary}</p>
            </div>
            <div class="item-card-footer">
              <div class="item-card-tags">
                ${make.tags.map(tag => `<span class="mini-tag">#${tag}</span>`).join('')}
              </div>
              <div class="item-card-actions">
                <span class="read-more-btn">
                  Artifact →
                </span>
              </div>
            </div>
          </article>
        `;
      }).join('');

      // Click a make card to open its artifact and notes.
      container.querySelectorAll('.item-card').forEach(card => {
        card.addEventListener('click', (e) => {
          const makeId = card.getAttribute('data-make-id');
          const make = SITE_CONTENT.makes.find(m => m.id === makeId);
          if (make) {
            window.location.hash = `makes/${make.id}`;
            ReaderModal.openItem('make', make, SITE_CONTENT.makes, 'artifact');
          }
        });
      });
    }
  };

  // --------------------------------------------------------------------------
  // Pages Section Controller
  // --------------------------------------------------------------------------
  const PagesManager = {
    currentPageSlug: 'about',
    pagesData: {},

    init() {
      // Map markdown from site content
      this.pagesData = {
        about: {
          title: "About Me",
          category: "Course Introduction",
          markdown: `# About Me\n\nHello! I am **Isabel Tse**, a student in **DH 101: Digital Humanities** for Fall 2026.\n\nMy work in this course investigates the intersections of digital humanities, critical computational making, and artificial intelligence. I am interested in how emerging technologies reshape traditional humanistic questions: What does it mean to create? How do algorithmic systems encode cultural assumptions, history, and labor? And how can we develop ethical, critical frameworks for collaborating with generative tools rather than passively consuming them?\n\n## Academic Interests & Focus\n- **Critical Making & Creative Technologies**: Exploring how physical and digital artifacts embody cultural narratives and computational logic.\n- **Distant Reading & Cultural Analytics**: Applying computational text analysis, corpus linguistics, and visualization to literary and historical archives.\n- **Human-AI Interaction & Ethics**: Investigating labor practices, environmental footprints, algorithmic biases, and transparency in machine learning.\n- **Accessible Design & Public Humanities**: Building digital tools and web spaces that prioritize universal access, clarity, and open scholarship.\n\n## About This Portfolio\nThis website serves as my semester-long working portfolio, studio log, and critical research journal for DH 101. Feel free to explore the makes, reflections, and my AI workflow.`
        },
        accessibility: {
          title: "Accessibility Statement",
          category: "Commitment & Standards",
          markdown: `# Accessibility Statement\n\nUniversal access is a foundational value of the Digital Humanities. Digital artifacts and scholarly portfolios must be accessible to people of all abilities, operating environments, and assistive technologies.\n\n## Core Design Principles\nIn developing this website and the weekly artifacts for DH 101, I adhere to the **Web Content Accessibility Guidelines (WCAG 2.1 AA standards)** through the following intentional design decisions:\n\n### 1. Minimalist Neutral Palette & High Contrast\n- Both the light and dark color schemes have been calibrated to maintain contrast ratios well exceeding the WCAG AA minimum of **4.5:1** for body text and **3:1** for large headings and UI controls.\n- The neutral palette deliberately avoids harsh saturated colors, reducing visual strain and glare while supporting users with photosensitivity or color-vision deficiencies.\n\n### 2. Semantic HTML & Screen Reader Support\n- All layout elements use semantic HTML5 structures (\`<header>\`, \`<nav>\`, \`<main>\`, \`<article>\`, \`<section>\`, \`<footer>\`).\n- Navigational tabs include descriptive ARIA labels (\`aria-selected\`, \`aria-controls\`, \`role="tab"\`).\n\n### 3. Alternative Text & Media Descriptions\n- Every image and diagram includes descriptive \`alt\` text explaining both the visual composition and the rhetorical significance of the image.\n\n### 4. Keyboard Navigation & Focus Indicators\n- The entire site is navigable using only a keyboard (\`Tab\`, \`Shift + Tab\`, \`Enter\`, and \`Space\`).`
        },
        'how-i-use-ai': {
          title: "How I Use AI: Principles & Framework",
          category: "Course Ethics",
          markdown: `# How I Use AI: Methodology & Principles\n\nIn DH 101, artificial intelligence is neither treated as an infallible oracle nor as a shortcut to bypass original thought. Instead, I treat generative AI as an **experimental research instrument, critical foil, and interlocutor** that must be rigorously audited, contextualized, and cited.\n\n## My AI Policy\n\nI believe AI should be used as a tool to support human creativity rather than replace it. I used AI like ChatGPT for brainstorming, organization, and technical guidance, but I made my own decisions about the game's concept, direction, choices, and final message. I think humans should remain responsible for evaluating AI-generated suggestions and deciding what they want to include in their work.\n\n---\n\n## The Four Core Principles\n\n### 1. Critical Inquiry Over Passive Acceptance\nLarge language models are probabilistic text predictors, not repositories of verified truth. When consulting an AI:\n- I fact-check all empirical claims, citations, and historical assertions.\n- I examine what biases and assumptions the model embeds in its prose.\n\n### 2. Full Attribution & Auditable Logs\nTransparency is essential to scholarly integrity. Every instance of AI assistance in this portfolio is accompanied by:\n- The specific tool and model version.\n- The exact prompt and framing.\n- The specific delta: what was machine-generated versus what was authored or refuted by me.\n\n### 3. Primacy of Human Voice & Intellectual Ownership\nThe central thesis, critical analysis, personal voice, and ethical conclusions of every make and reflection are entirely my own.\n\n### 4. Continuous Reflection on Power & Ecology\nEvery computational project prompts meta-reflection on compute consumption, carbon footprint, and the invisible labor behind training datasets.`
        },
        sustainability: {
          title: "Sustainability & Ethics",
          category: "Environmental Framework",
          markdown: `Sustainability & Ethics: The Environmental Cost of AI
My Research:
AI has environmental consequences that are often overlooked because people mainly experience it through screens and online applications. My research focuses on the carbon emissions and electricity required to train and operate AI models. My research also showed that estimating AI’s environmental impact is difficult because companies do not always disclose complete information about their energy consumption. Therefore, many of the numbers used to measure AI’s environmental footprint are estimates rather than exact measures. 

Data Sources: 
https://hannahritchie.substack.com/p/ai-electricity-2025 
https://www.layer3labs.io/guides/how-much-energy-does-ai-use 
https://mlco2.github.io/impact/ 
https://www.advancedsciencenews.com/calculating-the-true-environmental-costs-of-ai/ 
https://www.nature.com/articles/s41598-024-54271-x 
https://css.umich.edu/sites/default/files/2025-09/CSS09-05_0.pdf 
https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-revision-history 

Personal Reflection: 
	I find that I use AI to help simplify and explain assignments or terms to me. On average, I probably go into an AI search engine 5-6 times a week. The amount of energy I use is equivalent to the amount of electricity used if I run a microwave for ~20 seconds or keep a 10watt LED light bulb on for about 10 minutes. I am willing to start resorting to google instead of an AI chatbox for things as simple as asking for definitions of words and phrases. This could save about half the energy I currently use. Something I cannot change is probably asking the chatbox to simplify assignments for me to understand. At this point, the chatbox knows how to explain things to me for my own personal understanding, and because it is a useful and helpful tool for me and this is something that the google search engine cannot do, I won’t change this part of my AI usage. 

Systemic vs. Individual: 
Individuals can change the way they use AI and learn to use it in a way where it acts as a tool. Currently, people use it to do simple things and even input unnecessary prompts. Individuals should start using it for things that regular search engines/technology can’t do. Except, individuals cannot do it all themselves. I think that the main reason AI is overused is because people don’t know the impact it has. There needs to be a systemic change. This can include putting educating pop-ups on the AI pages themselves. This way, users can understand the effect that their usage has on the planet and technology. This change would make people more mindful about AI use since it forces people to have knowledge on the topic. AI companies are their product. 

1. My Research
Artificial intelligence has environmental consequences that are often overlooked because people mainly experience it through screens and online applications. However, AI depends on physical infrastructure, including computers, servers, data centers, and electricity.
My research focused on the carbon emissions and electricity required to train and operate AI models. According to International Energy Agency estimates, AI accounted for approximately 0.5% of global electricity consumption in 2025. This demonstrates how AI's growing popularity contributes to increasing electricity demand.
I also researched the difference between training an AI model and responding to individual user requests. Training requires large amounts of computing power, while individual requests generally require less energy. However, millions of requests can add up to significant electricity consumption.
Another important finding was that AI's environmental impact depends on more than electricity. Data centers require cooling, computer chips require materials to manufacture, and outdated technology eventually becomes electronic waste.
My research also showed that estimating AI's environmental impact is difficult because companies do not always disclose complete information about their energy consumption. Therefore, many of the numbers used to measure AI's environmental footprint are estimates rather than exact measurements.
2. Data Sources
I used the following sources to research AI's environmental impact:
* ML CO2 Impact Calculator: This tool demonstrates how hardware, computing time, cloud providers, and electricity sources affect carbon emissions.
* Advanced Science News – Calculating the True Environmental Costs of AI: This article explains the broader environmental consequences of AI and the difficulty of calculating its total carbon footprint.
* Scientific Reports – The Carbon Emissions of Writing and Illustrating Are Lower for AI Than for Humans (2024): This study compares the carbon emissions of AI-generated writing and illustrations with equivalent human activities.
* University of Michigan – Carbon Footprint Factsheet (2025): This source helped me compare AI's emissions with the average U.S. household's carbon footprint, estimated at 48 metric tons of CO₂e per year.
* U.S. Environmental Protection Agency – Greenhouse Gas Equivalencies Calculator: This source helped me understand and compare carbon emissions with environmental equivalents.
3. Personal Reflection
My AI Use Habits
I mainly use AI for schoolwork, understanding difficult concepts, organizing assignments, improving writing, and exploring creative projects. It helps me break down complicated information and makes certain tasks easier to understand. I also use AI as a creative tool to experiment with ideas and generate different possibilities.

Because AI is useful in many areas of my everyday life, I sometimes use it without thinking about the electricity and resources required to operate it.

On average, I probably go into an AI search engine 5-6 times a week. The amount of energy I use is equivalent to the amount of electricity used if I run a microwave for ~20 seconds or keep a 10watt LED light bulb on for about 10 minutes. I am willing to start resorting to google instead of an AI chatbox for things as simple as asking for definitions of words and phrases. This could save about half the energy I currently use. Something I cannot change is probably asking the chatbox to simplify assignments for me to understand. At this point, the chatbox knows how to explain things to me for my own personal understanding, and because it is a useful and helpful tool for me and this is something that the google search engine cannot do, I won’t change this part of my AI usage. 

What I Am Willing to Change
I am willing to become more conscious of how frequently and why I use AI. I can avoid unnecessary repeated requests, combine questions when possible, and use other research methods when AI is not necessary.
I can also think more carefully about whether a task actually requires AI instead of automatically using it.

What I Cannot or Will Not Change
I do not want to completely stop using AI because it has become a useful tool for learning, education, and creativity. It helps me understand difficult subjects and explore ideas that I might not have considered otherwise.
I believe the goal should be to use AI responsibly rather than assume that eliminating individual use is the only solution. However, I also recognize that convenience should not mean ignoring the environmental costs.

4. Systemic vs. Individual Responsibility
What Can Individuals Do?
Individuals can become more aware of the resources required to operate AI. They can reduce unnecessary requests, avoid repeatedly generating content without a purpose, and consider alternative ways to complete certain tasks.
People can also support companies that are transparent about their environmental impact and prioritize energy efficiency.

What Requires Systemic Change?
Technology companies need to take greater responsibility for the environmental impact of the systems they develop. They can improve the energy efficiency of AI models, invest in renewable electricity, make data centers more efficient, and provide clearer information about their energy consumption and carbon emissions.
Governments also have a role in establishing environmental standards, encouraging renewable energy, and requiring companies to report their environmental impact.
These changes are important because individual users cannot control how AI models are trained, where data centers are built, or what energy sources power them.

Who Is Responsible?
Responsibility should be shared, but it should not fall entirely on individual users. Technology companies have a major responsibility because they develop, operate, and profit from AI systems. Governments are responsible for creating policies that encourage environmental protection and corporate accountability.
Individual users also have a responsibility to make thoughtful decisions about their technology use. However, companies and governments have greater influence over the infrastructure and resources that determine AI's overall environmental impact.

What I Kept, Changed, and Discarded
I kept some of the suggestions about organizing my passages, creating different choices, and developing two possible endings. These suggestions helped me understand how to structure my game and make it interactive. However, I changed the original story idea to focus on someone creating a song rather than using a different creative assignment. I also made decisions about what the AI should misunderstand and how the player should respond. I wanted the story to reflect my own idea of how people communicate with AI when trying to create something specific.

Final Thoughts
AI has the potential to improve education, creativity, research, and many other areas of society. However, its environmental costs should be considered alongside its benefits.
I do not believe that the solution is to completely eliminate AI. Instead, AI needs to become more environmentally responsible through better technology, cleaner energy, greater transparency, and more conscious use.
Ultimately, technological progress should not come at the expense of the environment. The goal should be to develop AI in a way that benefits society without creating unnecessary environmental damage.`
        },
        'markdown-guide': {
          title: "Markdown Reference Guide",
          category: "Technical Manual",
          markdown: `# Markdown Guide\n\nQuick reference for writing course pages, makes, and weekly reflections.\n\n## Headings\nUse \`#\` for titles and smaller headings.\n\n\`\`\`markdown\n# Page Title\n## Section\n### Subsection\n\`\`\`\n\n## Formatting Text\n- **Bold:** \`**bold text**\`\n- *Italic:* \`*italic text*\`\n- Code: \`\` \`inline code\` \`\`\n- Blockquote: \`> quote text\`\n\n## Lists & Tables\n- Unordered list: \`- item\`\n- Ordered list: \`1. item\`\n- Tables use pipes \`|\` and dashes \`---\`.\n\n## Images & Relative Links\n\`\`\`markdown\n[Week 01 Make](../makes/week01.md)\n![Alt text](path/to/image.png)\n\`\`\``
        }
      };

      this.renderSidebar();
      this.selectPage(this.currentPageSlug, false);
    },

    renderSidebar() {
      const container = document.getElementById('pages-sidebar-list');
      if (!container) return;

      container.innerHTML = SITE_CONTENT.pages.map(page => `
        <li class="pages-nav-item">
          <button class="${page.slug === this.currentPageSlug ? 'active' : ''}" data-page-slug="${page.slug}">
            <span>${page.title}</span>
            <span class="mini-tag">${page.category}</span>
          </button>
        </li>
      `).join('');

      container.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          const slug = btn.getAttribute('data-page-slug');
          this.selectPage(slug);
        });
      });
    },

    selectPage(slug, updateHash = true) {
      if (!this.pagesData[slug]) return;
      this.currentPageSlug = slug;

      // Update active state in sidebar
      const container = document.getElementById('pages-sidebar-list');
      if (container) {
        container.querySelectorAll('button').forEach(btn => {
          btn.classList.toggle('active', btn.getAttribute('data-page-slug') === slug);
        });
      }

      // Render content
      const displayArea = document.getElementById('pages-content-display');
      if (displayArea) {
        const page = this.pagesData[slug];
        displayArea.innerHTML = `
          <div class="section-tag" style="margin-bottom: 0.5rem;">${page.category}</div>
          <div class="markdown-content">
            ${parseMarkdown(page.markdown)}
          </div>
        `;
      }

      if (updateHash) {
        window.location.hash = `pages/${slug}`;
      }
    }
  };

  // --------------------------------------------------------------------------
  // Reflections Section Controller
  // --------------------------------------------------------------------------
  const ReflectionsManager = {
    selectedWeek: 'All',
    searchQuery: '',

    init() {
      this.renderWeekJumpBar();
      this.renderReflections();

      const searchInput = document.getElementById('reflections-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          this.searchQuery = e.target.value.toLowerCase().trim();
          this.renderReflections();
        });
      }
    },

    renderWeekJumpBar() {
      const container = document.getElementById('reflections-week-jump-bar');
      if (!container) return;

      const weeks = ['All', ...SITE_CONTENT.reflections.map(r => r.weekNumber)];
      container.innerHTML = `
        <span class="week-jump-label">Filter Week:</span>
        ${weeks.map(w => `
          <button class="week-jump-btn ${String(this.selectedWeek) === String(w) ? 'active' : ''}" data-week="${w}">
            ${w === 'All' ? 'All Weeks' : `W${String(w).padStart(2, '0')}`}
          </button>
        `).join('')}
      `;

      container.querySelectorAll('.week-jump-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const w = btn.getAttribute('data-week');
          this.selectedWeek = w === 'All' ? 'All' : parseInt(w, 10);
          container.querySelectorAll('.week-jump-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.renderReflections();
        });
      });
    },

    renderReflections() {
      const container = document.getElementById('reflections-grid');
      if (!container) return;

      const filtered = SITE_CONTENT.reflections.filter(item => {
        const matchesWeek = this.selectedWeek === 'All' || item.weekNumber === this.selectedWeek;
        const query = this.searchQuery;
        const matchesQuery = !query || 
          item.title.toLowerCase().includes(query) ||
          item.prompt.toLowerCase().includes(query) ||
          item.markdown.toLowerCase().includes(query);

        return matchesWeek && matchesQuery;
      });

      if (filtered.length === 0) {
        container.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-tertiary);">
            No reflections found matching the selected filters.
            <button class="btn btn-secondary" style="margin-left: 0.5rem; display: inline-flex;" id="reset-reflections-btn">Reset Filters</button>
          </div>
        `;
        const resetBtn = document.getElementById('reset-reflections-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            this.selectedWeek = 'All';
            this.searchQuery = '';
            const searchInput = document.getElementById('reflections-search-input');
            if (searchInput) searchInput.value = '';
            this.renderWeekJumpBar();
            this.renderReflections();
          });
        }
        return;
      }

      container.innerHTML = filtered.map(ref => {
        const matchMake = SITE_CONTENT.makes.find(m =>
          (m.reflection && m.reflection.number === ref.weekNumber)
        );
        return `
          <article class="item-card" id="reflection-week-${ref.weekNumber}" data-ref-id="week${ref.weekNumber}">
            <div class="item-card-top">
              <div class="item-card-meta">
                <span class="week-pill">Week ${String(ref.weekNumber).padStart(2, '0')}</span>
                <span class="status-badge">Reflection #${ref.weekNumber}</span>
                ${matchMake ? `<button class="item-card-crosslink" data-crosslink-make="${matchMake.id}" title="View Week ${matchMake.weekNumber} Studio Make">Make ↗</button>` : ''}
              </div>
              <h3 class="item-card-title">${ref.title}</h3>
              <p class="item-card-snippet">${ref.prompt}</p>
              <h4 class="reflection-inline-heading">Weekly Reflection</h4>
              <div class="markdown-content reflection-inline-content">${parseMarkdown(ref.markdown)}</div>
            </div>
            <div class="item-card-footer">
              <span class="mini-tag">Prompt Response</span>
              <span class="read-more-btn">Full essay shown above ↑</span>
            </div>
          </article>
        `;
      }).join('');

      container.querySelectorAll('.item-card').forEach(card => {
        card.addEventListener('click', (e) => {
          const crossBtn = e.target.closest('[data-crosslink-make]');
          if (crossBtn) {
            e.stopPropagation();
            const makeId = crossBtn.getAttribute('data-crosslink-make');
            const make = SITE_CONTENT.makes.find(m => m.id === makeId);
            if (make) {
              NavigationController.switchTab('makes', false);
              ReaderModal.openItem('make', make, SITE_CONTENT.makes);
              window.location.hash = `makes/${make.id}`;
            }
            return;
          }

        });
      });
    }
  };

  // --------------------------------------------------------------------------
  // Curriculum Vitae (CV) Controller
  // --------------------------------------------------------------------------
  const CVManager = {
    init() {
      const printBtn = document.getElementById('cv-print-btn');
      if (printBtn) {
        printBtn.addEventListener('click', () => {
          window.print();
        });
      }

      const copyBtn = document.getElementById('cv-copy-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const cvText = document.getElementById('cv-body-content').innerText;
          navigator.clipboard.writeText(cvText).then(() => {
            const original = copyBtn.textContent;
            copyBtn.textContent = 'Copied to Clipboard!';
            setTimeout(() => {
              copyBtn.textContent = original;
            }, 2000);
          });
        });
      }
    }
  };

  // --------------------------------------------------------------------------
  // "How I Use AI" Section Controller (Interactive Principles & Log)
  // --------------------------------------------------------------------------
  const AILogManager = {
    STORAGE_KEY: 'dh101-user-ai-logs',

    init() {
      this.renderLogs();

      const form = document.getElementById('add-ai-log-form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleAddLog(form);
        });
      }

      const copyTemplateBtn = document.getElementById('copy-ai-template-btn');
      if (copyTemplateBtn) {
        copyTemplateBtn.addEventListener('click', () => {
          const template = `# AI Use Log\n\n**Date:** ${new Date().toISOString().split('T')[0]}\n\n**Tool Used:** \n\n**Task / Prompt:** \n\n**What the AI Suggested:** \n\n**What I Accepted, Changed, or Rejected:** \n\n**Why:** \n`;
          navigator.clipboard.writeText(template).then(() => {
            const orig = copyTemplateBtn.textContent;
            copyTemplateBtn.textContent = 'Template Copied!';
            setTimeout(() => copyTemplateBtn.textContent = orig, 2000);
          });
        });
      }
    },

    getAllLogs() {
      const customLogs = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
      return [...customLogs, ...SITE_CONTENT.aiLogs];
    },

    renderLogs() {
      const container = document.getElementById('ai-logs-container');
      if (!container) return;

      const logs = this.getAllLogs();
      container.innerHTML = logs.map(log => `
        <div class="log-entry-item">
          <div class="log-entry-top">
            <span class="log-entry-tool">${log.tool}</span>
            <span class="log-entry-date">${log.date}</span>
          </div>
          <div class="log-row">
            <div class="log-row-label">Task / Prompt</div>
            <div class="log-row-val">“${log.task}”</div>
          </div>
          <div class="log-row">
            <div class="log-row-label">What the AI Suggested</div>
            <div class="log-row-val">${log.suggested}</div>
          </div>
          <div class="log-row">
            <div class="log-row-label">Decision & Modifications</div>
            <div class="log-row-val">${log.decision}</div>
          </div>
          <div class="log-row" style="margin-bottom: 0;">
            <div class="log-row-label">Critical Rationale / Why</div>
            <div class="log-row-val">${log.why}</div>
          </div>
        </div>
      `).join('');
    },

    handleAddLog(form) {
      const tool = form.elements['log-tool'].value.trim();
      const date = form.elements['log-date'].value || new Date().toISOString().split('T')[0];
      const task = form.elements['log-task'].value.trim();
      const suggested = form.elements['log-suggested'].value.trim();
      const decision = form.elements['log-decision'].value.trim();
      const why = form.elements['log-why'].value.trim();

      if (!tool || !task || !decision) {
        alert('Please fill out the Tool, Task/Prompt, and Decision fields.');
        return;
      }

      const newEntry = {
        id: 'custom-' + Date.now(),
        date,
        tool,
        task,
        suggested,
        decision,
        why
      };

      const customLogs = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
      customLogs.unshift(newEntry);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(customLogs));

      this.renderLogs();
      form.reset();

      // Set default date to today
      const dateInput = form.elements['log-date'];
      if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];

      // Format markdown snippet to clipboard
      const markdownFormat = `### Entry: ${task.slice(0, 40)}...\n- **Date:** ${date}\n- **Tool Used:** ${tool}\n- **Task / Prompt:** "${task}"\n- **What the AI Suggested:** ${suggested}\n- **What I Accepted, Changed, or Rejected:** ${decision}\n- **Why:** ${why}\n`;
      navigator.clipboard.writeText(markdownFormat).then(() => {
        alert('Log entry saved locally and copied to clipboard as Markdown!');
      });
    }
  };

  // --------------------------------------------------------------------------
  // App Initialization
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    ReaderModal.init();
    NavigationController.init();
    MakesManager.init();
    PagesManager.init();
    ReflectionsManager.init();
    CVManager.init();
    AILogManager.init();

    // Default today's date in AI Log Form
    const dateInput = document.getElementById('log-date-input');
    if (dateInput) {
      dateInput.value = new Date().toISOString().split('T')[0];
    }
  });

})();
