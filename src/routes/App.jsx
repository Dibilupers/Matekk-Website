import { useEffect, useState } from "react";
import { Link, Navigate, Routes, Route, useLocation, useParams } from "react-router-dom";
import { X } from "lucide-react";
import NavBar from "../components/navbar/navbar";
import Footer from "../components/footer/footer";
import PageSeo from "../components/seo/PageSeo";
import ScrollToTop from "../components/scroll/ScrollToTop";
import OfflineModuleAccess from "../components/OfflineModuleAccess";
import useHeadingTypeIn from "../utils/useHeadingTypeIn";
import {
  CCNA_OFFLINE_EXHIBIT_QUESTIONS_ROUTE,
  getExamRoute,
  getExamRoutePattern,
  LEGACY_CCNA_ALL_QUESTIONS_ROUTE,
} from "../utils/examRoutes";

/* Pages */
import Home from "../pages/Home";
import Login from "../pages/Login";
import AccountPending from "../pages/AccountPending";
import EnrollmentRequest from "../pages/EnrollmentRequest";
import NotFound from "../pages/NotFound";

/* Cisco */
import CCNA from "../pages/training/cisco/ccna/ccna";
import CCNAPracticeLab from "../pages/training/cisco/ccna/practiceLab";
import CCNAAutomation from "../pages/training/cisco/ccna/automation";
import CCNACybersecurity from "../pages/training/cisco/ccna/cybersecurity";
import CCNPEnterprise from "../pages/training/cisco/ccnp/enterprise";
import CCNPPracticeLab from "../pages/training/cisco/ccnp/practiceLab";
import CCNPDatacenter from "../pages/training/cisco/ccnp/datacenter";
import CCNPSecurity from "../pages/training/cisco/ccnp/security";
import CCNPCollaboration from "../pages/training/cisco/ccnp/collaboration";
import CCNPEnterpriseDashboard from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/ccnpEnterprise";
import CCNPEncorKnowledgeHub from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorKnowledgeHub";
import CCNPEncorKnowledgeArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorKnowledgeArticle";
import CCNPEncorTutorialProgress from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorTutorialProgress";
import CCNPEncorGns3Article from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorGns3Article";
import CCNPEncorPythonArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorPythonArticle";
import CCNPEncorEemArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorEemArticle";
import CCNPEncorSharedAutomationArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorSharedAutomationArticle";
import CCNPEncorRestconfArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorRestconfArticle";
import CCNPEncorNetflowArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorNetflowArticle";
import CCNPEncorSnmpArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorSnmpArticle";
import CCNPEncorSyslogArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorSyslogArticle";
import CCNPEncorAclArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorAclArticle";
import CCNPEncorCoppArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorCoppArticle";
import CCNPEncorAaaArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorAaaArticle";
import CCNPEncorMacsecArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorMacsecArticle";
import CCNPEncorSdwanArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorSdwanArticle";
import CCNPEncorGreTunnelArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorGreTunnelArticle";
import CCNPEncorLispArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorLispArticle";
import CCNPEncorVxlanArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorVxlanArticle";
import CCNPEncorHypervisorArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorHypervisorArticle";
import CCNPEncorPppArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorPppArticle";
import CCNPEncorGlbpArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorGlbpArticle";
import CCNPEncorBgpArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorBgpArticle";
import CCNPEncorOspfLsaArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorOspfLsaArticle";
import CCNPEncorNatArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorNatArticle";
import CCNPEncorNtpArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorNtpArticle";
import CCNPEncorHsrpArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorHsrpArticle";
import CCNPEncorEtherChannelArticle from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorEtherChannelArticle";
import CCNPEncorLessonLayout from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorLessonLayout";
import CCNPSecurityDashboard from "../pages/modules/programs/Cisco/CCNP/CCNPSecurity/ccnpSecurity";
import CCNPDataCenterDashboard from "../pages/modules/programs/Cisco/CCNP/CCNPDataCenter/ccnpDataCenter";
import CCNPCollaborationDashboard from "../pages/modules/programs/Cisco/CCNP/CCNPCollaboration/ccnpCollaboration";

/* CompTIA */
import Aplus from "../pages/training/comptia/aplus";
import NetworkPlus from "../pages/training/comptia/network";
import SecurityPlus from "../pages/training/comptia/security+";
import CySA from "../pages/training/comptia/cysa";
import PenTest from "../pages/training/comptia/pentest";
import Linux from "../pages/training/comptia/linux";

/* Fortinet */
import FortiOS from "../pages/training/fortinet/fortios";
import SecureNetworking from "../pages/training/fortinet/secure-networking";
import SASE from "../pages/training/fortinet/sase";
import CloudSecurity from "../pages/training/fortinet/cloud-security";
import SecurityOperations from "../pages/training/fortinet/security-operations";
import CybersecurityExpert from "../pages/training/fortinet/cybersecurity-expert";

/* CDCP */
import DCFC from "../pages/training/datacenter/dcfc";
import CDCP from "../pages/training/datacenter/cdcp";
import CDCS from "../pages/training/datacenter/cdcs";

