"use client";
import { Container } from "@/app/page";
import Image from "next/image";
import HeroImage from "../../../public/hero.png";

export default function Hero() {
  return (
    <section className="bg-[#f3f5fb] py-10 md:py-14">
      <Container>
        <div className="grid items-center gap-8 md:grid-cols-2">
          {/* Right: Copy */}
          <div className="order-2 md:order-1">
            <h1 className="text-3xl font-extrabold leading-10 text-[#1f3b8b] md:text-5xl md:leading-13">
              اینور سال همه هزینه هات نصف میشه
            </h1>
            <p className="mt-2 text-base font-semibold text-[#1f3b8b]/90 md:text-4xl">
              با نصف هزینه سفارش‌هات رو برسون دست مشتری
            </p>

            <ul className="mt-5 space-y-2 text-sm text-[#1f3b8b]/90">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1f3b8b]" />
                <h2 className="font-bold">
                  با نصف هزینه سفارش‌ها رو آماده و بسته‌بندی می‌کنیم
                </h2>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1f3b8b]" />
                <h2 className="font-bold">
                  با نصف هزینه سفارش‌ها رو آماده و بسته‌بندی می‌کنیم
                </h2>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1f3b8b]" />
                <h2 className="font-bold">
                  با نصف هزینه سفارش‌ها رو آماده و بسته‌بندی می‌کنیم
                </h2>
              </li>
            </ul>

            <div className="mt-6 rounded-xl borderp-4">
              <p className="text-4xl font-bold text-red-600">
                این فرصت، فقط تا پایان ساله !
              </p>
              <p className="mt-1 text-3xl text-red-600/90 font-semibold">
                مهلت زمان ثبت‌نام در کمپین تا پایان دی ماه ۱۴۰۴
              </p>
            </div>
          </div>

          {/* Left: Visual */}
          <div className="order-1 md:order-2">
            {/* Replace with your image */}
            <Image src={HeroImage} alt="" className="rounded-[3rem] w-full h-auto" />
          </div>
        </div>
      </Container>
    </section>
  );
}
