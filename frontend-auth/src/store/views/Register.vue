<template>
  <div class="register-container">
    <div class="register-card">
      <div class="avatar">
        <i class="fas fa-user-plus"></i>
      </div>

      <form class="register-form" @submit.prevent="handleRegister">
        <div class="input-group">
          <i class="fas fa-user icon"></i>
          <input type="text" v-model="fullname" placeholder="Full Name" required />
        </div>

        <div class="input-group">
          <i class="fas fa-envelope icon"></i>
          <input type="email" v-model="email" placeholder="Email" required />
        </div>

        <div class="input-group">
          <i class="fas fa-lock icon"></i>
          <input type="password" v-model="current_password" placeholder="Password" required />
        </div>

        <button type="submit" class="btn-signup">Create Account</button>

        <p class="login">
          Already have an account?
          <router-link to="/" class="signin-link">Sign In</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script>
import authService from "@/services/authService";

export default {
  name: "RegisterPage",
  data() {
    return {
      fullname: "",
      email: "",
      current_password: "",
    };
  },
  methods: {
  async handleRegister() {
    try {
      const response = await authService.register({
        fullname: this.fullname,
        email: this.email,
        current_password: this.current_password,
      });

      // Ejemplo: mostrar mensaje del backend si viene
      alert(response.data.message || "Registration successful! Please verify your email.");

      // O pasar datos a VerifyEmail
      this.$router.push({
        path: "/verify-email",
        query: { email: this.email },
      });
    } catch (error) {
      console.error("Error during registration:", error);
      alert("Error: " + (error.response?.data?.message || "Registration failed"));
    }
  },
},
};
</script>

<style scoped>
.register-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to bottom right, #ff9a9e, #fad0c4, #fbc2eb);
}

.register-card {
  background: transparent;
  text-align: center;
  width: 400px;
  padding: 2.5rem;
  border-radius: 16px;
  color: #0a0a0a;
}

.avatar i {
  font-size: 80px;
  color: white;
  margin-bottom: 1rem;
}

.input-group {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  margin: 12px 0;
  padding: 12px;
}

.input-group .icon {
  color: rgb(7, 7, 7);
  margin-right: 10px;
}

.input-group input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: rgb(15, 14, 14);
  font-size: 15px;
}

.input-group input::placeholder {
  color: #6f6c6c;
}

.btn-signup {
  width: 100%;
  background: white;
  color: #ff4081;
  border: none;
  border-radius: 50px;
  padding: 12px;
  margin-top: 20px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}

.btn-signup:hover {
  background: #f1f1f1;
}

.login {
  margin-top: 25px;
  font-size: 13px;
}

.signin-link {
  color: white;
  border: 1px solid white;
  border-radius: 20px;
  padding: 5px 10px;
  text-decoration: none;
}

.signin-link:hover {
  background: white;
  color: #ff4081;
}
</style>
