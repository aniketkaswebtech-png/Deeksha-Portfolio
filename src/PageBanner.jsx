import React from 'react';
import Icon from './StudioIcon';
import { AboutWorkArt, ReviewBannerArt } from './RefinedBannerArt';

const config={
 about:{eyebrow:'DESIGNER. DEVELOPER. DETAIL PERSON.',icon:'palette',chips:['Shopify & Shopify Plus','10+ years of experience'],note:'Based in Ambala. Working worldwide.'},
 services:{eyebrow:'DESIGN, DEVELOPMENT & EVERYTHING BETWEEN',icon:'layers',chips:['Storefront design','Web development','Connected workflows'],note:'The right expertise for your next chapter.'},
 portfolio:{eyebrow:'THE WORK, IN FULL COLOUR',icon:'web',chips:['Shopify','Websites','Automation'],note:'Different brands. A considered approach.'},
 apps:{eyebrow:'CONNECTED TOOLS. CALMER WORKDAYS.',icon:'flow',chips:['Shopify apps','Airtable workflows','Integrations'],note:'Store events, customer data and useful connections.'},
 reviews:{eyebrow:'REAL FEEDBACK. REAL COLLABORATIONS.',icon:'badge',chips:['Top Rated Plus','4.9 profile rating','96% Job Success'],note:'From Deeksha’s supplied Upwork profile.'},
 contact:{eyebrow:'YOUR IDEA DESERVES A GOOD BEGINNING',icon:'spark',chips:['Shopify projects','Website design','Automation'],note:'A thoughtful conversation is a good place to start.'},
};
function StoreCard({image,label,className=''}){return <div className={`page-banner-store ${className}`}><div className="page-banner-browser"><i/><i/><i/><span>{label}</span><Icon name="web" size={12}/></div><img src={image} alt={`${label} portfolio preview`} width="650" height="470" fetchPriority="high"/></div>;}
function BannerArt({kind}) {
 if(kind==='about')return <AboutWorkArt/>;
 if(kind==='contact')return <><div className="page-banner-portrait-shape"/><svg className="page-banner-rings" viewBox="0 0 500 430" fill="none" aria-hidden="true"><ellipse cx="255" cy="225" rx="200" ry="168" transform="rotate(-20 255 225)"/><ellipse cx="255" cy="225" rx="220" ry="187" transform="rotate(15 255 225)" strokeDasharray="3 11"/></svg><img className="page-banner-person" src="/profile/deeksha-portrait.webp" alt="Deeksha V., Shopify designer and developer" width="1000" height="1000" fetchPriority="high"/><div className="page-person-label"><span>{kind==='about'?'THE PERSON BEHIND THE WORK':'LET’S TALK ABOUT YOUR IDEA'}</span><strong>Deeksha V<span>.</span></strong></div><div className="page-art-stamp"><Icon name={kind==='about'?'badge':'code'} size={25}/><span>{kind==='about'?'Top Rated Plus':'Thoughtful design'}<small>{kind==='about'?'On Upwork':'Purposeful development'}</small></span></div></>;
 if(kind==='apps')return <><div className="app-banner-grid"/><StoreCard image="/projects/deeksha-30.webp" label="Airtable to Shopify · Portfolio example" className="app-banner-work"/><div className="app-banner-tile tile-airtable"><Icon name="layers" size={32}/><span>Airtable</span></div><div className="app-banner-tile tile-shopify"><Icon name="store" size={32}/><span>Shopify</span></div><div className="app-banner-connection"><i/><i/><i/><i/><i/></div><span className="app-banner-caption"><Icon name="flow" size={18}/>A more connected way to work.</span></>;
 if(kind==='reviews')return <ReviewBannerArt/>;
 return <><div className="page-store-halo"/><StoreCard image={kind==='services'?'/projects/deeksha-0.webp':'/projects/deeksha-4.webp'} label={kind==='services'?'Patioza · Shopify storefront':'54 Thrones · Shopify storefront'} className="page-store-front"/><StoreCard image={kind==='services'?'/profile/shopify-figma.webp':'/projects/deeksha-1.webp'} label={kind==='services'?'Figma to Shopify · Upwork portfolio':'Nordestic · Shopify storefront'} className="page-store-back"/><div className="page-store-label"><Icon name={kind==='services'?'code':'palette'} size={24}/><span>{kind==='services'?'From design to development':'A closer look at the work'}<small>{kind==='services'?'Every detail, connected.':'Storefronts with individual identities.'}</small></span></div></>;
}
export default function PageBanner({label,title,accent,copy,variant}) {
 const kind=variant||window.location.pathname.split('/')[1];
 const data=config[kind]||config.about;
 return <section className={`page-banner page-banner-${kind}`} aria-label={`${label} banner`}><div className="page-banner-inner wrap"><div className="page-banner-top"><span><Icon name={data.icon} size={17}/>{data.eyebrow}</span><span className="page-banner-page-label">{label}</span></div><div className="page-banner-layout"><div className="page-banner-copy"><div className="kicker"><span/>{label}</div><h1>{title}<br/><em>{accent}</em></h1><p>{copy}</p><div className="page-banner-chips">{data.chips.map(chip=><span key={chip}>{chip}</span>)}</div></div><div className={`page-banner-art page-banner-art-${kind}`}><BannerArt kind={kind}/></div></div><div className="page-banner-bottom"><Icon name={data.icon} size={16}/><span>{data.note}</span><span>DEEKSHA / DESIGN & DEVELOPMENT</span></div></div></section>;
}
