import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Icon } from '../ui/Icon.jsx'
import '../../styles/academic.css'

export const academicPreviews = {
 '/inicio': {title:'Inicio',subtitle:'Tienda virtual',icon:'house-door-fill',description:'Conoce BOLIVIAMAR, sus productos, categorías y accesos a la tienda.',resources:[]},
 '/catalogo': {title:'Catálogo',subtitle:'Productos disponibles',icon:'shop-window',description:'Explora juguetes y material de escritorio, busca productos y consulta precios y disponibilidad.',resources:[]},
 '/proyecto/generalidades': { title:'Generalidades y marco teórico', subtitle:'Capítulo I · Fundamentos', icon:'book', description:'Presenta los antecedentes, el problema, los objetivos, la metodología y la planificación del proyecto.', resources:[['Árbol de problemas','diagrama-5.png'],['Cronograma de Gantt','pagina-9.png']] },
 '/proyecto/estructurado': { title:'Análisis y diseño estructurado', subtitle:'Capítulo II · Procesos y datos', icon:'diagram-3', description:'Explica los requisitos funcionales y no funcionales, las reglas de negocio y el modelo de datos.', resources:[['Diagrama de contexto','diagrama-14.png'],['DFD nivel 0','diagrama-15.png'],['DFD nivel 1','diagrama-16.png'],['DFD nivel 2','diagrama-17.png'],['Diccionario de datos','pagina-18.png'],['Modelo entidad-relación','diagrama-19.png']] },
 '/proyecto/objetos': { title:'Análisis y diseño orientado a objetos', subtitle:'Capítulo III · Modelado UML', icon:'boxes', description:'Describe los actores, el comportamiento, la estructura y la arquitectura del sistema.', resources:[['Casos de uso','diagrama-21.png'],['Clases','diagrama-22.png'],['Actividades','diagrama-23.png'],['Secuencia','diagrama-24.png'],['Estados','diagrama-25.png'],['Arquitectura de software','diagrama-26.png']] },
 '/videos': { title:'Videos del proyecto', subtitle:'Presentación y demostración', icon:'camera-video', description:'Consulta los tres videos del proyecto BOLIVIAMAR con reproductores integrados de YouTube.', resources:[] }
}
export function AcademicPreview({path,onClose,entry,onOpen,onHoverEnter,onHoverLeave,onResourceChange}) {
 const dialog=useRef(null)
 const [resource,setResource]=useState(null)
 const [large,setLarge]=useState(false)
 const info=entry || academicPreviews[path]
 const closeRef=useRef(onClose)
 closeRef.current=onClose
 useEffect(()=>{if(resource||entry)return;const timer=setTimeout(()=>closeRef.current(),2000);return()=>clearTimeout(timer)},[resource,path,entry])
 useEffect(()=>{const d=dialog.current;if(d&&!d.open)d.show();return()=>{if(d?.open)d.close()}},[])
 useEffect(()=>{setResource(null);setLarge(false)},[path])
 function close(){onClose()}
 const anchored=Boolean(entry?.anchor&&!resource)
 const pos=entry?.anchor
 const style=anchored?{inset:"auto",margin:0,left:Math.max(12,Math.min(pos.left,window.innerWidth-Math.min(440,window.innerWidth-24)-12)),top:pos.bottom+4,width:"min(440px, calc(100% - 24px))",maxHeight:Math.max(100,window.innerHeight-pos.bottom-16),...(window.innerHeight-pos.bottom<260&&pos.top>260?{top:"auto",bottom:window.innerHeight-pos.top+4,maxHeight:pos.top-16}:{})}:undefined
 return createPortal(<>{!anchored&&<div className="academic-preview-backdrop" aria-hidden="true"/>}<dialog ref={dialog} style={style} onPointerEnter={onHoverEnter} onPointerLeave={onHoverLeave} className={`academic-intro-modal academic-hover-modal${resource?' academic-resource-modal':''}`} aria-labelledby="academic-preview-title" onCancel={e=>{e.preventDefault();if(resource){setResource(null);setLarge(false);onResourceChange?.(false)}else close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}>
  <div className="academic-intro-content">
   <button type="button" className="academic-intro-close" aria-label="Cerrar aviso" onClick={close}><Icon name="x-lg"/></button>
   <header className="academic-intro-header"><span className="academic-intro-icon"><Icon name={info.icon}/></span><div><h2 id="academic-preview-title">{resource?resource[0]:info.title}</h2><p>{info.subtitle}</p></div></header>
   <div className="academic-intro-line"/>
   {resource?<><div className="academic-preview-tools"><button type="button" onClick={()=>{setResource(null);setLarge(false);onResourceChange?.(false)}}><Icon name="arrow-left"/> Volver a los diagramas</button><button type="button" onClick={()=>setLarge(v=>!v)}><Icon name={large?'zoom-out':'zoom-in'}/> {large?'Reducir':'Ampliar'}</button></div><div className="academic-preview-image"><img className={large?'expanded':''} src={`${import.meta.env.BASE_URL}documentacion/${resource[1]}`} alt={resource[0]}/></div></>:<><p>{info.description}</p>{info.resources.length>0&&<><h3>Selecciona un diagrama o recurso para visualizarlo</h3><div className="academic-intro-tags">{info.resources.map(r=><button type="button" key={r[1]} onClick={()=>{setResource(r);setLarge(false);onResourceChange?.(true)}}><Icon name="image"/> {r[0]}</button>)}</div></>}</>}
   {onOpen?<button className="academic-intro-confirm" onClick={()=>{close();onOpen()}}>Ir al apartado <Icon name="arrow-right"/></button>:<Link className="academic-intro-confirm" to={path} onClick={close}>Abrir {path==='/videos'?'videos':path==='/inicio'?'inicio':path==='/catalogo'?'catálogo':'capítulo'} <Icon name="arrow-right"/></Link>}{!resource&&!entry&&<div className="academic-preview-countdown" aria-hidden="true"/>}
  </div>
 </dialog></>, document.body)
}
