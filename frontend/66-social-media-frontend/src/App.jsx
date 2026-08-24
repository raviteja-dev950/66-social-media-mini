import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Feed from './pages/Feed'; import Login from './pages/Login'; import Register from './pages/Register';

function Navbar(){
  const nav=useNavigate(); const username=localStorage.getItem('username');
  const logout=()=>{ localStorage.clear(); nav('/login'); window.location.reload(); };
  return(
    <nav style={{height:64,display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0 24px',background:'#fff',borderBottom:'1px solid #eee',position:'sticky',top:0,zIndex:50}}>
      <Link to="/" style={{display:'flex',alignItems:'center',gap:10,textDecoration:'none'}}>
        {/* NEW CLEAN LOGO - NO MORE SocialMedia 66 TEXT */}
        <div style={{width:36,height:36,background:'linear-gradient(135deg,#ff6a00,#ee0979)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:900,letterSpacing:'-1px'}}>V</div>
        <span style={{fontWeight:800,fontSize:18,color:'#111',fontFamily:'Inter, sans-serif',letterSpacing:'-0.5px'}}>Vibe</span>
      </Link>
      <div style={{display:'flex',gap:10,alignItems:'center'}}>
        {username ? (
          <>
            <span style={{fontSize:13,background:'#f5f5f5',padding:'6px 12px',borderRadius:20,fontWeight:600}}>Hi, {username}</span>
            <button onClick={logout} style={{padding:'8px 16px',background:'#111',color:'#fff',border:'none',borderRadius:20,fontSize:13,fontWeight:700,cursor:'pointer'}}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{textDecoration:'none',color:'#666',fontSize:14,fontWeight:600}}>Log in</Link>
            <Link to="/register" style={{background:'linear-gradient(135deg,#ff6a00,#ee0979)',color:'#fff',padding:'9px 18px',borderRadius:20,fontSize:14,fontWeight:700,textDecoration:'none'}}>Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default function App(){
  return(
    <BrowserRouter>
      <div style={{fontFamily:'Inter, system-ui, sans-serif',background:'#fafafa',minHeight:'100vh'}}>
        <Navbar/>
        <Routes><Route path="/" element={<Feed/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/></Routes>
      </div>
    </BrowserRouter>
  );
}