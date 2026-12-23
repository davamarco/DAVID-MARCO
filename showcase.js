(()=>{
 const cases=document.querySelector('#work .cases')
 if(cases){
  const folio=cases.querySelector('.folio')
  const peer=cases.querySelector('.lookout')
  if(folio&&peer){
   const pin=()=>{
    const board=folio.getBoundingClientRect(),row=cases.getBoundingClientRect()
    const at=peer.getBoundingClientRect()
    cases.style.setProperty('--peer',(board.top-row.top+board.height*.04-(at.x+at.width/2-board.x-board.width*.4525)*.0402+2)+'px')
   }
   const ro=new ResizeObserver(pin)
   ro.observe(cases);ro.observe(folio);ro.observe(peer);pin()
  }
  const canMove=matchMedia('(hover:hover) and (pointer:fine) and (min-width:701px) and (prefers-reduced-motion:no-preference)')
  for(const el of cases.querySelectorAll('.art')){
   let raf=0
   function clear(){
    cancelAnimationFrame(raf)
    for(const name of ['--tilt-x','--tilt-y','--lift'])el.style.removeProperty(name)
   }
   el.addEventListener('pointermove',e=>{
    if(!canMove.matches||e.pointerType==='touch'||document.documentElement.dataset.quality==='light')return
    cancelAnimationFrame(raf)
    raf=requestAnimationFrame(()=>{
     const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
     el.style.setProperty('--tilt-x',(-y*5).toFixed(2)+'deg')
     el.style.setProperty('--tilt-y',(x*7).toFixed(2)+'deg')
     el.style.setProperty('--lift','-4px')
    })
   },{passive:true})
   el.addEventListener('pointerleave',clear)
   document.addEventListener('projectchange',clear)
   canMove.addEventListener('change',clear)
  }
 }
 const view=document.querySelector('dialog.inspect')
 if(view){
  const shot=view.querySelector('img')
  for(const btn of document.querySelectorAll('button.device')){
   btn.addEventListener('click',()=>{
    shot.src=btn.dataset.preview
    shot.alt=btn.querySelector('img').alt
    view.showModal()
   })
  }
  view.addEventListener('click',e=>{if(e.target!==shot)view.close()})
 }
})()