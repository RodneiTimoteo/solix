'use client';

import {useEffect,useRef,useState} from 'react';
import Image from 'next/image';
import {ArrowLeft,ArrowRight,ArrowUpRight,Check,Copy,Mail,Menu,Pause,Play,X} from 'lucide-react';
import {PortfolioHighlights as Portfolio,PortfolioPage} from './portfolio';
import {contact} from './contact-config';

const nav=[['inicio','Início','/'],['sobre','A Solix','/sobre'],['servicos','Serviços','/servicos'],['portfolio','Portfólio','/portfolio'],['contato','Contato','/contato']];
const services=[
  {name:'Pré-impressão e arte-final',desc:'Preparação e adequação dos arquivos gráficos às especificações técnicas de cada projeto.'},
  {name:'Adequação de planta técnica',desc:'Ajuste da arte às dimensões, áreas e orientações fornecidas para a embalagem.'},
  {name:'Layouts de aprovação',desc:'Apresentação do projeto para conferência e alinhamento antes das próximas etapas.'},
  {name:'Ajuste de tonalidade',pageName:'Ajuste de tonalidade de imagens',desc:'Tratamento de imagens conforme as referências e os requisitos definidos para o trabalho.'}
];
const slides=[
  {src:'/images/carrossel/solixpress_carrossel_01_empresas_graficas.png',title:'Suporte especializado para empresas gráficas',summary:'Pré-impressão e arte-finalização com precisão técnica, qualidade e agilidade.',alt:'Suporte especializado para empresas gráficas. Terceirização de serviços de pré-impressão e arte-finalização, com precisão técnica, qualidade e agilidade.'},
  {src:'/images/carrossel/solixpress_carrossel_02_rotogravura.png',title:'Preparação técnica para rotogravura',summary:'Arquivos prontos para gravação de cilindros, com separação de cores, ajustes de tonalidade, trapping e registro.',alt:'Preparação técnica para rotogravura. Arquivos prontos para gravação de cilindros, com separação de cores, ajustes de tonalidade, trapping e registro.'},
  {src:'/images/carrossel/solixpress_carrossel_03_gerenciamento_cores.png',title:'Gerenciamento e precisão de cores',summary:'Separação e conversão de cores, ajustes de tonalidades, retículas, lineaturas e controle de ganho de ponto.',alt:'Gerenciamento e precisão de cores. Separação de cores, conversão CMYK, cores especiais Pantone, ajustes de tonalidades, retículas, lineaturas e controle de ganho de ponto.'},
  {src:'/images/carrossel/solixpress_carrossel_04_flexografia.png',title:'Preparação para flexografia',summary:'Arquivos otimizados para produção de clichês, com compensação de deformação e ajustes técnicos.',alt:'Preparação para flexografia. Arquivos otimizados para produção de clichês, com compensação de deformação, controle de ganho de ponto e ajustes técnicos para banda estreita e larga.'}
];

function Motion(){
  const [paused,setPaused]=useState(false);
  useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setPaused(media.matches);change();media.addEventListener('change',change);return()=>media.removeEventListener('change',change)},[]);
  useEffect(()=>{document.body.dataset.motion=paused?'paused':'active';window.dispatchEvent(new CustomEvent('solix-motion',{detail:paused}))},[paused]);
  useEffect(()=>{
    const targets=document.querySelectorAll('.section-heading,.service,.about>div,.about-page-section>div,.services-page-intro>div,.applications>div,.portfolio-highlight,.portfolio-card,.portfolio-gallery-intro,.closing>div,.page-heading-copy,.contact-card,.process');
    targets.forEach((el,i)=>{el.classList.add('reveal');(el as HTMLElement).style.setProperty('--delay',`${i%4*70}ms`)});
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px 70px'});
    targets.forEach(el=>observer.observe(el));
    let frame=0;
    const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--scroll-progress',`${max>0?scrollY/max*100:0}%`)})};
    window.addEventListener('scroll',update,{passive:true});update();
    return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',update)};
  },[]);
  return <button className="motion-control" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?<Play size={13}/>:<Pause size={13}/>} {paused?'Ativar movimentos':'Pausar movimentos'}</button>;
}

