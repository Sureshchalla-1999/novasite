import { createBrowserRouter } from 'react-router-dom'
import PageLayout from '@/components/layout/PageLayout'
import Home from '@/pages/Home'
import Services from '@/pages/Services'
import Portfolio from '@/pages/Portfolio'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import BlogList from '@/pages/blog/BlogList'
import BlogPost from '@/pages/blog/BlogPost'
import NotFound from '@/pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <PageLayout />,
    children: [
      { index: true,         element: <Home /> },
      { path: 'services',    element: <Services /> },
      { path: 'portfolio',   element: <Portfolio /> },
      { path: 'about',       element: <About /> },
      { path: 'contact',     element: <Contact /> },
      { path: 'blog',        element: <BlogList /> },
      { path: 'blog/:slug',  element: <BlogPost /> },
      { path: '*',           element: <NotFound /> },
    ],
  },
])

export default router
