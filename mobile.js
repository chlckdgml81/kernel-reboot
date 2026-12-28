/* 휴대전화에서 가운뎃점(·)이 줄 맨 앞에 오지 않게 앞말에 붙입니다 */
(function(){
if(!matchMedia("(max-width:760px)").matches)return;
var W="[월화수목금토일]",re=new RegExp("\\d강좌(?: 이상)? \\d+%|"+W+" \\d\\d:\\d\\d\\)|\\d+월 \\d+일\\("+W+"\\)|[가-힣]+ \\d+교시|고[123]·고[123]|[^\\s·] ?·"),busy=0;
function run(root){
var w=document.createTreeWalker(root,4),n,a=[];
while(n=w.nextNode())if(re.test(n.data))a.push(n);
a.forEach(function(n){
var p=n.parentElement;if(!p||p.closest("script,style,textarea,select,svg,k-n,.nav,.qbar"))return;
if(/flex|grid/.test(getComputedStyle(p).display))return;
var m;while(m=re.exec(n.data)){var t=n.splitText(m.index),r=t.splitText(m[0].length),k=document.createElement("k-n");t.parentNode.replaceChild(k,t);k.appendChild(t);n=r}
})}
function all(){busy=1;run(document.body);setTimeout(function(){busy=0},0)}
all();var q;new MutationObserver(function(){if(busy)return;clearTimeout(q);q=setTimeout(all,60)}).observe(document.body,{childList:true,subtree:true});
})();
