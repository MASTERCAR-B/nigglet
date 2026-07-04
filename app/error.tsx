"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="not-found shell"><span>!</span><h1>Något fastnade i maskineriet.</h1><p>Försök ladda om den här delen. Om problemet kvarstår får ni gärna kontakta oss.</p><button onClick={reset}>Försök igen</button></section>;
}