/* Palo Alto */
import PaloaltoApprentice from "../pages/training/paloalto/networksecurity/apprentice";
import PaloaltoPractitioner from "../pages/training/paloalto/networksecurity/practitioner";
import NetworkSecurityProfessional from "../pages/training/paloalto/networksecurity/professional";
import NextGenerationFirewallEngineer from "../pages/training/paloalto/networksecurity/nextgenerationfirewallengineer";
import SDWanEngineer from "../pages/training/paloalto/networksecurity/sdwanengineer";
import SecurityServiceEdgeEngineer from "../pages/training/paloalto/networksecurity/securityserviceedgeengineer";
import NetworkSecurityAnalyst from "../pages/training/paloalto/networksecurity/analyst";
import NetworkSecurityArchitect from "../pages/training/paloalto/networksecurity/architect";
import SecurityOperationsProfessional from "../pages/training/paloalto/securityoperations/professional";
import XsiamAnalyst from "../pages/training/paloalto/securityoperations/xsiamanalyst";
import XDRAnalyst from "../pages/training/paloalto/securityoperations/xdranalyst";
import XsiamEngineer from "../pages/training/paloalto/securityoperations/xsiamengineer";
import XDREngineer from "../pages/training/paloalto/securityoperations/xdrengineer";
import XsoarEngineer from "../pages/training/paloalto/securityoperations/xsoarengineer";
import CloudSecurityProfessional from "../pages/training/paloalto/cloudsecurity/professional";

/* Cybersecurity */
import CDTH from "../pages/training/cybersecurity/CDTH";
import VAPT from "../pages/training/cybersecurity/PEH";

/* Cloud */
import AzureFundamentals from "../pages/training/cloud/microsoft/azurefundamentals";
import AWSPractitioner from "../pages/training/cloud/aws/practitioner";
import AWSEssentials from "../pages/training/cloud/aws/essentials";

/* IT Management */
import ITIL5 from "../pages/training/itil5/itil5";

/* Project Management */
import PMP from "../pages/training/projectmanagement/pmp";

/* Solutions */
/* ICT Consultancy */
import DataCenterFacilities from "../pages/solutions/ict/datacenter";
/* INSI */
import EnterpriseSecurityArchitecture from "../pages/solutions/ict/insi/enterprise";
import EndtoEnd from "../pages/solutions/ict/insi/e2e";
import IPTelephony from "../pages/solutions/ict/insi/iptelephony";
import OnPremise from "../pages/solutions/ict/insi/onpremise";
import OpticalFiber from "../pages/solutions/ict/insi/opticalfiber";
import StructuredCabling from "../pages/solutions/ict/insi/structuredcabling";
import WLAN from "../pages/solutions/ict/insi/wlan";
/* CyberSecurity Solutions Import */
import RedTeamSolution from "../pages/solutions/ict/cybersecurity/redteam";
import BlueTeamSolution from "../pages/solutions/ict/cybersecurity/blueteam";

import WebDev from "../pages/solutions/ict/webdev";
import CloudSolution from "../pages/solutions/ict/cloudsolution";
/* SMART IOT */
import SMARTHome from "../pages/solutions/ict/smart/smarthome";
import SMARTBuilding from "../pages/solutions/ict/smart/building";
import SMARTCity from "../pages/solutions/ict/smart/city";
/* PECE (PBOOT) */
import DoorAccess from "../pages/solutions/pece/dooraccess";
import FDAS from "../pages/solutions/pece/fdas";
import IPCCTV from "../pages/solutions/pece/ipcctv";
import PAS from "../pages/solutions/pece/pas";
import Renewable from "../pages/solutions/pece/renewable";

/* PECE (PBOOT) */

import Blank from "../pages/Blank";
import Account from "../pages/Account";
import AdminPage from "../pages/admin";
import CCNADashboard from "../pages/modules/programs/Cisco/CCNA/ccna";
import CCNAAutomationDashboard from "../pages/modules/programs/Cisco/CCNAAutomation/ccnaAutomationDashboard";
import CCNAAutomationKnowledgeHub from "../pages/modules/programs/Cisco/CCNAAutomation/ccnaAutomationKnowledgeHub";
import CCNAAutomationKnowledgeArticle from "../pages/modules/programs/Cisco/CCNAAutomation/ccnaAutomationKnowledgeArticle";
import CCNACybersecurityDashboard from "../pages/modules/programs/Cisco/CCNACybersecurity/ccnaCybersecurityDashboard";
import CCNACybersecurityKnowledgeHub from "../pages/modules/programs/Cisco/CCNACybersecurity/ccnaCybersecurityKnowledgeHub";
import CCNACybersecurityKnowledgeArticle from "../pages/modules/programs/Cisco/CCNACybersecurity/ccnaCybersecurityKnowledgeArticle";
import ProgramModuleGradebook from "../pages/modules/programs/ProgramModuleGradebook";
import { CCNA_AUTOMATION_CURRICULUM } from "../pages/modules/programs/Cisco/CCNAAutomation/ccnaAutomationCurriculum";
import { CCNA_CYBERSECURITY_CURRICULUM } from "../pages/modules/programs/Cisco/CCNACybersecurity/ccnaCybersecurityCurriculum";
import CCNAKnowledgeHub from "../pages/modules/programs/Cisco/CCNA/ccnaKnowledgeHub";
import CCNAKnowledgeArticle from "../pages/modules/programs/Cisco/CCNA/ccnaKnowledgeArticle";
import CCNACompositeExam from "../pages/modules/programs/Cisco/CCNA/ccnaCompositeExam";
import CCNAAllQuestionsExam from "../pages/modules/programs/Cisco/CCNA/ccnaAllQuestionsExam";
import ProgramCompositeExam from "../pages/modules/programs/Cisco/CCNA/programCompositeExam";
import { CCNP_ENCOR_EXAM_FORMATS } from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/encorPart1ExamFormats";
import CcnpEncorExam from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorExam";
import CCNAModuleQuiz from "../pages/modules/programs/Cisco/CCNA/ccnaModuleQuiz";
import CCNAGradebook from "../pages/modules/programs/Cisco/CCNA/ccnaGradebook";
import AplusDashboard from "../pages/modules/programs/CompTIA/A+ (Core 1 & 2)/aplusDashboard";
import NetworkPlusDashboard from "../pages/modules/programs/CompTIA/Network+/networkPlusDashboard";
import SecurityPlusDashboard from "../pages/modules/programs/CompTIA/Security+/securityPlusDashboard";
import CompTIAPracticeLab from "../pages/modules/programs/CompTIA/CompTIAPracticeLab";
import FortiOSDashboard, { FORTIOS_MODULES } from "../pages/modules/programs/Fortinet/FortiOS/fortiosDashboard";
import FortiOSExam from "../pages/modules/programs/Fortinet/FortiOS/fortiosExam";
import FortiOSExamRoute from "../pages/modules/programs/Fortinet/FortiOS/FortiOSExamRoute";
import NetworkPlusExam from "../pages/modules/programs/CompTIA/Network+/networkPlusExam";
import NetworkPlusExamRoute from "../pages/modules/programs/CompTIA/Network+/networkPlusExamRoute";
import SecurityPlusExam from "../pages/modules/programs/CompTIA/Security+/securityPlusExam";
import SecurityPlusExamRoute from "../pages/modules/programs/CompTIA/Security+/securityPlusExamRoute";
import NETWORK_PLUS_PROGRAM from "../pages/modules/programs/CompTIA/Network+/networkPlusProgram";
import SECURITY_PLUS_PROGRAM from "../pages/modules/programs/CompTIA/Security+/securityPlusProgram";
import FortiOSBundledOfflineExam from "../pages/modules/programs/Fortinet/FortiOS/offline/FortiOSBundledOfflineExam";
import { useAuth } from "../context/auth-context";
import { canAccessEncorLatestAdditionPreview } from "../utils/encorPreviewAccess";
import {
  readCcnaModuleQuizProgress,
  recordCcnaModuleQuizAttempt,
  saveCcnaModuleQuizProgress,
} from "../utils/ccnaModuleQuizProgress";
import { CCNA_MODULE_QUIZZES } from "../pages/modules/programs/Cisco/CCNA/ccnaModuleQuizData";

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

