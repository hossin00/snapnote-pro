import { useState, useRef } from 'react';
import { Camera, Plus, Trash2, Search, Tag, Download, X } from 'lucide-react';

interface Note { id:string; title:string; body:string; photo:string; tags:string[]; createdAt:number; }
const SK='sn_notes_v1';
const ld=():Note[]=>{try{return JSON.parse(localStorage.getItem(SK)||'[]')}catch{return[]}};

export default function App() {
  const [notes,setNotes]=useState<Note[]>(ld);
  const [view,setView]=useState<'list'|'edit'>('list');
  const [cur,setCur]=useState<Note|null>(null);
  const [search,setSearch]=useState('');
  const [tag,setTag]=useState('');
  const fileRef=useRef<HTMLInputElement>(null);
  const C='#f59e0b';

  const sv=(items:Note[])=>{setNotes(items);localStorage.setItem(SK,JSON.stringify(items))};
  const filtered=notes.filter(n=>!search||n.title.toLowerCase().includes(search.toLowerCase())||n.body.toLowerCase().includes(search.toLowerCase()));

  const handlePhoto=(e:React.ChangeEvent<HTMLInputElement>)=>{
    const f=e.target.files?.[0];if(!f)return;
    const r=new FileReader();
    r.onload=ev=>{if(cur&&ev.target?.result)setCur({...cur,photo:ev.target.result as string})};
    r.readAsDataURL(f);
  };

  const save=()=>{
    if(!cur)return;
    const u=notes.find(n=>n.id===cur.id)?notes.map(n=>n.id===cur.id?cur:n):[cur,...notes];
    sv(u);setView('list');
  };

  const inp={width:'100%',background:'#0a0800',border:'1px solid #451a0320',borderRadius:'10px',padding:'11px 14px',color:'white',fontSize:'14px',outline:'none',fontFamily:'Inter'};

  if(view==='edit'&&cur) return (
    <div style={{minHeight:'100vh',background:'#080600',display:'flex',flexDirection:'column'}}>
      <div style={{padding:'14px 20px',borderBottom:`1px solid ${C}20`,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <button onClick={()=>setView('list')} style={{color:C,background:'none',border:'none',cursor:'pointer',fontSize:'14px',fontFamily:'Inter'}}>← Back</button>
        <button onClick={save} style={{padding:'7px 16px',borderRadius:'8px',background:C,border:'none',color:'white',fontSize:'13px',fontWeight:'600',cursor:'pointer',fontFamily:'Inter'}}>Save</button>
      </div>
      <div style={{flex:1,overflow:'auto',padding:'20px'}}>
        <input value={cur.title} onChange={e=>setCur({...cur,title:e.target.value})} placeholder="Note title..."
          style={{width:'100%',background:'transparent',border:'none',borderBottom:`1px solid ${C}30`,outline:'none',fontSize:'22px',fontWeight:'700',color:'white',paddingBottom:'10px',marginBottom:'14px',fontFamily:'Inter'}}/>
        {cur.photo&&<div style={{position:'relative',marginBottom:'12px'}}>
          <img src={cur.photo} alt="" style={{width:'100%',borderRadius:'12px',maxHeight:'200px',objectFit:'cover'}}/>
          <button onClick={()=>setCur({...cur,photo:''})} style={{position:'absolute',top:'8px',right:'8px',padding:'4px',borderRadius:'50%',background:'#000000aa',border:'none',cursor:'pointer',color:'white'}}><X size={12}/></button>
        </div>}
        <div style={{display:'flex',gap:'8px',marginBottom:'12px'}}>
          <label style={{display:'flex',alignItems:'center',gap:'5px',padding:'7px 12px',borderRadius:'8px',background:`${C}15`,border:`1px solid ${C}30`,color:C,fontSize:'12px',cursor:'pointer',fontFamily:'Inter'}}>
            <Camera size={12}/> Add Photo
            <input ref={fileRef} type="file" accept="image/*" style={{display:'none'}} onChange={handlePhoto}/>
          </label>
        </div>
        <textarea value={cur.body} onChange={e=>setCur({...cur,body:e.target.value})} placeholder="Write your note..."
          rows={12} style={{...inp,resize:'none',lineHeight:'1.7',background:'transparent',border:'none',fontSize:'15px'}} autoFocus/>
        <div style={{marginTop:'12px',display:'flex',gap:'8px',flexWrap:'wrap',alignItems:'center'}}>
          {cur.tags.map(t=><span key={t} style={{padding:'3px 10px',borderRadius:'20px',background:`${C}15`,border:`1px solid ${C}30`,color:C,fontSize:'12px',display:'flex',alignItems:'center',gap:'5px'}}>
            #{t}<button onClick={()=>setCur({...cur,tags:cur.tags.filter(x=>x!==t)})} style={{background:'none',border:'none',cursor:'pointer',color:C,padding:'0 0 0 2px',lineHeight:1}}>×</button>
          </span>)}
          <input value={tag} onChange={e=>setTag(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&tag.trim()){setCur({...cur,tags:[...cur.tags,tag.trim()]});setTag('');}}}
            placeholder="+ tag" style={{background:'transparent',border:'none',outline:'none',color:`${C}`,fontSize:'12px',width:'60px',fontFamily:'Inter'}}/>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:'100vh',background:'#080600',display:'flex',flexDirection:'column'}}>
      <header style={{padding:'16px 20px',borderBottom:`1px solid ${C}20`,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
          <div style={{width:'36px',height:'36px',borderRadius:'10px',background:`linear-gradient(135deg,${C},#d97706)`,display:'flex',alignItems:'center',justifyContent:'center',boxShadow:`0 4px 14px ${C}30`}}><Camera size={16} color="white"/></div>
          <div><div style={{fontWeight:'700',fontSize:'16px',color:'white',lineHeight:1}}>SnapNote Pro</div>
          <div style={{fontSize:'11px',color:`${C}60`,marginTop:'2px'}}>{notes.length} notes</div></div>
        </div>
        <button onClick={()=>{const n:Note={id:crypto.randomUUID(),title:'',body:'',photo:'',tags:[],createdAt:Date.now()};setCur(n);setView('edit');}}
          style={{display:'flex',alignItems:'center',gap:'5px',padding:'8px 14px',borderRadius:'9px',background:C,border:'none',color:'white',fontSize:'13px',fontWeight:'600',cursor:'pointer',fontFamily:'Inter',boxShadow:`0 4px 12px ${C}30`}}>
          <Plus size={13}/> New
        </button>
      </header>
      <div style={{padding:'12px 20px',borderBottom:`1px solid ${C}15`}}>
        <div style={{position:'relative'}}>
          <Search size={13} style={{position:'absolute',left:'11px',top:'50%',transform:'translateY(-50%)',color:`${C}60`}}/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search notes..."
            style={{width:'100%',background:`${C}08`,border:`1px solid ${C}20`,borderRadius:'10px',padding:'9px 12px 9px 34px',color:'white',fontSize:'13px',outline:'none',fontFamily:'Inter'}}/>
        </div>
      </div>
      <div style={{flex:1,overflow:'auto',padding:'14px 20px'}}>
        {filtered.length===0?(
          <div style={{textAlign:'center',padding:'60px 20px'}}>
            <div style={{fontSize:'52px',marginBottom:'16px'}}>📸</div>
            <h3 style={{fontSize:'20px',fontWeight:'700',color:'white',marginBottom:'8px'}}>{notes.length===0?'No notes yet':'No matches'}</h3>
            <p style={{color:`${C}60`,fontSize:'14px',lineHeight:'1.6',maxWidth:'240px',margin:'0 auto 24px'}}>{notes.length===0?'Create visual notes with photos and tags.':'Try different search terms.'}</p>
            {notes.length===0&&<button onClick={()=>{const n:Note={id:crypto.randomUUID(),title:'',body:'',photo:'',tags:[],createdAt:Date.now()};setCur(n);setView('edit');}} style={{padding:'12px 24px',borderRadius:'10px',background:C,border:'none',color:'white',fontSize:'14px',fontWeight:'600',cursor:'pointer',fontFamily:'Inter'}}>Create first note</button>}
          </div>
        ):(
          <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:'10px'}}>
            {[...filtered].sort((a,b)=>b.createdAt-a.createdAt).map(n=>(
              <div key={n.id} style={{background:`${C}08`,border:`1px solid ${C}20`,borderRadius:'12px',overflow:'hidden',cursor:'pointer'}} onClick={()=>{setCur(n);setView('edit');}}>
                {n.photo&&<img src={n.photo} alt="" style={{width:'100%',height:'100px',objectFit:'cover'}}/>}
                <div style={{padding:'10px'}}>
                  <div style={{color:'white',fontSize:'13px',fontWeight:'500',marginBottom:'3px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{n.title||'Untitled'}</div>
                  <div style={{color:`${C}60`,fontSize:'11px',lineHeight:'1.4',display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{n.body}</div>
                  {n.tags.length>0&&<div style={{marginTop:'6px',display:'flex',gap:'4px',flexWrap:'wrap'}}>
                    {n.tags.slice(0,2).map(t=><span key={t} style={{fontSize:'9px',padding:'1px 6px',borderRadius:'10px',background:`${C}20`,color:C}}>#{t}</span>)}
                  </div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}