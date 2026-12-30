/* The two popup forms, shared by index.html, product-manager/index.html and software-developer/index.html.
   openLead('syllabus')               "Download Syllabus" popup (every link to #syllabus opens it)
   openLead('course','Senior Product Manager',then)  "Get this course" popup for paid topics.
     Submitting it opens every paid topic of both courses in this browser (localStorage 'lumi-unlocked') and
     sends a 'lumi-unlock' event; then() runs when the popup closes. This is a lead gate, not payment protection.
   It lives in a shadow root, so page styles and popup styles never touch each other. */
(function(){
  var base=document.currentScript.src.replace(/[^\/]*$/,'');
  // Syllabus file per course, relative to this script. '' = no file yet
  var SYLLABUS={'Senior Software Developer':'syllabus/index.html','Senior Product Manager':'syllabus/index.html?role=product-manager'};
  var PHONE='+91 9736097320';
  function options(list){return list.map(function(o){return '<option>'+o+'</option>'}).join('')}

  var host=document.createElement('div'),root=host.attachShadow({mode:'open'});
  root.innerHTML='<style>'+
  '*{box-sizing:border-box;margin:0}'+
  'dialog{width:min(497.33px,calc(100vw - 4px));max-width:none;max-height:100dvh;margin:auto;padding:24px 14px;border:0;overflow:auto;background:none;color:#454f54;font:400 16px/24px "Wanted Sans",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;scrollbar-width:none;color-scheme:light}'+
  'dialog::backdrop{background:rgba(10,10,10,.62)}'+
  '.card{padding:32px 24px 24px;border:1.667px solid #d5c7ff;border-radius:20px;background:#fff;box-shadow:0 2px 16px #4a00ff1c}'+
  '.x{position:absolute;top:8px;right:.5px;display:grid;place-items:center;width:40px;height:40px;padding:0;border:1.667px solid #d5c7ff;border-radius:50%;background:#fff;color:#0a0a0a;cursor:pointer}'+
  '.x:hover{background:#f6f3ff}.x svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}'+
  '.fields{display:grid;gap:20px}.tel{display:grid;grid-template-columns:78px minmax(0,1fr);gap:8px}'+
  '.f{display:block;width:100%;height:48px;padding:0 16px;border:.556px solid #e5e7eb;border-radius:10px;background:#fff;color:#1f2937;font:inherit;-webkit-appearance:none;appearance:none}'+
  '.f::placeholder{color:#98a4ae;opacity:1}.f:hover{border-color:#cfd5db}.f:focus{outline:2px solid #0a0a0a;outline-offset:-1px}'+
  'select.f{padding:0 44px 0 19px;border-color:#dcdee2;background:#fff url("'+base+'assets/popup/chevron.svg") no-repeat right 21px center;cursor:pointer;text-overflow:ellipsis}select.f:invalid{color:#98a4ae}option{color:#1f2937}'+
  '.tel select.f{padding:0 4px 0 8px;border-color:#e5e7eb;background-image:none}'+
  '.code{margin-top:8px;text-align:center}.code button{padding:0;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.code .f{margin-top:12px}'+
  '.go{display:flex;align-items:center;justify-content:center;width:100%;min-height:49px;margin:16px 0;padding:10px 14px;border:.556px solid #313335;border-radius:8px;background:#000;color:#fff;font:inherit;text-decoration:none;cursor:pointer;transition:background .2s}'+
  '.go:hover{background:#26282a}.x:focus-visible,.go:focus-visible,.code button:focus-visible{outline:2px solid #0a0a0a;outline-offset:3px}'+
  '.legal{color:#aaa;font-size:12px;line-height:16px;text-align:center}'+
  '.done{text-align:center}.done h2{color:#171717;font:500 28px/1.2 Jones,"Wanted Sans",system-ui,sans-serif;letter-spacing:-.04em;overflow-wrap:anywhere}.done p{margin-top:10px}.done a:not(.go){color:#4c6f17;white-space:nowrap}.done .go{margin:24px 0 0}'+
  '@media (max-height:760px){.fields{gap:12px}}'+ // short screens: the whole form stays in view
  '[hidden]{display:none!important}'+
  '@media (prefers-reduced-motion:no-preference){dialog[open]{animation:up .28s cubic-bezier(.22,.8,.2,1)}dialog[open]::backdrop{animation:in .2s}}'+
  '@keyframes up{from{opacity:0;transform:translateY(16px)}}@keyframes in{from{opacity:0}}'+
  '</style>'+
  '<dialog><button class="x" type="button" aria-label="Close"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.500 2.500l11 11M13.500 2.500l-11 11"/></svg></button><div class="card">'+
  '<form><div class="fields">'+
  '<input class="f" name="name" placeholder="Name" aria-label="Name" autocomplete="name" pattern=".*\\S.*" title="Enter your name" required>'+
  '<input class="f" type="email" name="email" placeholder="Email" aria-label="Email" autocomplete="email" required>'+
  '<div class="tel"><select class="f" name="country" aria-label="Country code"><option value="+91" selected>🇮🇳 +91</option><option value="+1">🇺🇸 +1</option><option value="+44">🇬🇧 +44</option><option value="+971">🇦🇪 +971</option><option value="+65">🇸🇬 +65</option></select>'+
  '<input class="f" type="tel" name="phone" placeholder="Mobile Number" aria-label="Mobile Number" autocomplete="tel-national" inputmode="numeric" required></div>'+
  '<select class="f" name="profile" aria-label="Current Domain" required><option value="" disabled selected hidden>Current Domain</option>'+options(['Tech','Non-tech'])+'</select>'+
  '<select class="f" name="role" aria-label="Job Area" required><option value="" disabled selected hidden>Job Area</option>'+options(['Software Development','HR','Marketing','Product &amp; Program','Operations','Finance','Other'])+'</select>'+
  '<select class="f" name="experience" aria-label="Years of experience" required><option value="" disabled selected hidden>Years of experience</option>'+options(['2+ years','5+ years','10+ years','15+ years'])+'</select>'+
  '<select class="f" name="course" aria-label="Select Course" required><option value="" disabled selected hidden>Select Course</option>'+options(Object.keys(SYLLABUS))+'</select></div>'+
  '<div class="code"><span>Have a coupon code? <button type="button">Redeem</button></span><input class="f" name="coupon" placeholder="Coupon code" aria-label="Coupon code" autocomplete="off" hidden></div>'+
  '<button class="go" type="submit"></button>'+
  '<p class="legal">By registering, I agree to be contacted via phone, SMS, or email for offers &amp; products, even if I am on a DNC/NDNC list</p></form>'+
  '<div class="done" tabindex="-1" hidden><h2></h2><p></p><a class="go" target="_blank" rel="noopener">Open syllabus</a></div>'+
  '</div></dialog>';
  document.body.appendChild(host);

  function q(s){return root.querySelector(s)}
  var box=q('dialog'),form=q('form'),done=q('.done'),code=q('.code'),coupon=form.elements.coupon,page=document.documentElement,kind='syllabus',after=null;

  window.openLead=function(which,course,then){
    if(box.open)return;
    kind=which;after=null;box.then=then;
    box.setAttribute('aria-label',kind==='course'?'Get this course':'Download syllabus');
    form.querySelector('.go').textContent=kind==='course'?'Get this course':'Download Syllabus';
    code.hidden=kind==='course';
    form.hidden=false;done.hidden=true;
    if(course)form.elements.course.value=course;
    var bar=innerWidth-page.clientWidth; // keeps the page from jumping when its scrollbar goes away
    page.style.overflow='hidden';if(bar)page.style.paddingRight=bar+'px';
    box.showModal();box.scrollTop=0;
  };
  box.addEventListener('close',function(){page.style.overflow=page.style.paddingRight='';var f=after;after=null;if(f)f()});
  done.querySelector('.go').addEventListener('click',function(e){if(kind==='course'){e.preventDefault();box.close()}});
  q('.x').addEventListener('click',function(){box.close()});
  box.addEventListener('mousedown',function(e){if(e.target===box)box.close()}); // a press outside the card
  code.querySelector('button').addEventListener('click',function(){this.parentNode.hidden=true;coupon.hidden=false;coupon.focus()});

  function digits(){
    var home=form.elements.country.value==='+91',tel=form.elements.phone;
    tel.pattern=home?'[0-9]{10}':'[0-9]{6,14}';tel.title=home?'Enter a 10-digit mobile number':'Enter your number, digits only';
  }
  form.elements.phone.addEventListener('input',function(){var v=this.value.replace(/\D/g,'');if(v!==this.value)this.value=v});
  form.elements.country.addEventListener('change',digits);digits();

  form.addEventListener('submit',function(e){
    e.preventDefault();
    // TODO: send Object.fromEntries(new FormData(form)) to the lead system here. Nothing is stored or sent yet.
    var file=kind==='syllabus'&&SYLLABUS[form.elements.course.value],link=done.querySelector('.go');
    done.querySelector('h2').textContent='Thank you, '+form.elements.name.value.trim();
    done.querySelector('p').innerHTML=(file?'Your syllabus is ready. ':'')+'Have a question? Call our program counselor on <a href="tel:'+PHONE.replace(/ /g,'')+'">'+PHONE+'</a>.';
    link.hidden=!file;link.textContent='Open syllabus';if(file)link.href=base+encodeURI(file);
    if(kind==='course'){
      try{localStorage.setItem('lumi-unlocked','1')}catch(e){}
      window.dispatchEvent(new Event('lumi-unlock'));after=box.then;
      done.querySelector('p').insertAdjacentText('afterbegin','All modules are now open. ');
      link.hidden=false;link.textContent='Start learning';link.href='#';
    }
    form.hidden=true;done.hidden=false;done.focus();
  });

  document.addEventListener('click',function(e){
    if(!e.target.closest||!e.target.closest('a[href="#syllabus"]'))return;
    e.preventDefault();window.openLead('syllabus');
  });
})();
