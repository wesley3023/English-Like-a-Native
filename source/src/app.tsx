import { AppShell } from "@/components/app-shell";
import { Crash } from "@/components/crash";
import { Home } from "@/components/home";

export function App() {
  return (
    <Crash>
      <AppShell>
        <Home />
      </AppShell>
    </Crash>
  );
}
