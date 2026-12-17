import { Outlet } from "react-router-dom";
import Container from "./Container";
import Sidebar from "./Sidebar";

export default function AppShell() {
  return (
    <Container className="flex flex-col gap-6 py-6 md:flex-row md:gap-8 md:py-10 lg:py-12">
      <Sidebar />
      <section className="min-w-0 flex-1">
        <Outlet />
      </section>
    </Container>
  );
}
