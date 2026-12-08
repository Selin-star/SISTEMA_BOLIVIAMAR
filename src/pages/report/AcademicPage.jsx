import { useEffect, useState, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { Icon } from '../../components/ui/Icon.jsx'
import { AcademicPreview, academicPreviews } from '../../components/layout/AcademicPreview.jsx'
import content from '../../data/academicContent.json'
import '../../styles/academic.css'

const chapters = [
 {key:'generalidades',roman:'I',title:'Generalidades y marco teórico',short:'I. Generalidades',icon:'book',start:1,end:12,description:'Presenta el problema, los objetivos, la metodología, los alcances y los fundamentos del proyecto.',diagrams:'Árbol de problemas y cronograma de Gantt.'},
 {key:'estructurado',roman:'II',title:'Análisis y diseño estructurado',short:'II. Estructurado',icon:'diagram-3',start:13,end:17,description:'Explica los requisitos funcionales y no funcionales, las reglas de negocio y el modelo de datos.',diagrams:'Diagrama de contexto, DFD niveles 0, 1 y 2, diccionario de datos y modelo entidad-relación.'},
 {key:'objetos',roman:'III',title:'Análisis y diseño orientado a objetos',short:'III. Orientado a objetos',icon:'boxes',start:18,end:23,description:'Describe los actores, el comportamiento, la estructura y la arquitectura del sistema.',diagrams:'Casos de uso, clases, actividades, secuencia, estados y arquitectura de software.'}
]
const team=['Orosco Cari Selin Amadeus','Velarde Nigañez Carlos Daniel','Rivera Calani Hanssel Franco','Pérez Condori Helen','Telleria Huanco Dorian Yesith','Rojas Lima Emmuel Jhoasim']
const asset=name=>`${import.meta.env.BASE_URL}documentacion/${name}`
const videos=[
 {type:'embed',url:'https://www.youtube-nocookie.com/embed/Dsc0x_g-FuM',watch:'https://youtu.be/Dsc0x_g-FuM',title:'Video 1 · BOLIVIAMAR',description:'Material audiovisual del proyecto.'},
 {type:'embed',url:'https://www.youtube-nocookie.com/embed/5wP5zhCjSPg',watch:'https://youtu.be/5wP5zhCjSPg',title:'Video 2 · BOLIVIAMAR',description:'Material audiovisual del proyecto.'},
 {type:'embed',url:'https://www.youtube-nocookie.com/embed/1sL9gwYIvhk',watch:'https://youtu.be/1sL9gwYIvhk',title:'Video 3 · BOLIVIAMAR',description:'Material audiovisual del proyecto.'}
]
export function AcademicPage({chapter}) {
 const data=chapters.find(c=>c.key===chapter)
 const sections=data?content.filter(s=>s.id>=data.start&&s.id<=data.end):[]
 const location=useLocation()
 const [zoom,setZoom]=useState(null)
 const [preview,setPreview]=useState(null)
 const hoverTimer=useRef(null)
 const pinned=useRef(false)
 const stopHover=()=>clearTimeout(hoverTimer.current)
 const closePreview=()=>{stopHover();pinned.current=false;setPreview(null)}
 const leavePreview=()=>{stopHover();if(!pinned.current)hoverTimer.current=setTimeout(closePreview,300)}
 useEffect(()=>()=>clearTimeout(hoverTimer.current),[])
 useEffect(()=>{closePreview()},[chapter,location.key])
 function guide(s,title=s.title,blocks=s.blocks){
   const chapterInfo=academicPreviews[`/proyecto/${chapter}`]
   const resources=(chapterInfo?.resources||[]).filter(r=>blocks.some(b=>b.type==='image'&&b.text===r[1])||(s.id===12&&r[1]==='pagina-9.png'&&title!== '12.2. Fundamentos del Marco Teórico')||(s.id===17&&r[1]==='pagina-18.png'&&!title.startsWith('17.2')))
   const first=blocks.find(b=>b.type==='text'||b.type==='bullet')?.text
   const description=first ? (first.match(/^.*?[.!?](?:\s|$)/)?.[0]||first).trim() : resources.length?'Consulta los diagramas y recursos de este apartado.':'Consulta el contenido y las especificaciones de este apartado del informe.'
   return {title,subtitle:'Documentación académica · BOLIVIAMAR',icon:chapterInfo?.icon||'book',description,resources,id:s.id}
 }
 function hover(entry){return {onPointerEnter:e=>{if(e.pointerType!=='mouse')return;stopHover();if(pinned.current)return;setPreview({...entry,anchor:e.currentTarget.getBoundingClientRect().toJSON()})},onPointerLeave:leavePreview}}
 function subGuide(s,b,i){let end=s.blocks.findIndex((x,j)=>j>i&&(x.type==='heading'||(b.type==='caption'&&x.type==='caption')));if(end<0)end=s.blocks.length;return guide(s,b.text,s.blocks.slice(i+1,end))}

 const [active,setActive]=useState(data?.start)
 useEffect(()=>{setZoom(null);setActive(data?.start);window.scrollTo(0,0)},[chapter,location.key])
 useEffect(()=>{if(!zoom)return;const close=e=>{if(e.key==='Escape')setZoom(null)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[zoom])
 function jump(id){setActive(id);document.getElementById(`academic-${id}`)?.scrollIntoView({behavior:'smooth',block:'start'})}
 return <div className="academic-wrap">
  {preview&&<AcademicPreview key={preview.title} entry={preview} onClose={closePreview} onHoverEnter={stopHover} onHoverLeave={leavePreview} onResourceChange={value=>{pinned.current=value;stopHover()}} onOpen={()=>jump(preview.id)}/>}
  <section className="academic-hero academic-banner">
   <div className="academic-eyebrow"><Icon name="mortarboard"/> PROYECTO ACADÉMICO · ANÁLISIS Y DISEÑO DE SISTEMAS</div>
   <h1>{data?`${data.roman}. ${data.title}`:'Videos del proyecto'}</h1>
   <p>Sistema web de tienda virtual y gestión de inventario para la empresa BOLIVIAMAR</p>
   <div className="academic-actions"><a className="academic-download" href={asset('informe-completo.pdf')} download><Icon name="download"/> Informe completo (PDF)</a>{data&&<a className="academic-download" href={asset(`${data.key}.pdf`)} download><Icon name="file-earmark-pdf"/> Descargar capítulo</a>}</div>
  </section>
  {chapter==='generalidades'&&<section className="academic-team"><h2><Icon name="people-fill"/> Integrantes del proyecto</h2><div className="academic-team-grid">{team.map((n,i)=><div key={n}><b>{String(i+1).padStart(2,'0')}</b>{n}</div>)}</div><p>Universidad Mayor de San Andrés · Carrera de Informática · Docente: Lic. Miguel Cotaña Mier</p></section>}
  {data?<div className="academic-grid"><aside className="academic-index"><h2>Índice del capítulo</h2>{sections.map(s=><button key={s.id} className={active===s.id?'active':''}  {...hover(guide(s))} onClick={()=>{stopHover();jump(s.id)}}>{s.title}</button>)}</aside><article className="academic-reader academic-document">{sections.map(s=><section id={`academic-${s.id}`} key={s.id} className="academic-section"><h2 tabIndex={0} {...hover(guide(s))} onClick={()=>{if(window.matchMedia('(hover: none)').matches)setPreview(guide(s))}}>{s.title}</h2>{s.blocks.map((b,i)=>b.type==='heading'?<h3 key={i} tabIndex={0} {...hover(subGuide(s,b,i))} onClick={()=>{if(window.matchMedia('(hover: none)').matches)setPreview(subGuide(s,b,i))}}>{b.text}</h3>:b.type==='caption'?<h4 key={i} tabIndex={0} {...hover(subGuide(s,b,i))}>{b.text}</h4>:b.type==='image'?<figure key={i}><button className="academic-figure" onClick={()=>setZoom(b)} aria-label={`Ampliar diagrama de la página ${b.page}`}><img src={asset(b.text)} alt={`Diagrama original de la página ${b.page}`} loading="lazy"/><span><Icon name="arrows-fullscreen"/> Ampliar diagrama</span></button></figure>:b.type==='table'?<div key={i} className="academic-table-scroll"><table><thead><tr>{b.text[0].map((c,j)=><th key={j}>{c}</th>)}</tr></thead><tbody>{b.text.slice(1).map((r,j)=><tr key={j}>{r.map((c,k)=><td key={k}>{c}</td>)}</tr>)}</tbody></table></div>:<p key={i} className={b.type==='bullet'?'academic-bullet':undefined}>{b.text}</p>)}</section>)}</article></div>:<section className="academic-video-grid">{videos.length?videos.map(v=><article key={v.url} className="academic-video-card">{v.type==='embed'?<iframe src={v.url} title={v.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/>:<video src={v.url} controls/>}<h2>{v.title}</h2><p>{v.description}</p><a className="academic-download" href={v.watch} target="_blank" rel="noopener noreferrer"><Icon name="youtube"/> Ver en YouTube</a></article>):<div className="academic-empty"><Icon name="camera-video"/><h2>Videos próximamente</h2><p>Los videos se publicarán aquí cuando estén disponibles.</p></div>}</section>}
  {zoom&&<div className="academic-zoom" role="dialog" aria-modal="true" aria-label="Diagrama ampliado" onClick={()=>setZoom(null)}><button autoFocus onClick={()=>setZoom(null)}><Icon name="x-lg"/> Cerrar</button><img src={asset(zoom.text)} alt={`Diagrama de la página ${zoom.page}`} onClick={e=>e.stopPropagation()}/></div>}
 </div>
}
