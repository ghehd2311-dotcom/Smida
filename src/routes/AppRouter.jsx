import { Routes, Route } from 'react-router'

import MainLayout from '@/layouts/MainLayout'
import Home from '@/pages/Home'
import List from '@/pages/List/List'
import Detail from '@/pages/Detail/Detail'
import NotFound from '@/pages/NotFound'

function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="list" element={<List />} />
        <Route path="detail/:scentName" element={<Detail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
