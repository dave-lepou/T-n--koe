/* eslint-disable react/jsx-key */
import { createRoutesFromElements, Route } from 'react-router'
import App from './components/App'
import Timeline from './pages/Timeline.tsx'
import FormPage from './pages/FormPage.tsx'

const routes = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Timeline />}></Route>
    <Route path="/createMessage" element={<FormPage />}></Route>
  </Route>,
)

export default routes