function Carousel(){
  const [slide,setSlide]=useState(0);
  const [ready,setReady]=useState(false);
  const [reducedMotion,setReducedMotion]=useState(false);
  const [userPaused,setUserPaused]=useState(false);
  const [globalPaused,setGlobalPaused]=useState(false);
  const [hovered,setHovered]=useState(false);
  const [controlsFocused,setControlsFocused]=useState(false);
  const touchStart=useRef<number|null>(null);
  const playbackEnabled=ready&&!userPaused&&!reducedMotion&&!globalPaused;
  const autoPlaying=playbackEnabled&&!hovered&&!controlsFocused;
  const selectSlide=(index:number)=>{setSlide((index+slides.length)%slides.length);setUserPaused(true)};
  const go=(direction:number)=>selectSlide(slide+direction);

  useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReducedMotion(media.matches);update();setReady(true);media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[]);
  useEffect(()=>{setGlobalPaused(document.body.dataset.motion==='paused');const update=(event:Event)=>setGlobalPaused(Boolean((event as CustomEvent).detail));window.addEventListener('solix-motion',update);return()=>window.removeEventListener('solix-motion',update)},[]);
  useEffect(()=>{if(!autoPlaying)return;const id=window.setTimeout(()=>setSlide(current=>(current+1)%slides.length),6000);return()=>window.clearTimeout(id)},[autoPlaying,slide]);
  const handleKeyDown=(event:React.KeyboardEvent)=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();go(event.key==='ArrowRight'?1:-1)}else if(event.key==='Home'||event.key==='End'){event.preventDefault();selectSlide(event.key==='Home'?0:slides.length-1)}};

  return <div className="carousel" role="region" aria-roledescription="carrossel" aria-label="Destaques da Solix" aria-describedby="carousel-status" tabIndex={0} onKeyDown={handleKeyDown} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onTouchStart={event=>{touchStart.current=event.touches[0].clientX}} onTouchEnd={event=>{if(touchStart.current===null)return;const distance=touchStart.current-event.changedTouches[0].clientX;touchStart.current=null;if(Math.abs(distance)>45)go(distance>0?1:-1)}}>
    <div className="carousel-frame">{slides.map((item,index)=><figure className={`carousel-slide${index===slide?' active':''}`} key={item.src} aria-hidden={index!==slide}><Image src={item.src} alt={index===slide?item.alt:''} width={1672} height={941} preload={index===0} loading={index===0?undefined:'lazy'} sizes="(max-width: 760px) 94vw, (max-width: 1500px) 70vw, 1080px"/></figure>)}</div>
    <div className="carousel-mobile-summary"><strong>{slides[slide].title}</strong><p>{slides[slide].summary}</p></div>
    <p id="carousel-status" className="sr-only" role="status" aria-live="polite">Slide {slide+1} de {slides.length}: {slides[slide].title}</p>
    <div className="carousel-controls" onFocusCapture={()=>setControlsFocused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setControlsFocused(false)}}>
      <button className="carousel-arrow" onClick={()=>go(-1)} aria-label="Slide anterior"><ArrowLeft size={19}/></button>
      <div className="carousel-dots" aria-label="Selecionar slide">{slides.map((item,index)=><button key={item.src} className={index===slide?'selected':''} onClick={()=>selectSlide(index)} aria-label={`Mostrar slide ${index+1}: ${item.title}`} aria-current={index===slide?'true':undefined}><span>{index+1}</span></button>)}</div>
      <button className="carousel-arrow" onClick={()=>go(1)} aria-label="Próximo slide"><ArrowRight size={19}/></button>
    </div>
  </div>;
}

function ServiceIcon({index}:{index:number}){
  const drawings=[
    <><path d="M13 10h24v28H13z"/><path d="M19 4h24v28"/><path className="accent" d="M20 17h10M20 23h16M20 29h12"/></>,
    <><path d="M10 13h32v26H10z"/><path d="M16 7v12M36 7v12M16 33v12M36 33v12"/><path className="accent" d="M21 20h10v12H21z"/></>,
    <><path d="M9 14h27v28H9z"/><path d="M16 8h27v28"/><path className="accent" d="m18 29 5 5 11-13"/></>,
    <><path d="M8 14h36M8 26h36M8 38h36"/><circle className="accent" cx="18" cy="14" r="4"/><circle className="accent" cx="34" cy="26" r="4"/><circle className="accent" cx="24" cy="38" r="4"/></>
  ];
  return <span className={`service-icon service-icon-${index+1}`} aria-hidden="true"><svg viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{drawings[index]}</svg></span>;
}

function ServiceList({fullTitles=false}:{fullTitles?:boolean}){return <div className="services-grid">{services.map((service,index)=><article className="service" key={service.name}><div className="service-top"><ServiceIcon index={index}/><span>0{index+1}</span></div><h3>{fullTitles&&service.pageName?service.pageName:service.name}</h3><p>{service.desc}</p></article>)}</div>}

