window.FearDrawStore = (() => {
 const KEY="feardraw_data_v1";
 const defaults={xp:0,completed:[],drawings:[]};
 function read(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return {...defaults}}}
 function write(data){localStorage.setItem(KEY,JSON.stringify(data));return data}
 function complete(id){const d=read();if(!d.completed.includes(id)){d.completed.push(id);d.xp+=25;write(d);return true}return false}
 function saveDrawing(name,dataUrl){const d=read();d.drawings.unshift({id:Date.now(),name,dataUrl,created:new Date().toISOString()});write(d);return d.drawings[0]}
 function removeDrawing(id){const d=read();d.drawings=d.drawings.filter(x=>x.id!==id);write(d)}
 return {read,complete,saveDrawing,removeDrawing};
})();