import {createRoot} from 'react-dom/client'
import logo from '../../assets/logo-default-transparent.png'
import './guide.css'
import {useEffect,useRef,useState,type FormEvent} from 'react'
import {BookOpen,CheckCircle2,Download,UserRound,Phone,ShieldCheck,MapPin,X,Globe2,FileText} from './icons'
import {mobile,posterId,sourceId} from './common'
const api:string='https://inocare-panduan-lutut.y4577dfzjp.chatgpt.site'
const headers={'content-type':'text/plain;charset=UTF-8'}
export default function Home(){
 const [en,language]=useState(false)
 const [ticket,setTicket]=useState(''),[busy,pending]=useState(false),[error,fail]=useState(''),[url,file]=useState('')
 const dialog=useRef<HTMLDialogElement>(null)
 const t=(ms:string,eng:string)=>en?eng:ms
 useEffect(()=>{document.documentElement.lang=en?'en':'ms'},[en])
 useEffect(()=>{
  
  language(new URLSearchParams(location.search).get('lang')==='en')
 },[])
 useEffect(()=>()=>{if(url)URL.revokeObjectURL(url)},[url])
 function clear(){setTicket('');fail('');file('')}
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy)return
  const form=new FormData(e.currentTarget),name=String(form.get('name')).trim(),phone=String(form.get('phone'))
  if(!/^\p{L}[\p{L}\p{M} .’'\-/]{0,79}$/u.test(name))return fail(t('Sila masukkan nama yang sah.','Please enter a valid name.'))
  if(!mobile(phone))return fail(t('Semak nombor telefon bimbit Malaysia anda.','Please check your Malaysian mobile number.'))
  const p=new URLSearchParams(location.search)
  pending(true);fail('')
  try{
   const res=await fetch(api+'/api/request',{method:'POST',credentials:'omit',referrerPolicy:'strict-origin',headers,body:JSON.stringify({name,phone,website:form.get('website'),accept:form.has('accept'),consent:form.has('consent'),source:sourceId(p.get('utm_source')||'direct'),poster:posterId(p.get('utm_content')||'lutut-01'),en})})
   if(!res.ok)throw Error()
   const data=await res.json() as {ticket:string};if(!data.ticket)throw Error()
   setTicket(data.ticket);window.scrollTo({top:0})
  }catch{fail(t('Permintaan belum dapat disahkan. Sila cuba lagi.','We could not confirm your request. Please try again.'))}
  finally{pending(false)}
 }
 async function download(){
  pending(true);fail('')
  try{
   let link=url
   if(!link){
    const res=await fetch(api+'/api/guide',{method:'POST',credentials:'omit',referrerPolicy:'strict-origin',headers,body:JSON.stringify({ticket})})
    if(!res.ok||!res.headers.get('content-type')?.includes('application/pdf'))throw Error()
    link=URL.createObjectURL(await res.blob());file(link)
   }
   const a=document.createElement('a');a.href=link;a.download='Panduan-Penjagaan-Lutut.pdf';document.body.appendChild(a);a.click();a.remove()
  }catch{fail(t('Cuba lagi. Jika sudah melebihi sejam, isi semula borang.','Try again. After an hour, submit the form again.'))}finally{pending(false)}
 }
 return <>
 <header><div className="bar">
 <a href={en?'https://klinikinocare.my/en/':'https://klinikinocare.my/ms/'}><img src={logo} className="logo" alt="Klinik Inocare"/></a>
 <nav><Globe2 size={17}/><button className={en?'':'on'} aria-pressed={!en} onClick={()=>language(false)}>BM</button><span>/</span><button aria-pressed={en} className={en?'on':''} onClick={()=>language(true)}>EN</button>
</nav>
 </div></header>

 <main className="hero">
 <div className="picture"><img alt="Panduan Penjagaan Lutut" src="/panduan-lutut/guide.webp"/></div>
 <section className="panel">
 {ticket?<div className="done" role="status">
 <CheckCircle2 size={47} color="#257252"/><h1>{t('Panduan anda sudah tersedia.','Your guide is ready.')}</h1>
 <p>{t('Simpan PDF ini untuk dibaca kemudian. Pautan ini sah selama satu jam.','Save the Malay PDF to read later. This link is valid for one hour.')}</p>
 <button className="primary" onClick={download} disabled={busy}><Download/>{busy?'…':t('Muat turun PDF','Download PDF')}</button>
 {url&&<a className="open" href={url} target="_blank" rel="noopener"><FileText/>{t('Buka PDF dalam pelayar','View PDF in browser')}</a>}
 <button className="link" onClick={clear}>{t('Kembali ke borang','Return to form')}</button>
 </div>:<>
 <div className="eyebrow"><BookOpen size={19}/>{t('E-buku percuma','Free e-book')}</div>
 <h1>{t('Panduan Penjagaan Lutut','A guide to knee care')}</h1>
 <p className="lede">{t('Pilih daripada 14 senaman bergambar di rumah, kenali tanda amaran dan catat tahap sakit dalam diari lutut 7 hari.','Explore 14 illustrated home exercises, learn when to seek care and track knee pain with a 7-day diary.')}</p>
 <div className="meta"><FileText size={17}/>PDF <b/> {t('9 halaman','9 pages')} <b/> Bahasa Melayu</div>
 <form method="post" onSubmit={submit}>
 <input aria-hidden="true" className="trap" name="website" tabIndex={-1} autoComplete="off" type="text"/>
 <label htmlFor="name">{t('Nama','Name')}</label>
 <div className="field"><UserRound/><input autoComplete="name" id="name" name="name" required maxLength={80} placeholder={t('Masukkan nama anda','Enter your name')}/></div>
 <label htmlFor="phone">{t('Nombor telefon bimbit','Mobile number')}</label>
 <div className="field"><Phone/><strong>+60</strong><input autoComplete="tel-national" id="phone" name="phone" type="tel" maxLength={24} required placeholder="12 345 6789"/></div>
 <div className="choice"><input id="accept" name="accept" type="checkbox" required/><span><label htmlFor="accept">{t('Saya bersetuju Klinik Inocare menggunakan nama dan nombor telefon saya untuk mengurus permintaan ini.','I agree to Klinik Inocare using my name and mobile number to process this request.')}</label> <button className="link" type="button" onClick={()=>dialog.current?.showModal()}>{t('Notis privasi','Privacy notice')}</button></span></div>
 <label className="choice"><input name="consent" type="checkbox"/><span>{t('Saya ingin dihubungi sekali oleh Klinik Inocare melalui WhatsApp tentang panduan ini.','I would like Klinik Inocare to contact me once about this guide via WhatsApp.')} <em>{t('(Pilihan)','(Optional)')}</em></span></label>
 <button disabled={busy} className="primary"><Download/>{busy?t('Sebentar…','Please wait…'):t('Dapatkan e-buku percuma','Get my free e-book')}</button>
 <div className="disclosure"><ShieldCheck/><span>{t('Muat turun terus selepas menghantar borang. Tiada tempahan diperlukan.','Download immediately after submitting. No appointment is required.')}</span></div>
 </form></>}
 {error&&<p role="alert">{error} {api&&<a className="link" href={api+'/?'+new URLSearchParams({lang:en?'en':'ms',utm_source:sourceId(new URLSearchParams(location.search).get('utm_source')||'website'),utm_content:posterId(new URLSearchParams(location.search).get('utm_content')||'lutut-01')})}>{t('Buka borang alternatif','Open the alternative form')}</a>}</p>}
 </section>
 </main>
 <footer><div><span><MapPin/>Jalan Pahang, Kuala Lumpur</span><span>{t('Klinik Inocare · 017-897 4751','Klinik Inocare · 017-897 4751')}</span></div></footer>
 <dialog ref={dialog}><button className="x" aria-label={t('Tutup','Close')} onClick={()=>dialog.current?.close()}><X/></button>
 <h2>{t('Notis Privasi','Privacy Notice')}</h2>
 <p>{t('Panduan ini untuk pendidikan umum. Jangan masukkan maklumat kesihatan dalam borang.','This guide is for general education. Please do not enter health information in this form.')}</p>
 <p>{t('Klinik Inocare menggunakan nama dan nombor telefon yang anda berikan untuk merekod permintaan dan mengenal pasti permintaan berulang. Kedua-duanya diperlukan untuk mengakses PDF melalui borang ini.','Klinik Inocare uses the name and mobile number you provide to record requests and recognise repeat requests. Both fields are required to access the PDF through this form.')}</p>
 <p>{t('Kami merekod kod poster, saluran, masa permintaan, permintaan fail PDF dan pilihan WhatsApp. Hanya pemilik akaun klinik boleh mengakses rekod melalui CRM. ChatGPT Sites dan Cloudflare memproses dan menyimpan data, termasuk kemungkinan di luar Malaysia. Klinik memadam rekod secara manual apabila tidak lagi diperlukan.','We record the poster code, channel, request time, PDF requests and WhatsApp choice. Only the clinic account owner can access these records in the CRM. ChatGPT Sites and Cloudflare process and store the data, potentially outside Malaysia. The clinic deletes records manually when they are no longer needed.')}</p>
 <p>{t('Pilihan WhatsApp tidak menjejaskan akses anda. Jika anda memilih WhatsApp, pihak klinik boleh menghubungi anda sekali melalui perkhidmatan tersebut tentang panduan ini. Untuk meminta akses, pembetulan, pemadaman atau menarik balik kebenaran, hubungi Klinik Inocare di 017-897 4751.','The WhatsApp choice does not affect access. If you opt in, the clinic may use WhatsApp to contact you once about this guide. For access, correction, deletion or withdrawal, contact Klinik Inocare on 017-897 4751.')}</p>
 <button className="link" onClick={()=>language(!en)}>{en?'Bahasa Melayu':'English'}</button></dialog>
 </>
}

createRoot(document.getElementById('root')!).render(<Home/>)
