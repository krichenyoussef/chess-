/* Loads the full Stockfish 19 engine. Its 99 MB WebAssembly file is stored in four parts
   (each under the host's per-file limit); they are joined here, then handed to the
   official stockfish.js loader as if it were one file. */
var PARTS=['sf19full-0.wasm','sf19full-1.wasm','sf19full-2.wasm','sf19full-3.wasm'],TOTAL=99169054;
var realFetch=self.fetch.bind(self),wasmP=null;
function getWasm(){
  if(!wasmP)wasmP=(async function(){
    var bufs=[],loaded=0,last=0;
    for(var i=0;i<PARTS.length;i++){
      var r=await realFetch(PARTS[i]);if(!r.ok)throw new Error('HTTP '+r.status+' '+PARTS[i]);
      var rd=r.body.getReader();
      for(;;){var x=await rd.read();if(x.done)break;bufs.push(x.value);loaded+=x.value.byteLength;
        if(loaded-last>1500000||loaded===TOTAL){last=loaded;postMessage('info string download '+loaded+' '+TOTAL)}}
    }
    return new Blob(bufs,{type:'application/wasm'});
  })();
  return wasmP;
}
self.fetch=function(url,opts){
  if(/\.wasm(\?|#|$)/.test(String(url)))return getWasm().then(function(b){return new Response(b,{headers:{'Content-Type':'application/wasm'}})});
  return realFetch(url,opts);
};
importScripts('stockfish-19-single.js');
