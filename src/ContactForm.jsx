import React, {useEffect, useRef, useState} from 'react';
import Icon from './StudioIcon';

export const CONTACT_EMAIL='aniket.kaswebtech@gmail.com';
export const CONTACT_ENDPOINT=`https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export default function ContactForm() {
 const [status,setStatus]=useState('idle');
 const [error,setError]=useState('');
 const formRef=useRef(null),requestRef=useRef(null),busyRef=useRef(false),successRef=useRef(null);
 useEffect(()=>()=>requestRef.current?.abort(),[]);
 useEffect(()=>{if(status==='success')successRef.current?.focus({preventScroll:true});},[status]);
 async function submit(event) {
  event.preventDefault();
  if(busyRef.current)return;
  const form=event.currentTarget;
  if(!form.reportValidity())return;
  const values=new FormData(form);
  if(String(values.get('_honey')||'').trim())return;
  busyRef.current=true;
  setStatus('sending');setError('');
  const controller=new AbortController();requestRef.current=controller;
  const timeout=setTimeout(()=>controller.abort(),25000);
  try {
   const response=await fetch(CONTACT_ENDPOINT,{
    method:'POST',
    referrerPolicy:'strict-origin-when-cross-origin',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    signal:controller.signal,
    body:JSON.stringify({
     name:String(values.get('name')).trim(),
     email:String(values.get('email')).trim(),
     service:values.get('service'),
     timeline:values.get('timeline'),
     website:String(values.get('website')||'').trim()||'New project',
     message:String(values.get('details')).trim(),
     _replyto:String(values.get('email')).trim(),
     _subject:'New project enquiry | Deeksha portfolio',
     _template:'table',
     _url:`${window.location.origin}/contact`,
     _honey:'',
    }),
   });
   const data=await response.json();
   if(!response.ok||(data.success!==true&&data.success!=='true'))throw new Error(/needs activation/i.test(data.message||'')?'ACTIVATION_PENDING':'SUBMISSION_REJECTED');
   setStatus('success');
  } catch(problem) {
   setStatus('error');
   setError(problem.message==='ACTIVATION_PENDING'?'Email delivery is being set up. Please email us directly for now. Your entered details are still here.':problem.name==='AbortError'?'The request took longer than expected. Please try again, or email us directly.':'Your enquiry could not be submitted. Your details are still here—please try again, or email us directly.');
  } finally {
   clearTimeout(timeout);requestRef.current=null;busyRef.current=false;
  }
 }
 return <form ref={formRef} className="brief-form email-enquiry-form" onSubmit={submit} aria-busy={status==='sending'}>
  <h3>A few details go a long way.</h3>
  {status==='success'?<div ref={successRef} className="contact-success" role="status" tabIndex="-1"><span className="contact-success-icon"><Icon name="check" size={30}/></span><h4>Thank you for getting in touch.</h4><p>Your enquiry has been submitted. We’ll use the email address you provided to get back to you.</p><button className="button secondary" type="button" onClick={()=>{formRef.current?.reset();setStatus('idle');}}>Send another enquiry</button></div>:<>
   <label>Your name<input name="name" autoComplete="name" placeholder="What should I call you?" required maxLength="100" disabled={status==='sending'}/></label>
   <label>Your email<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength="254" disabled={status==='sending'}/></label>
   <div className="form-row"><label>I need help with<select name="service" disabled={status==='sending'}><option>Shopify development</option><option>Store redesign</option><option>Theme customization</option><option>App or automation</option><option>Website design & development</option></select></label><label>Timeline<select name="timeline" disabled={status==='sending'}><option>Let’s discuss</option><option>Within a month</option><option>1–3 months</option><option>Flexible</option></select></label></div>
   <label>Existing website (optional)<input name="website" type="url" placeholder="https://your-store.com" maxLength="500" disabled={status==='sending'}/></label>
   <label>What do you have in mind?<textarea name="details" rows="5" minLength="15" maxLength="5000" required placeholder="Your goals, the features you need, and anything else I should know…" disabled={status==='sending'}/></label>
   <div className="contact-honeypot" aria-hidden="true"><label>Leave this field empty<input name="_honey" autoComplete="off" tabIndex="-1"/></label></div>
   {status==='error'&&<div className="contact-error" role="alert"><strong>Let’s try that again.</strong><p>{error}</p><a href={`mailto:${CONTACT_EMAIL}`}>Email {CONTACT_EMAIL}</a></div>}
   <button type="submit" className="button" disabled={status==='sending'}>{status==='sending'?<><span className="contact-spinner" aria-hidden="true"/>Sending enquiry…</>:'Send project enquiry'}</button>
   <p className="contact-privacy">Your details will be used to respond to your enquiry.</p>
  </>}
 </form>;
}
