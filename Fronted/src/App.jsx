import { Routes, Route, Navigate } from 'react-router-dom';
import { Teacher } from './Teacher';
import { AddTeacher } from './AddTeacher';
import { EditTeacher } from './EditTeacher';
import { UserSignup } from './assets/User/Signup';
import { Login } from './Login';
import { Teacher_login } from './Teacher-login';
import { UserProfile } from './User-Profile';
import { ProtectedRoute } from './ProtectedRoute.jsx';
import { AdminProfile } from './AdminProfile.jsx';
import { Your_Teacher } from './Your-Teacher.jsx';
import { TeacherProfile } from './TeacherProfile.jsx';
import { Add_Leacture } from './Add-Leacture.jsx';
import { Teachers_Leactures } from './Teachers-Leactures.jsx';
import { Leacture_Details } from './Leacture-Details.jsx';
import { Student_Leactures } from './Student-Leactures.jsx';
import { StudentLeacture_Details } from './StudentLeacture-Details.jsx';
import { EditLeacture } from './Edit-Leacture.jsx';
import { ForgotPassword } from './Forgot-Password.jsx';
import { CheckOtp } from './Check-Otp.jsx';
import { ResetPassword } from './Reset-Password.jsx';
import Feedback from './assets/User/Feedback.jsx';
import { Feedbacks } from './Feedback.jsx';
import { Teacher_Notification } from './Teacher-Notification.jsx';
import { Student_Notifications } from './Student-Notifications.jsx';
import { All_Users } from './All-Users.jsx';
import { Category_users } from './Category-users.jsx';
import { Home } from './Home.jsx';
import { Admin_Dashboard } from './Admin-Dashboard.jsx';
import { Admin_All_Leactures } from './Admin-All-Leactures.jsx';
import { Student_Progress } from './Student-Progress.jsx';
import { Teachar_Dashbaord } from './Teachar-Dashbaord.jsx';
import { Contact } from './Contact.jsx';
import { Admin_Lecture_Details } from './Admin-Lecture-Details.jsx';
import { Admin_Feedbacks } from './Admin-Feedbacks.jsx';
import { Teacher_Feedback } from './Teacher-Feedback.jsx';
import { Student_Prediction } from './Student-Prediction.jsx';
import { Admin_Prediction } from './Admin-Prediction.jsx';
import { Teacher_Prediction } from './Teacher-Prediction.jsx';
import { Student_Prediction_History } from './Student-Prediction-History.jsx';
import { Teacher_Prediction_History } from './Teacher-Prediction-History.jsx';
import { Admin_Prediction_History } from './Admin-Prediction-History.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Teachers" />} />


      {/* Admin-only routes (role 1) */}
       <Route
        path="/Admin-Dashboard"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <Admin_Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Teachers"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <Teacher />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Add-Teachers"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <AddTeacher />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Admin-Profile"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <AdminProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Edit-Teachers/:id"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <EditTeacher />
          </ProtectedRoute>
        }
      />
      <Route
        path="/All-Users"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <All_Users />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Admin-All-Leactures"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <Admin_All_Leactures />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Admin-Lecture-Details/:id"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <Admin_Lecture_Details />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Admin-Feedbacks"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <Admin_Feedbacks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Admin-Prediction"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <Admin_Prediction />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Admin-Prediction-History"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <Admin_Prediction_History />
          </ProtectedRoute>
        }
      />

      {/* Public routes */}
      <Route path="/Signup" element={<UserSignup />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Forgot-Password" element={<ForgotPassword />} />
      <Route path="/Teacher-Login" element={<Teacher_login />} />
      <Route path="/Check-Otp" element={<CheckOtp />} />
      <Route path="/Reset-Password" element={<ResetPassword />} />


      <Route
        path="/Teacher-Profile"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <TeacherProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/Add-Leacture"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <Add_Leacture />
          </ProtectedRoute>
        }
      />

      <Route
        path="/Teacher-Leacture"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <Teachers_Leactures />
          </ProtectedRoute>
        }
      />

      <Route
        path="/Leacture-Details/:id"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <Leacture_Details />
          </ProtectedRoute>
        }
      />

      <Route
        path="/Edit-Leacture/:id"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <EditLeacture />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Teachar-Notification"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <Teacher_Notification />
          </ProtectedRoute>
        }
      />

        <Route
        path="/Teachar/All-Users"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <Category_users />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Teacher-Dashboard"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <Teachar_Dashbaord />
          </ProtectedRoute>
        }
      />
       <Route
        path="/Teachar-Feedback"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <Teacher_Feedback />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Teachar-Prediction"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <Teacher_Prediction />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Teachar-Prediction-History"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <Teacher_Prediction_History />
          </ProtectedRoute>
        }
      />
      {/* User-only routes (role 0) */}
      <Route
        path="/Home"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/User-Profile"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <UserProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Student-Leactures"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <Student_Leactures />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Student-Leactures-Details/:id"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <StudentLeacture_Details />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Your-Teacher"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <Your_Teacher />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Student-Feedback"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <Feedbacks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Student-Notification"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <Student_Notifications />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Student-Progress"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <Student_Progress />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Contact"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <Contact />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Student-Prediction"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <Student_Prediction />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Student-Prediction-History"
        element={
          <ProtectedRoute allowedRoles={[0]}>
            <Student_Prediction_History />
          </ProtectedRoute>
        }
      />
    
    </Routes>
    
    
  );
}

export default App;
