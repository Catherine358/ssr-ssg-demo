export default async function SSGPage() {
    const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd', {
        next: { revalidate: 60 }
    });
    const data = await res.json();

    return (
      <div>
          <h1>SSG with revalidate example</h1>
          <p>This page is generated at build time and updated every 60 seconds.</p>
          <p className="card card-blue">Current Bitcoin price in USD: <strong>{data?.bitcoin?.usd}</strong></p>
          <p className="timestamp">Built at: {new Date().toLocaleTimeString()}</p>
      </div>
    );
}