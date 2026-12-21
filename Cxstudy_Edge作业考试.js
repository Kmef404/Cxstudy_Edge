(function () {
  const CSS = '.analysisDiv,#rightHeight,#topicNumberScroll,.mark_answer span.colorDeep,.mark_score,.infoHead,a.aiAssistant,#aiAssistant,.cx-robot-wrapper{display:none!important}.fanyaMarking_left{width:100%!important;max-width:none!important;float:none!important}.TiMu,.aiAreaContent{break-inside:avoid;page-break-inside:avoid}html,body{overflow:visible!important;height:auto!important;max-height:none!important}';
  const H = d => Math.ceil(Math.max(d.body ? d.body.scrollHeight : 0, d.documentElement.scrollHeight));
  const run = d => {
    if (!d || !d.head) return;
    const old = d.getElementById('__print_clean');
    if (old) old.remove();
    d.head.insertAdjacentHTML('beforeend', '<style id="__print_clean">' + CSS + '</style>');
    d.querySelectorAll('iframe').forEach(f => {
      let c = null;
      try { c = f.contentDocument; } catch (e) {}
      if (!c) return;
      run(c);
      const h = H(c);
      if (h) f.style.setProperty('height', h + 'px', 'important');
    });
  };
  run(top.document);
  console.log('[Cxstudy_Edge] 作业/考试页面清理完成');
})();
