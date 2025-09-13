import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter, Link , Routes, Route} from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import NotFound from './components/NotFound';
import CreateArticle from './components/CreateArticle';
import PostDetails from './components/PostDetails';
import LogoutSuccess from './components/LogoutSuccess';
import PostDetailsPage from './Pages/PostDetailsPage';
import NeetCodePage from './Pages/NeetCodePage';
import SolutionPage from './Pages/SolutionPage';
import MyEditor from './components/editor';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Link to={'/home'} ></Link>
     <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create-article" element={<CreateArticle />} />
        {/* <Route path="/post/:postId" element={<PostDetails />} />   */}
        <Route path="/post/:postId" element={<PostDetailsPage />} />
        <Route path="/neetcode" element={<NeetCodePage />} />
        <Route path="/solutions/:problemSlug" element={<SolutionPage />} />
      
        <Route path="logout-success" element={<LogoutSuccess />} />

        <Route path="/editor" element={<MyEditor />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
  </BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
