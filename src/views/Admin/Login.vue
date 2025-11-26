<template>
  <div class="login-container">
    <h2>Admin Login</h2>
    <form @submit.prevent="submitLogin">
      <input type="text" v-model="username" placeholder="Username" required />
      <input type="password" v-model="password" placeholder="Password" required />
      <button type="submit">Login</button>
      <p v-if="errorMsg" class="error">{{ errorMsg }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { login } from "../../services/api.js";

const router = useRouter();
const username = ref("");
const password = ref("");
const errorMsg = ref("");

const submitLogin = async () => {
  errorMsg.value = "";
  try {
    const data = await login({ username: username.value, password: password.value });
    // Store token or user info in localStorage
    localStorage.setItem("admin_token", "dummy_token"); // Replace with actual token from API if available
    router.push("/admin/dashboard");
  } catch (err) {
    errorMsg.value = err.message || "Login failed";
  }
};
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background-color: #f9f9f9;
}
input {
  display: block;
  width: 100%;
  margin-bottom: 10px;
  padding: 8px;
}
button {
  padding: 10px 20px;
}
.error {
  color: red;
  margin-top: 10px;
}
</style>
