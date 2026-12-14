// No DOM / storage I/O; validation is done off the UI thread.
importScripts('./catalog.js','./engine.js');
self.onmessage=async ({data:{file,mode}})=>{
 try{
   self.postMessage({stage:'Reading file…'});
   const text=await file.text();
   self.postMessage({stage:'Validating file…'});
   const value=mode==='import-kccb-html'?extractKCCBSpells(text):mode==='import-content'?importContent(JSON.parse(text)):normalizeWorkspace(JSON.parse(text));
   self.postMessage({ok:true,value});
 }catch(e){self.postMessage({ok:false,error:e.message||'Invalid import'})}
};
