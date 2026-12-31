// Onde os dados ficam. Dentro do Claude: banco privado da conta. No site próprio: Supabase, com cadastro e login.
const CFG=window.MEUTREINO_CONFIG||null;
const CONTA=(()=>{
let db=null,uid=null,email='',sb=null,aoMudar=()=>{};
const claude={tipo:'claude',login:false,video:!!window.MEUTREINO_SITE,
  async iniciar(){const[d,u]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);const id=await u?.id();if(!d||!id)return null;db=d;uid=id;return{id}},
  async ler(){const s=await db.collection('data/users/'+uid).get();return s.docs.map(x=>JSON.parse(JSON.stringify(x.data())))},
  async gravar(d){await db.doc('data/users/'+uid+'/'+d.id).set(d)}};
const erro=e=>{const m=(e?.code||'')+' '+(e?.message||'');
  return new Error(/invalid_credentials|Invalid login/i.test(m)?'E-mail ou senha incorretos.':/email_not_confirmed|not confirmed/i.test(m)?'Confirme seu e-mail pelo link que enviamos e tente de novo.':/user_already|already registered/i.test(m)?'Este e-mail já tem conta. Entre com sua senha.':/weak_password|Password should/i.test(m)?'Use uma senha mais forte, com pelo menos 8 caracteres.':/rate|429/i.test(m)?'Muitas tentativas. Espere alguns minutos.':/fetch|network/i.test(m)?'Sem conexão. Verifique a internet e tente de novo.':'Não deu certo agora. Tente de novo em instantes.')};
const ok=r=>{if(r.error)throw erro(r.error);return r.data};
const volta=()=>location.origin+location.pathname;
const quem=s=>{uid=s?.user?.id||null;email=s?.user?.email||'';return uid?{id:uid,email}:null};
const site={tipo:'site',login:true,video:true,google:!!CFG?.google,
  async iniciar(cb){aoMudar=cb;sb=window.supabase.createClient(CFG.url,CFG.chave);
    sb.auth.onAuthStateChange((ev,s)=>{const u=quem(s);if(ev==='PASSWORD_RECOVERY')setTimeout(()=>aoMudar('senha',u),0);else if(ev==='SIGNED_IN')setTimeout(()=>aoMudar('entrou',u),0)});
    const{data}=await sb.auth.getSession();return quem(data.session)},
  async ler(){const out=[];for(let i=0;;i+=1000){const d=ok(await sb.from('treino_docs').select('data').order('id').range(i,i+999));out.push(...d.map(x=>x.data));if(d.length<1000)return out}},
  async gravar(d){ok(await sb.from('treino_docs').upsert({user_id:uid,id:d.id,data:d},{onConflict:'user_id,id'}))},
  async criar(e,s){const d=ok(await sb.auth.signUp({email:e,password:s,options:{emailRedirectTo:volta(),data:{aceite_privacidade:new Date().toISOString()}}}));if(d.user&&d.user.identities&&!d.user.identities.length)throw new Error('Este e-mail já tem conta. Entre com sua senha.');return d.session?quem(d.session):null},
  async entrar(e,s){return quem(ok(await sb.auth.signInWithPassword({email:e,password:s})).session)},
  async comGoogle(){ok(await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:volta()}}))},
  async esqueci(e){ok(await sb.auth.resetPasswordForEmail(e,{redirectTo:volta()}))},
  async novaSenha(s){ok(await sb.auth.updateUser({password:s}))},
  async sair(){await sb.auth.signOut({scope:'local'});uid=null;email=''},
  async excluir(){ok(await sb.rpc('excluir_minha_conta'));await sb.auth.signOut({scope:'local'}).catch(()=>{});uid=null;email=''}};
const b=CFG?.url&&window.supabase?site:claude;
return Object.assign(b,{email:()=>email,id:()=>uid})})();
