import FirstForm from "./pages/FirstForm";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SecondForm from "./pages/SecondForm";
import ThirdForm from "./pages/ThirdForm";
import SendModal from "./pages/SendModal";

import "./App.css";
import { FormProvider } from "./context/FormProvider";

const App = () => {
  return (
    <FormProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<FirstForm />} />
          <Route path="/step2" element={<SecondForm />} />
          <Route path="/step3" element={<ThirdForm />} />
          <Route path="/modal" element={<SendModal />} />
        </Routes>
      </BrowserRouter>
    </FormProvider>
  );
};

export default App;
