import { useEffect, useState } from 'react'; import api from '../api/api';

export default function Feed(){
  const [posts,setPosts]=useState([]); const [content,setContent]=useState(''); const [commentText,setCommentText]=useState({}); const [likedPosts,setLikedPosts]=useState({}); const [showHeart,setShowHeart]=useState({});
  const username=localStorage.getItem('username'); const userId=localStorage.getItem('userId');
  const load=async()=>{ const res=await api.get('/posts'); setPosts(res.data); };
  useEffect(()=>{ if(!username){ window.location.href='/login'; return; } load(); },[]);

  const timeAgo=(d)=>{ const s=Math.floor((new Date()-new Date(d))/1000); if(s<60) return `${s}s`; const m=Math.floor(s/60); if(m<60) return `${m}m`; const h=Math.floor(m/60); if(h<24) return `${h}h`; return `${Math.floor(h/24)}d`; };

  const create=async(e)=>{ e.preventDefault(); if(!content.trim()) return; await api.post('/posts',{content,username,userId:parseInt(userId)}); setContent(''); load(); };

  const like=async(id)=>{
    const res=await api.post(`/posts/${id}/like`,{userId:parseInt(userId)});
    setPosts(posts.map(p=>p.id===id?{...p,likeCount:res.data.likeCount}:p));
    setLikedPosts({...likedPosts,[id]:res.data.liked});
    if(res.data.liked){ setShowHeart({...showHeart,[id]:true}); setTimeout(()=>setShowHeart({...showHeart,[id]:false}),800); }
  };

  const doubleClickLike=(id)=>{
    if(!likedPosts[id]) like(id);
    setShowHeart({...showHeart,[id]:true});
    setTimeout(()=>setShowHeart({...showHeart,[id]:false}),800);
  };

  const addComment=async(id)=>{ const t=commentText[id]; if(!t?.trim()) return; await api.post(`/posts/${id}/comments`,{content:t,username,userId:parseInt(userId)}); setCommentText({...commentText,[id]:''}); };

  return(
    <div style={{maxWidth:935,margin:'0 auto',display:'flex',gap:32,padding:'24px 16px',alignItems:'flex-start'}}>
      {/* Main Feed */}
      <div style={{flex:'1 1 630px',maxWidth:630}}>
        <div style={{background:'#fff',border:'1px solid #dbdbdb',borderRadius:8,padding:'16px 12px',marginBottom:24,display:'flex',gap:14,overflowX:'auto',scrollbarWidth:'none'}}>
          {[{name:'Your story',me:true},{name:'ravi.dev'},{name:'alex.ui'},{name:'sara.code'},{name:'john_doe'},{name:'design_daily'}].map((u,i)=>(
            <div key={i} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:6,minWidth:66,cursor:'pointer'}}>
              <div style={{width:66,height:66,borderRadius:'50%',background:u.me?'#fff':`linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)`,padding:2.5}}>
                <div style={{width:'100%',height:'100%',borderRadius:'50%',background:'#fff',padding:2.5}}><div style={{width:'100%',height:'100%',borderRadius:'50%',background:u.me?'#efefef':`#${Math.floor(Math.random()*16777215).toString(16)}`,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>{u.name[0].toUpperCase()}</div></div>
              </div>
              <span style={{fontSize:12,overflow:'hidden',textOverflow:'ellipsis',maxWidth:74,whiteSpace:'nowrap'}}>{u.name}</span>
            </div>
          ))}
        </div>

        <div style={{background:'#fff',border:'1px solid #dbdbdb',borderRadius:8,padding:12,marginBottom:16,display:'flex',gap:12,alignItems:'center'}}>
          <div style={{width:40,height:40,borderRadius:'50%',background:'linear-gradient(45deg,#feda75,#d62976)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700}}>{username?.[0]?.toUpperCase()}</div>
          <form onSubmit={create} style={{flex:1,display:'flex',gap:8}}>
            <input value={content} onChange={e=>setContent(e.target.value)} placeholder={`What's on your mind, ${username}?`} style={{flex:1,border:'1px solid #dbdbdb',borderRadius:20,padding:'10px 16px',background:'#fafafa',outline:'none'}} required/>
            <button style={{background:'#0095f6',color:'#fff',border:'none',borderRadius:8,padding:'8px 16px',fontWeight:600,cursor:'pointer',transition:'0.2s'}} onMouseEnter={e=>e.target.style.background='#1877f2'} onMouseLeave={e=>e.target.style.background='#0095f6'}>Share</button>
          </form>
        </div>

        {posts.map(p=>(
          <div key={p.id} style={{background:'#fff',border:'1px solid #dbdbdb',borderRadius:8,marginBottom:16,position:'relative',overflow:'hidden'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 16px'}}>
              <div style={{display:'flex',alignItems:'center',gap:10}}>
                <div style={{width:32,height:32,borderRadius:'50%',background:'linear-gradient(45deg,#feda75,#d62976)',padding:2}}><div style={{width:'100%',height:'100%',borderRadius:'50%',background:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:12}}>{p.username[0].toUpperCase()}</div></div>
                <div><div style={{fontWeight:600,fontSize:14,display:'flex',alignItems:'center',gap:4}}>{p.username} <span style={{color:'#0095f6',fontSize:10}}>●</span></div><div style={{fontSize:11,color:'#8e8e8e'}}>{timeAgo(p.createdAt)} ago • {p.username===username?'Your post':'Original'}</div></div>
              </div>
              <button style={{background:'none',border:'none',fontSize:20,cursor:'pointer'}}>⋯</button>
            </div>

            <div onDoubleClick={()=>doubleClickLike(p.id)} style={{position:'relative',background:`linear-gradient(135deg, ${['#667eea,#764ba2','#f093fb,#f5576c','#4facfe,#00f2fe','#43e97b,#38f9d7','#fa709a,#fee140'][p.id%5]})`,minHeight:320,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',userSelect:'none'}}>
              <div style={{fontSize:28,fontWeight:600,color:'#fff',textAlign:'center',padding:32,lineHeight:1.3,textShadow:'0 2px 10px rgba(0,0,0,0.2)'}}>{p.content}</div>
              {showHeart[p.id] && <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',fontSize:80,animation:'pop 0.8s ease'}}>❤️</div>}
            </div>

            <div style={{padding:'10px 16px 6px',display:'flex',justifyContent:'space-between'}}>
              <div style={{display:'flex',gap:16}}>
                <button onClick={()=>like(p.id)} style={{background:'none',border:'none',fontSize:24,cursor:'pointer',transition:'transform 0.1s'}} onMouseDown={e=>e.target.style.transform='scale(0.9)'} onMouseUp={e=>e.target.style.transform='scale(1)'}>{likedPosts[p.id]? '❤️' : '🤍'}</button>
                <button style={{background:'none',border:'none',fontSize:24,cursor:'pointer'}}>💬</button>
                <button style={{background:'none',border:'none',fontSize:24,cursor:'pointer'}}>✈️</button>
              </div>
              <button style={{background:'none',border:'none',fontSize:24,cursor:'pointer'}}>🔖</button>
            </div>

            <div style={{padding:'0 16px',fontWeight:600,fontSize:14}}>{p.likeCount} likes</div>
            <div style={{padding:'6px 16px 12px',fontSize:14,lineHeight:1.4}}><span style={{fontWeight:600}}>{p.username}</span> {p.content} <span style={{color:'#8e8e8e'}}>{timeAgo(p.createdAt)}</span></div>

            <div style={{borderTop:'1px solid #efefef',padding:'12px 16px',display:'flex',gap:10,alignItems:'center'}}>
              <span style={{fontSize:22}}>😊</span>
              <input value={commentText[p.id]||''} onChange={e=>setCommentText({...commentText,[p.id]:e.target.value})} onKeyPress={e=>e.key==='Enter' && addComment(p.id)} placeholder="Add a comment..." style={{flex:1,border:'none',outline:'none',fontSize:14}}/>
              <button onClick={()=>addComment(p.id)} style={{color:commentText[p.id]?.trim()? '#0095f6':'#b3dbff',fontWeight:600,background:'none',border:'none',cursor:'pointer',fontSize:14,transition:'0.2s'}}>Post</button>
            </div>
          </div>
        ))}
      </div>

      {/* Right - Instagram Suggestions (Not Tech Stack) */}
      <div style={{width:319,display:'none',position:'sticky',top:84}} className="desktop-only">
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 0'}}>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:56,height:56,borderRadius:'50%',background:'linear-gradient(45deg,#feda75,#d62976)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700,fontSize:18}}>{username?.[0]?.toUpperCase()}</div>
            <div><div style={{fontWeight:600,fontSize:14}}>{username}</div><div style={{fontSize:14,color:'#8e8e8e'}}>@{username}_123</div></div>
          </div>
          <button style={{color:'#0095f6',fontSize:12,fontWeight:600,background:'none',border:'none',cursor:'pointer'}}>Switch</button>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:8,marginBottom:16}}><span style={{fontSize:14,fontWeight:600,color:'#8e8e8e'}}>Suggested for you</span><span style={{fontSize:12,fontWeight:600}}>See all</span></div>
        {['alex.ui','sara.codes','design_daily','dev.tips'].map((u,i)=>(
          <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
            <div style={{display:'flex',alignItems:'center',gap:10}}><div style={{width:32,height:32,borderRadius:'50%',background:'#efefef'}}></div><div><div style={{fontSize:14,fontWeight:600}}>{u}</div><div style={{fontSize:12,color:'#8e8e8e'}}>New to Vibe</div></div></div>
            <button style={{color:'#0095f6',fontSize:12,fontWeight:600,background:'none',border:'none',cursor:'pointer'}}>Follow</button>
          </div>
        ))}
        <div style={{fontSize:11,color:'#c7c7c7',marginTop:24,lineHeight:1.6}}>© 2026 VIBE FROM PROJECT 66<br/>Spring Boot • React • Oracle 11g<br/>Made with ❤️ by {username}</div>
      </div>

      <style>{`@keyframes pop{0%{transform:translate(-50%,-50%) scale(0)} 15%{transform:translate(-50%,-50%) scale(1.2)} 30%{transform:translate(-50%,-50%) scale(0.95)} 45%{transform:translate(-50%,-50%) scale(1)} 80%{transform:translate(-50%,-50%) scale(1)} 100%{transform:translate(-50%,-50%) scale(0)}} @media(min-width:1000px){.desktop-only{display:block!important}}`}</style>
    </div>
  );
}