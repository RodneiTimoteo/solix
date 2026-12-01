'use client';

import Image from 'next/image';
import {ArrowUpRight,Maximize2,X} from 'lucide-react';
import {createPortal} from 'react-dom';
import {useEffect,useRef,useState} from 'react';

type Project={
  slug:string;
  number:string;
  name:string;
  description:string;
  process?:string;
  substrate?:string;
  partnerNote?:string;
  operations:string[];
  software:string[];
  application:{src:string;width:number;height:number;alt:string};
  technical:{src:string;width:number;height:number;alt:string};
};

type Client={
  id:string;
  name:string;
  legalName:string;
  segment:'Rotogravura'|'Flexografia';
  image:{src:string;width:number;height:number};
};

const clients:Client[]=[
  {id:'rotograv',name:'Rotograv',legalName:'Rotograv Indústria, Comércio e Serviços Ltda.',segment:'Rotogravura',image:{src:'/images/clientes/rotograv.png',width:1254,height:1254}},
  {id:'tecnograv',name:'Tecnograv',legalName:'Serviços de Gravação Eletromecânica Ltda.',segment:'Rotogravura',image:{src:'/images/clientes/tecnograv.png',width:2155,height:730}},
  {id:'cliche-art',name:'Cliche Art',legalName:'Marca comercial da Clicheria Nordeste Ltda.',segment:'Flexografia',image:{src:'/images/clientes/cliche-art.png',width:1254,height:1254}},
  {id:'flexnor',name:'Flexnor',legalName:'Flexnor Embalagens Ltda.',segment:'Flexografia',image:{src:'/images/clientes/flexnor.png',width:1254,height:1254}}
];

