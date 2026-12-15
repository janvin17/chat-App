import {create} from "zustand"
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";
import {io} from "socket.io-client"
const BASE_URL = "http://localhost:5001";

export const useAuthStore = create((set, get)=>( {
  authuser:null,
  onlineUsers: [],
  isSigningUp :false,
  isLoggingIn : false,
  isUpdatingProfile: false ,
  ischeckingAuth:true,
  socket:null,


  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authuser: res.data });
      get().connectSocket();
    } catch (error) {
      //console.log("error in auth" , error)
      set({ authuser: null });
    } finally {
      set({ ischeckingAuth: false });
    }
  },
  signup: async (data) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      set({ authuser: res.data });
      toast.success("Account created successfully");
        get().connectSocket();

    } catch (error) {                                         // new
    toast.error(error.response?.data?.message || error.message);
    } finally {
      set({ isSigningUp: false });
    }
  },
  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authuser: null });
      toast.success("Logged out successfully");
      get().disconnectSocket?.();
    } catch (error) {
      toast.error(error.response.data.message);
    }
  },
   login: async (data) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ authuser: res.data });
      toast.success("Logged in successfully");
       get().connectSocket();


    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isLoggingIn: false });
    }
  },
  updateProfile: async (data) => {
    set({ isUpdatingProfile: true });
    try {
      const res = await axiosInstance.put("/auth/update-profile", data);
      set({ authuser: res.data });
      toast.success("Profile updated successfully");
    } catch (error) {
      console.log("error in update profile:", error);
     toast.error(error.response?.data?.message || error.message);
    } finally {
      set({ isUpdatingProfile: false });
    }
  },
    connectSocket: () => {
    const { authuser } = get();
    if (!authuser || get().socket) return;

    const socket = io(BASE_URL, {
      query: {
        userID: authuser._id,
      },
    });

    set({ socket });

    socket.on("getOnlineUsers", (userIds) => {
      set({ onlineUsers: userIds });
    });
  },
  disconnectSocket: () => {
    get().socket?.disconnect();
    set({ socket: null, onlineUsers: [] });
  },



}));