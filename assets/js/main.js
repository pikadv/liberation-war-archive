// Simple form validation with success message
document.querySelectorAll('form[data-validate]').forEach(function(form){
 form.addEventListener('submit',function(e){e.preventDefault();
  var ok=true;
  form.querySelectorAll('[required]').forEach(function(f){
   var bad=!f.value.trim()||(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
   f.classList.toggle('is-invalid',bad);if(bad)ok=false;});
  var msg=form.querySelector('.form-message');
  if(!ok){if(msg){msg.className='form-message alert alert-danger mt-3';msg.textContent='Please fill in all required fields correctly.';}return;}
  if(form.id==='contactForm'&&document.getElementById('confirmDialog')){
   document.getElementById('confirmDialog').showModal();form.reset();return;}
  if(msg){msg.className='form-message alert alert-success mt-3';msg.textContent='Thank you. Your submission has been received.';}
  form.reset();});});

// Detail modal from button data attributes
var detailModal=document.getElementById('detailModal');
if(detailModal){detailModal.addEventListener('show.bs.modal',function(e){
 var b=e.relatedTarget;if(!b)return;
 document.getElementById('detailTitle').textContent=b.dataset.title||'';
 document.getElementById('detailBody').innerHTML=b.dataset.body||'';});}

// Interview listen button (text to speech)
document.querySelectorAll('[data-listen]').forEach(function(btn){
 btn.addEventListener('click',function(){
  var u=new SpeechSynthesisUtterance(btn.dataset.listen);speechSynthesis.cancel();speechSynthesis.speak(u);});});

// Gallery zoom
var zoomModal=document.getElementById('zoomModal');
if(zoomModal){zoomModal.addEventListener('show.bs.modal',function(e){
 var b=e.relatedTarget;if(!b)return;
 document.getElementById('zoomImg').src=b.dataset.img;
 document.getElementById('zoomTitle').textContent=b.dataset.title||'';});}