const projects:Project[]=[
  {slug:'farinha-trigo',number:'01',name:'Farinha de Trigo',process:'Rotogravura',substrate:'Papel Kraft branco',description:'Preparação técnica de embalagem de farinha de trigo de 1 kg, com adaptação da arte ao layout técnico e montagem com repetição para gravação dos cilindros.',operations:['Adaptação ao layout técnico','Separação de cores','Utilização de cores especiais Pantone','Montagem e repetição para cilindros','Trapping','Ajustes de registro','Ajustes de textos e elementos gráficos','Conferência técnica e fechamento dos arquivos'],software:['Esko ArtPro+','Adobe Illustrator','Adobe Photoshop'],application:{src:'/images/portfolio/01-farinha-trigo/aplicação.png',width:1536,height:1024,alt:'Aplicação demonstrativa de uma embalagem de farinha de trigo'},technical:{src:'/images/portfolio/01-farinha-trigo/ilustracao-case.png',width:1672,height:941,alt:'Ilustração visual do case de farinha de trigo'}},
  {slug:'pudim',number:'02',name:'Pudim',process:'Rotogravura',substrate:'Mix Paper',description:'Preparação técnica de embalagem de pudim, incluindo adaptação ao layout, separação e tratamento cromático, cores especiais e montagem com repetição para cilindros.',operations:['Adaptação ao layout técnico','Separação de cores','Conversão e tratamento cromático','Cores especiais Pantone','Montagem e repetição para cilindros','Trapping','Ajustes de registro','Tratamento de imagens','Ajustes de cobertura e intensidade de tinta','Conferência técnica e fechamento dos arquivos'],software:['Esko ArtPro+','Adobe Illustrator','Adobe Photoshop'],application:{src:'/images/portfolio/02-pudim/aplicação.png',width:1536,height:1024,alt:'Aplicação demonstrativa de uma embalagem de pudim'},technical:{src:'/images/portfolio/02-pudim/ilustracao-case.png',width:1651,height:781,alt:'Ilustração visual do case de pudim'}},
  {slug:'refresco-po',number:'03',name:'Refresco em Pó',substrate:'Filme metalizado',description:'Preparação técnica de embalagem de refresco em pó em substrato metalizado, com separação e tratamento de cores, montagem, ajustes de impressão e preparação de branco de fundo.',operations:['Separação de cores','Conversão e tratamento cromático','Cores especiais Pantone','Montagem e repetição','Trapping','Ajustes de registro','Curvas de compensação','Ajuste de ganho de ponto','Preparação do branco de fundo','Tratamento de imagens','Conferência técnica e fechamento dos arquivos'],software:['Esko ArtPro+','Adobe Illustrator','Adobe Photoshop'],application:{src:'/images/portfolio/03-refresco-po/aplicação.png',width:1199,height:1312,alt:'Aplicação demonstrativa de embalagens de refresco em pó'},technical:{src:'/images/portfolio/03-refresco-po/ilustracao-case.png',width:1671,height:941,alt:'Ilustração visual do case de refresco em pó'}},
  {slug:'sidra-sem-alcool',number:'04',name:'Sidra sem Álcool | Sabor Maçã',process:'Rotogravura',substrate:'Sleeve termoencolhível aplicado a garrafa PET',description:'Preparação técnica da arte para sleeve termoencolhível, com compensação de distorção e tratamento dos elementos gráficos para adequação à embalagem.',partnerNote:'A simulação de encolhimento e a visualização 3D são realizadas por parceiro especializado. A Solixpress prepara e ajusta tecnicamente a arte e integra os resultados do parceiro ao fluxo do projeto.',operations:['Adaptação ao layout técnico do sleeve','Compensação de distorção','Separação de cores','Conversão e tratamento cromático','Cores especiais Pantone','Trapping','Tratamento de imagens','Ajustes da área de cola','Prova digital'],software:['Esko ArtPro+','Adobe Illustrator','Adobe Photoshop'],application:{src:'/images/portfolio/04-sidra-sem-alcool/aplicação.png',width:1536,height:1024,alt:'Aplicação demonstrativa de sleeve para sidra sem álcool sabor maçã'},technical:{src:'/images/portfolio/04-sidra-sem-alcool/ilustracao-case.png',width:1670,height:942,alt:'Ilustração visual do case de sidra sem álcool'}},
  {slug:'rotulo-delan-relan',number:'05',name:'Rótulo Delan-Relan',process:'Flexografia banda estreita',substrate:'Material autoadesivo',description:'Preparação técnica de rótulo autoadesivo com tecnologia Delan-Relan, incluindo o verso e as informações destinadas à impressão na camada adesiva.',operations:['Preparação do verso Delan-Relan','Separação de cores','Conversão e tratamento cromático','Montagem e repetição','Trapping','Tratamento de imagens','Preparação das informações para impressão na camada adesiva','Conferência e fechamento dos arquivos'],software:['Esko ArtPro+','Adobe Illustrator','Adobe Photoshop'],application:{src:'/images/portfolio/05-rotulo-delan-relan/aplicação.png',width:1672,height:941,alt:'Aplicação demonstrativa de rótulo autoadesivo com tecnologia Delan-Relan'},technical:{src:'/images/portfolio/05-rotulo-delan-relan/ilustracao-case.png',width:1672,height:941,alt:'Ilustração visual do case de rótulo Delan-Relan'}},
  {slug:'agua-coco',number:'06',name:'Água de Coco',process:'Flexografia banda estreita',substrate:'BOPP perolizado',description:'Preparação técnica de rótulo autoadesivo para embalagem de água de coco em BOPP perolizado, com preparação de arte, tratamento cromático e montagem.',operations:['Adaptação ao layout técnico do rótulo','Separação de cores','Conversão e tratamento cromático','Cores especiais Pantone','Trapping','Ajustes de registro','Montagem e repetição','Tratamento de imagens','Conferência técnica','Fechamento dos arquivos'],software:['Esko ArtPro+','Adobe Illustrator','Adobe Photoshop'],application:{src:'/images/portfolio/06-agua-coco/aplicação.png',width:1671,height:941,alt:'Aplicação demonstrativa de rótulo adesivo para água de coco'},technical:{src:'/images/portfolio/06-agua-coco/ilustracao-case.png',width:1672,height:941,alt:'Ilustração visual do case de água de coco'}},
  {slug:'agua-mineral',number:'07',name:'Água Mineral',process:'Flexografia banda estreita',substrate:'PET metalizado',description:'Preparação técnica de rótulo adesivo para água mineral em PET metalizado, com atenção à separação e ao tratamento cromático sobre o substrato.',operations:['Adaptação ao layout técnico do rótulo','Separação de cores','Conversão e tratamento cromático','Trapping','Montagem e repetição','Tratamento de imagens','Conferência técnica','Fechamento dos arquivos'],software:['Esko ArtPro+','Adobe Illustrator','Adobe Photoshop'],application:{src:'/images/portfolio/07-agua-mineral/aplicacao.png',width:1671,height:941,alt:'Aplicação demonstrativa de rótulo adesivo para água mineral'},technical:{src:'/images/portfolio/07-agua-mineral/ilustracao-case.png',width:1671,height:941,alt:'Ilustração visual do case de água mineral'}}
];

