import { createBrowserRouter, isRouteErrorResponse, RouterProvider, useRouteError } from 'react-router-dom';
import { Action, PageIntro } from './components/Editorial';
import Layout from './components/Layout';
import BrandStory from './pages/BrandStory';
import { Collection, CollectionDetail } from './pages/Collection';
import Contact from './pages/Contact';
import Home from './pages/Home';
import ProductCatalog from './pages/ProductCatalog';
import AdminLayout from './pages/admin/AdminLayout';
import Login from './pages/admin/Login';
import ContentEditor from './pages/admin/ContentEditor';
import { Dashboard, Inquiries } from './pages/admin/InquiryPages';
import { editorGroups } from './pages/admin/fields';
import { content } from './services/content';

function RouteError() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <section className="error-page">
      <PageIntro title={missing ? '404' : 'Something went wrong'}
        subtitle={missing ? '요청하신 페이지를 찾을 수 없습니다.' : '페이지를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'} />
      <div className="shell"><Action to="/">홈으로 돌아가기</Action></div>
    </section>
  );
}

const router = createBrowserRouter([{
  id: 'site',
  loader: content.site,
  Component: Layout,
  HydrateFallback: () => <p className="shell loading" role="status">불러오는 중…</p>,
  ErrorBoundary: RouteError,
  children: [{
    ErrorBoundary: RouteError,
    children: [
      { index: true, loader: () => content.list('product'), Component: Home },
      { path: 'brand-story', Component: BrandStory },
      { path: 'contact', Component: Contact },
      { path: 'product', Component: ProductCatalog },
      { path: 'lab-service', loader: () => content.list('lab-service'), Component: Collection },
      ...(['product', 'lab-service'] as const).map((collection) => ({
        path: collection + '/:id',
        loader: async ({ params }: { params: { id?: string } }) => {
          const entry = await content.entry(collection, params.id ?? '');
          if (!entry) throw new Response('Not found', { status: 404 });
          return entry;
        },
        element: <CollectionDetail collection={collection} />,
      })),
      { path: '*', loader: () => { throw new Response('Not found', { status: 404 }); } },
    ],
  }],
}, {
  path: '/admin',
  Component: AdminLayout,
  ErrorBoundary: RouteError,
  children: [
    { index: true, Component: Dashboard },
    { path: 'login', Component: Login },
    { path: 'inquiries', Component: Inquiries },
    ...Object.keys(editorGroups).map((group) => ({ path: group, element: <ContentEditor key={group} group={group} /> })),
  ],
}]);

export default function App() {
  return <RouterProvider router={router} />;
}
