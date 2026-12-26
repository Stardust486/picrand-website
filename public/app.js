/* ==========================================================================
   PicRand Custom — Progressive Enhancement Interactions
   All download links and page anchors work natively without JavaScript.
   ========================================================================== */

(function () {
  "use strict";

// Interactive release tour. All chapters stay readable without JavaScript.
  const tablist = document.querySelector(".tour-tabs");
  if (tablist) {
    const tabs = [...tablist.querySelectorAll("[role=tab]")];
    const clip = document.querySelector(".film-art video");
    function selectChapter(active) {
      for (const tab of tabs) {
        const selected = tab === active;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
      }
      if (clip.closest("[hidden]")) clip.pause();
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => selectChapter(tab));
      tab.addEventListener("keydown", event => {
        const keys = {ArrowLeft: i-1, ArrowRight: i+1, Home: 0, End: tabs.length-1};
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        const next = tabs[(keys[event.key]+tabs.length)%tabs.length];
        selectChapter(next);
        next.focus();
      });
    });
    selectChapter(tabs[0]);
    tablist.hidden = false;

    const folders = document.querySelectorAll(".shelf-tiles button");
    const images = document.querySelectorAll(".shelf-images img");
    folders.forEach(folder => folder.addEventListener("click", () => {
      folders.forEach(item => item.setAttribute("aria-pressed", String(item === folder)));
      folder.dataset.images.split(",").forEach((name, i) => {
        images[i].src = "./assets/samples/" + name + ".jpg";
      });
      document.querySelector(".shelf-path").textContent = folder.textContent.trim() + " · " + folder.dataset.note;
    }));

    const sync = document.getElementById("demo-sync");
    const later = document.getElementById("sample-later");
    const accept = document.getElementById("sample-accept");
    function showChoice(title, detail, reset = false) {
      document.getElementById("sample-heading").textContent = title;
      document.getElementById("sample-detail").textContent = detail;
      later.hidden = !reset;
      accept.textContent = reset ? "更新" : "再试一次";
      accept.focus({ preventScroll: true });
    }
    later.addEventListener("click", () => showChoice("已推迟更新", "本次不下载，下次检查时再提醒。"));
    accept.addEventListener("click", () => {
      if (later.hidden) showChoice("发现新版本", "只查版本，不会自动下载大文件。", true);
      else showChoice("确认后才开始下载", "校验安装包 → 安装到新目录 → 询问是否重启");
    });
    const preview = sync.closest(".sync-preview");
    const remote = preview.querySelector(".receiving");
    sync.addEventListener("click", () => {
      const done = preview.classList.toggle("is-synced");
      remote.querySelector("span").textContent = done ? "海报参考" : "未加标签";
      const stars = remote.querySelector(".rating");
      stars.textContent = done ? "★★★★★　♥" : "☆☆☆☆☆　♡";
      stars.setAttribute("aria-label", done ? "五星，已收藏" : "未评分，未收藏");
      sync.textContent = done ? "重置演示" : "模拟立即同步";
      preview.querySelector(".sync-status").textContent = done ? "两台电脑的标签、星级与收藏已一致" : "同一张图，两边整理信息不同";
    });
  }

  function isEditableTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
  }

  function nudgeBadge(el) {
    if (!el) return;
    el.classList.remove("nudge-next");
    void el.offsetWidth;
    el.classList.add("nudge-next");
  }

  function flashButton(btn, doneLabel, ms) {
    const duration = typeof ms === "number" ? ms : 1800;
    const orig = btn.dataset.origLabel || btn.textContent;
    btn.dataset.origLabel = orig;
    btn.textContent = doneLabel;
    btn.classList.add("is-done");
    clearTimeout(btn._flashTimer);
    btn._flashTimer = setTimeout(function () {
      btn.textContent = orig;
      btn.classList.remove("is-done");
    }, duration);
  }

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (menuToggle && mobileDrawer) {
    function setDrawerOpen(open) {
      mobileDrawer.hidden = !open;
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
    }

    menuToggle.addEventListener("click", function () {
      setDrawerOpen(mobileDrawer.hidden);
    });

    mobileDrawer.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Floating Marquee -> Hover Spotlight Sync (fallback for CSS :has)
     ------------------------------------------------------------------------ */
  const marqueeStage = document.querySelector(".marquee-stage");
  const floatCards = Array.from(document.querySelectorAll(".float-card"));

  if (marqueeStage && floatCards.length > 0) {
    floatCards.forEach(function (card) {
      card.addEventListener("mouseenter", function () {
        marqueeStage.classList.add("is-hovering-stage");
      });
      card.addEventListener("mouseleave", function () {
        marqueeStage.classList.remove("is-hovering-stage");
      });
      card.addEventListener("focus", function () {
        marqueeStage.classList.add("is-hovering-stage");
      });
      card.addEventListener("blur", function () {
        marqueeStage.classList.remove("is-hovering-stage");
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Masonry Workbench (界面示意)
     ------------------------------------------------------------------------ */
  const desk = document.getElementById("hero-desk");
  const masonry = document.getElementById("hero-masonry");
  const deskPath = document.getElementById("desk-path");
  const deskCount = document.getElementById("desk-count");
  const inspectorTitle = document.getElementById("inspector-title");
  const inspectorFile = document.getElementById("inspector-file");
  const inspectorStars = document.getElementById("inspector-stars");
  const inspectorTags = document.getElementById("inspector-tags");

  if (desk && masonry) {
    const cards = Array.from(masonry.querySelectorAll(".art-card"));
    const folderButtons = Array.from(desk.querySelectorAll(".folder-btn"));
    const formatButtons = Array.from(desk.querySelectorAll(".chip-btn"));
    const densityButtons = Array.from(desk.querySelectorAll(".density-btn"));

    const folderLabels = {
      all: "工作室参考库 / 全部素材",
      light: "工作室参考库 / 01_光影参考",
      material: "工作室参考库 / 02_材质与3D",
      print: "工作室参考库 / 03_版式与色彩"
    };

    let activeFolder = "all";
    let activeFormat = "all";
    let activeCols = 3;
    let lastSelectedIndex = 0;

    function getVisibleCards() {
      return cards.filter(function (c) {
        return !c.hidden;
      });
    }

    function updateInspectorAndCount(triggerNudge) {
      const visible = getVisibleCards();
      const selected = visible.filter(function (c) {
        return c.classList.contains("is-selected");
      });

      if (deskCount) {
        deskCount.textContent = visible.length + " 项 · 已选 " + selected.length;
        if (triggerNudge) nudgeBadge(deskCount);
      }

      const focusCard = selected[selected.length - 1] || visible[0];
      if (focusCard && inspectorTitle && inspectorFile && inspectorStars && inspectorTags) {
        inspectorTitle.textContent = focusCard.dataset.title || "";
        inspectorFile.textContent = focusCard.dataset.file || "";
        inspectorStars.textContent = focusCard.dataset.stars || "";
        const tags = (focusCard.dataset.tags || "")
          .split(",")
          .filter(Boolean)
          .map(function (t) {
            return "#" + t.trim();
          })
          .join(" ");
        inspectorTags.textContent = tags;
      }
    }

    function applyFilter() {
      cards.forEach(function (card) {
        const matchFolder = activeFolder === "all" || card.dataset.folder === activeFolder;
        const matchFormat = activeFormat === "all" || card.dataset.format === activeFormat;
        const show = matchFolder && matchFormat;
        card.hidden = !show;
        if (!show) {
          card.classList.remove("is-selected");
          card.setAttribute("aria-pressed", "false");
        }
      });

      const visible = getVisibleCards();
      const anySelected = visible.some(function (c) {
        return c.classList.contains("is-selected");
      });
      if (!anySelected && visible.length > 0) {
        visible[0].classList.add("is-selected");
        visible[0].setAttribute("aria-pressed", "true");
        lastSelectedIndex = 0;
      }

      if (deskPath) {
        deskPath.textContent = folderLabels[activeFolder] || folderLabels.all;
      }
      updateInspectorAndCount(true);
    }

    function selectById(id) {
      if (!id) return;
      activeFolder = "all";
      activeFormat = "all";
      folderButtons.forEach(function (b) {
        const active = b.dataset.folder === "all";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      formatButtons.forEach(function (b) {
        const active = b.dataset.format === "all";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      cards.forEach(function (c, i) {
        c.hidden = false;
        const picked = c.dataset.id === id;
        c.classList.toggle("is-selected", picked);
        c.setAttribute("aria-pressed", String(picked));
        if (picked) lastSelectedIndex = i;
      });
      if (deskPath) deskPath.textContent = folderLabels.all;
      updateInspectorAndCount(true);
    }

    // Clicking a hero floating card selects that artwork in the workbench
    floatCards.forEach(function (card) {
      card.addEventListener("click", function () {
        selectById(card.dataset.pick);
      });
    });

    function setColumns(cols) {
      const clamped = Math.max(2, Math.min(4, cols));
      if (clamped === activeCols) return;
      activeCols = clamped;
      masonry.dataset.cols = String(activeCols);
      densityButtons.forEach(function (btn) {
        const isCurrent = Number(btn.dataset.cols) === activeCols;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });
      nudgeBadge(deskCount);
    }

    folderButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFolder = btn.dataset.folder || "all";
        folderButtons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        applyFilter();
      });
    });

    formatButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFormat = btn.dataset.format || "all";
        formatButtons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        applyFilter();
      });
    });

    densityButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setColumns(Number(btn.dataset.cols));
      });
    });

    const canvasWrap = document.getElementById("desk-canvas-wrap");
    if (canvasWrap) {
      canvasWrap.addEventListener(
        "wheel",
        function (event) {
          if (!event.ctrlKey) return;
          event.preventDefault();
          if (event.deltaY > 0) {
            setColumns(activeCols + 1);
          } else if (event.deltaY < 0) {
            setColumns(activeCols - 1);
          }
        },
        { passive: false }
      );
    }

    cards.forEach(function (card) {
      card.addEventListener("click", function (event) {
        const visible = getVisibleCards();
        const idx = visible.indexOf(card);
        if (idx === -1) return;

        if (event.altKey) {
          card.classList.remove("is-selected");
          card.setAttribute("aria-pressed", "false");
        } else if (event.shiftKey) {
          const start = Math.min(lastSelectedIndex, idx);
          const end = Math.max(lastSelectedIndex, idx);
          for (let i = start; i <= end; i += 1) {
            visible[i].classList.add("is-selected");
            visible[i].setAttribute("aria-pressed", "true");
          }
        } else if (event.ctrlKey || event.metaKey) {
          const next = !card.classList.contains("is-selected");
          card.classList.toggle("is-selected", next);
          card.setAttribute("aria-pressed", String(next));
          lastSelectedIndex = idx;
        } else {
          visible.forEach(function (c) {
            const picked = c === card;
            c.classList.toggle("is-selected", picked);
            c.setAttribute("aria-pressed", String(picked));
          });
          lastSelectedIndex = idx;
        }

        updateInspectorAndCount(true);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Workflow Chapter 02 — Offline Description Search Demo (界面示意)
     ------------------------------------------------------------------------ */
  const searchInput = document.getElementById("demo-search-input");
  const searchResults = document.getElementById("search-results");
  const searchStatus = document.getElementById("search-status");
  const presetChips = Array.from(document.querySelectorAll(".preset-chip"));

  if (searchInput && searchResults) {
    const resultCards = Array.from(searchResults.querySelectorAll(".result-card"));

    function runDemoSearch(rawQuery) {
      const q = (rawQuery || "").trim().toLowerCase();
      if (!q) {
        resultCards.forEach(function (card) {
          card.classList.remove("is-match", "is-dimmed");
        });
        if (searchStatus) {
          searchStatus.textContent =
            "显示全部 6 项示意素材 · 实际匹配效果以本机图库内容与离线模型为准";
        }
        return;
      }

      let matchCount = 0;
      resultCards.forEach(function (card) {
        const keywords = (card.dataset.keywords || "").toLowerCase().split(/\s+/);
        const title = (card.querySelector("strong")?.textContent || "").toLowerCase();
        const hit =
          title.includes(q) ||
          keywords.some(function (kw) {
            return kw && (q.includes(kw) || kw.includes(q));
          });

        card.classList.toggle("is-match", hit);
        card.classList.toggle("is-dimmed", !hit);
        if (hit) matchCount += 1;
      });

      if (searchStatus) {
        searchStatus.textContent =
          matchCount > 0
            ? "示意筛选结果（当前点亮 " + matchCount + " 项）· 实际匹配效果以本机图库内容与离线模型为准"
            : "未命中当前 6 项示例关键词，可点击上方快捷描述体验 · 实际检索以离线模型为准";
      }
    }

    searchInput.addEventListener("input", function () {
      const val = searchInput.value;
      presetChips.forEach(function (chip) {
        chip.classList.toggle("is-active", chip.dataset.query === val.trim());
      });
      runDemoSearch(val);
    });

    presetChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        const q = chip.dataset.query || "";
        searchInput.value = q;
        presetChips.forEach(function (c) {
          c.classList.toggle("is-active", c === chip);
        });
        runDemoSearch(q);
      });
    });

    runDemoSearch(searchInput.value);
  }

  /* ------------------------------------------------------------------------
     5. Workflow Chapter 03 — Browser Clipper Demo (界面示意)
     ------------------------------------------------------------------------ */
  const clipperSubmit = document.getElementById("clipper-submit");
  const clipperFolder = document.getElementById("clipper-folder");
  const clipperFeedback = document.getElementById("clipper-feedback");

  if (clipperSubmit && clipperFolder && clipperFeedback) {
    clipperSubmit.addEventListener("click", function () {
      const folder = clipperFolder.value;
      flashButton(clipperSubmit, "✓ 已存入 " + folder, 1800);
      clipperFeedback.textContent =
        "已模拟存入「" + folder + "」，保留原网页来源，并记住此目录作为下次默认位置。";
      nudgeBadge(clipperFeedback);
    });
  }

  /* ------------------------------------------------------------------------
     6. Copy SHA-256 PowerShell Checksum Command
     ------------------------------------------------------------------------ */
  const copyHashBtn = document.getElementById("copy-hash-cmd");
  const hashCmdText = document.getElementById("hash-cmd-text");

  if (copyHashBtn && hashCmdText) {
    copyHashBtn.addEventListener("click", function () {
      const text = hashCmdText.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(function () {
            flashButton(copyHashBtn, "✓ 已复制", 1800);
          })
          .catch(function () {
            flashButton(copyHashBtn, "请手动选中复制", 1800);
          });
      } else {
        flashButton(copyHashBtn, "请手动选中复制", 1800);
      }
    });
  }

  document.addEventListener("keydown", function () {
    if (isEditableTarget(document.activeElement)) return;
  });
})();
