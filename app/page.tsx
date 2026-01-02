// app/page.tsx
import Hero from "../components/Hero";
import Login from "../components/Login";
import Register from "../components/Register";
import DashBoard from "../components/DashBoard";
import About from "../components/About";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Login />
      <Register />
      <DashBoard />
      <Services />
      <Portfolio />
      <Contact />
    </>
  );
}
