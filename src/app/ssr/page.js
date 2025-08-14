export default async function SSRPage() {
    const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd', {
        cache: 'no-store'
    });
    const data = await res.json();

    return (
        <div>
            <h1>SSR Example</h1>
            <p>This page fetches data on every request.</p>
            <p className="card card-green">Current Bitcoin price in USD: <strong>{data?.bitcoin?.usd}</strong></p>
            <p className="timestamp">Fetched at: {new Date().toLocaleTimeString()}</p>
        </div>
    );
}