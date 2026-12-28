import { useCallback, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { Toast, type ToastMessage } from "./components/Toast";
import { DEFAULT_STUDENT, INITIAL_APPLICATIONS, PROGRAMS, RECENT_QUIZ_ATTEMPTS } from "./data/mockData";
import { AdmissionsPage } from "./pages/AdmissionsPage";
import { DownloadApkPage } from "./pages/DownloadApkPage";
import { ExamsQuizPage } from "./pages/ExamsQuizPage";
import { ProfilePage } from "./pages/ProfilePage";
import type { ApplicationRecord, Program, RecentQuizAttempt } from "./types";

export function App() {
  const navigate = useNavigate();
  const [activeProgram, setActiveProgram] = useState<Program | null>(null);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [applications, setApplications] = useState<ApplicationRecord[]>(INITIAL_APPLICATIONS);
  const [quizAttempts, setQuizAttempts] = useState<RecentQuizAttempt[]>(RECENT_QUIZ_ATTEMPTS);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const notify = useCallback((text: string, tone: "success" | "info" = "success") => {
      setToast({ id: Date.now(), text, tone });
    },[]
  );

  const handleQuickApply = () => {
    navigate("/admissions");
    setActiveProgram(PROGRAMS[0]);
  };

  const handleApplicationSubmit = (record: ApplicationRecord) => {
    setApplications((prev) => [record, ...prev]);
  };

  const handleQuizComplete = (attempt: RecentQuizAttempt) => {
    setQuizAttempts((prev) => [attempt, ...prev]);
  };

  return (
    <>
      <AppShell onQuickApply={handleQuickApply} isSignedIn={isSignedIn} studentName={DEFAULT_STUDENT.name} studentRollNo={DEFAULT_STUDENT.rollNo}>
        <Routes>
          <Route path="/" element={<Navigate to="/admissions" replace />} />
          <Route path="/admissions" element={<AdmissionsPage onApplicationSubmit={handleApplicationSubmit} onNotify={notify} activeProgram={activeProgram} onSelectProgram={setActiveProgram} />} />
          <Route path="/exams" element={<ExamsQuizPage onQuizComplete={handleQuizComplete} onNotify={notify} /> } />
          <Route path="/download" element={<DownloadApkPage onNotify={notify} />} />
          <Route path="/profile" element={<ProfilePage isSignedIn={isSignedIn} onSignIn={() => setIsSignedIn(true)} onSignOut={() => setIsSignedIn(false)} student={DEFAULT_STUDENT} applications={applications} quizAttempts={quizAttempts} onNotify={notify}/> } />
          <Route path="*" element={<Navigate to="/admissions" replace />} />
        </Routes>
      </AppShell>
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}

export default App;
