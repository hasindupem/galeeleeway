function portrait(id){
 if(id===39)return `<svg class="original" aria-hidden="true" viewBox="0 0 200 250" fill="#59766c"><circle cx="100" cy="90" r="46"/><path d="M9 250v-9a91 91 0 0 1 182 0v9Z"/></svg>`;
 if(id===37||id===38)return `<svg class="original" aria-hidden="true" viewBox="0 0 1122 1402"><image width="1122" height="1402" href="portraits/${id===37?"gamitha":"chamitha"}.png"/></svg>`;
 const panel={11:0,5:1,9:2,8:3}[id];
 const group={13:0,18:1,19:2,16:3}[id];
 if(panel!==undefined || group!==undefined){
  const x=543*(panel??group)+5;
  return `<svg class="original" aria-hidden="true" viewBox="${x} ${panel===undefined||id===11?-13:0} 533 666.25"><image width="2172" height="724" href="portraits/${panel===undefined?'four':'strip'}.png"/></svg>`;
 }
 if(id===28||id===30){
  const x=id===28?775:1467;
  return `<svg class="original" aria-hidden="true" viewBox="${x} -52 620 775"><image width="2152" height="731" href="portraits/three.png"/></svg>`;
 }
 if(id===4)return '<svg class="original" aria-hidden="true" viewBox="0 0 1122 1402"><image width="1122" height="1402" href="portraits/supun.png"/></svg>';
 if(id===25)return `<svg class="original" aria-hidden="true" viewBox="0 0 580 725"><image width="580" height="725" href="portraits/aditha.png"/></svg>`;
 return `<svg viewBox="${frames[id]}" aria-hidden="true" preserveAspectRatio="xMidYMin slice"><image href="alumni.png" width="1233" height="1276"/></svg>`;
}