function ProjectModal({project,onClose,returnTo}:{project:Project;onClose:()=>void;returnTo:HTMLElement|null}){
  const dialogRef=useRef<HTMLDivElement>(null);
  const closeRef=useRef<HTMLButtonElement>(null);
  const expandButtonRef=useRef<HTMLButtonElement>(null);
  const expandedCloseRef=useRef<HTMLButtonElement>(null);
  const wasExpanded=useRef(false);
  const [expanded,setExpanded]=useState(false);

  useEffect(()=>{
    const backdrop=document.querySelector('.portfolio-modal-backdrop');
    const background=Array.from(document.body.children).filter(element=>element!==backdrop&&element.tagName!=='SCRIPT');
    const previousOverflow=document.body.style.overflow;
    const previousState=background.map(element=>({element,inert:element.hasAttribute('inert'),ariaHidden:element.getAttribute('aria-hidden')}));
    background.forEach(element=>{element.setAttribute('inert','');element.setAttribute('aria-hidden','true')});
    document.body.style.overflow='hidden';
    requestAnimationFrame(()=>closeRef.current?.focus());
    return()=>{
      previousState.forEach(({element,inert,ariaHidden})=>{if(!inert)element.removeAttribute('inert');if(ariaHidden===null)element.removeAttribute('aria-hidden');else element.setAttribute('aria-hidden',ariaHidden)});
      document.body.style.overflow=previousOverflow;
      requestAnimationFrame(()=>returnTo?.focus());
    };
  },[returnTo]);

  useEffect(()=>{if(expanded){wasExpanded.current=true;requestAnimationFrame(()=>expandedCloseRef.current?.focus())}else if(wasExpanded.current){wasExpanded.current=false;requestAnimationFrame(()=>expandButtonRef.current?.focus())}},[expanded]);
  useEffect(()=>{
    const keydown=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){event.preventDefault();if(expanded)setExpanded(false);else onClose();return}
      if(event.key!=='Tab')return;
      const focusable=Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')??[]).filter(element=>!element.closest('[inert]'));
      if(!focusable.length)return;
      const first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
    };
    document.addEventListener('keydown',keydown);
    return()=>document.removeEventListener('keydown',keydown);
  },[expanded,onClose]);

  return createPortal(<div className="portfolio-modal-backdrop" onMouseDown={event=>{if(event.target===event.currentTarget)onClose()}}>
    <div ref={dialogRef} className="portfolio-modal-shell" role="dialog" aria-modal="true" aria-labelledby="portfolio-modal-title">
      <div className="portfolio-modal" inert={expanded?true:undefined}>
        <div className="portfolio-modal-bar"><span>PROJETO DEMONSTRATIVO · {project.number}</span><button ref={closeRef} onClick={onClose} aria-label="Fechar projeto"><X size={21}/><span>Fechar</span></button></div>
        <div className="portfolio-modal-content">
          <header className="portfolio-modal-intro"><span className="eyebrow">CASE TÉCNICO</span><h2 id="portfolio-modal-title">{project.name}</h2><p>{project.description}</p></header>
          <figure className="project-application"><Image src={project.application.src} alt={project.application.alt} width={project.application.width} height={project.application.height} loading="eager" sizes="(max-width: 760px) 92vw, 820px"/><figcaption>Aplicação demonstrativa</figcaption></figure>
          <div className="project-facts">{project.process&&<div><span>PROCESSO</span><strong>{project.process}</strong></div>}{project.substrate&&<div><span>SUBSTRATO</span><strong>{project.substrate}</strong></div>}</div>
          <section className="project-operations"><span className="eyebrow">OPERAÇÕES CONFIRMADAS</span><h3>Atuação da Solixpress neste projeto</h3><ul>{project.operations.map(operation=><li key={operation}>{operation}</li>)}</ul></section>
          {project.partnerNote&&<aside className="project-partner"><span>PARTICIPAÇÃO ESPECIALIZADA</span><p>{project.partnerNote}</p></aside>}
          <section className="project-technical"><div><span className="eyebrow">ILUSTRAÇÃO DO CASE</span><h3>Visão técnica do projeto</h3><p>A lista textual de operações confirmadas nesta página é a referência técnica do projeto.</p></div><button ref={expandButtonRef} onClick={()=>setExpanded(true)} aria-label={`Ampliar ilustração técnica de ${project.name}`}><Image src={project.technical.src} alt={project.technical.alt} width={project.technical.width} height={project.technical.height} loading="lazy" sizes="(max-width: 760px) 92vw, 980px"/><span><Maximize2 size={17}/> Ampliar ilustração</span></button></section>
          <section className="project-software"><span className="eyebrow">SOFTWARES INFORMADOS</span><ul>{project.software.map(item=><li key={item}>{item}</li>)}</ul></section>
          <div className="project-contact"><div><span className="eyebrow">SEU PROJETO PODE SER O PRÓXIMO</span><h3>Converse com a Solix.</h3></div><a className="button primary" href="/contato">Ir para Contato <ArrowUpRight size={18}/></a></div>
        </div>
      </div>
      {expanded&&<div className="project-expanded" role="group" aria-label={`Ilustração ampliada de ${project.name}`}><div className="project-expanded-bar"><strong>{project.name}</strong><button ref={expandedCloseRef} onClick={()=>setExpanded(false)} aria-label="Fechar ampliação"><X size={21}/> Fechar ampliação</button></div><div className="project-expanded-image"><Image src={project.technical.src} alt={project.technical.alt} width={project.technical.width} height={project.technical.height} sizes="96vw"/></div></div>}
    </div>
  </div>,document.body);
}

