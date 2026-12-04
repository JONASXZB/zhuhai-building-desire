// Loading is shared by asset id; only the latest selection may enter the scene.
// A detached cache keeps revisits fast without making Three traverse old floors.
export function createLatestModelCache({load,prepare=model=>model,attach,detach,setVisible=(model,value)=>{model.visible=value;},onPrepared=()=>{}}){
 const models=new Map(),pending=new Map();let serial=0,requestedId=null,active=null;
 const stats={loads:0,cacheHits:0,inFlightHits:0,prepared:0,commits:0,detaches:0,staleCompletions:0,staleFailures:0,failures:0};
 function obtain(id,token,onProgress){
  if(models.has(id)){stats.cacheHits++;return Promise.resolve(models.get(id));}
  let entry=pending.get(id);
  if(entry)stats.inFlightHits++;
  else{
   entry={listeners:new Map()};pending.set(id,entry);stats.loads++;
   const progress=value=>{for(const [key,listener] of entry.listeners)if(key===serial)listener?.(value);};
   entry.promise=Promise.resolve().then(()=>load(id,progress)).then(async model=>{
    setVisible(model,false);await prepare(model,id);models.set(id,model);onPrepared(model,id);stats.prepared++;return model;
   }).finally(()=>{if(pending.get(id)===entry)pending.delete(id);});
  }
  entry.listeners.set(token,onProgress);return entry.promise;
 }
 function request(id,{onProgress}={}){
  const token=++serial;requestedId=id;
  const job=(async()=>{
   try{
    const model=await obtain(id,token,onProgress);
    if(token!==serial){stats.staleCompletions++;return{status:'stale',id,model,token};}
    if(active?.model!==model){
     if(active){setVisible(active.model,false);detach(active.model,active.id);stats.detaches++;}
     // prepare() never attaches, including when its load finished after a newer request.
     attach(model,id);active={id,model};
    }
    setVisible(model,true);stats.commits++;return{status:'committed',id,model,token};
   }catch(error){
    if(token!==serial){stats.staleFailures++;return{status:'stale-error',id,error,token};}
    stats.failures++;throw error;
   }
  })();
  job.token=token;return job;
 }
 return{models,stats,request,isCurrent:token=>token===serial,get active(){return active;},get requestedId(){return requestedId;},get pendingCount(){return pending.size;}};
}
