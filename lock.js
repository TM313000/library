/* 鍵のかかったページ共通。window.libUnlock(url) → 復号した文字列を返す（パスワードは端末に保存。タブごとに違うパスワードも複数覚える） */
(function(){
  var KEY='lib_pw',KEYS='lib_pws';
  function all(){var a=[];try{a=JSON.parse(localStorage.getItem(KEYS)||'[]')}catch(e){}try{var o=localStorage.getItem(KEY);if(o&&a.indexOf(o)<0)a.push(o)}catch(e){}return a}
  function set(v){try{var a=all().filter(function(x){return x!==v});a.unshift(v);localStorage.setItem(KEYS,JSON.stringify(a.slice(0,5)));localStorage.setItem(KEY,v)}catch(e){}}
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
      var saved=all();
      function attempt(bad){
        var auto=saved.length>0,p=auto?Promise.resolve(saved.shift()):ask(box,bad);
        return p.then(function(v){return dec(buf,v).then(function(t){set(v);return t},function(){return attempt(!auto)})});
      }
      return attempt(false);
    });
  };
})();
