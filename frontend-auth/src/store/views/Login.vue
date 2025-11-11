<template>
  <div class="login-container">
    <div class="login-card">
      <div class="avatar">
        <i class="fas fa-user-circle"></i>
      </div>

      <form class="login-form">
        <div class="input-group">
          <i class="fas fa-user icon"></i>
          <input type="text" placeholder="Email" />
        </div>

        <div class="input-group">
          <i class="fas fa-lock icon"></i>
          <input type="password" placeholder="Password" />
        </div>

        <div class="options">
          <label class="remember">
            <input type="checkbox" /> Remember me
          </label>
          <a href="#" class="forgot">Forgot password?</a>
        </div>

        <button type="submit" class="btn-signin">Sign In</button>

        <p class="signup">
          Not a member? <router-link to="/register" class="create-account">Create Account</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoginPage",
};
</script>

<style scoped>
/* Fondo con gradiente */
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to bottom right, #00d2ff, #3a47d5, #ff00cc);
  background: linear-gradient(to bottom, #00d2ff, #c471ed, #f64f59);
}

/* Tarjeta de login */
.login-card {
  background: transparent;
  text-align: center;
  width: 320px;
  padding: 2rem;
  border-radius: 16px;
  color: #fff;
}

/* Icono de usuario */
.avatar i {
  font-size: 80px;
  color: white;
  margin-bottom: 1rem;
}

/* Campos de entrada */
.input-group {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  margin: 10px 0;
  padding: 10px;
}

.input-group .icon {
  color: white;
  margin-right: 10px;
}

.input-group input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: white;
  font-size: 14px;
}

.input-group input::placeholder {
  color: #e0e0e0;
}

/* Opciones (Remember y Forgot) */
.options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  font-size: 13px;
}

.options .forgot {
  color: #fff;
  text-decoration: none;
}

.options .forgot:hover {
  text-decoration: underline;
}

.remember input {
  margin-right: 5px;
}

/* Botón principal */
.btn-signin {
  width: 100%;
  background: white;
  color: #7b1fa2;
  border: none;
  border-radius: 50px;
  padding: 10px;
  margin-top: 15px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}

.btn-signin:hover {
  background: #f1f1f1;
}

/* Crear cuenta */
.signup {
  margin-top: 20px;
  font-size: 13px;
}

.create-account {
  color: white;
  border: 1px solid white;
  border-radius: 20px;
  padding: 5px 10px;
  text-decoration: none;
  margin-left: 5px;
}

.create-account:hover {
  background: white;
  color: #7b1fa2;
}
</style>
