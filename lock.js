/* 私生活ページ共通の鍵。window.libUnlock(url) → 復号した文字列を返す（パスワードは端末に保存） */
(function(){
  var KEY='lib_pw';
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function dec(buf,pw){
    var u=new Uint8Array(buf),te=new TextEncoder();
    return crypto.subtle.importKey('raw',te.encode(pw),'PBKDF2',false,['deriveKey']).then(function(k){
      return crypto.subtle.deriveKey({name:'PBKDF2',salt:u.slice(0,16),iterations:600000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt']);
    }).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(16,28)},k,u.slice(28))})
      .then(function(p){return new TextDecoder().decode(p)});
  }
  function ask(box,bad){
    return new Promise(function(res){
      box.innerHTML='<form class="lock"><label for="lockpw">パスワード</label><input id="lockpw" type="password" inputmode="numeric" autocomplete="current-password" required><button>開く</button>'+(bad?'<p role="alert">パスワードが違います</p>':'')+'</form>';
      var f=box.querySelector('form');f.querySelector('input').focus();
      f.addEventListener('submit',function(e){e.preventDefault();var v=f.querySelector('input').value;box.innerHTML='<p class="lockmsg">開いています…</p>';res(v)});
    });
  }
  window.libUnlock=function(url,box){
    return fetch(url,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('load');return r.arrayBuffer()}).then(function(buf){
      function attempt(pw,bad){
        var p=pw?Promise.resolve(pw):ask(box,bad);
        return p.then(function(v){return dec(buf,v).then(function(t){set(v);return t},function(){return attempt(null,!pw)})});
      }
      return attempt(get(),false);
    });
  };
})();
