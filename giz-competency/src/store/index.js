import { createStore } from "vuex";

const store = createStore({
  state: {
    accessToken: localStorage.getItem("accessToken") || "",
    refreshToken: localStorage.getItem("refreshToken") || "",
    user: JSON.parse(localStorage.getItem("user")) || null,
  },
  mutations: {
    setTokens(state, { access, refresh }) {
      state.accessToken = access;
      state.refreshToken = refresh;
      localStorage.setItem("accessToken", access);
      localStorage.setItem("refreshToken", refresh);
    },
    setUser(state, user) {
      state.user = user;
      localStorage.setItem("user", JSON.stringify(user));
    },
    logout(state) {
      state.accessToken = "";
      state.refreshToken = "";
      state.user = null;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
    },
  },
  actions: {
    login({ commit }, { access, refresh, user }) {
      commit("setTokens", { access, refresh });
      commit("setUser", user);
    },
    logout({ commit }) {
      commit("logout");
    },
  },
  getters: {
    isLoggedIn(state) {
      return !!state.accessToken;
    },
    getUser(state) {
      return state.user;
    },
  },
});

export default store;
