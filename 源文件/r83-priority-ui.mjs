// R8.3 direction B review entry. The source building remains the accepted
// R8.2.14 model; this link exposes design decisions and unresolved evidence.
export function mountR83Priorities(){
 if(!window.R83_DATA||document.getElementById('r83PriorityOpen'))return;
 const actions=document.querySelector('.r827-header-actions');
 const navigation=document.getElementById('r827NavigationPanel');
 if(!actions||!navigation)throw Error('R8.3 priority entry requires the active viewer shell');
 const url='./r83-priorities.html';
 const entry=document.createElement('a');
 entry.id='r83PriorityOpen';entry.className='r827-button';entry.href=url;
 entry.target='_blank';entry.rel='noopener';
 entry.setAttribute('aria-label','查看 R8.3 四项高优先级改进');
 entry.innerHTML='<span class="r83-priority-wide">四项改进</span><span class="r83-priority-short">改进</span>';
 actions.prepend(entry);
 const card=document.createElement('section');card.id='r83PriorityCard';
 card.setAttribute('aria-label','R8.3 高优先级工作');
 card.innerHTML='<strong>R8.3 · 四项高优先级</strong><p>方向 B 外形、A2 22–24F、后勤运输、桥廊与消防。查看比选和待核资料。</p><a href="'+url+'" target="_blank" rel="noopener">打开改进工作台 ↗</a>';
 navigation.prepend(card);
 const style=document.createElement('style');style.textContent='#r83PriorityCard{padding:13px;margin:12px 0;background:#eaf2f0;border:1px solid #aec9c6;border-radius:10px;color:#1e4547}#r83PriorityCard strong{font-size:14px}#r83PriorityCard p{font-size:12px;line-height:1.6}#r83PriorityCard a{font-size:12px;color:#12636b;font-weight:700}#r83PriorityOpen{background:#1c5360;color:#fff;border-color:#1c5360}#r83PriorityOpen:hover{background:#246879;color:#fff}.r83-priority-short{display:none}@media(max-width:700px){body[data-r83-shell] header{gap:4px;padding:0 7px}body[data-r83-shell] header>b{font-size:14px;letter-spacing:0}body[data-r83-shell] .r827-header-actions{gap:2px}body[data-r83-shell] .r827-header-actions .r827-button{padding:5px 7px;min-height:34px;font-size:10px}.r83-priority-wide{display:none}.r83-priority-short{display:inline}}';document.head.append(style);
 document.body.dataset.r83PrioritiesReady='true';
 return {url,entry,card};
}
