(()=>{
const conversationsEl=document.getElementById('conversations');
const searchInput=document.getElementById('searchInput');
const newChatBtn=document.getElementById('newChatBtn');
let poll=null;let currentCid=0;
function headers(){const h={'Authorization':'Bearer '+Auth.token()};return h}
async function searchUsers(q){if(!q){conversationsEl.innerHTML='';return}const r=await fetch(API_BASE+'/users/search.php?q='+encodeURIComponent(q),{headers:headers()});const j=await r.json();if(!j.success){return}conversationsEl.innerHTML='';j.users.forEach(u=>{const d=document.createElement('div');d.className='item';d.innerHTML='<div class="avatar">'+(u.full_name?u.full_name[0].toUpperCase():'U')+'</div><div><div>'+u.full_name+'</div><div style="color:#718096">'+u.email+'</div></div>';d.addEventListener('click',()=>startConversation(u.id));conversationsEl.appendChild(d)})}
async function startConversation(uid){const r=await fetch(API_BASE+'/chat/start-conversation.php',{method:'POST',headers:{...headers(),'Content-Type':'application/json'},body:JSON.stringify({user_id:uid})});const j=await r.json();if(j.success){loadConversations();selectConversation(j.conversation_id)}}
async function loadConversations(){const r=await fetch(API_BASE+'/chat/conversations.php',{headers:headers()});const j=await r.json();if(!j.success)return;conversationsEl.innerHTML='';j.conversations.forEach(c=>{const d=document.createElement('div');d.className='item';d.innerHTML='<div class="avatar">'+(c.other_user_name?c.other_user_name[0].toUpperCase():'U')+'</div><div class="info"><div>'+c.other_user_name+'</div><div style="color:#718096">'+(c.last_message||'No messages')+'</div></div><div class="meta"><div>'+(c.last_message_time?new Date(c.last_message_time).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):'')+'</div>'+(c.unread_count>0?'<div class="badge">'+c.unread_count+'</div>':'')+'</div>';d.addEventListener('click',()=>selectConversation(c.id));conversationsEl.appendChild(d)});
const last=localStorage.getItem('lastCid');if(last){selectConversation(parseInt(last,10));}}
function selectConversation(cid){currentCid=cid;localStorage.setItem('lastCid',String(cid));document.querySelector('.sidebar').classList.add('hidden');document.querySelector('.main').classList.remove('hidden');Messages.load(cid);Messages.startPolling(cid)}
searchInput.addEventListener('input',e=>{searchUsers(e.target.value.trim())});
newChatBtn.addEventListener('click',()=>{searchUsers(searchInput.value.trim())});
window.Chat={init(){loadConversations()},selectConversation}
})();