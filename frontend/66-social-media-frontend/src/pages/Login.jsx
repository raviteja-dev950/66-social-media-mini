import {useState} from 'react'; import api from '../api/api'; import {useNavigate, Link} from 'react-router-dom';
export default function Login(){
  const [f,setF]=useState({username:'',password:''}); const nav=useNavigate();
  const submit=async(e)=>{e.preventDefault(); try{ const r=await api.post('/auth/login',f); localStorage.setItem('username',r.data.username); localStorage.setItem('userId',r.data.id); localStorage.setItem('token',r.data.token); nav('/'); location.reload();}catch{alert('Check username/password (use username, not email!)')}};
  return(
    <div style={{minHeight:'calc(100vh - 64px)',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',maxWidth:900,width:'100%',background:'#fff',borderRadius:24,overflow:'hidden',boxShadow:'0 30px 80px rgba(102,126,234,0.25)'}}>
        <div style={{background:'linear-gradient(135deg,#667eea 0%,#764ba2 50%,#f093fb 100%)',padding:40,color:'#fff',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
          <div><div style={{width:48,height:48,background:'rgba(255,255,255,0.2)',borderRadius:14,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,fontSize:20,backdropFilter:'blur(10px)'}}>S</div><h1 style={{marginTop:24,fontSize:32,fontWeight:800,lineHeight:1.1}}>Share your<br/>world</h1><p style={{marginTop:12,fontSize:14,opacity:0.9,lineHeight:1.6}}>Project 66 - A colorful social network built with Spring Boot & React. Join the community!</p></div>
          <div style={{fontSize:12,opacity:0.8}}>✨ Trusted by 100+ developers • Oracle 11g • JWT Secure</div>
        </div>
        <div style={{padding:40}}>
          <h2 style={{fontSize:22,fontWeight:800}}>Welcome back ✨</h2><p style={{fontSize:13,color:'#6b7280',marginTop:6}}>Use your username (not email) to login</p>
          <form onSubmit={submit} style={{marginTop:24}}>
            <label style={{fontSize:11,fontWeight:700,letterSpacing:'0.08em',color:'#6b7280'}}>USERNAME</label><input value={f.username} onChange={e=>setF({...f,username:e.target.value})} placeholder="raviteja" style={{width:'100%',padding:'12px 14px',marginTop:6,marginBottom:16,border:'2px solid #f3f4f6',borderRadius:12,background:'#f9fafb',outline:'none',fontSize:14}} required/>
            <label style={{fontSize:11,fontWeight:700,letterSpacing:'0.08em',color:'#6b7280'}}>PASSWORD</label><input type="password" value={f.password} onChange={e=>setF({...f,password:e.target.value})} placeholder="••••••••" style={{width:'100%',padding:'12px 14px',marginTop:6,marginBottom:24,border:'2px solid #f3f4f6',borderRadius:12,background:'#f9fafb',outline:'none',fontSize:14}} required/>
            <button style={{width:'100%',padding:14,background:'linear-gradient(135deg,#667eea,#764ba2)',color:'#fff',border:'none',borderRadius:12,fontWeight:800,fontSize:14,cursor:'pointer',boxShadow:'0 10px 20px rgba(102,126,234,0.3)'}}>Continue →</button>
          </form>
          <div style={{marginTop:20,textAlign:'center',fontSize:13,color:'#6b7280'}}>New here? <Link to="/register" style={{color:'#764ba2',fontWeight:700,textDecoration:'none'}}>Create colorful account</Link></div>
        </div>
      </div>
    </div>
  );
}