export function PortfolioHighlights(){
  const highlights=projects.filter(project=>['farinha-trigo','sidra-sem-alcool','rotulo-delan-relan'].includes(project.slug));
  return <div className="portfolio-highlights">{highlights.map(project=><a className="portfolio-highlight" href={`/portfolio/#${project.slug}`} key={project.slug}><div className="portfolio-highlight-image"><Image src={project.application.src} alt="" width={project.application.width} height={project.application.height} loading="lazy" sizes="(max-width: 760px) 88vw, 29vw"/></div><span>CASE {project.number}</span><h3>{project.name}</h3><span className="text-link">Explorar projeto <ArrowUpRight size={17}/></span></a>)}</div>;
}

function ClientGroup({duplicate=false,index=0}:{duplicate?:boolean;index?:number}){
  return <div className="clients-marquee-group" role={duplicate?undefined:'list'} aria-hidden={duplicate?'true':undefined}>{clients.map(client=><article className={`client-card client-${client.id}`} role={duplicate?undefined:'listitem'} key={`${index}-${client.id}`}><div className="client-logo-stage"><Image src={client.image.src} alt="" width={client.image.width} height={client.image.height} loading={duplicate?'lazy':'eager'} sizes="(max-width: 760px) 220px, 260px"/></div><div className="client-caption"><strong>{client.name}</strong><span>{client.segment}</span>{!duplicate&&<span className="sr-only"> — {client.legalName}</span>}</div></article>)}</div>;
}