export default function App() {
  const location = useLocation();
  const { isOnline } = useAuth();
  const isFullScreenAssessment = location.pathname.startsWith("/modules/programs/ccna/quiz/")
    || location.pathname.startsWith("/modules/programs/ccna/exam/")
    || location.pathname.startsWith("/modules/programs/ccna-automation/quiz/")
    || location.pathname.startsWith("/modules/programs/ccna-automation/exam/")
    || location.pathname.startsWith("/modules/programs/ccna-cybersecurity/quiz/")
    || location.pathname.startsWith("/modules/programs/ccna-cybersecurity/exam/")
    || location.pathname.startsWith("/modules/programs/ccnp/enterprise/encor/quiz/")
    || location.pathname.startsWith("/modules/programs/ccnp-encor/exam/")
    || location.pathname.startsWith("/modules/programs/comptia-network-plus/exam/")
    || location.pathname.startsWith("/modules/programs/comptia-security-plus/exam/")
    || location.pathname === "/modules/programs/fortios/exam/all"
    || location.pathname.startsWith("/modules/programs/fortinet-fortios/exam/");
  const isAdminPage = location.pathname === "/admin";
  const isAccountPendingPage = location.pathname === "/account-pending";
  const isLoginPage = location.pathname === "/login";
  const isCcnaProgramPage = [
    "/modules/programs/ccna",
    "/modules/programs/ccna-cybersecurity",
    "/modules/programs/ccna-automation",
  ].some((basePath) => location.pathname === basePath || location.pathname.startsWith(`${basePath}/`));
  useHeadingTypeIn(location.pathname);

  return (
    <>
      <PageSeo />
      <CCNAExamTimeNotification />
      {isOnline && !isFullScreenAssessment && !isAccountPendingPage && !isLoginPage && <NavBar />}
      <ScrollToTop />

      {/* Keyed by path so every page change replays the fade-in (navbar stays outside, so it never flickers) */}
      <div key={location.pathname} className="page-transition">
      <Routes>
        <Route path="/" element={<OfflineEntryRoute><Home /></OfflineEntryRoute>} />
        <Route path="/login" element={<OfflineEntryRoute><Login /></OfflineEntryRoute>} />
        <Route path="/modules/programs" element={<OfflineModulesPage />} />
        <Route
          path="/account/profile"
          element={
            <ProtectedRoute>
              <Account view="profile" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/account/enroll"
          element={
            <ProtectedRoute>
              <EnrollmentRequest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/account/learning-history"
          element={
            <ProtectedRoute>
              <Account view="history" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/account/transcript"
          element={
            <ProtectedRoute>
              <Account view="transcript" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/account-pending"
          element={(
            <AccountStatusRoute>
              <AccountPending />
            </AccountStatusRoute>
          )}
        />

        {/* Cisco */}
        <Route path="/training/cisco/ccna/ccna" element={<CCNA />} />
        <Route
          path="/training/cisco/ccna/practice-lab"
          element={(
            <ProtectedRoute>
              <CCNAPracticeLab />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/training/cisco/ccna/automation"
          element={<CCNAAutomation />}
        />
        <Route
          path="/training/cisco/ccna/cybersecurity"
          element={<CCNACybersecurity />}
        />
        <Route
          path="/training/cisco/ccnp/enterprise"
          element={<CCNPEnterprise />}
        />
        <Route
          path="/training/cisco/ccnp/datacenter"
          element={<CCNPDatacenter />}
        />
        <Route
          path="/training/cisco/ccnp/security"
          element={<CCNPSecurity />}
        />
        <Route
          path="/training/cisco/ccnp/collaboration"
          element={<CCNPCollaboration />}
        />

        {/* CompTIA */}
        <Route path="/training/comptia/aplus" element={<Aplus />} />
        <Route path="/training/comptia/network" element={<NetworkPlus />} />
        <Route path="/training/comptia/security+" element={<SecurityPlus />} />
        <Route path="/training/comptia/cysa" element={<CySA />} />
        <Route path="/training/comptia/pentest" element={<PenTest />} />
        <Route path="/training/comptia/linux" element={<Linux />} />

        {/* Fortinet */}
        <Route path="/training/fortinet/fortios" element={<FortiOS />} />
        <Route
          path="/training/fortinet/secure-networking"
          element={<SecureNetworking />}
        />
        <Route path="/training/fortinet/sase" element={<SASE />} />
        <Route
          path="/training/fortinet/cloud-security"
          element={<CloudSecurity />}
        />
        <Route
          path="/training/fortinet/security-operations"
          element={<SecurityOperations />}
        />
        <Route
          path="/training/fortinet/cybersecurity-expert"
          element={<CybersecurityExpert />}
        />

        {/* CDCP */}
        <Route path="/training/datacenter/dcfc" element={<DCFC />} />
        <Route path="/training/datacenter/cdcp" element={<CDCP />} />
        <Route path="/training/datacenter/cdcs" element={<CDCS />} />

        {/* Palo Alto */}
        <Route
          path="/training/paloalto/networksecurity/apprentice"
          element={<PaloaltoApprentice />}
        />
        <Route
          path="/training/paloalto/networksecurity/practitioner"
          element={<PaloaltoPractitioner />}
        />
        <Route
          path="/training/paloalto/networksecurity/professional"
          element={<NetworkSecurityProfessional />}
        />
        <Route
          path="/training/paloalto/networksecurity/nextgenerationfirewallengineer"
          element={<NextGenerationFirewallEngineer />}
        />
        <Route
          path="/training/paloalto/networksecurity/sdwanengineer"
          element={<SDWanEngineer />}
        />
        <Route
          path="/training/paloalto/networksecurity/securityserviceedgeengineer"
          element={<SecurityServiceEdgeEngineer />}
        />
        <Route
          path="/training/paloalto/networksecurity/analyst"
          element={<NetworkSecurityAnalyst />}
        />
        <Route
          path="/training/paloalto/networksecurity/architect"
          element={<NetworkSecurityArchitect />}
        />
        <Route
          path="/training/paloalto/securityoperations/professional"
          element={<SecurityOperationsProfessional />}
        />
        <Route
          path="/training/paloalto/securityoperations/xsiamanalyst"
          element={<XsiamAnalyst />}
        />
        <Route
          path="/training/paloalto/securityoperations/xdranalyst"
          element={<XDRAnalyst />}
        />
        <Route
          path="/training/paloalto/securityoperations/xsiamengineer"
          element={<XsiamEngineer />}
        />
        <Route
          path="/training/paloalto/securityoperations/xdrengineer"
          element={<XDREngineer />}
        />
        <Route
          path="/training/paloalto/securityoperations/xsoarengineer"
          element={<XsoarEngineer />}
        />
        <Route
          path="/training/paloalto/cloudsecurity/professional"
          element={<CloudSecurityProfessional />}
        />

        {/* Cybersecurity */}
        <Route path="/training/cybersecurity/cdth" element={<CDTH />} />
        <Route path="/training/cybersecurity/peh" element={<VAPT />} />

        {/* Cloud */}
        <Route
          path="/training/cloud/microsoft/azurefundamentals"
          element={<AzureFundamentals />}
        />
        <Route
          path="/training/cloud/aws/practitioner"
          element={<AWSPractitioner />}
        />
        <Route
          path="/training/cloud/aws/essentials"
          element={<AWSEssentials />}
        />

        {/* IT Management */}
        <Route path="/training/itil5/foundation" element={<ITIL5 />} />

        {/* Project Management */}
        <Route path="/training/projectmanagement/pmp" element={<PMP />} />

        {/* Solutions */}
        {/* ICT Consultancy */}
        <Route
          path="/solutions/ict/datacenter"
          element={<DataCenterFacilities />}
        />
        {/* ICT Network and Security Infrastructure */}
        <Route path="/solutions/ict/insi/enterprise" element={<EnterpriseSecurityArchitecture />} />
        <Route path="/solutions/ict/insi/e2e" element={<EndtoEnd />} />
        <Route path="/solutions/ict/insi/iptelephony" element={<IPTelephony />} />
        <Route path="/solutions/ict/insi/onpremise" element={<OnPremise />} />
        <Route path="/solutions/ict/insi/opticalfiber" element={<OpticalFiber />} />
        <Route
          path="/solutions/ict/insi/structuredcabling"
          element={<StructuredCabling />}
        />
        <Route path="/solutions/ict/insi/wlan" element={<WLAN />} />
        {/* CyberSecurity Solutions */}
        <Route path="/solutions/ict/cybersec/redteam" element={<RedTeamSolution />} />
        <Route
          path="/solutions/ict/cybersec/blueteam"
          element={<BlueTeamSolution />}
        />

        <Route path="/solutions/ict/webdev" element={<WebDev />} />
        <Route path="/solutions/ict/cloud" element={<CloudSolution />} />
        {/* SMART IOT */}
        <Route path="/solutions/ict/smart/home" element={<SMARTHome />} />
        <Route path="/solutions/ict/smart/building" element={<SMARTBuilding />} />
        <Route path="/solutions/ict/smart/city" element={<SMARTCity />} />

        {/* PECE (PBOOT) */}
        <Route path="/solutions/pece/dooraccess" element={<DoorAccess />} />
        <Route path="/solutions/pece/fdas" element={<FDAS />} />
        <Route path="/solutions/pece/ipcctv" element={<IPCCTV />} />
        <Route path="/solutions/pece/pas" element={<PAS />} />
        <Route path="/solutions/pece/renewable" element={<Renewable />} />
        <Route
          path="/pages/blank"
          element={
            <ProtectedRoute>
              <Blank />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna"
          element={
            <ProtectedRoute>
              <CCNADashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/modules/programs/ccnp/enterprise" element={<ProtectedRoute><Navigate to="/modules/programs/ccnp/enterprise/encor" replace /></ProtectedRoute>} />
        <Route
          path="/modules/programs/ccnp/enterprise/practice-lab"
          element={<ProtectedRoute><CCNPPracticeLab key="ccnp-practice-labs" /></ProtectedRoute>}
        />
        <Route
          path="/modules/programs/ccnp/enterprise/encor-lab-challenges"
          element={<ProtectedRoute><CCNPPracticeLab key="encor-lab-challenges" challengeOnly /></ProtectedRoute>}
        />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub" element={<ProtectedRoute><CCNPEncorKnowledgeHub /></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/netconf-tutorial" element={<ProtectedRoute><CCNPEncorTutorialProgress><CCNPEncorKnowledgeArticle /></CCNPEncorTutorialProgress></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/connect-python-to-gns3" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorGns3Article /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/python-for-encor" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorPythonArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/embedded-event-manager-eem" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorEemArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/rest-api-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorSharedAutomationArticle lessonId="rest-api" /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/puppet-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorSharedAutomationArticle lessonId="puppet" /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/chef-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorSharedAutomationArticle lessonId="chef" /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/ansible-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorSharedAutomationArticle lessonId="ansible" /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/json-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorSharedAutomationArticle lessonId="json" /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/restconf-tutorial" element={<ProtectedRoute><CCNPEncorTutorialProgress><CCNPEncorRestconfArticle /></CCNPEncorTutorialProgress></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/netflow-tutorial" element={<ProtectedRoute><CCNPEncorTutorialProgress><CCNPEncorNetflowArticle /></CCNPEncorTutorialProgress></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/snmp-tutorial" element={<ProtectedRoute><CCNPEncorTutorialProgress><CCNPEncorSnmpArticle /></CCNPEncorTutorialProgress></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/syslog-tutorial" element={<ProtectedRoute><CCNPEncorTutorialProgress><CCNPEncorSyslogArticle /></CCNPEncorTutorialProgress></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/access-list-tutorial" element={<ProtectedRoute><CCNPEncorTutorialProgress><CCNPEncorAclArticle /></CCNPEncorTutorialProgress></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/copp-tutorial" element={<ProtectedRoute><CCNPEncorTutorialProgress><CCNPEncorCoppArticle /></CCNPEncorTutorialProgress></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/aaa-tacacs-radius-tutorial" element={<ProtectedRoute><CCNPEncorTutorialProgress><CCNPEncorAaaArticle /></CCNPEncorTutorialProgress></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/macsec-tutorial" element={<ProtectedRoute><CCNPEncorTutorialProgress><CCNPEncorMacsecArticle /></CCNPEncorTutorialProgress></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/sd-wan-architecture-overview" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorSdwanArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/gre-tunnel-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorGreTunnelArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/lisp-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorLispArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/vxlan-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorVxlanArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/hypervisor-type-1-and-2" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorHypervisorArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/point-to-point-protocol-ppp-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorPppArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/gateway-load-balancing-protocol-glbp-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorGlbpArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/border-gateway-protocol-bgp-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorBgpArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/ospf-lsa-types-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorOspfLsaArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/network-address-translation-nat-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorNatArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/network-time-protocol-ntp-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorNtpArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/hot-standby-router-protocol-hsrp-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorHsrpArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/knowledge-hub/etherchannel-tutorial" element={<ProtectedRoute><CCNPEncorLessonLayout><CCNPEncorEtherChannelArticle /></CCNPEncorLessonLayout></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/encor" element={<ProtectedRoute><CCNPEnterpriseDashboard specialization="encor" /></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/enterprise/enarsi" element={<ProtectedRoute><CCNPEnterpriseDashboard specialization="enarsi" /></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/security" element={<ProtectedRoute><CCNPSecurityDashboard /></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/datacenter" element={<ProtectedRoute><CCNPDataCenterDashboard /></ProtectedRoute>} />
        <Route path="/modules/programs/ccnp/collaboration" element={<ProtectedRoute><CCNPCollaborationDashboard /></ProtectedRoute>} />
        <Route
          path="/modules/programs/comptia-aplus"
          element={
            <ProtectedRoute>
              <AplusDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/comptia-network-plus"
          element={
            <ProtectedRoute>
              <NetworkPlusDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/comptia-security-plus"
          element={
            <ProtectedRoute>
              <SecurityPlusDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/comptia-network-plus/practice-lab"
          element={
            <ProtectedRoute>
              <CompTIAPracticeLab programKey="comptia-network-plus" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/comptia-security-plus/practice-lab"
          element={
            <ProtectedRoute>
              <CompTIAPracticeLab programKey="comptia-security-plus" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/fortinet-fortios"
          element={
            <ProtectedRoute>
              <FortiOSDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/fortinet-fortios/gradebook"
          element={
            <ProtectedRoute>
              <ProgramModuleGradebook
                programKey="fortinet-fortios"
                programName="Fortinet FortiOS"
                modules={FORTIOS_MODULES}
                dashboardPath="/modules/programs/fortinet-fortios"
              />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoutePattern("fortinet-fortios")}
          element={
            <ProtectedRoute>
              <FortiOSExamRoute onlineExam={<FortiOSExam />} />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoutePattern("comptia-network-plus")}
          element={
            <ProtectedRoute>
              <NetworkPlusExamRoute onlineExam={<NetworkPlusExam />} />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoutePattern("comptia-security-plus")}
          element={
            <ProtectedRoute>
              <SecurityPlusExamRoute onlineExam={<SecurityPlusExam />} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/comptia-network-plus/gradebook"
          element={
            <ProtectedRoute>
              <ProgramModuleGradebook
                programKey="comptia-network-plus"
                programName="CompTIA Network+"
                modules={NETWORK_PLUS_PROGRAM.modules}
                dashboardPath="/modules/programs/comptia-network-plus"
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/comptia-security-plus/gradebook"
          element={
            <ProtectedRoute>
              <ProgramModuleGradebook
                programKey="comptia-security-plus"
                programName="CompTIA Security+"
                modules={SECURITY_PLUS_PROGRAM.modules}
                dashboardPath="/modules/programs/comptia-security-plus"
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna/practice-lab"
          element={
            <ProtectedRoute>
              <CCNAPracticeLab fromDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna-automation"
          element={
            <ProtectedRoute>
              <CCNAAutomationDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna-automation/knowledge-hub"
          element={
            <ProtectedRoute>
              <CCNAAutomationKnowledgeHub />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna-automation/knowledge-hub/:articleSlug"
          element={
            <ProtectedRoute>
              <CCNAAutomationKnowledgeArticle />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna-automation/gradebook"
          element={
            <ProtectedRoute>
              <ProgramModuleGradebook
                programKey="ccna-automation"
                programName="CCNA Automation"
                modules={CCNA_AUTOMATION_CURRICULUM}
                dashboardPath="/modules/programs/ccna-automation"
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna-cybersecurity"
          element={
            <ProtectedRoute>
              <CCNACybersecurityDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna-cybersecurity/knowledge-hub"
          element={
            <ProtectedRoute>
              <CCNACybersecurityKnowledgeHub />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna-cybersecurity/knowledge-hub/:articleSlug"
          element={
            <ProtectedRoute>
              <CCNACybersecurityKnowledgeArticle />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna-cybersecurity/gradebook"
          element={
            <ProtectedRoute>
              <ProgramModuleGradebook
                programKey="ccna-cybersecurity"
                programName="CCNA Cybersecurity"
                modules={CCNA_CYBERSECURITY_CURRICULUM}
                dashboardPath="/modules/programs/ccna-cybersecurity"
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna/quiz/:moduleNumber"
          element={
            <ProtectedRoute>
              <CCNAModuleQuiz />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna-automation/quiz/:moduleNumber"
          element={
            <ProtectedRoute>
              <CCNAModuleQuiz />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna-cybersecurity/quiz/:moduleNumber"
          element={
            <ProtectedRoute>
              <CCNAModuleQuiz />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccnp/enterprise/encor/quiz/:moduleNumber"
          element={
            <ProtectedRoute>
              <CCNAModuleQuiz />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoute("ccna", "short")}
          element={
            <ProtectedRoute>
              <CCNACompositeExam key="short" examKey="short" />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoute("ccna", "medium")}
          element={
            <ProtectedRoute>
              <CCNACompositeExam key="medium" examKey="medium" />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoute("ccna", "long")}
          element={
            <ProtectedRoute>
              <CCNACompositeExam key="long" examKey="long" />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoute("ccna", "all_questions")}
          element={
            <ProtectedRoute>
              <CCNAAllQuestionsExam />
            </ProtectedRoute>
          }
        />
        {import.meta.env.DEV && (
          <Route
            path={CCNA_OFFLINE_EXHIBIT_QUESTIONS_ROUTE}
            element={
              <ProtectedRoute>
                <CCNAAllQuestionsExam exhibitsOnly />
              </ProtectedRoute>
            }
          />
        )}
        <Route
          path={LEGACY_CCNA_ALL_QUESTIONS_ROUTE}
          element={
            <ProtectedRoute>
              <CCNAAllQuestionsExam />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoute("fortios-offline", "all_questions")}
          element={
            <ProtectedRoute>
              <FortiOSBundledOfflineExam />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoutePattern("ccna-automation")}
          element={
            <ProtectedRoute>
              <ProgramCompositeExam programKey="ccna-automation" />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoutePattern("ccna-cybersecurity")}
          element={
            <ProtectedRoute>
              <ProgramCompositeExam programKey="ccna-cybersecurity" />
            </ProtectedRoute>
          }
        />
        <Route
          path={getExamRoutePattern("ccnp-encor")}
          element={
            <ProtectedRoute>
              <CcnpEncorExamAccess>
                <CcnpEncorExam />
              </CcnpEncorExamAccess>
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna/results"
          element={
            <ProtectedRoute>
              <CCNAGradebook />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna/knowledge-hub"
          element={
            <ProtectedRoute>
              <CCNAKnowledgeHub />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modules/programs/ccna/knowledge-hub/:articleSlug"
          element={
            <ProtectedRoute>
              <CCNAKnowledgeArticle />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      {isOnline && !isFullScreenAssessment && !isAdminPage && !isAccountPendingPage && !isLoginPage && !isCcnaProgramPage && <Footer />}
      </div>
    </>
  );
}

function CCNAExamTimeNotification() {
  const [notification, setNotification] = useState(null);
  const { profile } = useAuth();
  const userId = profile?.userId;

  useEffect(() => {
    function checkExamDeadline() {
      let moduleProgress = userId
        ? readCcnaModuleQuizProgress(userId)
        : { activeModule: null, modules: {} };
      const expiredModule = Object.entries(moduleProgress.modules).find(
        ([, attempt]) =>
          attempt?.status === "in-progress" &&
          Number.isFinite(attempt.deadline) &&
          attempt.deadline <= Date.now(),
      );

      if (expiredModule) {
        const [moduleNumber, attempt] = expiredModule;
        const moduleQuiz = CCNA_MODULE_QUIZZES.find((quiz) => quiz.number === moduleNumber);
        if (moduleQuiz) {
          const score = moduleQuiz.questions.reduce(
            (total, question, index) => total + (attempt.answers?.[index] === question.answer ? 1 : 0),
            0,
          );
          moduleProgress = {
            ...moduleProgress,
            activeModule: moduleProgress.activeModule === moduleNumber ? null : moduleProgress.activeModule,
            modules: {
              ...moduleProgress.modules,
              [moduleNumber]: recordCcnaModuleQuizAttempt({
                ...attempt,
                status: "expired",
                score,
                maxScore: moduleQuiz.questions.length,
                submittedAt: attempt.submittedAt ?? Date.now(),
                bestScore: Math.max(attempt.bestScore ?? 0, score),
              }, moduleQuiz.questions.length),
            },
          };
          saveCcnaModuleQuizProgress(userId, moduleProgress);
        }
      }

      const expiredModuleAttempt = Object.entries(moduleProgress.modules)
        .filter(([, attempt]) => attempt?.status === "expired" && !attempt.toastDismissed)
        .sort(([, first], [, second]) => (second.deadline ?? 0) - (first.deadline ?? 0))[0];

      if (expiredModuleAttempt) {
        const nextNotification = { type: "module", moduleNumber: expiredModuleAttempt[0], userId };
        setNotification((current) =>
          current?.type === nextNotification.type &&
            current.moduleNumber === nextNotification.moduleNumber &&
            current.userId === nextNotification.userId
            ? current
            : nextNotification,
        );
      } else {
        setNotification((current) => current ? null : current);
      }
    }

    checkExamDeadline();
    const timer = window.setInterval(checkExamDeadline, 500);
    return () => window.clearInterval(timer);
  }, [userId]);

  function dismissNotification() {
    if (notification?.type === "module") {
      if (!userId || notification.userId !== userId) return;
      const progress = readCcnaModuleQuizProgress(userId);
      const attempt = progress.modules[notification.moduleNumber];
      if (attempt?.status === "expired") {
        saveCcnaModuleQuizProgress(userId, {
          ...progress,
          modules: {
            ...progress.modules,
            [notification.moduleNumber]: { ...attempt, toastDismissed: true },
          },
        });
      }
    }
    setNotification(null);
  }

  if (!notification || (notification.type === "module" && notification.userId !== userId)) return null;

  return (
    <div
      role="status"
      className="fixed right-4 top-4 z-[100] flex w-[min(24rem,calc(100vw-2rem))] items-start gap-3 rounded-xl border border-[#f2c6c3] bg-white p-4 text-[#263654] shadow-[0_12px_35px_rgba(15,35,75,0.18)]"
    >
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#fff0ef] text-sm font-bold text-[#b42318]">
        !
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold">
          {`Module ${notification.moduleNumber} quiz time is up`}
        </p>
        <p className="mt-1 text-sm leading-5 text-[#64718a]">
          Your quiz has ended and your score has been saved.
        </p>
      </div>
      <button
        type="button"
        onClick={dismissNotification}
        aria-label="Dismiss time limit notification"
        className="rounded-md p-1 text-[#71809a] transition hover:bg-[#f1f5fc] hover:text-[#263654]"
      >
        <X size={17} />
      </button>
    </div>
  );
}

function AccountStatusRoute({ children }) {
  const { profile, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white text-sm text-slate-500">
        Checking your session...
      </main>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return profile.active_status === false
    ? children
    : <Navigate to="/pages/blank" replace />;
}

function OfflineEntryRoute({ children }) {
  const { isOnline } = useAuth();
  return isOnline ? children : <Navigate to="/modules/programs" replace />;
}

function OfflineModulesPage() {
  const categories = [
    {
      name: "Cisco",
      brand: "teal",
      programs: [
        { name: "CCNA", path: "/modules/programs/ccna" },
        { name: "CCNA Automation", path: "/modules/programs/ccna-automation" },
        { name: "CCNA Cybersecurity", path: "/modules/programs/ccna-cybersecurity" },
        { name: "CCNP Enterprise", path: "/modules/programs/ccnp/enterprise", availableOffline: false },
        { name: "CCNP Security", path: "/modules/programs/ccnp/security", availableOffline: false },
        { name: "CCNP Data Center", path: "/modules/programs/ccnp/datacenter", availableOffline: false },
        { name: "CCNP Collaboration", path: "/modules/programs/ccnp/collaboration", availableOffline: false },
      ],
    },
    {
      name: "CompTIA",
      brand: "comptia",
      programs: [
        { name: "Network+", path: "/modules/programs/comptia-network-plus" },
        { name: "A+", path: "/modules/programs/comptia-aplus", availableOffline: false },
        { name: "Security+", path: "/modules/programs/comptia-security-plus" },
      ],
    },
    {
      name: "Fortinet",
      brand: "fortinet",
      programs: [
        { name: "FortiOS", path: "/modules/programs/fortinet-fortios" },
      ],
    },
  ];

  return (
    <main className="offline-modules-page min-h-screen w-full px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Offline learning</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Choose a module</h1>
        <p className="mt-2 text-slate-600">Browse your cached modules by category.</p>
      </header>
      <div className="space-y-8">
        {categories.map((category) => (
          <section key={category.name} aria-labelledby={`offline-category-${category.name.toLowerCase()}`}>
            <div className="mb-4 flex items-center gap-4">
              <h2
                id={`offline-category-${category.name.toLowerCase()}`}
                className="shrink-0 text-lg font-bold text-slate-900"
              >
                {category.name}
              </h2>
              <div className="h-px flex-1 bg-slate-200" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {category.programs.map((program) => {
                const isAvailableOffline = program.availableOffline !== false;
                const accentClass = category.brand === "teal"
                  ? "border-l-[#005b6b] hover:border-y-[#9fc8ce] hover:border-r-[#9fc8ce] focus-visible:ring-[#005b6b]"
                  : category.brand === "fortinet"
                    ? "border-l-[#e2231a] hover:border-y-[#f1beba] hover:border-r-[#f1beba] focus-visible:ring-[#e2231a]"
                    : "border-l-[#c8102e] hover:border-y-[#f0cbd3] hover:border-r-[#f0cbd3] focus-visible:ring-[#c8102e]";
                const cardClassName = `flex min-h-16 items-center justify-between rounded-xl border-y border-r border-l-4 border-y-slate-200 border-r-slate-200 bg-white px-5 py-4 font-semibold text-slate-900 shadow-sm ${
                  isAvailableOffline
                    ? `transition-all duration-200 ease-out hover:-translate-y-1 hover:border-l-8 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 offline-water-card group relative isolate overflow-hidden offline-water-card--${category.brand} ${accentClass}`
                    : "cursor-not-allowed opacity-40"
                }`;
                return (
                  isAvailableOffline ? (
                    <Link className={cardClassName} key={program.path} to={program.path}>
                      <span className="relative z-10 text-slate-900 transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">{program.name}</span>
                      <span aria-hidden="true" className="relative z-10 text-xl font-normal text-slate-400 transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">→</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={`${cardClassName} w-full text-left`}
                      key={program.path}
                      disabled
                      aria-label={`${program.name} is unavailable offline`}
                      title="Not available offline yet"
                    >
                      <span>{program.name}</span>
                      <span aria-hidden="true" className="text-xl font-normal text-slate-400">→</span>
                    </button>
                  )
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

function ProtectedRoute({ children }) {
  const { profile, isAuthenticated, isLoading, isOnline } = useAuth();
  const location = useLocation();
  const { pathname } = location;
  const isModuleRoute = /^\/modules\/programs(?:\/|$)/.test(pathname);
  const isExamRoute = /(?:^|\/)exam(?:\/|$)/.test(pathname);
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const isOfflineCcnaExamRoute = ["short", "medium", "long", "all_questions"]
    .some((examKey) => normalizedPathname === getExamRoute("ccna", examKey))
    || normalizedPathname === LEGACY_CCNA_ALL_QUESTIONS_ROUTE
    || (import.meta.env.DEV && normalizedPathname === CCNA_OFFLINE_EXHIBIT_QUESTIONS_ROUTE)
    || /^\/modules\/programs\/ccna-(?:automation|cybersecurity)\/exam\/(?:short|medium|long)\/?$/.test(pathname);
  const isOfflineFortiOSExamRoute = /^\/modules\/programs\/fortinet-fortios\/exam\/(?:short|medium|long|all_questions)\/?$/.test(pathname);
  const isOfflineNetworkPlusExamRoute = /^\/modules\/programs\/comptia-network-plus\/exam\/(?:short|medium|long|all_questions)\/?$/.test(pathname);
  const isOfflineSecurityPlusExamRoute = /^\/modules\/programs\/comptia-security-plus\/exam\/(?:short|medium|long|all_questions)\/?$/.test(pathname);
  const isStandaloneOfflineFortiOSExamRoute = pathname === "/modules/programs/fortios/exam/all";
  const canAccessBuiltInOfflineExam = isOfflineCcnaExamRoute
    || isOfflineFortiOSExamRoute
    || isOfflineNetworkPlusExamRoute
    || isOfflineSecurityPlusExamRoute
    || isStandaloneOfflineFortiOSExamRoute;
  const canAccessOfflineModule = isModuleRoute && (!isExamRoute || canAccessBuiltInOfflineExam) && !isOnline;

  if (!isOnline && isModuleRoute && isExamRoute && !canAccessBuiltInOfflineExam) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-center text-white">
        <section className="max-w-lg space-y-3">
          <h1 className="text-2xl font-semibold">Internet connection required</h1>
          <p className="text-slate-300">Only CCNA, CCNA Automation, CCNA Cybersecurity, FortiOS, and CompTIA Network+ or Security+ exams with cached questions are available offline. Reconnect to take this exam.</p>
        </section>
      </main>
    );
  }

  if (canAccessOfflineModule) {
    return <OfflineModuleAccess isOnline={false}>{children}</OfflineModuleAccess>;
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white text-sm text-slate-500">
        Checking your session...
      </main>
    );
  }

  if (!isAuthenticated && !canAccessOfflineModule) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (isAuthenticated && profile.active_status === false) {
    return <Navigate to="/account-pending" replace />;
  }
  if (!isAuthenticated) return children;
  return isModuleRoute && !isExamRoute
    ? <OfflineModuleAccess isOnline>{children}</OfflineModuleAccess>
    : children;
}

function CcnpEncorExamAccess({ children }) {
  const { examKey } = useParams();
  const { profile } = useAuth();

  if (examKey !== "latest_addition") return children;
  if (!CCNP_ENCOR_EXAM_FORMATS.latest_addition || !canAccessEncorLatestAdditionPreview(profile)) {
    return <Navigate to="/modules/programs/ccnp/enterprise/encor" replace />;
  }
  return children;
}

function AdminRoute({ children }) {
  const { profile, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white text-sm text-slate-500">
        Checking your session...
      </main>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (profile.active_status === false) return <Navigate to="/account-pending" replace />;
  return profile.role?.trim().toLowerCase() === "admin"
    ? children
    : <Navigate to="/pages/blank" replace />;
}
