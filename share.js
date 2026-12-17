/* 共有ボタン。各ページで <script src="(相対パス)share.js" defer></script> を読むと右下にボタンが出る（上端は各ページのボタンと重なるため）。
   window.libShare(url, title) は一覧ページからも使う。共有シートが無い環境（LINESの中など）ではリンクをコピーする。 */
(function(){
  if (window.libShare && document.getElementById('lib-share')) return;
  var ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  var css = ''
    + '#lib-share{position:fixed;bottom:calc(env(safe-area-inset-bottom,0px) + 14px + var(--lib-share-up,0px));right:12px;z-index:10000;width:40px;height:40px;border-radius:50%;border:0;display:grid;place-items:center;cursor:pointer;'
    + 'background:rgba(20,22,40,.78);color:#fff;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 4px 14px rgba(0,0,0,.22);'
    + 'transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .25s;animation:lib-share-in .45s cubic-bezier(.3,1.5,.5,1) .2s both}'
    + '#lib-share:active{transform:scale(.88)}#lib-share.hide{opacity:0;transform:translateY(14px) scale(.8);pointer-events:none}'
    + '#lib-share:focus-visible{outline:3px solid #8b96ff;outline-offset:2px}'
    + '.lib-toast{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 14px);z-index:10001;transform:translate(-50%,-20px);opacity:0;padding:10px 16px;border-radius:99px;'
    + 'background:rgba(20,22,40,.9);color:#fff;font:700 14px/1.2 "Hiragino Sans","Yu Gothic",system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .25s;pointer-events:none;white-space:nowrap}'
    + '.lib-toast.on{transform:translate(-50%,0);opacity:1}'
    + '@keyframes lib-share-in{from{opacity:0;transform:scale(.5)}}'
    + '@media (prefers-reduced-motion:reduce){#lib-share,.lib-toast{animation:none;transition:none}}';

  function toast(msg){
    var t = document.createElement('div'); t.className = 'lib-toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ t.classList.add('on'); }); });
    setTimeout(function(){ t.classList.remove('on'); setTimeout(function(){ t.remove(); }, 400); }, 1800);
  }
  function oldCopy(text){
    var a = document.createElement('textarea'); a.value = text; a.setAttribute('readonly', '');
    a.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(a); a.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    a.remove(); return ok;
  }
  function copy(url){
    var done = function(){ toast('リンクをコピーしました'); };
    var fail = function(){ if (oldCopy(url)) done(); else window.prompt('このリンクをコピーしてください', url); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, fail); else fail();
  }
  window.libShare = function(url, title){
    url = url || location.href; title = title || document.title;
    if (navigator.share) {
      navigator.share({title: title, url: url}).catch(function(e){ if (!e || e.name !== 'AbortError') copy(url); });
    } else copy(url);
  };

  function mount(){
    if (document.body.hasAttribute('data-no-share-button') || document.getElementById('lib-share')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement('button'); b.id = 'lib-share'; b.type = 'button';
    b.setAttribute('aria-label', 'このページのリンクを共有'); b.innerHTML = ICON;
    b.addEventListener('click', function(){ window.libShare(); });
    if (document.querySelector('.totop')) b.style.setProperty('--lib-share-up', '56px'); // 「上へ」ボタンがあるページはその上に置く
    document.body.appendChild(b);
    // 下へ読んでいる間は隠し、上に戻ると出す
    var last = window.scrollY, tick = false;
    window.addEventListener('scroll', function(){
      if (tick) return; tick = true;
      requestAnimationFrame(function(){
        var y = window.scrollY;
        if (y > last + 6 && y > 120) b.classList.add('hide'); else if (y < last - 6 || y < 120) b.classList.remove('hide');
        last = y; tick = false;
      });
    }, {passive: true});
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
