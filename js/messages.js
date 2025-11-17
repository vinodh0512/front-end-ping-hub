(()=>{
const messagesEl=document.getElementById('messages');
const messageInput=document.getElementById('messageInput');
const sendBtn=document.getElementById('sendBtn');
const attachBtn=document.getElementById('attachBtn');
const attachmentInput=document.getElementById('attachmentInput');
let poll=null;let cid=0;
function headers(){return {'Authorization':'Bearer '+Auth.token()}}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3000)}
function bubble(m){const sent = m.sender_id===(window.currentUser?window.currentUser.id:-1);const b=document.createElement('div');b.className='bubble '+(sent?'sent':'received');let content='';if(m.deleted_at){content='<i>Message deleted</i>'}else{content=m.message.replace(/@([A-Za-z0-9._\-]+)/g,'<span style="color:#1a4f8c;font-weight:600">@$1</span>')}b.innerHTML='<div style="display:flex;justify-content:space-between;font-size:.8rem;margin-bottom:.25rem"><div>'+m.sender_name+'</div><div>'+new Date(m.created_at).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})+'</div></div><div class="content">'+content+'</div>';return b}
async function load(cidArg){cid=cidArg;const r=await fetch(API_BASE+'/chat/messages.php?conversation_id='+cid,{headers:headers()});const j=await r.json();if(!j.success)return;messagesEl.innerHTML='';j.messages.forEach(m=>{messagesEl.appendChild(bubble(m))});messagesEl.scrollTo({top:messagesEl.scrollHeight,behavior:'smooth'})}
async function send(){const fd=new FormData();fd.append('conversation_id',cid);fd.append('message',messageInput.value.trim());if(attachmentInput.files[0])fd.append('attachment',attachmentInput.files[0]);const r=await fetch(API_BASE+'/chat/send-message.php',{method:'POST',headers:headers(),body:fd});const j=await r.json();if(!j.success){toast(j.message||'Send failed');return}messageInput.value='';attachmentInput.value='';load(cid)}
sendBtn.addEventListener('click',()=>{if(!messageInput.value.trim())return;send()});
attachBtn.addEventListener('click',()=>attachmentInput.click());
function startPolling(c){if(poll)clearInterval(poll);poll=setInterval(()=>load(c),3000)}
async function editMessage(id,text){const body=new URLSearchParams({message_id:id,message:text});const r=await fetch(API_BASE+'/chat/edit-message.php',{method:'POST',headers:{...headers(),'Content-Type':'application/x-www-form-urlencoded'},body});const j=await r.json();if(!j.success){toast(j.message||'Edit failed');}else{load(cid)}}
async function deleteMessage(id){const body=new URLSearchParams({message_id:id});const r=await fetch(API_BASE+'/chat/delete-message.php',{method:'POST',headers:{...headers(),'Content-Type':'application/x-www-form-urlencoded'},body});const j=await r.json();if(!j.success){toast(j.message||'Delete failed');}else{toast('Message deleted. Undo available for 10s');load(cid)}}
async function undoDelete(id){const body=new URLSearchParams({message_id:id});const r=await fetch(API_BASE+'/chat/undo-delete.php',{method:'POST',headers:{...headers(),'Content-Type':'application/x-www-form-urlencoded'},body});const j=await r.json();if(!j.success){toast(j.message||'Undo failed');}else{toast('Restored');load(cid)}}
window.Messages={load,startPolling,editMessage,deleteMessage,undoDelete}
})();