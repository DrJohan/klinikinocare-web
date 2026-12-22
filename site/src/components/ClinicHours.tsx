import { clinic } from '../clinic';

function formatTime(time: string) {
  const [hour, minutes] = time.split(':');
  const hourNumber = Number(hour);
  return `${hourNumber % 12 || 12}:${minutes} ${hourNumber < 12 ? 'AM' : 'PM'}`;
}

const [weekdayHours, saturdayHours] = clinic.regularHours.map(
  ({ opens, closes }) => `${formatTime(opens)} – ${formatTime(closes)}`,
);

const openingHours = {
  en: {
    title: 'Opening hours',
    rows: [
      ['Monday–Friday', weekdayHours],
      ['Saturday', saturdayHours],
      ['Sunday', 'Closed'],
      ['Public Holiday', 'By Appointment Only'],
    ],
  },
  ms: {
    title: 'Waktu operasi',
    rows: [
      ['Isnin–Jumaat', weekdayHours],
      ['Sabtu', saturdayHours],
      ['Ahad', 'Tutup'],
      ['Cuti umum', 'Dengan janji temu sahaja'],
    ],
  },
} as const;

export default function ClinicHours({ locale }: { locale: keyof typeof openingHours }) {
  const { title, rows } = openingHours[locale];

  return (
    <div className="mt-5 border-t border-white/20 pt-4">
      <h3 className="text-xs font-bold uppercase tracking-widest text-[#DCEAF7]">{title}</h3>
      <dl className="mt-3 space-y-2 text-sm leading-5">
        {rows.map(([day, hours]) => (
          <div key={day} className="flex flex-wrap justify-between gap-x-4 gap-y-1">
            <dt className="font-semibold">{day}</dt>
            <dd className="text-white/90">{hours}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
