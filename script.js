let i=1;
const music=document.getElementById('bgm');
function go(){
 if(i===1) music.play();
 document.getElementById('s'+i).classList.remove('active');
 i++;
 const n=document.getElementById('s'+i);
 if(n) n.classList.add('active');
}
