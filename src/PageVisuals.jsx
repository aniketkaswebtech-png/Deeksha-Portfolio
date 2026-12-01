import React from 'react';
import Icon from './StudioIcon';
import projects from './projects.json';

const UPWORK='https://www.upwork.com/freelancers/bestshopifydesigner2026upwork';
const getProject=id=>projects.find(p=>p.id===id);
const stories={
 about:{label:'Inside the work',title:'From a thoughtful idea',accent:'to something tangible.',copy:'A few glimpses of the design, development and finishing touches behind my portfolio.',items:[{image:'/profile/shopify-figma.webp',title:'Design into development',text:'A Shopify storefront created from a Figma design, featured on my Upwork profile.',url:UPWORK,label:'FIGMA & SHOPIFY'},{project:'deeksha-4',title:'A brand-led storefront',text:'A closer look at the 54 Thrones storefront included in my portfolio.',label:'COMMERCE DESIGN'},{image:'/profile/optimization-seo.webp',title:'The finishing touches',text:'Website optimization and SEO work featured in my Upwork portfolio.',url:UPWORK,label:'OPTIMIZATION & SEO'}]},
 services:{label:'A visual introduction',title:'Different goals.',accent:'Connected expertise.',copy:'Storefronts, brand websites and useful workflows. Explore the work behind the services.',items:[{project:'deeksha-0',title:'Commerce that feels considered',text:'Shopify storefront design and development, shaped around products and people.',label:'SHOPIFY & E-COMMERCE'},{project:'deeksha-16',title:'Websites with a clear identity',text:'Visual structure, engaging content and a responsive experience across screens.',label:'WEBSITE DESIGN'},{project:'deeksha-30',title:'Tools that work together',text:'An Airtable-to-Shopify automation example from the supplied portfolio.',label:'CONNECTED WORKFLOWS'}]},
};

export function VisualStories({kind='about'}) {
 const story=stories[kind];
 return <section className={`section visual-stories visual-stories-${kind}`}><div className="section-heading"><div><div className="kicker"><span/>{story.label}</div><h2>{story.title}<br/><em>{story.accent}</em></h2></div><div className="section-aside"><p>{story.copy}</p></div></div><div className="visual-story-grid">{story.items.map((item,index)=>{const project=item.project?getProject(item.project):null;return <article className={`visual-story story-tone-${index}`} key={item.title}><a className="visual-story-image" href={project?.url||item.url||'/portfolio'} target={project?.url||item.url?'_blank':undefined} rel="noopener noreferrer" aria-label={`Explore ${item.title}`}><div className="story-browser"><i/><i/><i/><span>{project?.url?new URL(project.url).hostname:'UPWORK PORTFOLIO'}</span><Icon name={index===2?'flow':'web'} size={14}/></div><img src={project?.image||item.image} alt={project?`${project.title} project screenshot`:item.title} width="700" height="500" loading="lazy"/><span className="story-view"><Icon name="plus" size={16}/>Explore work</span></a><div className="visual-story-copy"><span>{item.label}</span><h3>{item.title}</h3><p>{item.text}</p></div></article>;})}</div></section>;
}

export function AutomationEvidence() {
 return <section className="section automation-evidence"><div><div className="kicker"><span/>From the project collection</div><h2>A connected store.<br/><em>A clearer workflow.</em></h2><p>This Airtable-to-Shopify automation example is included in my project portfolio. It shows the kind of connected workflow we can discuss for your store.</p><div className="automation-tool-tags"><span><Icon name="layers"/>Airtable</span><span className="automation-tool-line"/><span><Icon name="store"/>Shopify</span></div><a className="text-link" href="/contact">Discuss your workflow <span className="link-line"/></a></div><figure className="automation-evidence-image"><div className="story-browser"><i/><i/><i/><span>AIRTABLE TO SHOPIFY</span><Icon name="flow" size={15}/></div><img src="/projects/deeksha-30.webp" alt="Airtable to Shopify automation project from Deeksha’s supplied portfolio" width="1000" height="650" loading="lazy"/><figcaption><span>Portfolio example</span><span>Workflow automation</span></figcaption></figure></section>;
}

export function ContactPortrait() {
 return <div className="contact-portrait-strip"><div className="contact-portrait-crop"><img src="/profile/deeksha-portrait.webp" alt="Deeksha V." width="1000" height="1000" loading="lazy"/></div><div><span>THE PERSON YOU’LL WORK WITH</span><strong>Deeksha V.</strong><p>Shopify design, development<br/>and thoughtful collaboration.</p><div className="contact-portrait-rating"><Icon name="badge" size={18}/>Top Rated Plus on Upwork</div></div></div>;
}

export function PortfolioCover() {
 return <div className="portfolio-cover wrap" aria-label="A selection of project previews">{['deeksha-4','deeksha-1','deeksha-9'].map(id=>{const project=getProject(id);return <figure key={id}><img src={project.image} alt={`${project.title} storefront preview`} width="800" height="520" loading="eager"/><figcaption><span>{project.title}</span><Icon name="store" size={17}/></figcaption></figure>;})}</div>;
}
