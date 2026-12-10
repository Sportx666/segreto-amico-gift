import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { Suspense, useEffect } from "react";
import { initNativeApp } from "@/lib/nativeApp";
import { AuthProvider } from "@/components/AuthProvider";
import { Navbar } from "@/components/Navbar";
import { ConsentBanner } from "@/components/ConsentBanner";
import { AdSlot } from "@/components/AdSlot";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { UpdateNotification } from "@/components/UpdateNotification";
import { useAdsConsent } from "@/hooks/useAdsConsent";
import { useVersionCheck } from "@/hooks/useVersionCheck";
import { getAdSlotsForRoute } from "@/lib/adsConfig";
import { featureFlags } from "@/lib/featureFlags";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import { Footer } from "@/components/Footer";
import { I18nProvider } from "@/components/I18nProvider";
import { lazyWithReload } from "@/lib/lazyWithReload";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

// Landing (Index) and Auth stay in the main bundle; everything else loads on demand.
const Events = lazyWithReload(() => import("./pages/Events"));
const GiftGuide = lazyWithReload(() => import("./pages/GiftGuide"));
const About = lazyWithReload(() => import("./pages/About"));
const EventNew = lazyWithReload(() => import("./pages/EventNew"));
const EventEdit = lazyWithReload(() => import("./pages/EventEdit"));
const EventDetail = lazyWithReload(() => import("./pages/EventDetail"));
const EventJoin = lazyWithReload(() => import("./pages/EventJoin"));
const EventJoinByCode = lazyWithReload(() => import("./pages/EventJoinByCode"));
const NotFound = lazyWithReload(() => import("./pages/NotFound"));
const Ideas = lazyWithReload(() => import("./pages/Ideas"));
const Wishlist = lazyWithReload(() => import("./pages/Wishlist"));
const Privacy = lazyWithReload(() => import("./pages/Privacy"));
const Cookies = lazyWithReload(() => import("./pages/Cookies"));
const Terms = lazyWithReload(() => import("./pages/Terms"));
const Profile = lazyWithReload(() => import("./pages/Profile"));

const queryClient = new QueryClient();

const AppContent = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { hasConsent, showBanner, acceptConsent, rejectConsent } = useAdsConsent();

  // Android/iOS app: open invite / magic / OAuth links in-app, handle back button
  useEffect(() => initNativeApp(navigate), [navigate]);
  const adSlots = getAdSlotsForRoute(location.pathname);
  
  // Check for updates on route changes
  useVersionCheck();

  const showEdgeAds = adSlots.includes("edge-left") || adSlots.includes("edge-right");
  const showMobileFeed = featureFlags.ads && adSlots.includes("mobile-feed");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className={`flex ${featureFlags.ads && showEdgeAds ? 'lg:gap-8' : ''}`}>
        {/* Left Edge Ad */}
        {featureFlags.ads && adSlots.includes("edge-left") && (
          <div className="hidden lg:block w-40 xl:w-48 flex-shrink-0">
            <div className="sticky top-20 p-4">
              <AdSlot id="edge-left" />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center">
                <LoadingSpinner size="lg" />
              </div>
            }
          >
          <Routes>
            <Route path="/" element={<Index showMobileFeed={showMobileFeed} />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/events" element={<Events showMobileFeed={showMobileFeed} />} />
            <Route path="/events/new" element={<EventNew />} />
            <Route path="/events/:id/edit" element={<EventEdit />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/join/:token" element={<EventJoin />} />
            <Route path="/join/event/:code" element={<EventJoinByCode />} />
            <Route path="/ideas" element={<Ideas showMobileFeed={showMobileFeed} />} />
            <Route path="/regali" element={<GiftGuide />} />
            <Route path="/chi-siamo" element={<About />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="/terms" element={<Terms />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </div>

        {/* Right Edge Ad */}
        {featureFlags.ads && adSlots.includes("edge-right") && (
          <div className="hidden lg:block w-40 xl:w-48 flex-shrink-0">
            <div className="sticky top-20 p-4">
              <AdSlot id="edge-right" />
            </div>
          </div>
        )}
      </div>

      <Footer />
      
      {/* Consent Banner - only shown when ads are enabled */}
      {featureFlags.ads && showBanner && (
        <ConsentBanner onAccept={acceptConsent} onReject={rejectConsent} />
      )}
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <TooltipProvider>
        <ErrorBoundary>
          <Toaster />
          <Sonner />
          <UpdateNotification />
          <BrowserRouter>
            <AuthProvider>
              <AppContent />
            </AuthProvider>
          </BrowserRouter>
        </ErrorBoundary>
      </TooltipProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
