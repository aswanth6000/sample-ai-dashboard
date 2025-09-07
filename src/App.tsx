import DashboardLayout from "./components/DashboardLayout";
import AgentsPage from "./pages/agents-page/AgentsPage";
import {
  BrowserRouter as Router,
  Route,
  Routes,
} from "react-router-dom";
import CallDetailsPage from "./pages/call-details-page/CallDetailsPage";
import InsightsPage from "./pages/insight-page/InsightPage";
import Overview from "./pages/overview/Overview";
import LiveMonitorPage from "./pages/live-calls/LiveCalls";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/agents"
          element={
            <DashboardLayout>
              <AgentsPage />
            </DashboardLayout>
          }
        />
      </Routes>
      <Routes>
        <Route
          path="/call-details"
          element={
            <DashboardLayout>
              <CallDetailsPage />
            </DashboardLayout>
          }
        />
      </Routes>
      <Routes>
        <Route
          path="/insights"
          element={
            <DashboardLayout>
              <InsightsPage />
            </DashboardLayout>
          }
        />
      </Routes>
      <Routes>
        <Route
          path="/"
          element={
            <DashboardLayout>
              <Overview />
            </DashboardLayout>
          }
        />
      </Routes>
      <Routes>
        <Route
          path="/live-calls"
          element={
            <DashboardLayout>
              <LiveMonitorPage />
            </DashboardLayout>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
