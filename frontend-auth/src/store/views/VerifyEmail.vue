<template>
  <div class="verify-container">
    <div class="verify-card">
      <div class="avatar">
        <i class="fas fa-envelope-circle-check"></i>
      </div>

      <form class="verify-form" @submit.prevent="handleVerify">
        <div class="input-group">
          <i class="fas fa-envelope icon"></i>
          <input type="email" v-model="email" placeholder="Email" required />
        </div>

        <div class="input-group">
          <i class="fas fa-key icon"></i>
          <input type="text" v-model="verificationCode" placeholder="Verification Code" required />
        </div>

        <button type="submit" class="btn-resend">Verify Email</button>

        <p class="back-login">
          Already verified?
          <router-link to="/" class="signin-link">Sign In</router-link>
        </p>
      </form>

      <p class="back-login">
        Already verified? <a href="#" class="signin-link">Sign In</a>
      </p>
    </div>
  </div>

</template>

<script>
import authService from "@/services/authService";

export default {
  name: "VerifyEmail",
  data() {
    return {
      email: "",
      verificationCode: "",
    };
  },
  methods: {
    async handleVerify() {
      try {
        await authService.verifyEmail({
          email: this.email,
          verificationCode: this.verificationCode,
        });
        alert("Email verified successfully!");
        this.$router.push("/");
      } catch (error) {
        console.error("Verification failed:", error);
        alert("Verification failed: " + (error.response?.data?.message || "Unknown error"));
      }
    },
  },
};
</script>

<style scoped>
.verify-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to bottom right, #a1c4fd, #c2e9fb);
}

.verify-card {
  background: transparent;
  text-align: center;
  width: 420px;
  padding: 3rem;
  border-radius: 16px;
  color: #fff;
}

.avatar i {
  font-size: 90px;
  color: white;
  margin-bottom: 1rem;
}

.verify-content h2 {
  font-size: 26px;
  margin-bottom: 1rem;
}

.verify-content p {
  font-size: 15px;
  line-height: 1.6;
  color: #f8f8f8;
  margin-bottom: 1.5rem;
}

.btn-resend {
  width: 100%;
  background: white;
  color: #3f51b5;
  border: none;
  border-radius: 50px;
  padding: 12px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}

.btn-resend:hover {
  background: #f1f1f1;
}

.back-login {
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
  color: #3f51b5;
}
</style>
