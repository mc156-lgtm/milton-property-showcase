import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import HomeOld from "./pages/HomeOld";
import NeighborhoodsKobiStyle from "./pages/NeighborhoodsKobiStyle";
import Properties from "./pages/Properties";
import PropertyDetail from "./pages/PropertyDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import AdminProperties from "./pages/AdminProperties";
import AdminPropertyEdit from "./pages/AdminPropertyEdit";
import AdminAIContent from "./pages/AdminAIContent";
import Neighborhoods from "./pages/Neighborhoods";
import NeighborhoodsOptionA from "./pages/NeighborhoodsOptionA";
import NeighborhoodsOptionB from "./pages/NeighborhoodsOptionB";
import NeighborhoodsOptionC from "./pages/NeighborhoodsOptionC";
import NeighborhoodDetail from "./pages/NeighborhoodDetail";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import AdminBlog from "./pages/AdminBlog";
import AdminCanva from "./pages/AdminCanva";
import AdminCanvaCreate from "./pages/AdminCanvaCreate";
import AdminCompliance from "./pages/AdminCompliance";
import AdminIDX from "./pages/AdminIDX";
import AdminMenu from "./pages/AdminMenu";
import AdminPages from "./pages/AdminPages";
import AdminSocial from "./pages/AdminSocial";
import MLSWidgetTest from "./pages/MLSWidgetTest";
import Buy from "./pages/Buy";
import Sell from "./pages/Sell";
import Rent from "./pages/Rent";
import FAREAct from "./pages/FAREAct";
import FairHousing from "./pages/FairHousing";
import CoopVsCondo from "./pages/CoopVsCondo";
import ClosingCosts from "./pages/ClosingCosts";
import MarketData from "./pages/MarketData";
import RentalRequirements from "./pages/RentalRequirements";
import TransitGuide from "./pages/TransitGuide";
import MortgageLenders from "./pages/MortgageLenders";
import ClosedDeals from "./pages/ClosedDeals";
import ADADisclosure from "./pages/ADADisclosure";
import FeaturedListings from "./pages/FeaturedListings";
import AdminFeaturedSettings from "./pages/AdminFeaturedSettings";
import Navigation from "./components/Navigation";
import NavigationMinimal from "./components/NavigationMinimal";
import Footer from "./components/Footer";
import { trackPageView } from "./lib/analytics";
import { useEffect } from "react";

function Router() {
  const [location] = useLocation();
  
  // Track page views on route changes
  useEffect(() => {
    trackPageView(location);
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location]);
  
  return (
    <div className="flex flex-col min-h-screen">
      <NavigationMinimal />
      <main className="flex-1">
        <Switch>
          <Route path={"/"} component={Home} />
          <Route path={"/home-old"} component={HomeOld} />
          <Route path={"/neighborhoods-kobi"} component={NeighborhoodsKobiStyle} />
          <Route path={"/properties"} component={Properties} />
          <Route path={"/properties/:slug"} component={PropertyDetail} />
          <Route path={"/closed-deals"} component={ClosedDeals} />
          <Route path={"/buy"} component={Buy} />
          <Route path={"/sell"} component={Sell} />
          <Route path={"/rent"} component={Rent} />
          <Route path={"/fare-act"} component={FAREAct} />
          <Route path={"/fair-housing"} component={FairHousing} />
          <Route path={"/coop-vs-condo"} component={CoopVsCondo} />
          <Route path={"/closing-costs"} component={ClosingCosts} />
          <Route path={"/market-data"} component={MarketData} />
          <Route path={"/rental-requirements"} component={RentalRequirements} />
          <Route path={"/transit-guide"} component={TransitGuide} />
          <Route path={"/mortgage-lenders"} component={MortgageLenders} />
          <Route path={"/ada-disclosure"} component={ADADisclosure} />
          <Route path={"/about"} component={About} />
          <Route path={"/contact"} component={Contact} />
          <Route path={"/admin"} component={Admin} />
          <Route path={"/admin/properties"} component={AdminProperties} />
          <Route path={"/admin/properties/edit/:id"} component={AdminPropertyEdit} />
          <Route path={"/admin/ai-content"} component={AdminAIContent} />
          <Route path={"/neighborhoods"} component={Neighborhoods} />
          <Route path={"/neighborhoods-option-a"} component={NeighborhoodsOptionA} />
          <Route path={"/neighborhoods-option-b"} component={NeighborhoodsOptionB} />
          <Route path={"/neighborhoods-option-c"} component={NeighborhoodsOptionC} />
          <Route path={"/neighborhoods/:slug"} component={NeighborhoodDetail} />
          <Route path={"/blog"} component={Blog} />
          <Route path={"/blog/:slug"} component={BlogPost} />
          <Route path={"/admin/blog"} component={AdminBlog} />
          <Route path={"/admin/canva"} component={AdminCanva} />          <Route path={" /admin/canva/create"} component={AdminCanvaCreate} />
          <Route path={"/mls-test"} component={MLSWidgetTest} />
          <Route path={"/admin/compliance"} component={AdminCompliance} />
          <Route path={"/admin/idx"} component={AdminIDX} />
          <Route path={"/admin/menu"} component={AdminMenu} />
          <Route path={"/admin/pages"} component={AdminPages} />
          <Route path={"/admin/social"} component={AdminSocial} />
          <Route path={"/admin/featured-settings"} component={AdminFeaturedSettings} />
          <Route path={"/featured-listings"} component={FeaturedListings} />
          <Route path={"/404"} component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
