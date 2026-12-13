/**
 * Runs during HTML parsing, before first paint: applies the saved theme
 * (localStorage "gogo-theme"), or the device preference when nothing is saved.
 * Rendered in each root layout's <head>. The <html> element carries
 * suppressHydrationWarning because this script changes its class.
 */
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("gogo-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}var r=document.documentElement;r.classList.toggle("dark",t==="dark");r.style.colorScheme=t}catch(e){}})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
}
