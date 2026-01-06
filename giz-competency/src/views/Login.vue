<template>
  <div class="login-page text-center">
    <div class="form">
      <!-- Register Form -->
      <form v-show="isRegisterForm" class="register-form" @submit.prevent="register">
        <input type="text" v-model="name" placeholder="name" />
        <input type="password" v-model="password" placeholder="password" />
        <input type="text" v-model="email" placeholder="email address" />
        <button type="submit">Create</button>
        <p class="message">
          Already registered?
          <a href="#" @click.prevent="toggleForm">Sign In</a>
        </p>
      </form>

      <!-- Login Form -->
      <form v-show="!isRegisterForm" class="login-form" @submit.prevent="loginAdmin">
        <input type="text" v-model="form.username" placeholder="username" />
        <input type="password" v-model="form.password" placeholder="password" />
        <v-col cols="24" style="">
              <v-select label="Type" v-model="access"
                :items="['admin', 'moderator', 'consultant']" variant="outlined" class="flex-grow-1 select-drop"
                density="compact"></v-select>
            </v-col>
        <button type="submit">Login</button>

        <!-- Error Message -->
        <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
      </form>

    </div>
    <span class="language" @click="this.$router.push({ name: 'home' })">
      <v-tooltip text="Home" location="top" opacity=0.5>
        <template v-slot:activator="{ props }">
          <v-icon v-bind="props" size="20" style="margin-bottom: 2px" small>mdi-home </v-icon>
        </template>
      </v-tooltip>

    </span>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isRegisterForm: false,
      form: {
        username: "",
        password: "",
      },
      access: "",
      email: "",
      name: "",
      errorMessage: "", // Error message for login
    };
  },
  methods: {
    toggleForm() {
      this.isRegisterForm = !this.isRegisterForm; // Toggle between forms
    },
    async register() {
      try {
        // Logic for registration
        console.log("Registering:", {
          name: this.name,
          email: this.email,
          password: this.password,
        });

        // Send registration request (update URL and data as needed)
        const response = await this.$axios.post("GCP/admin/register/", {
          name: this.name,
          email: this.email,
          password: this.password,
        });

        // Handle successful registration
        console.log("Registration successful:", response.data);
        this.toggleForm(); // Switch to login form after successful registration
      } catch (error) {
        this.errorMessage =
          error.response?.data?.error ||
          "Registration failed. Please try again.";
      }
    },
    async loginAdmin() {
      try {
        console.log(this.form);

        const response = await this.$axios.post("GCP/admin/login/", this.form);
        console.log(response);
        const { access, refresh, user } = response; // Make sure to extract response.data

        // Save tokens and user data to Vuex store
        this.$store.dispatch("login", { access, refresh, user });

        // Redirect to admin dashboard
        this.$router.push({ name: "admin" });
      } catch (error) {
        console.log(error);

        this.errorMessage =
          error.response?.data?.error || "Login failed. Please try again.";
      }
    },
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css?family=Roboto:300");

.error-message {
  color: red;
  font-size: 14px;
  margin-top: 10px;
}

.login-page {
  width: 360px;
  padding: 8% 0 0;
  margin: auto;

}

h2 {
  margin-bottom: 20px;
  font-family: "Courier New", Courier, monospace;
}

.form {
  position: relative;
  z-index: 1;
  background: #ffffff;
  max-width: 360px;
  margin: 0 auto 15px;
  padding: 45px;
  text-align: center;
  box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.2), 0 5px 5px 0 rgba(0, 0, 0, 0.24);
}

.form input {
  font-family: "Roboto", sans-serif;
  outline: 0;
  background: #f2f2f2;
  width: 100%;
  border: 0;
  margin: 0 0 15px;
  padding: 15px;
  box-sizing: border-box;
  font-size: 14px;
}

.form button {
  font-family: "Roboto", sans-serif;
  text-transform: uppercase;
  outline: 0;
  background: rgb(194, 0, 0);
  width: 100%;
  border: 0;
  padding: 15px;
  color: #ffffff;
  font-size: 14px;
  -webkit-transition: all 0.3 ease;
  transition: all 0.3 ease;
  cursor: pointer;
}

.form button:hover,
.form button:active,
.form button:focus {
  background: rgb(194, 0, 0);
}

.form .message {
  margin: 15px 0 0;
  color: #b3b3b3;
  font-size: 12px;
}

.form .message a {
  color: rgb(194, 0, 0);
  text-decoration: none;
}

.form .register-form {
  display: block;
}

body {
  background: rgb(194, 0, 0);
  /* fallback for old browsers */
  background: rgb(141, 194, 111);
  background: linear-gradient(90deg,
      rgb(194, 0, 0) 0%,
      rgba(118, 184, 82, 1) 50%);
  font-family: "Roboto", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.v-tooltip :deep(.v-overlay__content) {
  background-color: white !important;
  /* Your desired background color */
  color: #000 !important;
  /* Text color */
  border-radius: 3px;
  /* Optional: Rounded corners */
  font-weight: 400;
  /* Optional: Make the text bold */
  opacity: 0.7 !important;
  /* Optional: Adjust opacity */
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2);
  /* Optional: Add a shadow */
  border: 1px solid rgba(0, 0, 0, 0.377);
}
</style>
