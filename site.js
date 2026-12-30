(function(){
 var c=window.HH||{};
 // WhatsApp links
 document.querySelectorAll('[data-wa]').forEach(function(a){
   if(c.whatsapp){a.href='https://wa.me/'+c.whatsapp+'?text='+encodeURIComponent('Assalam o Alaikum, I want a free demo of HostelHisaab for my hostel.');}
   else{a.href='demo.html';}
 });
 // Price check date
 document.querySelectorAll('[data-pricedate]').forEach(function(e){ if(c.priceCheckedOn){e.textContent='Supplier prices last checked on '+c.priceCheckedOn+'.';}else{e.style.display='none';}});
 // Google Form embed
 var f=document.getElementById('formbox');
 if(f){ if(c.formEmbed){f.innerHTML='<iframe src="'+c.formEmbed+'" title="Demo request form" loading="lazy">Loading</iframe>';}
        else{f.innerHTML='<div class="warn">The demo request form is not connected yet. Open config.js and paste your Google Form embed link in formEmbed.</div>';}}
 // Google Analytics 4 (UTM parameters in the page link are collected automatically)
 if(c.ga4){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+c.ga4;document.head.appendChild(s);
   window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',c.ga4);}
 // Microsoft Clarity
 if(c.clarity){(function(c2,l,a,r,i,t,y){c2[a]=c2[a]||function(){(c2[a].q=c2[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",c.clarity);}
 // Track CTA clicks in GA4
 document.querySelectorAll('[data-cta]').forEach(function(a){a.addEventListener('click',function(){ if(window.gtag){gtag('event','cta_click',{cta_name:a.getAttribute('data-cta')});}});});
})();
