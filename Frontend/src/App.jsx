import {router} from "./app.routes.jsx"
import { RouterProvider } from "react-router"
import { AuthProvider } from "./features/auth/auth.context.jsx"
import { InterviewProvider } from "./features/interview/interview.context.jsx"
import BrandLogo from "./components/BrandLogo.jsx"

function App() {


  return (
    <AuthProvider>
      <InterviewProvider>
        <BrandLogo />
        <RouterProvider router={router} />
      </InterviewProvider>
    </AuthProvider>
  )
}

export default App
