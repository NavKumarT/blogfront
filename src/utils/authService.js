import axios from "axios";
import api from "./api";


const API_URL = "http://127.0.0.1:8000/api";

export const register = async (userData) => {
  const res = await axios.post(`${API_URL}/auth/register/`, userData);
  return res.data;
};

export const login = async (email, password) => {
  try {
    const res = await axios.post(`${API_URL}/token/`, { email, password });
    console.log(res);
    localStorage.setItem("access", res.data.access);
    localStorage.setItem("refresh", res.data.refresh);
    window.location.href = "/";
    return res.data;
  } catch (error) {
    console.log("redirect to login");
    if (window.location.pathname !== "/login") window.location.href = "/login";
    return { loginFailed: true };
  }
};

export const createArticle = async (body) => {
  const token = localStorage.getItem("access");

  try {
    const response = await axios.post(
      "http://localhost:8000/api/posts/",
      {
        title: body?.title || "Default Title",
        content: body?.content || "Default Content",
        tags: body?.tags || [],
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log("Article created:", response.data);
    window.location.href = "/";
  } catch (err) {
    console.error(err.response.data);
  }
};

export const createComment = async (body) => {
  const token = localStorage.getItem("access");

  try {
    const response = await axios.post(
      "http://localhost:8000/api/comments/",
      {
        ...body,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log("Article created:", response.data);
    return response.data;
  } catch (err) {
    console.error(err.response.data);
  }
};

export const getPostById = async (body) => {
  const token = localStorage.getItem("access");

  try {
    const response = await api.get(
      `http://localhost:8000/api/posts/${body?.postId}/`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log("Article created:", response.data);
    // window.location.href = "/";
    return response.data;
  } catch (err) {
    console.error(err.response.data);
  }
};


export const getUserDetails = async (body) => {
  const token = localStorage.getItem("access");

  try {
    const response = await api.get(
      `http://localhost:8000/api/users/me/`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log("Article created:", response.data);
    // window.location.href = "/";
    return response.data;
  } catch (err) {
    console.error(err.response.data);
  }
};

export const getTags = async (body) => {
  const token = localStorage.getItem("access");

  try {
    const response = await axios.get("http://localhost:8000/api/tags/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    console.error(err.response.data);
  }
};

export const logout = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
};



export const postReaction = async (body) => {
  const token = localStorage.getItem("access");

  try {
    const response = await api.post(
      "http://localhost:8000/api/post-reactions/",
      {
        ...body,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log("Article created:", response.data);
    return response.data;
  } catch (err) {
    console.error(err.response.data);
  }
};