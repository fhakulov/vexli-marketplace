const API_BASE='https://vexli-api-ix8n.onrender.com';
const demo=[
{id:'demo-1',title:'Astronaut — 3D sample',category:'Characters',format:'GLB',price:0,seller:'Google model-viewer sample',size:'2.74 MB',bg:'#e5ebe2',shape:'person',tag:'3D PREVIEW',description:'Haqiqiy GLB namuna modeli. Bu demo preview; tijoriy sotuv uchun litsenziya va mualliflik shartlarini alohida tekshirish lozim.',model:'https://modelviewer.dev/shared-assets/models/Astronaut.glb',license:'CC-BY 2.0 — attribution required'},
{id:'demo-2',title:'Robot Expressive — 3D sample',category:'Characters',format:'GLB',price:0,seller:'Google model-viewer sample',size:'453 KB',bg:'#eee5dc',shape:'person',tag:'3D PREVIEW',description:'Animatsiyali Robot Expressive GLB namunasi. Faqat texnik ko‘rish uchun; tijoriy sotuvga qo‘yilmagan.',model:'https://modelviewer.dev/shared-assets/models/RobotExpressive.glb',license:'Sample asset — license review required'},
{id:'demo-3',title:'Toy Car — 3D sample',category:'Vehicles',format:'GLB',price:0,seller:'Google model-viewer sample',size:'GLB',bg:'#e2e8ed',shape:'car',tag:'3D PREVIEW',description:'GLB avtomobil namunasi. Faqat 3D ko‘rish imkoniyatini namoyish etadi; sotuv uchun emas.',model:'https://modelviewer.dev/shared-assets/models/glTF-Sample-Assets/Models/ToyCar/glTF-Binary/ToyCar.glb',license:'Sample asset — license review required'}
];
let cat='all',apiProducts=[],currentUser=null,authToken=localStorage.getItem('vexli_token')||'';
const grid=document.getElementById('grid');
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(message,error=false){const t=$('toast');t.textContent=message;t.className='toast show'+(error?' error':'');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.className='toast',4200);}
async function api(path,options={}){const headers={'Content-Type':'application/json',...(options.headers||{})};if(authToken)headers.Authorization='Bearer '+authToken;const r=await fetch(API_BASE+path,{...options,headers});let body={};try{body=await r.json()}catch{}if(!r.ok)throw new Error(body.error||'So‘rov bajarilmadi ('+r.status+')');return body;}
function priceText(n){return Number(n||0).toLocaleString('uz-UZ')+' so‘m';}
function normalise(p){return{id:'db-'+p.id,dbId:p.id,title:p.title,category:p.category,format:p.format,price:p.price_uzs,seller:p.seller_name||'VEXLI sotuvchisi',preview:p.preview_url||'',license:p.license||'standard',description:p.description||'',tag:'SOTUVDA'};}
function allItems(){return [...apiProducts.map(normalise),...demo];}
function render(){
 const q=$('search').value.toLowerCase(),f=$('format').value,p=$('price').value;
 const rows=allItems().filter(m=>(cat==='all'||m.category===cat)&&(!q||m.title.toLowerCase().includes(q)||String(m.category).toLowerCase().includes(q))&&(f==='all'||m.format===f)&&(p==='all'||(p==='free'?Number(m.price)===0:Number(m.price)>0)));
 $('count').textContent=rows.length+' TA MODEL';$('empty').hidden=rows.length>0;
 grid.innerHTML=rows.map(m=>{const viewer=m.model?'<model-viewer class="card-viewer" src="'+m.model+'" alt="'+esc(m.title)+'" camera-controls auto-rotate interaction-prompt="none" loading="lazy"></model-viewer>':m.preview?'<img class="card-image" src="'+esc(m.preview)+'" alt="'+esc(m.title)+'" loading="lazy">':'<div class="shape '+esc(m.shape||'tech')+'"></div>';
 return '<article class="card" data-id="'+esc(m.id)+'"><div class="visual" style="background:'+esc(m.bg||'#e5ebe2')+'">'+viewer+'<span class="model-tag">'+esc(m.tag||'SOTUVDA')+'</span></div><div class="card-info"><h3>'+esc(m.title)+'</h3><div class="meta"><span>'+esc(m.category)+' · '+esc(m.format)+'</span><span>'+(m.size||'')+'</span></div><div class="bottom"><span>by '+esc(m.seller)+'</span><b class="price">'+(m.id.startsWith('db-')?priceText(m.price):'DEMO')+'</b></div></div></article>';
 }).join('');
 grid.querySelectorAll('.card').forEach(el=>el.onclick=e=>{if(e.target.closest('model-viewer'))return;detail(el.dataset.id);});
}
async function loadProducts(){try{const r=await api('/api/products?limit=60');apiProducts=r.items||[];render();}catch(e){toast('Katalog API bilan ulanmagan: '+e.message,true);render();}}
function openModal(id){$(id).hidden=false;}
function closeModal(id){$(id).hidden=true;}
function detail(id){
 const m=allItems().find(x=>x.id===id);if(!m)return;
 const content=$('detail');
 const viewer=m.model?'<model-viewer class="detail-viewer" src="'+m.model+'" alt="'+esc(m.title)+'" camera-controls auto-rotate ar shadow-intensity="1"></model-viewer>':m.preview?'<img class="detail-image" src="'+esc(m.preview)+'" alt="'+esc(m.title)+'">':'<div class="preview" style="background:'+esc(m.bg||'#e5ebe2')+'"><div class="shape '+esc(m.shape||'tech')+'"></div></div>';
 if(m.dbId){content.innerHTML=viewer+'<small>'+esc(m.category).toUpperCase()+' · '+esc(m.format)+'</small><h2>'+esc(m.title)+'</h2><p>'+esc(m.description)+'</p><p><b>Sotuvchi:</b> '+esc(m.seller)+'<br><b>Narx:</b> '+priceText(m.price)+'<br><b>Litsenziya:</b> '+esc(m.license)+'</p><p class="notice">Buyurtma va yuklab olish funksiyasi to‘lov provayderi tasdiqlanmaguncha faollashtirilmagan.</p>';}
 else content.innerHTML=viewer+'<small>'+esc(m.category).toUpperCase()+' · '+esc(m.format)+'</small><h2>'+esc(m.title)+'</h2><p>'+esc(m.description)+'</p><p><b>Manba:</b> '+esc(m.seller)+'<br><b>Format:</b> '+esc(m.format)+'<br><b>Litsenziya:</b> '+esc(m.license)+'</p><p class="notice">Bu 3D namuna VEXLI’da сотувга қўйилмаган. Ҳақиқий сотувчи моделлари лицензияси текширилгандан кейин жойланади.</p>';
 openModal('modal');
}
function authUI(mode='login'){
 const register=mode==='register';
 $('authContent').innerHTML='<small>VEXLI ACCOUNT</small><h2>'+(register?'Ro‘yxatdan o‘tish':'Hisobga kirish')+'</h2><form id="authForm" class="stack-form">'+(register?'<label>Ism<input name="name" minlength="2" maxlength="80" required></label>':'')+'<label>Email<input name="email" type="email" required></label><label>Parol<input name="password" type="password" minlength="'+(register?'8':'1')+'" required></label>'+(register?'<label class="checkline"><input type="checkbox" name="seller"> Sotuvchi sifatida ro‘yxatdan o‘tish</label>':'')+'<button class="button" type="submit">'+(register?'Hisob yaratish':'Kirish')+'</button></form><p class="switch-auth">'+(register?'Hisobingiz bormi? <a href="#" id="switchAuth">Kirish</a>':'Hisobингиз йўқми? <a href="#" id="switchAuth">Ro‘yxatdan o‘tish</a>')+'</p><p id="authError" class="form-error"></p>';
 $('switchAuth').onclick=e=>{e.preventDefault();authUI(register?'login':'register');};
 $('authForm').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.currentTarget);const payload={email:fd.get('email'),password:fd.get('password')};if(register){payload.name=fd.get('name');payload.seller=fd.get('seller')==='on';}
 try{const r=await api(register?'/api/auth/register':'/api/auth/login',{method:'POST',body:JSON.stringify(payload)});authToken=r.token;localStorage.setItem('vexli_token',authToken);currentUser=r.user;closeModal('authModal');updateAccountButton();toast('Xush kelibsiz, '+currentUser.name+'!');}
 catch(err){$('authError').textContent=err.message;}
 };
}
function updateAccountButton(){const b=$('loginOpen');b.textContent=currentUser?currentUser.name+' ▾':'Kirish';b.onclick=()=>currentUser?showAccount(): (authUI(),openModal('authModal'));}
async function refreshMe(){if(!authToken)return;try{currentUser=await api('/api/me');updateAccountButton();}catch{authToken='';currentUser=null;localStorage.removeItem('vexli_token');updateAccountButton();}}
async function showAccount(){
 if(!currentUser){authUI();openModal('authModal');return;}
 openModal('accountModal');$('accountContent').innerHTML='<h2>Shaxsiy кабинет</h2><p>'+esc(currentUser.name)+' · '+esc(currentUser.email)+'<br><b>Rol:</b> '+esc(currentUser.role)+'</p><div id="accountData">Yuklanmoqda...</div><button id="logout" class="secondary-btn">Chiqish</button>';
 $('logout').onclick=()=>{authToken='';currentUser=null;localStorage.removeItem('vexli_token');closeModal('accountModal');updateAccountButton();toast('Hisobdan chiqildi');};
 try{
  let r;
  if(currentUser.role==='seller')r=await api('/api/seller/products');
  else if(currentUser.role==='admin')r=await api('/api/admin/products');
  else r=await api('/api/orders');
  const items=r.items||[];
  $('accountData').innerHTML=items.length?'<h3>'+(currentUser.role==='seller'?'Mening modellarim':currentUser.role==='admin'?'Moderatsiya':'Buyurtmalarim')+'</h3>'+items.map(x=>'<div class="account-row"><span><b>'+esc(x.title||('Buyurtma #'+x.id))+'</b><small>'+esc(x.status||'')+'</small></span>'+(currentUser.role==='admin'?'<span><button data-approve="'+x.id+'">Tasdiqlash</button> <button data-reject="'+x.id+'">Rad etish</button></span>':'<small>'+(x.price_uzs!==undefined?priceText(x.price_uzs):x.amount_uzs!==undefined?priceText(x.amount_uzs):'')+'</small>')+'</div>').join(''):'<p>Hozircha ma’lumot yo‘q.</p>';
  $('accountData').querySelectorAll('[data-approve]').forEach(b=>b.onclick=()=>moderate(b.dataset.approve,'published'));
  $('accountData').querySelectorAll('[data-reject]').forEach(b=>b.onclick=()=>moderate(b.dataset.reject,'rejected'));
 }catch(e){$('accountData').textContent=e.message;}
}
async function moderate(id,status){try{await api('/api/admin/products/'+id,{method:'PATCH',body:JSON.stringify({status})});toast('Moderatsiya holati yangilandi');showAccount();loadProducts();}catch(e){toast(e.message,true);}}
function uploadUI(){
 if(!currentUser){authUI('login');openModal('authModal');toast('Model yuklash uchun avval sotuvchi sifatida kiring',true);return;}
 if(!['seller','admin'].includes(currentUser.role)){toast('Model yuklash uchun sotuvchi hisobi kerak. Chiqib, sotuvchi sifatida qayta ro‘yxatdan o‘ting.',true);return;}
 $('uploadContent').innerHTML='<small>CREATOR STUDIO</small><h2>3D model yuklash</h2><p class="muted">Yuklangan model moderatsiyadan so‘ng katalogda ko‘rinadi.</p><form id="uploadForm" class="stack-form"><label>Model nomi<input name="title" minlength="3" maxlength="120" required></label><label>Tavsif<textarea name="description" minlength="20" maxlength="5000" rows="4" required></textarea></label><div class="form-grid"><label>Kategoriya<select name="category"><option>Architecture</option><option>Characters</option><option>Vehicles</option><option>Interior</option><option>Nature</option><option>Tech</option><option>Other</option></select></label><label>Format<select name="format"><option>GLB</option><option>GLTF</option><option>OBJ</option><option>FBX</option><option>STL</option><option>BLEND</option><option>ZIP</option></select></label></div><label>Narxi (UZS)<input name="price" type="number" min="0" step="1" value="0" required></label><label>Model fayli<input name="model" type="file" accept=".glb,.gltf,.obj,.fbx,.stl,.blend,.zip" required></label><label>Preview rasmi (ixtiyoriy)<input name="preview" type="file" accept="image/png,image/jpeg,image/webp"></label><label>Litsenziya<select name="license"><option value="standard">Standard</option><option value="editorial">Editorial</option><option value="royalty_free">Royalty free</option></select></label><button class="button" type="submit" id="uploadSubmit">Yuklash va moderatsiyaga yuborish</button></form><p id="uploadStatus" class="form-error"></p>';
 $('uploadForm').onsubmit=submitUpload;
}
async function putFile(file,kind){
 const ext=file.name.split('.').pop().toLowerCase();
 const contentType=kind==='preview'?file.type:(ext==='glb'?'model/gltf-binary':ext==='gltf'?'model/gltf+json':'application/octet-stream');
 const signed=await api('/api/uploads/presign',{method:'POST',body:JSON.stringify({filename:file.name,contentType,kind})});
 const r=await fetch(signed.uploadUrl,{method:'PUT',headers:{'Content-Type':contentType},body:file});
 if(!r.ok)throw new Error('Fayl omboriga yuklash amalga oshmadi ('+r.status+'). Storage CORS sozlamasini tekshirish kerak.');
 return signed;
}
async function submitUpload(e){
 e.preventDefault();const form=e.currentTarget,fd=new FormData(form),btn=$('uploadSubmit'),status=$('uploadStatus');btn.disabled=true;btn.textContent='Yuklanmoqda...';status.textContent='Model fayli omborga yuborilmoqda...';
 try{
  const model=fd.get('model');const uploaded=await putFile(model,'model');
  let previewUrl='';const preview=fd.get('preview');if(preview&&preview.size){status.textContent='Preview rasmi yuklanmoqda...';const pr=await putFile(preview,'preview');previewUrl=pr.publicUrl||'';}
  status.textContent='Model ma’lumotlari saqlanmoqda...';
  const payload={title:fd.get('title'),description:fd.get('description'),category:fd.get('category'),price_uzs:Number(fd.get('price')),format:fd.get('format'),preview_url:previewUrl,file_key:uploaded.fileKey,license:fd.get('license')};
  const r=await api('/api/products',{method:'POST',body:JSON.stringify(payload)});
  closeModal('uploadModal');toast('Model moderatsiyaga yuborildi. ID: '+r.product.id);form.reset();
 }catch(err){status.textContent=err.message;toast(err.message,true);}
 finally{btn.disabled=false;btn.textContent='Yuklash va moderatsiyaga yuborish';}
}
document.querySelectorAll('#cats button').forEach(b=>b.onclick=()=>{document.querySelector('#cats .active')?.classList.remove('active');b.classList.add('active');cat=b.dataset.cat;render();});
['search','format','price'].forEach(id=>$(id).addEventListener('input',render));
$('close').onclick=()=>closeModal('modal');$('modal').onclick=e=>{if(e.target.id==='modal')closeModal('modal');};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>closeModal(b.dataset.close));
['authModal','uploadModal','accountModal'].forEach(id=>$(id).onclick=e=>{if(e.target.id===id)closeModal(id);});
$('loginOpen').onclick=()=>{if(currentUser)showAccount();else{authUI();openModal('authModal');}};
$('uploadOpen').onclick=()=>{uploadUI();if(currentUser&&['seller','admin'].includes(currentUser.role))openModal('uploadModal');};
updateAccountButton();refreshMe().then(loadProducts);
