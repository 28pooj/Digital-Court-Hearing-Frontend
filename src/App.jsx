import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import FeatureDetail from "./pages/FeatureDetail";
import Laws from "./pages/Laws";
import LawDetail from "./pages/LawDetail";
import Judges from "./pages/Judges";
import JudgeDetail from "./pages/JudgeDetail";
import Advocates from "./pages/Advocates";
import AdvocateDetail from "./pages/AdvocateDetail";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ContactDetails from "./pages/ContactDetails";
import IDVerification from "./pages/IDVerification";
import JudgeDashboard from "./pages/JudgeDashboard";
import CrimeAnalytics from "./pages/CrimeAnalytics";
import Settings from "./pages/Settings";
import CalendarView from "./pages/CalendarView";
import ScheduledCases from "./pages/ScheduledCases";
import JudgeProfile from "./pages/JudgeProfile";
import VirtualCourt from "./pages/VirtualCourt";
import UploadJudgment from "./pages/UploadJudgment";
import JoinHearing from "./pages/JoinHearing";
import LawyerDashboard from "./pages/LawyerDashboard";
import MyCases from "./pages/MyCases";
import HearingSchedule from "./pages/HearingSchedule";
import CaseHistory from "./pages/CaseHistory";
import LawyerDocuments from "./pages/LawyerDocuments";
import LawyerCalendarView from "./pages/LawyerCalendarView";
import LawyerProfile from "./pages/LawyerProfile";
import LawyerSettings from "./pages/LawyerSettings";
import ClerkDashboard from "./pages/ClerkDashboard";
import VerificationRequests from "./pages/VerificationRequests";
import DocumentUpload from "./pages/DocumentUpload";
import DataValidation from "./pages/DataValidation";
import ClerkNotifications from "./pages/ClerkNotifications";
import ClerkProfile from "./pages/ClerkProfile";
import ClerkSettings from "./pages/ClerkSettings";
import UserDashboard from "./pages/UserDashboard";
import UserMyCases from "./pages/UserMyCases";
import UserDocuments from "./pages/UserDocuments";
import Judgments from "./pages/Judgments";
import UserHearingSchedule from "./pages/UserHearingSchedule";
import UserProfile from "./pages/UserProfile";
import UserSettings from "./pages/UserSettings";
import FileNewCase from "./pages/FileNewCase";

function App() {
  return (
    <div style={{ overflowX: "hidden", maxWidth: "100vw", display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact-details" element={<ContactDetails />} />
        <Route path="/verification" element={<IDVerification />} />
        
        {/* Judge Dashboard Routes - No Navbar/Footer */}
        <Route path="/judge-dashboard" element={<JudgeDashboard />} />
        <Route path="/judge-dashboard/*" element={<JudgeDashboard />} />
        <Route path="/judge-dashboard/analytics" element={<CrimeAnalytics />} />
        <Route path="/judge-dashboard/settings" element={<Settings />} />
        <Route path="/judge-dashboard/calendar" element={<CalendarView />} />
        <Route path="/judge-dashboard/scheduled" element={<ScheduledCases />} />
        <Route path="/judge-dashboard/profile" element={<JudgeProfile />} />
        <Route path="/judge-dashboard/virtual-court" element={<VirtualCourt />} />
        <Route path="/judge-dashboard/upload" element={<UploadJudgment />} />
        <Route path="/judge-dashboard/join-hearing/:caseId" element={<JoinHearing />} />
        
        {/* Lawyer Dashboard Routes - No Navbar/Footer */}
        <Route path="/lawyer-dashboard" element={<LawyerDashboard />}>
          <Route index element={<MyCases />} />
          <Route path="hearing-schedule" element={<HearingSchedule />} />
          <Route path="case-history" element={<CaseHistory />} />
          <Route path="documents" element={<LawyerDocuments />} />
          <Route path="calendar" element={<LawyerCalendarView />} />
          <Route path="profile" element={<LawyerProfile />} />
          <Route path="settings" element={<LawyerSettings />} />
        </Route>
        
        {/* Clerk Dashboard Routes - No Navbar/Footer */}
        <Route path="/clerk-dashboard" element={<ClerkDashboard />}>
          <Route index element={<VerificationRequests />} />
          <Route path="document-upload" element={<DocumentUpload />} />
          <Route path="data-validation" element={<DataValidation />} />
          <Route path="notifications" element={<ClerkNotifications />} />
          <Route path="profile" element={<ClerkProfile />} />
          <Route path="settings" element={<ClerkSettings />} />
        </Route>
        
        {/* User Dashboard Routes - No Navbar/Footer */}
        <Route path="/user-dashboard" element={<UserDashboard />}>
          <Route index element={<UserMyCases />} />
          <Route path="documents" element={<UserDocuments />} />
          <Route path="judgments" element={<Judgments />} />
          <Route path="hearing-schedule" element={<UserHearingSchedule />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="settings" element={<UserSettings />} />
          <Route path="file-new-case" element={<FileNewCase />} />
        </Route>
        
        {/* Public Routes with Navbar/Footer */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <main style={{ flex: 1 }}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/about/:slug" element={<FeatureDetail />} />
                  <Route path="/laws" element={<Laws />} />
                  <Route path="/laws/:id" element={<LawDetail />} />
                  <Route path="/judges" element={<Judges />} />
                  <Route path="/judges/:id" element={<JudgeDetail />} />
                  <Route path="/advocates" element={<Advocates />} />
                  <Route path="/advocates/:id" element={<AdvocateDetail />} />
                  <Route path="/reviews" element={<Reviews />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </main>
              <Footer />
            </>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
