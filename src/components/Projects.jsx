import React from 'react';
import { Arrow, External } from './UI.jsx';
export function ProjectArt({project}) {
 const k=project.visual;
 return <div className={'project-art art-'+k} aria-hidden="true">
  <div className="art-meta mono"><span>GG / {project.type==='work'?'CASE STUDY':'EARLY WORK'}</span><span>{project.number}</span></div>
  {k==='vw'?<div className="art-vw-content"><div className="art-window"><div className="window-top"><span>Planejamento</span><span>● ● ●</span></div><div className="window-body"><div className="fake-side"><b>01</b><i/><i/><i/><i/></div><div className="fake-main"><div className="mini-kpis"><i/><i/><i/></div><div className="mini-chart">{[31,55,43,71,59,89,73,94,82].map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div><div className="mini-table"><i/><i/><i/></div></div></div></div><span className="art-corner">DATA<br/>SYSTEMS</span></div>:null}
  {k==='allianz'?<div className="art-allianz-content"><div className="module-diagram"><div className="module top">APP / SHELL</div><div className="module-row"><div className="module">UI</div><div className="module">API</div><div className="module">STATE</div></div><div className="module bottom">BFF / SERVICES</div></div><span className="art-corner">MODULAR<br/>FRONT-END</span></div>:null}
  {k==='ia'?<div className="art-ia-content"><span className="ia-orb">✳</span><div><strong>IA<span>prendizes.</span></strong><p>1º lugar / Hackathon</p></div></div>:null}
  {k==='netflix'?<div className="art-word"><b>N</b><div>Netflix<br/><span>landing page</span></div></div>:null}
  {k==='indikey'?<div className="art-word"><b className="key-symbol">i.</b><div>indikey<span>early project / 02</span></div></div>:null}
  {k==='science'?<div className="science-art"><svg viewBox="0 0 180 150" fill="none"><circle cx="90" cy="75" r="12" fill="currentColor"/><ellipse cx="90" cy="75" rx="76" ry="27" stroke="currentColor" transform="rotate(30 90 75)"/><ellipse cx="90" cy="75" rx="76" ry="27" stroke="currentColor" transform="rotate(-30 90 75)"/><ellipse cx="90" cy="75" rx="76" ry="27" stroke="currentColor" transform="rotate(90 90 75)"/></svg><div>Science<br/>Tech.</div></div>:null}
  <div className="art-bottom mono">{project.type==='work'?'REPRESENTAÇÃO CONCEITUAL':'CAPA EDITORIAL · NÃO É PRINT'}<span>+</span></div>
 </div>;
}
export function ProjectRow({project,onOpen}) {
 return <article className="project-row reveal"><button className="art-button" onClick={()=>onOpen(project)} aria-label={'Ver detalhes: '+project.name}><ProjectArt project={project}/></button><div className="project-info"><span className="mono project-num">{project.number} / {project.type==='work'?'EXPERIÊNCIA':'PRIMEIROS PROJETOS'}</span><h3>{project.name}<span>.</span></h3><p className="project-subtitle">{project.subtitle}</p><p>{project.description}</p><div className="tag-line">{project.stack.map(x=><span key={x}>{x}</span>)}</div><div className="project-actions"><button className="text-link" onClick={()=>onOpen(project)}>Sobre o projeto <Arrow diagonal/></button>{project.url&&<External className="text-link" href={project.url}>Visitar site <Arrow diagonal/></External>}</div></div></article>;
}
