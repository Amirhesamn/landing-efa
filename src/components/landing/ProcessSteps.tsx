"use client";
function WarehouseIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      className="text-[#B11C2B]"
    >
      <path
        d="M8 26V54H56V26L32 12L8 26Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M20 54V34H44V54"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function PackIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      className="text-[#B11C2B]"
    >
      <path d="M10 40H54" stroke="currentColor" strokeWidth="3" />
      <path d="M14 40V30H50V40" stroke="currentColor" strokeWidth="3" />
      <path d="M18 30L24 20H40L46 30" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}
function DeliveryIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      className="text-[#B11C2B]"
    >
      <path d="M18 46H46" stroke="currentColor" strokeWidth="3" />
      <path
        d="M22 46C22 49 20 52 16 52C12 52 10 49 10 46C10 43 12 40 16 40C20 40 22 43 22 46Z"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M54 46C54 49 52 52 48 52C44 52 42 49 42 46C42 43 44 40 48 40C52 40 54 43 54 46Z"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path d="M18 40V22H38V40" stroke="currentColor" strokeWidth="3" />
      <path d="M38 28H50L54 34V40H38" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

export default function ProcessSteps() {
  const steps = [
    {
      icon: <WarehouseIcon />,
      title: "انبارداری کالاها",
      desc: "انبارش دقیق و منظم برای اطمینان از سلامت کالاها",
      opacity: "opacity-100",
    },
    {
      icon: <PackIcon />,
      title: "آماده‌سازی و بسته‌بندی",
      desc: "پردازش سریع و دقیق برای آماده‌سازی به‌موقع سفارش‌ها",
      opacity: "opacity-80",
    },
    {
      icon: <DeliveryIcon />,
      title: "ارسال",
      desc: "ارسال مطمئن و حرفه‌ای تا رسیدن به دست مشتری",
      opacity: "opacity-60",
    },
  ];

  const blueChevron =
    "[clip-path:polygon(0_0,85%_0,100%_50%,85%_100%,0_100%,12%_50%)]";

  const grayArrow = "[clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]";

  return (
    <section className="w-full py-12 bg-[#F2F2F2]">
      <div
        dir="rtl"
        className="mx-auto max-w-360 grid grid-cols-1 md:grid-cols-3 gap-24"
      >
        {steps.map((step, index) => (
          <div key={index} className="relative h-65">
            <div
              className={[
                "absolute inset-y-8",
                "right-[-22%] left-[58%]",
                "bg-[#2F4A97] shadow-2xl",
                blueChevron,
                step.opacity,
                "z-0 pointer-events-none",
              ].join(" ")}
            />

            <div
              className={[
                "relative z-10 h-full bg-[#EFEFEF]",
                grayArrow,
                "shadow-[8px_0_14px_rgba(0,0,0,0.10)]",
                "flex flex-col items-center justify-center text-center px-10",
                "overflow-hidden",
              ].join(" ")}
            >
              <div className="mb-4">{step.icon}</div>
              <h3 className="text-[#2F4A97] text-2xl font-extrabold mb-3">
                {step.title}
              </h3>
              <p className="text-[#333] text-base leading-7 max-w-[18rem]">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
