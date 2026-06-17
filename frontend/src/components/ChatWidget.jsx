import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { X, Send, Bot, ChevronDown, Headphones, Sparkles } from "lucide-react";
import { ragApi } from "../api/rag";
import { useAuth } from "../context/AuthContext";

const CHIPS_KEYS = [
  "🛒 Product suggestions",
  "🔥 Trending products",
  "🎁 Find a perfect gift",
  "💰 Sale items",
];

const renderMd = (text) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith("**") && p.endsWith("**")
      ? <strong key={i} style={{color:"var(--em-light)",fontWeight:600}}>{p.slice(2,-2)}</strong>
      : p
  );

export default function ChatWidget() {
  const { t } = useTranslation();
  const { user, token } = useAuth();

  const greeting = user?.first_name
    ? `Hello **${user.first_name}**! 👋 I'm **ShopZone AI**. Based on your purchase history, I can recommend products perfect for you. What are you looking for?`
    : "Hello! 👋 I'm **ShopZone AI** — your 24/7 shopping assistant. I can help you find products, compare prices and make great recommendations!";

  const [open, setOpen]  = useState(false);
  const [min,  setMin]   = useState(false);
  const [msgs, setMsgs]  = useState([{role:"bot", content:greeting}]);
  const [inp,  setInp]   = useState("");
  const [busy, setBusy]  = useState(false);
  const endRef  = useRef(null);
  const inpRef  = useRef(null);

  useEffect(()=>{ if(open&&!min) endRef.current?.scrollIntoView({behavior:"smooth"}); },[msgs,open,min]);
  useEffect(()=>{ if(open&&!min) setTimeout(()=>inpRef.current?.focus(),150); },[open,min]);

  const send = async (txt) => {
    const msg = txt.trim();
    if(!msg||busy) return;
    setMsgs(p=>[...p,{role:"user",content:msg}]);
    setInp(""); setBusy(true);
    try {
      const cid = user?.role==="customer"&&user?.id ? user.id : null;
      const res = await ragApi.chat(msg,{token,customerId:cid});
      setMsgs(p=>[...p,{role:"bot",content:res.reply}]);
    } catch {
      setMsgs(p=>[...p,{role:"bot",content:t("chat.error")}]);
    } finally { setBusy(false); }
  };

  return (
    <>
      {/* FAB */}
      <button onClick={()=>{setOpen(true);setMin(false);}} aria-label={t("chat.close")}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 rounded-full transition-all duration-300
                    hover:scale-105 active:scale-95
                    ${open?"scale-0 opacity-0 pointer-events-none":"scale-100 opacity-100"}`}
        style={{height:"52px", background:"linear-gradient(135deg,var(--em) 0%,#0d9488 100%)",
                boxShadow:"0 6px 28px rgba(16,185,129,0.45)"}}>
        <div className="relative">
          <Headphones size={20} className="text-white"/>
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-amber-400 rounded-full"
                style={{border:"1.5px solid var(--em)"}}/>
        </div>
        <span className="text-white text-sm font-semibold">{t("chat.title")}</span>
      </button>

      {/* Window */}
      <div className={`fixed bottom-6 right-6 z-50 flex flex-col rounded-2xl overflow-hidden
                       transition-all duration-300 origin-bottom-right
                       ${open?"scale-100 opacity-100":"scale-0 opacity-0 pointer-events-none"}`}
        style={{width:"380px", maxWidth:"calc(100vw - 2rem)",
                height:min?"60px":"580px", maxHeight:"calc(100vh - 5rem)",
                background:"var(--bg2)", border:"1px solid var(--bdr)",
                boxShadow:"0 24px 72px rgba(0,0,0,0.65)"}}>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3.5 shrink-0 cursor-pointer"
          style={{background:"linear-gradient(135deg,var(--em-dark) 0%,#0d9488 100%)"}}
          onClick={()=>min&&setMin(false)}>
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                 style={{background:"rgba(255,255,255,0.20)"}}>
              <Bot size={20} className="text-white"/>
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-amber-400 rounded-full"
                    style={{border:"2px solid var(--em-dark)"}}/>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-white">ShopZone AI</span>
                <Sparkles size={12} className="text-amber-300"/>
              </div>
              <p className="text-xs text-white" style={{opacity:.78}}>
                {user?.role==="customer" ? `Hello, ${user.first_name}!` : "Online · Instant responses"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={e=>{e.stopPropagation();setMin(v=>!v);}}
              className="p-1.5 rounded-lg text-white hover:bg-white/20 transition-colors">
              <ChevronDown size={16} className={`transition-transform ${min?"rotate-180":""}`}/>
            </button>
            <button onClick={e=>{e.stopPropagation();setOpen(false);}}
              className="p-1.5 rounded-lg text-white hover:bg-white/20 transition-colors">
              <X size={16}/>
            </button>
          </div>
        </div>

        {/* Body */}
        {!min && <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{background:"var(--bg)"}}>
            {msgs.map((m,i)=>(
              <div key={i} className={`flex items-end gap-2 ${m.role==="user"?"justify-end":"justify-start"}`}>
                {m.role==="bot" && (
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mb-0.5"
                       style={{background:"rgba(16,185,129,0.18)",border:"1px solid rgba(16,185,129,0.30)"}}>
                    <Bot size={14} style={{color:"var(--em-light)"}}/>
                  </div>
                )}
                <div className="rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed"
                  style={{maxWidth:"78%",
                    ...(m.role==="user"
                      ? {background:"var(--em)", color:"#fff", borderBottomRightRadius:"5px",
                         boxShadow:"0 3px 12px rgba(16,185,129,0.30)"}
                      : {background:"var(--bg3)", color:"var(--t1)", border:"1px solid var(--bdr)",
                         borderBottomLeftRadius:"5px"})}}>
                  {renderMd(m.content)}
                </div>
              </div>
            ))}

            {busy && (
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                     style={{background:"rgba(16,185,129,0.18)",border:"1px solid rgba(16,185,129,0.30)"}}>
                  <Bot size={14} style={{color:"var(--em-light)"}}/>
                </div>
                <div className="rounded-2xl px-4 py-3 flex items-center gap-1.5"
                     style={{background:"var(--bg3)",border:"1px solid var(--bdr)",borderBottomLeftRadius:"5px"}}>
                  <span className="w-1.5 h-1.5 rounded-full dot-1" style={{background:"var(--em)"}}/>
                  <span className="w-1.5 h-1.5 rounded-full dot-2" style={{background:"var(--em)"}}/>
                  <span className="w-1.5 h-1.5 rounded-full dot-3" style={{background:"var(--em)"}}/>
                </div>
              </div>
            )}
            <div ref={endRef}/>
          </div>

          {/* Chips */}
          {msgs.length===1 && (
            <div className="px-4 py-3 flex flex-wrap gap-2"
                 style={{background:"var(--bg2)",borderTop:"1px solid var(--bdr)"}}>
              {CHIPS_KEYS.map(s=>(
                <button key={s} onClick={()=>send(s)}
                  className="text-xs px-3 py-1.5 rounded-lg transition-all"
                  style={{background:"var(--bg3)",border:"1px solid var(--bdr)",color:"var(--t2)"}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--em)";e.currentTarget.style.color="var(--em-light)";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bdr)";e.currentTarget.style.color="var(--t2)";}}>
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form onSubmit={e=>{e.preventDefault();send(inp);}}
            className="px-3 py-3 flex items-center gap-2 shrink-0"
            style={{background:"var(--bg2)",borderTop:"1px solid var(--bdr)"}}>
            <div className="flex-1 flex items-center rounded-lg px-3 py-2.5 gap-2 transition-all"
                 style={{background:"var(--bg)",border:"1px solid var(--bdr)"}}
                 onFocusCapture={e=>e.currentTarget.style.borderColor="var(--em)"}
                 onBlurCapture={e=>e.currentTarget.style.borderColor="var(--bdr)"}>
              <input ref={inpRef} type="text" value={inp}
                onChange={e=>setInp(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),send(inp))}
                placeholder={t("chat.placeholder")}
                disabled={busy}
                className="flex-1 bg-transparent text-sm outline-none"
                style={{color:"var(--t1)",caretColor:"var(--em)"}}/>
            </div>
            <button type="submit" disabled={!inp.trim()||busy}
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0
                         transition-all hover:scale-105 active:scale-90 disabled:opacity-35 disabled:cursor-not-allowed"
              style={{background:"var(--em)",boxShadow:"0 3px 12px var(--em-glow)"}}
              aria-label={t("chat.send")}>
              <Send size={15} className="ml-0.5"/>
            </button>
          </form>

          <p className="text-center pb-2 select-none" style={{background:"var(--bg2)",fontSize:"10px",color:"var(--t3)"}}>
            Powered by Hybrid RAG + Neo4j · BookStore
          </p>
        </>}
      </div>
    </>
  );
}
