const order=['LISTENING','READING','WRITING','SPEAKING'];
type Attempt={id:string;mode:string;started_at:string;expires_at:string;exam_shift_seconds?:number;sectioned?:boolean;package?:{package_code?:string};questions:{skill:string}[]};
function shift(a:Attempt){return Math.max(0,Number(a.exam_shift_seconds)||0)*1000}
export function examSection(a:Attempt|null,now:number){
 if(!a||a.mode!=='EXAM'||!a.expires_at||!(a.sectioned??(order.every(s=>a.questions.some(q=>q.skill===s))&&!a.questions.some(q=>!order.includes(q.skill)))))return null;
 const start=Date.parse(a.started_at),duration=Date.parse(a.expires_at)-start;
 const weights=a.package?.package_code==='EXAM-SMOKE-5D-01'?[1,1,1,1]:[30,60,60,14];const total=weights.reduce((x,y)=>x+y,0);let sum=0;
 for(let i=0;i<order.length;i++){sum+=weights[i];const boundary=start+duration*sum/total-shift(a);if(now<boundary)return {skill:order[i],seconds:Math.ceil((boundary-now)/1000),boundary,index:i,complete:false};}
 return {skill:'',seconds:0,boundary:start+duration-shift(a),index:4,complete:true};
}
