export const sources=['direct','facebook','instagram','threads','whatsapp','qr','website'] as const
export function mobile(s:string){
 const v=s.trim().replace(/[()\s-]/g,'').replace(/^\+?60/,'0')
 const local=v.startsWith('1')?'0'+v:v
 return /^01(?:[15]\d{8}|[02346789]\d{7})$/.test(local)?'6'+local:''
}
export function posterId(s:string){return /^[a-z0-9_-]{1,36}$/i.test(s)?s.toLowerCase():'lutut-01'}
export function sourceId(s:string){return sources.find(v=>v===s.toLowerCase())||'direct'}
