/* 정답이 첫 번째에 몰리지 않도록 id 기반 고정 순서로 보기 섞기 (객관식 m·케이스 c·사진 p·족보 x) */
(function(){
  const h=s=>{let x=2166136261;for(const c of s){x^=c.charCodeAt(0);x=Math.imul(x,16777619)}return x>>>0};
  QUESTIONS.forEach(q=>{
    if(!(/-(m|c|p|x)-\d+$/.test(q.id)))return;
    let seed=h(q.id);const idx=q.opts.map((_,i)=>i);
    for(let i=idx.length-1;i>0;i--){seed=Math.imul(seed^(seed>>>15),2246822507)>>>0;const j=seed%(i+1);[idx[i],idx[j]]=[idx[j],idx[i]]}
    const ans=q.opts[q.ans];q.opts=idx.map(i=>q.opts[i]);q.ans=q.opts.indexOf(ans);
  });
})();
