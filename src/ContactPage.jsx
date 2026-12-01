import React from 'react';
import ContactForm, {CONTACT_EMAIL} from './ContactForm';
import {ContactPortrait} from './PageVisuals';

export default function ContactPage({IntroComponent, HireComponent}) {
 const Intro=IntroComponent, Hire=HireComponent;
 return <><Intro label="Start a conversation" title="You have an idea." accent="Let’s give it a home." copy="Tell me about your goals, your store, and the details that matter. Send your project enquiry using the form below."/><section className="section contact-grid"><div><div className="kicker"><span/>A thoughtful next step</div><h2>Let’s build<br/><em>something good.</em></h2><p>Whether you need a new Shopify store, a redesign, custom sections or a connected workflow, start with a conversation.</p><ContactPortrait/><div className="contact-email-card"><span className="service-icon"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg></span><div><strong>Project enquiries</strong><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div></div><p className="contact-alternative">Prefer Upwork? You can also discuss your project through my profile.</p><Hire>Open my Upwork profile</Hire></div><ContactForm/></section></>;
}
