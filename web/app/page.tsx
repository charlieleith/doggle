import { GameBoard } from "@/components/GameBoard";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-8 pt-6 sm:pt-10">
      <header className="mb-5 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
          Doggle
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
          Guess today&apos;s dog breed.
        </p>
      </header>
      <GameBoard />
    </main>
  );
}
