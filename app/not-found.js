import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="section-kicker">404</p>
      <h1 className="section-title">Страница не найдена</h1>
      <Link href="/">Вернуться на главную →</Link>
    </main>
  );
}
