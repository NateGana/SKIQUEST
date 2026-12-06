// One shared save object so every module reads and writes the same progress.
const Store=(()=>{const KEY="skiquestSave";
const fresh=()=>({name:"Skier",lessons:[],visited:[],sim:{runs:0,best:0,dist:0,maxSpeed:0,tokens:0},quiz:{best:0,taken:0,last:0},training:[],ach:[],settings:{sfx:true,music:false,sens:1,theme:"dark"}});
let data=fresh();
try{const s=JSON.parse(localStorage.getItem(KEY));if(s)data=Object.assign(fresh(),s)}catch(e){}
return{get:()=>data,save(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}if(typeof Achievements!=="undefined")Achievements.check();App.refresh()},reset(){data=fresh();this.save()}}})();
