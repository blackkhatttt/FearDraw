window.FearDrawDrawing = (() => {
 const canvas=document.getElementById("drawing-canvas"),ctx=canvas.getContext("2d");
 let drawing=false,tool="pen",color="#171719",size=5,undo=[],redo=[],last=null;
 function snapshot(){if(!canvas.width)return;undo.push(canvas.toDataURL());if(undo.length>30)undo.shift();redo=[]}
 function restore(src){const img=new Image();img.onload=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height)};img.src=src}
 function fit(){const old=canvas.width?canvas.toDataURL():null;const rect=canvas.getBoundingClientRect();const ratio=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(rect.width*ratio);canvas.height=Math.round(rect.height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);ctx.lineCap="round";ctx.lineJoin="round";ctx.fillStyle="#f1f0eb";ctx.fillRect(0,0,rect.width,rect.height);if(old)restore(old);else snapshot()}
 function point(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
 function down(e){e.preventDefault();drawing=true;canvas.setPointerCapture(e.pointerId);snapshot();last=point(e);ctx.beginPath();ctx.arc(last.x,last.y,Math.max(1,size/2),0,Math.PI*2);ctx.fillStyle=tool==="eraser"?"#f1f0eb":color;ctx.fill()}
 function move(e){if(!drawing)return;const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.strokeStyle=tool==="eraser"?"#f1f0eb":color;ctx.lineWidth=tool==="eraser"?size*3:size;ctx.stroke();last=p}
 function up(){drawing=false;last=null}
 canvas.addEventListener("pointerdown",down);canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",up);
 function setTool(v){tool=v;document.querySelectorAll("[data-tool]").forEach(b=>b.classList.toggle("active",b.dataset.tool===v))}
 function setColor(v){color=v;tool="pen";setTool("pen")}
 function setSize(v){size=Number(v)}
 function undoStep(){if(undo.length<2)return;redo.push(canvas.toDataURL());undo.pop();restore(undo[undo.length-1])}
 function redoStep(){if(!redo.length)return;const s=redo.pop();undo.push(s);restore(s)}
 function clear(){snapshot();const r=canvas.getBoundingClientRect();ctx.fillStyle="#f1f0eb";ctx.fillRect(0,0,r.width,r.height)}
 function exportImage(){return canvas.toDataURL("image/png")}
 function loadImage(src){restore(src);snapshot()}
 function init(){fit();window.addEventListener("resize",()=>{const data=exportImage();fit();restore(data)})}
 return {init,setTool,setColor,setSize,undoStep,redoStep,clear,exportImage,loadImage};
})();