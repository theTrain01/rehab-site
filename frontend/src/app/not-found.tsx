import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-brand-milk flex items-center justify-center px-4 py-12">
      <div className="max-w-lg text-center">
        <div className="text-8xl sm:text-9xl font-serif font-bold text-brand-500 mb-2 leading-none">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-brand-900 mb-4">
          Страница не найдена
        </h1>
        <p className="text-sm sm:text-base text-graphite/70 mb-8">
          Возможно, страница была удалена или вы ввели неверный адрес.
          Проверьте URL или вернитесь на главную.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/">
            <Button size="lg">
              <Home size={18} className="mr-2" />
              На главную
            </Button>
          </Link>
          <Link href="/services">
            <Button variant="outline" size="lg">
              Все направления
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}