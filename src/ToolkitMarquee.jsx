import React from 'react';
import {BrandGlyph} from './Banner';
import Icon from './StudioIcon';

// All twelve labels in the supplied reference, plus the existing Figma item.
export const toolkitItems=[
 {label:'Shopify Developer',brand:'Shopify'},
 {label:'Shopify Apps',icon:'layers'},
 {label:'Liquid',brand:'Liquid'},
 {label:'Theme Customization',icon:'palette'},
 {label:'Webflow',brand:'Webflow'},
 {label:'AI Automation',icon:'spark'},
 {label:'Mobile Apps',icon:'phone'},
 {label:'Automation',icon:'flow'},
 {label:'WordPress',brand:'WordPress'},
 {label:'Website Development',icon:'web'},
 {label:'UI/UX Design',icon:'palette'},
 {label:'Figma',brand:'Figma'},
 {label:'Digital Marketing',icon:'chart'},
];
export default function ToolkitMarquee(){
 return <section className="expertise-strip toolkit-strip wrap" aria-label="Services and design toolkit"><span className="toolkit-intro">THOUGHTFUL WORK.<br/><strong>THE RIGHT TOOLKIT.</strong></span><div className="toolkit-window"><div className="toolkit-track">{[false,true].map(duplicate=><div className="toolkit-group" key={String(duplicate)} aria-hidden={duplicate?true:undefined}>{toolkitItems.map(item=><div className="tool-word toolkit-item" key={item.label}>{item.brand?<BrandGlyph brand={item.brand}/>:<Icon name={item.icon} size={31}/>}<span>{item.label}</span></div>)}</div>)}</div></div></section>;
}
