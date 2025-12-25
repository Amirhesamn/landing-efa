"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import Logo from "../../../public/logo.png";

export function LandingHeader() {
  return (
    <header className="w-full bg-[#f5f6fa]">
      <div className="mx-auto flex h-30 items-center px-20">
        <div className=" flex items-center justify-start gap-8">
          <div className="flex items-center gap-3">
            <div className="grid h-14 w-14 place-items-center rounded-2xl border border-[#d8dbea] bg-white">
              <Image src={Logo} alt="" />
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#8a90a3] md:flex">
            <Link className="hover:text-[#111827]" href="#">
              خانه
            </Link>
            <Link className="hover:text-[#111827]" href="#">
              مزایا ایفا
            </Link>
            <Link className="hover:text-[#111827]" href="#">
              خدمات ایفا
            </Link>
            <Link className="hover:text-[#111827]" href="#">
              قوانین و مقررات
            </Link>
          </nav>

          <Button
            type="button"
            className="h-12 rounded-3xl bg-[#1d2a6b] px-8 text-base font-semibold text-white shadow-sm hover:bg-[#172257]"
          >
            درخواست خدمات
          </Button>
        </div>
      </div>
    </header>
  );
}