function BrandConnection({variant}:{variant:'about'|'services'|'contact'}){
  if(variant==='about')return <svg className="brand-connection connection-about" viewBox="0 0 560 350" aria-hidden="true" focusable="false"><path className="connection-quiet" d="M52 226C52 86 154 54 248 54h82c72 0 106 43 106 91 0 58-45 88-108 88H214c-55 0-84 26-84 61 0 30 25 49 67 49h181"/><path className="connection-accent turquoise" d="M436 145c0 58-45 88-108 88h-39"/><path className="connection-accent pink" d="M130 294c0 30 25 49 67 49h34"/><circle className="connection-node lime" cx="431" cy="70" r="10"/></svg>;
  if(variant==='services')return <svg className="brand-connection connection-services" viewBox="0 0 560 350" aria-hidden="true" focusable="false"><rect className="layer-shape layer-cyan" x="252" y="32" width="238" height="156" rx="29" transform="rotate(-8 371 110)"/><rect className="layer-shape layer-pink" x="170" y="90" width="238" height="156" rx="29" transform="rotate(4 289 168)"/><rect className="layer-shape layer-orange" x="90" y="148" width="238" height="156" rx="29" transform="rotate(-3 209 226)"/><path className="connection-quiet" d="M57 277h31c29 0 43-22 43-46V96c0-24 18-42 42-42h57"/><path className="connection-accent turquoise" d="M230 54h56"/><path className="connection-accent pink" d="M408 264h51"/><path className="connection-accent orange" d="M459 264h32"/><path className="register-mark" d="M489 42v50M464 67h50"/><circle className="connection-node lime" cx="73" cy="277" r="9"/></svg>;
  return <svg className="brand-connection connection-contact" viewBox="0 0 560 330" aria-hidden="true" focusable="false"><path className="connection-quiet" d="M72 222c48 0 56-126 145-126 75 0 70 154 151 154 55 0 66-77 120-77"/><path className="connection-accent pink" d="M217 96c38 0 55 39 70 77"/><path className="connection-accent turquoise" d="M368 250c55 0 66-77 120-77"/><circle className="channel-node channel-email" cx="72" cy="222" r="38"/><circle className="channel-node channel-instagram" cx="217" cy="96" r="38"/><circle className="channel-node channel-linkedin" cx="488" cy="173" r="38"/><circle className="connection-node lime" cx="368" cy="250" r="10"/></svg>;
}

function InternalHero({type,eyebrow,title,accent,description}:{type:'about'|'services';eyebrow:string;title:string;accent:string;description:string}){
  return <section className={`page-heading page-heading-${type}`}><div className="page-heading-copy"><span className="eyebrow">{eyebrow}</span><h1>{title}<br/><span>{accent}</span></h1><p>{description}</p></div><div className={`hero-graphic hero-graphic-${type}`} aria-hidden="true"><BrandConnection variant={type}/>{type==='about'?<><span className="origin-year">2012</span><span className="origin-label">RECIFE · BRASIL</span></>:<div className="color-modules"><b/><b/><b/><b/></div>}</div></section>;
}

function About(){return <section className="about section"><div><span className="eyebrow">A NOSSA ORIGEM</span><h2>De Pernambuco.<br/>Para todo o Brasil<span className="pink">.</span></h2></div><div className="about-copy"><p className="lead">Conhecimento técnico e proximidade em cada projeto.</p><p>Desde novembro de 2012, a Solix atua com arte-final e consultoria técnica para empresas de embalagens e rótulos flexíveis.</p><p>Nascemos em Recife com a proposta de oferecer soluções sob medida em pré-impressão para rotogravura, flexografia e aplicações relacionadas.</p><a className="text-link" href="/sobre">Conheça nossa história <ArrowUpRight size={19}/></a></div></section>}

