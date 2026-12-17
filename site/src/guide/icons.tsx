function icon(path:string){
 return function Icon({size=24,color='currentColor'}:{size?:number,color?:string}){
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeLinejoin="round" strokeLinecap="round"><path d={path}/></svg>
 }
}
export const BookOpen=icon('M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20')
export const CheckCircle2=icon('M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M7 12L11 16L17 9')
export const Download=icon('M12 3V16M6 10L12 16L18 10M3 16V21H21V16')
export const UserRound=icon('M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7M4 21Q4 14 12 14Q20 14 20 21')
export const Phone=icon('M4 3H8L10 8L7 10Q9 15 14 17L16 14L21 16V20Q21 22 17 21Q4 17 3 6Q3 3 4 3Z')
export const ShieldCheck=icon('M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9')
export const MapPin=icon('M12 22Q4 14 4 10A8 8 0 0 1 20 10Q20 14 12 22ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10')
export const X=icon('M5 5L19 19M5 19L19 5')
export const Globe2=icon('M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M2 12H22M12 2Q3 12 12 22Q21 12 12 2')
export const FileText=icon('M5 2H14L19 7V22H5ZM14 2V7H19M9 12H15M9 16H15')
