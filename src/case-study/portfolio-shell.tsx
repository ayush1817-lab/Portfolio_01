import { createRoot } from "react-dom/client";
import { TopNav } from "@/components/portfolio/TopNav";
import { Footer } from "@/components/portfolio/Footer";
import "../styles.css";

// The two editorial case studies keep their static content and share the site controls.
createRoot(document.getElementById("portfolio-header")!).render(<TopNav />);
createRoot(document.getElementById("portfolio-footer")!).render(<Footer />);
