import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>Designed for clarity, built to stay lightweight.</p>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
