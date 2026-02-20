import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import AdulterationScanner from './pages/AdulterationScanner';
import IngredientScanner from './pages/IngredientScanner';
import LicenseScanner from './pages/LicenseScanner';
import JunkFoodScanner from './pages/JunkFoodScanner';
import OrganicScanner from './pages/OrganicScanner';
import PackagingScanner from './pages/PackagingScanner';
import VegetarianScanner from './pages/VegetarianScanner';
import CertificationDecoder from './pages/CertificationDecoder';
import VeganScanner from './pages/VeganScanner';
import TextReport from './pages/TextReport';
import HealthProfile from './pages/HealthProfile';
import SafetyHeatMap from './pages/SafetyHeatMap';
import Education from './pages/Education';
import Quiz from './pages/Quiz';
import Helplines from './pages/Helplines';
import Chatbot from './pages/Chatbot';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const adulterationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/scanner/adulteration',
  component: AdulterationScanner,
});

const ingredientRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/scanner/ingredient',
  component: IngredientScanner,
});

const licenseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/scanner/license',
  component: LicenseScanner,
});

const junkFoodRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/scanner/junkfood',
  component: JunkFoodScanner,
});

const organicRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/scanner/organic',
  component: OrganicScanner,
});

const packagingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/scanner/packaging',
  component: PackagingScanner,
});

const vegetarianRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vegetarian-scanner',
  component: VegetarianScanner,
});

const certificationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/certification-decoder',
  component: CertificationDecoder,
});

const veganRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vegan-scanner',
  component: VeganScanner,
});

const textReportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/text-report',
  component: TextReport,
});

const healthProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/health-profile',
  component: HealthProfile,
});

const heatMapRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/heat-map',
  component: SafetyHeatMap,
});

const educationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/education',
  component: Education,
});

const quizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/quiz',
  component: Quiz,
});

const helplinesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/helplines',
  component: Helplines,
});

const chatbotRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/chatbot',
  component: Chatbot,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  adulterationRoute,
  ingredientRoute,
  licenseRoute,
  junkFoodRoute,
  organicRoute,
  packagingRoute,
  vegetarianRoute,
  certificationRoute,
  veganRoute,
  textReportRoute,
  healthProfileRoute,
  heatMapRoute,
  educationRoute,
  quizRoute,
  helplinesRoute,
  chatbotRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <ThemeProvider>
      <AccessibilityProvider>
        <LanguageProvider>
          <RouterProvider router={router} />
        </LanguageProvider>
      </AccessibilityProvider>
    </ThemeProvider>
  );
}

export default App;
