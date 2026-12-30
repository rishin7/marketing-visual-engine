import { AppShell } from './components/AppShell';
import { CommandSearch } from './components/CommandSearch';
import { OnboardingModal } from './components/OnboardingModal';
import { TermDrawer } from './components/TermDrawer';
import { LearnerProvider, useLearner } from './context/LearnerContext';
import { DiagnosticView } from './views/DiagnosticView';
import { ExplorerView } from './views/ExplorerView';
import { LearnView } from './views/LearnView';
import { PracticeView } from './views/PracticeView';
import { ProfileView } from './views/ProfileView';
import { SimulatorView } from './views/SimulatorView';
import { TodayView } from './views/TodayView';

function AppRoutes() {
  const { route } = useLearner();
  switch (route) {
    case 'learn':
      return <LearnView />;
    case 'practice':
      return <PracticeView />;
    case 'simulator':
      return <SimulatorView />;
    case 'explorer':
      return <ExplorerView />;
    case 'diagnostic':
      return <DiagnosticView />;
    case 'profile':
      return <ProfileView />;
    case 'today':
    default:
      return <TodayView />;
  }
}

export function App() {
  return (
    <LearnerProvider>
      <AppShell>
        <AppRoutes />
      </AppShell>
      <TermDrawer />
      <CommandSearch />
      <OnboardingModal />
    </LearnerProvider>
  );
}

export default App;
