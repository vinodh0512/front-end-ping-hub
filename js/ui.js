(()=>{
const backBtn=document.getElementById('backBtn');
backBtn.addEventListener('click',()=>{document.querySelector('.sidebar').classList.remove('hidden');document.querySelector('.main').classList.add('hidden')});
})();