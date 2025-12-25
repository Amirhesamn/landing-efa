"use client";
import { Container } from "@/app/page";

export default function Footer() {
  return (
    <footer className="border-t py-8">
      <Container>
        <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ایفا — همه حقوق محفوظ است.
          </div>
        </div>
      </Container>
    </footer>
  );
}
