// This enhancement is included only in the local Python/FastAPI source project.
(async function(){
 let status;
 try {const r=await fetch("/api/status"); if(!r.ok)return; status=await r.json();}catch{return;}
 let busy=false;
 function append(){
  if(!current||document.getElementById("ai-section")||document.getElementById("diagnosis-content").classList.contains("empty-result"))return;
  let panel=document.createElement("section");
  panel.id="ai-section";panel.className="result-warning";panel.style.marginTop="16px";
  const h=document.createElement("h4");h.textContent="Generative AI explanation";h.style.margin="0 0 7px";
  const p=document.createElement("p");p.textContent=status.ai_configured?"Optionally send the masked log and retrieved runbooks to OpenAI for a contextual explanation. Review the log and remove all sensitive information first. API charges may apply.":"To enable AI, configure OPENAI_API_KEY and OPENAI_MODEL in your local .env and restart the server.";
  const b=document.createElement("button");b.className="button secondary";b.type="button";b.textContent="Generate AI explanation";b.disabled=!status.ai_configured;
  const output=document.createElement("div");output.style.whiteSpace="pre-wrap";output.style.marginTop="10px";output.setAttribute("role","status");
  panel.append(h,p,b,output);document.getElementById("diagnosis-content").append(panel);
  b.onclick=async()=>{
    if(busy||!current)return;
    const record=current;
    if(!confirm("Send the masked error log and relevant runbooks to the OpenAI API? Only proceed if you have removed all confidential and personal data."))return;
    busy=true;b.disabled=true;output.textContent="Generating explanation…";
    try{
      const result=await fetch("/api/explain",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({log:record.log,adapter:record.adapter,consent_to_api:true})});
      const data=await result.json();
      if(!result.ok)throw new Error(typeof data.detail==="string"?data.detail:"Unable to generate explanation.");
      output.textContent=data.answer+"\n\nRetrieved runbooks: "+(data.runbooks.join(", ")||"None");
    } catch(e){output.textContent=e.message;}finally{busy=false;b.disabled=false;}
  };
 }
 let observer=new MutationObserver(append);observer.observe(document.getElementById("diagnosis-content"),{childList:true});append();
})();
