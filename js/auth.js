(()=>{
const loginTab=document.getElementById('loginTab');
const signupTab=document.getElementById('signupTab');
const loginForm=document.getElementById('loginForm');
const signupForm=document.getElementById('signupForm');
const authError=document.getElementById('authError');
function showError(msg){authError.textContent=msg;authError.style.display=msg?'block':'none'}
function setToken(t){localStorage.setItem('token',t)}
function token(){return localStorage.getItem('token')||''}
function showChat(){document.getElementById('auth').classList.add('hidden');document.getElementById('chat').classList.remove('hidden')}
loginTab.addEventListener('click',()=>{loginTab.classList.add('active');signupTab.classList.remove('active');loginForm.style.display='block';signupForm.style.display='none'})
signupTab.addEventListener('click',()=>{signupTab.classList.add('active');loginTab.classList.remove('active');signupForm.style.display='block';loginForm.style.display='none'})
loginForm.addEventListener('submit',async(e)=>{e.preventDefault();showError('');const fd=new FormData(loginForm);const r=await fetch(API_BASE+'/auth/login.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:fd.get('email'),password:fd.get('password')})});const j=await r.json();if(!r.ok||!j.success){showError(j.message||'Login failed');return}setToken(j.token);window.currentUser=j.user;showChat();window.Chat.init()})
signupForm.addEventListener('submit',async(e)=>{e.preventDefault();showError('');const fd=new FormData(signupForm);const r=await fetch(API_BASE+'/auth/signup.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({full_name:fd.get('full_name'),email:fd.get('email'),password:fd.get('password')})});const j=await r.json();if(!r.ok||!j.success){showError(j.message||'Signup failed');return}setToken(j.token);window.currentUser=j.user;showChat();window.Chat.init()})
if(token()){showChat();window.Chat&&window.Chat.init&&window.Chat.init()}
window.Auth={token}
})();