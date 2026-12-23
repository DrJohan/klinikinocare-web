const clinicPhotos = {
  reception: {
    en: ['Reception', 'Yellow registration counter with a wheelchair beside it.'],
    ms: ['Kaunter pendaftaran', 'Kaunter pendaftaran berwarna kuning dengan kerusi roda di sebelahnya.'],
  },
  'waiting-area': {
    en: ['Waiting area', 'Rows of seats in the clinic waiting area.'],
    ms: ['Ruang menunggu', 'Deretan tempat duduk di ruang menunggu klinik.'],
  },
  'consultation-room': {
    en: ['Consultation room', 'Patient chairs facing the clinician’s desk.'],
    ms: ['Bilik konsultasi', 'Kerusi pesakit menghadap meja doktor.'],
  },
  'treatment-room': {
    en: ['Treatment room', 'Blue treatment couch beside a privacy curtain.'],
    ms: ['Bilik rawatan', 'Katil rawatan berwarna biru di sebelah langsir privasi.'],
  },
  'ultrasound-room': {
    en: ['Ultrasound room', 'Ultrasound machine next to an examination couch.'],
    ms: ['Bilik ultrabunyi', 'Mesin ultrabunyi di sebelah katil pemeriksaan.'],
  },
  'street-view': {
    en: ['Street view', 'Klinik Inocare sign above the VUE Residences fountain.'],
    ms: ['Pandangan dari jalan', 'Papan tanda Klinik Inocare di atas air pancut VUE Residences.'],
  },
  'front-entrance': {
    en: ['Approach from the walkway', 'Covered walkway with plants leading to the clinic entrance.'],
    ms: ['Laluan ke pintu masuk', 'Laluan berbumbung dengan pokok hiasan menuju ke pintu masuk klinik.'],
  },
  entrance: {
    en: ['Clinic entrance', 'Glass doors under the Klinik Inocare sign.'],
    ms: ['Pintu klinik', 'Pintu kaca di bawah papan tanda Klinik Inocare.'],
  },
} as const;

type ClinicPhotoName = keyof typeof clinicPhotos;
type Locale = keyof (typeof clinicPhotos)['reception'];

const arrivalPhotos = ['street-view', 'front-entrance', 'entrance'] as const;
const frontOfClinicPhotos = ['reception', 'waiting-area'] as const;
const clinicalRoomPhotos = ['consultation-room', 'treatment-room', 'ultrasound-room'] as const;

// Vite resolves these to the same public URLs in the browser and during prerendering.
const photoUrls = import.meta.glob<string>('../../assets/clinic-photos/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function ClinicPhoto({ name, locale, sizes }: { name: ClinicPhotoName; locale: Locale; sizes: string }) {
  const [caption, alt] = clinicPhotos[name][locale];
  const small = photoUrls[`../../assets/clinic-photos/${name}-560.webp`];
  const large = photoUrls[`../../assets/clinic-photos/${name}-1120.webp`];
  if (!small || !large) throw new Error(`Missing clinic photo size for ${name}`);

  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl bg-white text-[#234173] ring-1 ring-inset ring-[#DCEAF7]">
      {/* Keep the clinic details in view and the lower photo watermark outside the frame. */}
      <img
        src={small}
        srcSet={`${small} 560w, ${large} 1120w`}
        sizes={sizes}
        width={560}
        height={420}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="block aspect-[21/10] h-auto w-full bg-[#DCEAF7] object-cover object-top"
      />
      <figcaption className="px-4 py-3 text-center text-sm font-semibold leading-6">{caption}</figcaption>
    </figure>
  );
}

export function ClinicInteriorPhotos({ locale }: { locale: Locale }) {
  return (
    <section id="inside-the-clinic" aria-labelledby="inside-the-clinic-title" className="scroll-mt-24 bg-[#F7F9FC] px-4 pb-16 sm:px-6 md:pb-24">
      <div className="mx-auto max-w-7xl">
        <h2 id="inside-the-clinic-title" className="text-3xl font-bold tracking-tight text-[#234173] md:text-4xl">
          {locale === 'ms' ? 'Di dalam Klinik Inocare' : 'Inside Klinik Inocare'}
        </h2>
        <p className="mt-3 max-w-xl text-base leading-7 text-[#475569]">
          {locale === 'ms'
            ? 'Lihat tempat anda mendaftar, menunggu dan berjumpa dengan doktor.'
            : 'See where you’ll check in, wait and meet your clinician.'}
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {frontOfClinicPhotos.map(name => (
            <ClinicPhoto key={name} name={name} locale={locale} sizes="(min-width: 1328px) 632px, (min-width: 640px) calc(50vw - 32px), calc(100vw - 32px)" />
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {clinicalRoomPhotos.map(name => (
            <ClinicPhoto key={name} name={name} locale={locale} sizes="(min-width: 1328px) 416px, (min-width: 768px) calc(33vw - 26px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClinicArrivalPhotos({ locale }: { locale: Locale }) {
  return (
    <section id="finding-the-clinic" aria-labelledby="finding-the-clinic-title" className="scroll-mt-24 px-6 pb-8 md:px-10 lg:px-14 lg:pb-14">
      <h3 id="finding-the-clinic-title" className="text-2xl font-bold tracking-tight text-white md:text-3xl">
        {locale === 'ms' ? 'Cara mengenali klinik kami' : 'Finding the clinic'}
      </h3>
      <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
        {locale === 'ms'
          ? 'Cari papan tanda Klinik Inocare di VUE Residences. Rujuk waktu operasi di atas semasa merancang kunjungan.'
          : 'Look for the Klinik Inocare sign at VUE Residences. Use the opening hours above to plan your visit.'}
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {arrivalPhotos.map(name => (
          <ClinicPhoto key={name} name={name} locale={locale} sizes="(min-width: 1640px) 485px, (min-width: 1024px) calc(33vw - 62px), (min-width: 768px) calc(33vw - 50px), calc(100vw - 72px)" />
        ))}
      </div>
    </section>
  );
}