function ClientsMarquee(){
  return <section className="clients-section" aria-labelledby="clients-title"><div className="clients-heading"><span className="clients-accent" aria-hidden="true"><i/><i/><i/><i/></span><h2 id="clients-title">Empresas atendidas</h2></div><div className="clients-marquee" tabIndex={0} aria-label="Empresas atendidas pela Solix"><div className="clients-marquee-track"><ClientGroup/>{[1,2,3,4,5].map(index=><ClientGroup duplicate index={index} key={index}/>)}</div></div></section>;
}

export function PortfolioPage(){
  const [selectedSlug,setSelectedSlug]=useState<string|null>(null);
  const returnFocus=useRef<HTMLElement|null>(null);
  const selected=projects.find(project=>project.slug===selectedSlug)??null;

  const openProject=(project:Project,trigger?:HTMLElement|null)=>{
    returnFocus.current=trigger??document.getElementById(project.slug)?.querySelector('button')??null;
    history.replaceState(null,'',`${location.pathname}${location.search}#${project.slug}`);
    setSelectedSlug(project.slug);
  };
  const closeProject=()=>{history.replaceState(null,'',`${location.pathname}${location.search}`);setSelectedSlug(null)};

  useEffect(()=>{
    const openFromHash=()=>{const slug=decodeURIComponent(location.hash.slice(1));const project=projects.find(item=>item.slug===slug);if(project)openProject(project)};
    openFromHash();
    window.addEventListener('hashchange',openFromHash);
    return()=>window.removeEventListener('hashchange',openFromHash);
  },[]);

  const heroProjects=projects.filter(project=>['farinha-trigo','sidra-sem-alcool','agua-mineral'].includes(project.slug));
  return <><section className="page-heading portfolio-heading"><div className="page-heading-copy"><span className="eyebrow">PORTFÓLIO</span><h1>Precisão técnica<br/><span>que ganha forma.</span></h1><p>Sete projetos demonstrativos de preparação técnica para embalagens e rótulos.</p></div><div className="portfolio-hero-collage" aria-hidden="true"><svg className="portfolio-connection" viewBox="0 0 560 350" focusable="false"><path className="portfolio-connection-base" d="M18 286c0-94 68-132 148-132 81 0 68-126 167-126 122 0 109 48 209 48v200c-93 45-202 48-294 49"/><path className="portfolio-connection-accent portfolio-connection-turquoise" d="M18 286c0-64 31-104 78-122M248 335c-72 3-142-9-194-34"/><path className="portfolio-connection-accent portfolio-connection-pink" d="M282 43c77-30 189-15 260 43"/><path className="portfolio-connection-accent portfolio-connection-orange" d="M542 86v200c-26 13-52 22-79 29"/><circle cx="18" cy="286" r="10"/><circle cx="333" cy="38" r="10"/><circle cx="542" cy="286" r="10"/></svg>{heroProjects.map(project=><figure className="portfolio-hero-card" key={project.slug}><Image src={project.application.src} alt="" width={project.application.width} height={project.application.height} sizes="250px"/></figure>)}</div></section><section className="section portfolio-gallery-section"><div className="portfolio-gallery-intro"><span className="eyebrow">CASES TÉCNICOS</span><p>Aplicações demonstrativas que apresentam diferentes processos, substratos e frentes de atuação da Solixpress.</p></div><div className="portfolio-gallery">{projects.map(project=><article className="portfolio-card" id={project.slug} key={project.slug}><div className="portfolio-card-image"><Image src={project.application.src} alt={project.application.alt} width={project.application.width} height={project.application.height} loading="lazy" sizes="(max-width: 760px) 88vw, 44vw"/></div><div className="portfolio-card-content"><span className="portfolio-number">CASE {project.number}</span><h2>{project.name}</h2><p>{project.process??project.substrate}</p><button className="text-link" onClick={event=>openProject(project,event.currentTarget)}>Explorar projeto <ArrowUpRight size={18}/></button></div></article>)}</div></section><ClientsMarquee/>{selected&&<ProjectModal project={selected} onClose={closeProject} returnTo={returnFocus.current}/>}</>;
}
