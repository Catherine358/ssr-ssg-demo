import './styles.css';

export const metadata = {
  title: "Next.js SSR & SSG Demo",
  description: "Demo for SSR and SSG with revalidate",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
      <nav>
        <a href="/ssr">SSR Example</a>
        <a href="/ssg">SSG with Revalidate Example</a>
      </nav>
      <main>
          {children}
      </main>
      </body>
    </html>
  );
}