function AboutPage(){return <><InternalHero type="about" eyebrow="SOBRE A SOLIX" title="Conhecimento técnico." accent="Com origem em Recife." description="Arte-final e consultoria técnica para embalagens e rótulos flexíveis, com atendimento em todo o Brasil."/><section className="section about-page-section"><div><span className="eyebrow">NOSSA HISTÓRIA</span><h2>Uma trajetória iniciada<br/>em novembro de 2012<span className="pink">.</span></h2></div><div className="about-page-copy"><p className="lead">A Solix nasceu em Recife com uma proposta clara: oferecer soluções sob medida em pré-impressão.</p><p>Desde novembro de 2012, reúne arte-final e consultoria técnica para projetos de embalagens e rótulos flexíveis, em fluxos ligados à rotogravura e à flexografia.</p><p>Com atendimento nacional, aproxima conhecimento técnico e as necessidades específicas de cada projeto.</p></div></section><section className="section process about-activity"><span className="eyebrow">NOSSA ATUAÇÃO</span><h2>Arte-final e consultoria técnica.</h2><p>Preparação técnica para embalagens e rótulos flexíveis, com atendimento em todo o Brasil.</p><a className="button primary" href="/contato">Fale com a Solix <ArrowUpRight size={18}/></a></section></>}

function ServicesPage(){return <><InternalHero type="services" eyebrow="NOSSOS SERVIÇOS" title="Precisão técnica." accent="Em cada detalhe." description="Arte-final e consultoria técnica para embalagens e rótulos flexíveis."/><section className="section services-page"><div className="services-page-intro"><div><span className="eyebrow">COMO PODEMOS ATUAR</span><h2>Quatro frentes<br/>de atuação.</h2></div><div><p>Da preparação dos arquivos aos ajustes finais, cada frente responde a uma etapa específica do projeto.</p><span className="editor-note">Descrições técnicas em validação com a Solix.</span></div></div><ServiceList fullTitles/></section><section className="section process"><span className="eyebrow">VAMOS ENTENDER O SEU PROJETO</span><h2>Uma conversa é o primeiro passo.</h2><p>Entre em contato para conversar sobre a necessidade do seu projeto.</p><a className="button primary" href="/contato">Entrar em contato <ArrowUpRight size={18}/></a></section></>}

function SocialIcon({id}:{id:string}){return id==='instagram'?<svg className="social-brand-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle className="social-icon-dot" cx="17.2" cy="6.8" r="1.1"/></svg>:<svg className="social-brand-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7.2 10v7M7.2 7.2v.1M11 17v-7M11 13.1c.8-2 5.8-2.4 5.8 1.7V17"/></svg>}
function SocialLinks({footer=false}:{footer?:boolean}){return <div className={footer?'footer-socials':'social-links'}>{contact.socials.map(social=><a key={social.id} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`${social.name} — abre em nova aba`}><SocialIcon id={social.id}/><span>{social.name}</span><span className="sr-only">Abre em nova aba</span><ArrowUpRight size={footer?15:18}/></a>)}</div>}
function FooterContact(){return <div className="footer-contact"><span className="footer-title">Canais oficiais</span><a className="footer-email" href={contact.emailHref}>{contact.email}</a><SocialLinks footer/><p>Atendimento em todo o Brasil</p></div>}

function ContactPage(){
  const [copyState,setCopyState]=useState<'idle'|'success'|'error'>('idle');
  const copyEmail=async()=>{setCopyState('idle');try{if(!navigator.clipboard?.writeText)throw new Error('Clipboard indisponível');await navigator.clipboard.writeText(contact.email);setCopyState('success')}catch{setCopyState('error')}};
  return <><section className="page-heading contact-heading"><div className="page-heading-copy"><span className="eyebrow">CONTATO</span><h1>Fale com a Solix.<br/><span>Pelos canais oficiais.</span></h1><p>Uma conversa direta para entender a necessidade do seu projeto.</p></div><div className="contact-heading-graphic" aria-hidden="true"><BrandConnection variant="contact"/></div></section><section className="section contact-page"><div className="contact-cards"><article className="contact-card contact-card-email"><Mail size={28} strokeWidth={1.6}/><span className="eyebrow">E-MAIL</span><h2>E-mail direto</h2><a className="contact-address" href={contact.emailHref}>{contact.email}</a><div className="contact-actions"><a className="button primary" href={contact.emailHref}>Enviar e-mail <ArrowUpRight size={18}/></a><button type="button" className="copy-email" onClick={copyEmail}>{copyState==='success'?<Check size={17}/>:<Copy size={17}/>} Copiar</button></div><div className="copy-feedback" role="status" aria-live="polite">{copyState==='success'&&<span className="success">E-mail copiado!</span>}{copyState==='error'&&<span>Não foi possível copiar. Selecione o endereço e copie manualmente.</span>}</div></article>{contact.socials.map((social,index)=><article className={`contact-card contact-card-social contact-accent-${index+1}`} key={social.id}><SocialIcon id={social.id}/><span className="eyebrow">REDE OFICIAL</span><h2>{social.name}</h2><p>Acompanhe a Solix em seu perfil oficial.</p><a className="button contact-channel-button" href={social.url} target="_blank" rel="noopener noreferrer">Abrir {social.name} <ArrowUpRight size={18}/><span className="sr-only">em nova aba</span></a></article>)}</div><aside className="contact-scope"><span className="eyebrow">ATENDIMENTO</span><strong>De Recife para todo o Brasil.</strong><p>O contato inicial pode ser feito por e-mail ou pelas redes oficiais.</p></aside></section></>;
}

