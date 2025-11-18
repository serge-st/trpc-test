import { AppQueryProvider } from "./AppQueryProvider";
import { TestPage } from "./TestPage";

export const App = () => {
  return (
    <AppQueryProvider>
      <h1>Vite React tRPC test</h1>
      <TestPage />
    </AppQueryProvider>
  );
};
