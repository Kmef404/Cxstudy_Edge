(function () {
  const SELECTOR = [
    '.myAnswerBx', '.answerKeyBx', '.knowledgePointBx',
    '.prev_title', '#selector', '#prevNextFocus',
    '.cx-robot-wrapper', '#aiAssistant'
  ].join(', ');
  let removed = 0;

  function cleanDoc(doc) {
    if (!doc || !doc.querySelectorAll) return;
    doc.querySelectorAll(SELECTOR).forEach(el => { el.remove(); removed++; });
    doc.querySelectorAll('iframe').forEach(f => {
      try { if (f.contentDocument) cleanDoc(f.contentDocument); } catch (e) {}
    });
  }

  function protect(el) {
    el.style.breakInside = 'avoid';
    el.style.pageBreakInside = 'avoid';
    el.style.overflow = 'visible';
  }

  function contentHeight(doc) {
    let bottom = 0;
    doc.querySelectorAll('iframe').forEach(f => {
      try {
        if (f.contentDocument && f.contentDocument.body) {
          const h = contentHeight(f.contentDocument);
          const r = f.getBoundingClientRect();
          const dr = doc.body.getBoundingClientRect();
          bottom = Math.max(bottom, r.bottom - dr.top + doc.body.scrollTop);
        }
      } catch (e) {}
    });
    if (!doc.querySelector('iframe')) {
      bottom = Math.max(bottom, doc.body.scrollHeight);
    }
    return Math.ceil(bottom);
  }

  function prep(doc) {
    if (!doc) return;
    doc.querySelectorAll('.TiMu, .aiAreaContent').forEach(timu => {
      let el = timu;
      while (el && el !== doc.body) { protect(el); el = el.parentElement; }
    });
    doc.querySelectorAll('.aiAreaContent, .TiMu').forEach(el => {
      el.style.marginBottom = '12px';
    });
    doc.querySelectorAll('iframe').forEach(f => {
      try {
        if (f.contentDocument && f.contentDocument.body) {
          prep(f.contentDocument);
          const h = contentHeight(f.contentDocument);
          f.removeAttribute('height');
          f.style.setProperty('height', h + 'px', 'important');
        }
      } catch (e) {}
    });
  }

  cleanDoc(top.document);
  prep(top.document);
  prep(top.document);
  console.log('已删除', removed, '个节点，外层按子框架底边收、题目层完整放开，禁止跨页拆分');
})();