function ExpertiseStrip(){const labels=['ARTE-FINAL','PRÉ-IMPRESSÃO','ROTOGRAVURA','FLEXOGRAFIA','CONSULTORIA TÉCNICA'];return <div className="expertise-strip" aria-label="Arte-final, pré-impressão, rotogravura, flexografia e consultoria técnica"><div className="marquee-track" aria-hidden="true">{[0,1,2].map(group=><div className="marquee-group" key={group}>{labels.map((label,index)=><span className={`marquee-item color-${index+1}`} key={label}><b>{label}</b><i/></span>)}</div>)}</div></div>}

export default function Site({page}:{page:string}){
  const [menu,setMenu]=useState(false);
  return <><div className="scroll-progress" aria-hidden="true"/><div className="review-bar"><span>PROPOSTA VISUAL 02 · EM DESENVOLVIMENTO</span><Motion/></div><header className="header"><a href="/" aria-label="Solix, página inicial"><img className="logo" src="/assets/solix-logo.png" alt="Solix press"/></a><nav className={menu?'open':''} aria-label="Menu principal">{nav.map(([id,label,url])=><a key={id} className={page===id?'active':''} href={url} aria-current={page===id?'page':undefined}>{label}</a>)}</nav><a className="header-cta" href="/contato">Vamos conversar <ArrowUpRight size={18}/></a><button className="menu-toggle" aria-label={menu?'Fechar menu':'Abrir menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header><main>{page==='inicio'?<><section className="hero home-hero"><Carousel/><div className="hero-actions home-hero-actions"><a className="button primary" href="/servicos">Conheça os serviços <ArrowUpRight size={18}/></a><a className="text-link" href="/contato">Fale com a Solix <ArrowRight size={18}/></a></div></section><ExpertiseStrip/><section className="section services-section"><div className="section-heading"><div><span className="eyebrow">O QUE FAZEMOS</span><h2>Seu projeto, preparado<br/>para o próximo passo.</h2></div><a className="text-link" href="/servicos">Todos os serviços <ArrowUpRight size={18}/></a></div><ServiceList/></section><section className="applications section"><div><span className="eyebrow">DIFERENTES FORMATOS. O MESMO CUIDADO.</span><h2>Conhecimento técnico<br/>que se adapta ao projeto.</h2></div><div className="application-tags">{['Filmes e embalagens flexíveis','Sleeves','Bandeirolas','Rótulos adesivos'].map((tag,index)=><span key={tag}><b>0{index+1}</b>{tag}<ArrowUpRight size={18}/></span>)}</div></section><About/><section className="section portfolio-section"><div className="section-heading"><div><span className="eyebrow">TRABALHOS SELECIONADOS</span><h2>Projetos que ganham forma.</h2></div><a className="text-link" href="/portfolio">Ver portfólio <ArrowUpRight size={18}/></a></div><Portfolio/></section></>:page==='servicos'?<ServicesPage/>:page==='sobre'?<AboutPage/>:page==='portfolio'?<PortfolioPage/>:<ContactPage/>}</main>{page!=='contato'&&<section className="closing"><span className="eyebrow">SEU PRÓXIMO PROJETO COMEÇA COM UMA CONVERSA</span><div><h2>Vamos dar o<br/>próximo passo<span>?</span></h2><a href="/contato" className="circle-link" aria-label="Fale com a Solix"><ArrowUpRight size={40} strokeWidth={1.2}/></a></div></section>}<footer><div className="footer-brand"><a href="/"><img src="/assets/solix-logo.png" alt="Solix press"/></a><p>Precisão antes da impressão.</p></div><div className="footer-map"><span className="footer-title">Mapa do site</span>{nav.map(([id,label,url])=><a key={id} href={url}>{label}</a>)}</div><FooterContact/><div className="footer-bottom"><span>© {new Date().getFullYear()} Solix. Todos os direitos reservados.</span><span>Desenvolvido por RODE</span></div></footer></>;
}
