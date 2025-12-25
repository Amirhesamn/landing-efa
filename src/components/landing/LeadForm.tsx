"use client";

import { Container } from "@/app/page";
import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";

type LeadFormValues = {
  fullName: string;
  mobile: string;
  company: string;
};

const digitsOnly = (value: string) => value.replace(/[^0-9۰-۹٠-٩]/g, "");

const isNumericKey = (key: string) => /^[0-9۰-۹٠-٩]$/.test(key);

export default function LeadForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    defaultValues: {
      fullName: "",
      mobile: "",
      company: "",
    },
  });

  const onSubmit = (data: LeadFormValues) => {
    console.log("LeadForm Submit:", data);
  };

  return (
    <section className="py-12">
      <Container>
        <div className="text-center">
          <h4 className="text-xl font-extrabold text-[#1f3b8b] md:text-2xl">
            همین حالا برای استفاده از این پکیج استثنایی فرم زیر را پر کنید
          </h4>
        </div>

        <div className="mt-6 flex justify-center">
          <Card className="w-full max-w-5xl rounded-2xl border border-[#dedede] shadow-none">
            <CardContent className="p-6 md:p-10" dir="rtl">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="grid gap-8 md:grid-cols-3 md:justify-items-center">
                  <div className="w-full max-w-70 space-y-2 text-start">
                    <label className="flex items-center justify-start gap-1 text-sm font-bold text-[#111827]">
                      <span>نام و نام خانوادگی</span>
                      <span className="text-red-500">*</span>
                    </label>

                    <Input
                      className="h-11 rounded-md border border-[#b7c1cc] text-start placeholder:text-[#b8b8b8]"
                      placeholder="محمد احمدی"
                      {...register("fullName", {
                        required: "نام و نام خانوادگی الزامی است",
                      })}
                    />

                    {errors.fullName && (
                      <p className="text-xs text-red-500">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div className="w-full max-w-70 space-y-2 text-start">
                    <label className="flex items-center justify-start gap-1 text-sm font-bold text-[#111827]">
                      <span>شماره موبایل</span>
                      <span className="text-red-500">*</span>
                    </label>

                    <Input
                      className="h-11 rounded-md border border-[#b7c1cc] text-start placeholder:text-[#b8b8b8]"
                      placeholder="09123456789"
                      inputMode="numeric"
                      autoComplete="tel"
                      {...register("mobile", {
                        required: "شماره موبایل الزامی است",
                        onChange: (e) => {
                          e.target.value = digitsOnly(e.target.value);
                        },
                      })}
                      onKeyDown={(e) => {
                        const allowed = [
                          "Backspace",
                          "Delete",
                          "Tab",
                          "ArrowLeft",
                          "ArrowRight",
                          "Home",
                          "End",
                        ];
                        if (allowed.includes(e.key)) return;
                        if (!isNumericKey(e.key)) e.preventDefault();
                      }}
                      onPaste={(e) => {
                        e.preventDefault();
                        const pasted = e.clipboardData.getData("text");
                        const cleaned = digitsOnly(pasted);
                        const target = e.target as HTMLInputElement;
                        target.value = cleaned;
                        target.dispatchEvent(
                          new Event("input", { bubbles: true })
                        );
                      }}
                    />

                    {errors.mobile && (
                      <p className="text-xs text-red-500">
                        {errors.mobile.message}
                      </p>
                    )}
                  </div>

                  <div className="w-full max-w-70 space-y-2 text-start">
                    <label className="flex items-center justify-start gap-1 text-sm font-bold text-[#111827]">
                      <span>نام شرکت/ فروشگاه</span>
                      <span className="text-red-500">*</span>
                    </label>

                    <Input
                      className="h-11 rounded-md border border-[#b7c1cc] text-start placeholder:text-[#b8b8b8]"
                      placeholder="شرکت پردازش اطلاعات"
                      {...register("company", {
                        required: "نام شرکت/فروشگاه الزامی است",
                      })}
                    />

                    {errors.company && (
                      <p className="text-xs text-red-500">
                        {errors.company.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-10 flex justify-center">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-11 w-full max-w-130 rounded-[10px] bg-[#0b0a5d] font-semibold text-white hover:bg-[#0b0a5d]/90"
                  >
                    ارسال درخواست
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}
