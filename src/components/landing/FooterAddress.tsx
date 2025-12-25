"use client";

import { Container } from "@/app/page";
import { Mail, MapPin, Phone } from "lucide-react";

function getGoogleMapSrc() {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;

  const q = "35.7102778,51.1666111";

  if (key && key.trim().length > 0) {
    return `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
      key
    )}&q=${encodeURIComponent(q)}&zoom=13`;
  }

  return `https://www.google.com/maps?q=${encodeURIComponent(
    q
  )}&z=13&output=embed`;
}

export default function FooterAddress() {
  const mapSrc = getGoogleMapSrc();

  const phoneDisplay = "90003132";
  const phoneHref = "tel:90003132";

  const email = "info@efaservice.com";
  const emailHref = `mailto:${email}`;

  return (
    <section className="py-">
      <Container>
        <div
          dir="ltr"
          className="rounded-3xl bg-[#07055a] px-6 py-8 md:px-10 md:py-5 w-full max-w-5xl mx-auto"
        >
          <div className="flex flex-col gap-9 lg:flex-row lg:items-center lg:justify-between">
            <div className="w-full lg:w-72">
              <div className="rounded-2xl bg-white p-2 shadow-sm">
                <iframe
                  title="Google Map"
                  src={mapSrc}
                  className="h-55 w-full rounded-xl border-0 md:h-60"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div dir="rtl" className="flex-1 self-baseline">
              <div className="text-right">
                <h3 className="text-4xl font-extrabold text-white md:text-5xl">
                  نشانی
                </h3>
              </div>

              <div className="mt-15 flex flex-col gap-8 md:flex-row md:items-center md:justify-end md:gap-8">
                <div className="flex flex-row items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-full bg-white/10">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-bold text-white">آدرس:</div>
                    <div className="mt-1 max-w-70 text-xs leading-6 text-white/75">
                      تهران، منطقه 21و کیلومتر 15 بزرگراه لشگری، خیابان 52، پلاک
                      4
                    </div>
                  </div>
                </div>

                <div className="flex flex-row items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-full bg-white/10">
                    <Phone className="h-5 w-5 text-white" />
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-bold text-white whitespace-nowrap">
                      شماره تماس:
                    </div>

                    <a
                      href={phoneHref}
                      className="mt-1 inline-block text-xs text-white/75 hover:text-white"
                      dir="ltr"
                    >
                      {phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex flex-row items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
                    <Mail className="h-5 w-5 text-white" />
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-bold text-white">ایمیل:</div>

                    <a
                      href={emailHref}
                      className="mt-1 inline-block text-xs text-white/75 hover:text-white"
                      dir="ltr"
                    >
                      {email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
