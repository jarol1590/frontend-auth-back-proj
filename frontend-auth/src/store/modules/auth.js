import authService from '../../services/authService'

const state = {
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  loading: false,
  error: null,
  email: null,
  verificationRequired: false,
}

const mutations = {
  SET_USER(state, user) {
    state.user = user
  },
  SET_TOKEN(state, token) {
    state.token = token
    if (token) {
      localStorage.setItem('token', token)
      state.isAuthenticated = true
    } else {
      localStorage.removeItem('token')
      state.isAuthenticated = false
    }
  },
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  SET_EMAIL(state, email) {
    state.email = email
  },
  SET_VERIFICATION_REQUIRED(state, required) {
    state.verificationRequired = required
  },
  LOGOUT(state) {
    state.user = null
    state.token = null
    state.isAuthenticated = false
    state.email = null
    state.verificationRequired = false
    localStorage.removeItem('token')
  },
  CLEAR_ERROR(state) {
    state.error = null
  },
}

const actions = {
  async register({ commit }, userData) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const response = await authService.register(userData)
      commit('SET_EMAIL', userData.email)
      commit('SET_VERIFICATION_REQUIRED', true)
      commit('SET_LOADING', false)
      return response.data
    } catch (error) {
      commit('SET_ERROR', error.response?.data?.message || 'Error en el registro')
      commit('SET_LOADING', false)
      throw error
    }
  },

  async verifyEmail({ commit }, verificationData) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const response = await authService.verifyEmail(verificationData)
      commit('SET_TOKEN', response.data.token)
      commit('SET_USER', response.data.user)
      commit('SET_VERIFICATION_REQUIRED', false)
      commit('SET_LOADING', false)
      return response.data
    } catch (error) {
      commit('SET_ERROR', error.response?.data?.message || 'Error en la verificación')
      commit('SET_LOADING', false)
      throw error
    }
  },

  async login({ commit }, credentials) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const response = await authService.login(credentials)
      commit('SET_TOKEN', response.data.token)
      commit('SET_USER', response.data.user)
      commit('SET_LOADING', false)
      return response.data
    } catch (error) {
      commit('SET_ERROR', error.response?.data?.message || 'Error en el inicio de sesión')
      commit('SET_LOADING', false)
      throw error
    }
  },

  logout({ commit }) {
    commit('LOGOUT')
  },

  clearError({ commit }) {
    commit('CLEAR_ERROR')
  },
}

const getters = {
  isAuthenticated: (state) => state.isAuthenticated,
  currentUser: (state) => state.user,
  token: (state) => state.token,
  isLoading: (state) => state.loading,
  error: (state) => state.error,
  email: (state) => state.email,
  verificationRequired: (state) => state.verificationRequired,
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
}
