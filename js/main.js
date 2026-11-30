const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// tabs
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.setAttribute('aria-selected',x==b));$$('.panel').forEach((p,i)=>p.classList.toggle('on',i==b.dataset.t))});
// counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,n=+el.dataset.n,t0=performance.now();
 (function f(t){const k=Math.min(1,(t-t0)/1600),v=Math.round(n*(1-Math.pow(1-k,3)));el.textContent=(el.dataset.p||'')+v.toLocaleString('en-US')+(k==1?(el.dataset.s||''):'');k<1&&requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('[data-n]').forEach(e=>io.observe(e));
// calculator
const fm=n=>n>=1e6?'$'+(n/1e6).toFixed(1)+'M':'$'+Math.round(n).toLocaleString('en-US');
function calc(){const a=+$('#s1').value,h=+$('#s2').value,c=+$('#s3').value,t=a*h;
 $('#v1').textContent=a;$('#v2').textContent=h+' hrs';$('#v3').textContent='$'+c;
 $('#o1').textContent=t.toLocaleString('en-US');$('#o2').textContent=(t/2080).toFixed(1);$('#o3').textContent=fm(t*c)}
['#s1','#s2','#s3'].forEach(s=>$(s).oninput=calc);calc();
// readiness quiz
const Q=['Does your organization have a named owner for AI decisions?','Are clinicians involved in approving AI use cases before launch?','Do you track the measurable value of each AI deployment?','Is there a defined process for monitoring models after go-live?','Are EHR and payer integrations built on standards like FHIR?'];
const ans=Array(5).fill(null);
$('#quiz').innerHTML=Q.map((q,i)=>`<div class="q">${q}</div><div class="ans" data-i="${i}"><button>Yes</button><button>Not yet</button></div>`).join('');
$$('.ans').forEach(g=>[...g.children].forEach((b,j)=>b.onclick=()=>{ans[+g.dataset.i]=j==0?1:0;[...g.children].forEach(x=>x.classList.toggle('sel',x==b));score()}));
function score(){const d=ans.filter(x=>x!==null).length,s=ans.reduce((a,x)=>a+(x||0),0);$('#bar').style.width=(s/5*100)+'%';
 if(d<5){$('#res').innerHTML=`<strong>${d} of 5 answered</strong>${s} of 5 governance foundations in place so far.`;return}
 const m=[['Foundations needed','AI efforts are likely running without shared guardrails. A governance model and clear ownership is the highest-value first step.'],['Foundations needed','AI efforts are likely running without shared guardrails. A governance model and clear ownership is the highest-value first step.'],['Building momentum','You have a start, but gaps in ownership, clinical review, or value tracking will slow scale.'],['Building momentum','Solid footing. Closing the remaining gaps would let you scale AI with confidence.'],['Well positioned','Strong governance. The next step is scaling value and agentic workflows safely.'],['Well positioned','Strong governance. The next step is scaling value and agentic workflows safely.']][s];
 $('#res').innerHTML=`<strong>${m[0]}: ${s} of 5</strong>${m[1]}`;window.qr=`AI governance readiness check: ${m[0]} (${s}/5).`}
// carousel
let qi=0;const bq=$$('.qs blockquote'),dt=$$('.dots button');
function show(i){qi=i;bq.forEach((b,j)=>b.classList.toggle('on',j==i));dt.forEach((d,j)=>d.classList.toggle('on',j==i))}
dt.forEach((d,i)=>d.onclick=()=>{show(i);clearInterval(tm)});const tm=setInterval(()=>show((qi+1)%3),7000);
// prefill contact
$$('[data-i]').forEach(a=>a.addEventListener('click',()=>{$('#type').value=a.dataset.i}));
$('#qcta').onclick=()=>{$('#type').value='AI governance readiness';if(window.qr)$('#msg').value=window.qr+' '};
// form (wire to your PHP/JSON endpoint: fetch('contact.php',{method:'POST',body:new FormData(f)}))
$('#f').onsubmit=e=>{e.preventDefault();$('#ok').style.display='block';e.target.reset()};
