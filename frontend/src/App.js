import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import LandingPage from "@/pages/LandingPage";
import ThankYouPage from "@/pages/ThankYouPage";
import AdminDashboard from "@/pages/AdminDashboard";
import ChatWidget from "@/components/ChatWidget";

// GTM Container ID - Replace with your actual GTM ID
const GTM_ID = "GTM-XXXX";

function App() {
  return (
    <div className="noise-bg min-h-screen">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/gracias" element={<ThankYouPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
        <ChatWidget />
        <Toaster position="top-right" richColors />
      </BrowserRouter>
      
      {/* Google Tag Manager - Replace GTM-XXXX with your container ID */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `,
        }}
      />
    </div>
  );
}

export default App;
