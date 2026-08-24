import {useState} from 'react'; import api from '../api/api'; import {useNavigate, Link} from 'react-router-dom';
export default function Register(){
  const [f,setF]=useState({username:'',email:'',password:''}); const nav=useNavigate();
  const submit=async(e)=>{e.preventDefault(); try{ await api.post('/auth/register',f); alert('Account created! Now login'); nav('/login');}catch(err){alert(err.response?.data?.message||'Failed')}};
  return(
    <div style={{minHeight:'calc(100vh - 64px)',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',maxWidth:900,width:'100%',background:'#fff',borderRadius:24,overflow:'hidden',boxShadow:'0 30px 80px rgba(102,126,234,0.25)'}}>
        <div style={{background:'linear-gradient(135deg,#ff6a00 0%,#ee0979 50%,#ff6a00 100%)',padding:40,color:'#fff',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
          <div><div style={{width:48,height:48,background:'rgba(255,255,255,0.2)',borderRadius:14,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,fontSize:20,backdropFilter:'blur(10px)'}}>V</div><h1 style={{marginTop:24,fontSize:32,fontWeight:800,lineHeight:1.1}}>Join Vibe<br/>today</h1><p style={{marginTop:12,fontSize:14,opacity:0.9,lineHeight:1.6}}>Create your colorful account. Project 66 - Share photos, videos with friends!</p></div>
          <div style={{fontSize:12,opacity:0.8}}>✨ Free • Secure • Oracle 11g + JWT</div>
        </div>
        <div style={{padding:40}}>
          <h2 style={{fontSize:22,fontWeight:800}}>Create account ✨</h2><p style={{fontSize:13,color:'#6b7280',marginTop:6}}>Join the colorful community</p>
          <form onSubmit={submit} style={{marginTop:24}}>
            <label style={{fontSize:11,fontWeight:700,letterSpacing:'0.08em',color:'#6b7280'}}>USERNAME</label><input value={f.username} onChange={e=>setF({...f,username:e.target.value})} placeholder="raviteja123" style={{width:'100%',padding:'12px 14px',marginTop:6,marginBottom:16,border:'2px solid #f3f4f6',borderRadius:12,background:'#f9fafb',outline:'none',fontSize:14}} required/>
            <label style={{fontSize:11,fontWeight:700,letterSpacing:'0.08em',color:'#6b7280'}}>EMAIL</label><input value={f.email} onChange={e=>setF({...f,email:e.target.value})} placeholder="ravi@gmail.com" style={{width:'100%',padding:'12px 14px',marginTop:6,marginBottom:16,border:'2px solid #f3f4f6',borderRadius:12,background:'#f9fafb',outline:'none',fontSize:14}} required/>
            <label style={{fontSize:11,fontWeight:700,letterSpacing:'0.08em',color:'#6b7280'}}>PASSWORD</label><input type="password" value={f.password} onChange={e=>setF({...f,password:e.target.value})} placeholder="••••••••" style={{width:'100%',padding:'12px 14px',marginTop:6,marginBottom:24,border:'2px solid #f3f4f6',borderRadius:12,background:'#f9fafb',outline:'none',fontSize:14}} required/>
            <button style={{width:'100%',padding:14,background:'linear-gradient(135deg,#ff6a00,#ee0979)',color:'#fff',border:'none',borderRadius:12,fontWeight:800,fontSize:14,cursor:'pointer',boxShadow:'0 10px 20px rgba(238,9,121,0.3)'}}>Create Account →</button>
          </form>
          <div style={{marginTop:20,textAlign:'center',fontSize:13,color:'#6b7280'}}>Have an account? <Link to="/login" style={{color:'#ee0979',fontWeight:700,textDecoration:'none'}}>Log in</Link></div>
        </div>
      </div>
    </div>
  );
}