<template>
  <div class="add-consultant-form">
    <v-container>
      <v-card class="form-card">
        <v-card-title class="form-title">Create Account</v-card-title>
        <v-divider></v-divider>

        <v-form ref="form">
          <v-row>
            <!-- Basic Information -->
            <v-col cols="12" md="6">
              <v-text-field label="First Name" v-model="form.firstname" :rules="[rules.required, rules.alphaOnly]"
                variant="outlined" class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Surname" v-model="form.lastname" :rules="[rules.required, rules.alphaOnly]"
                variant="outlined" class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Email" v-model="email" :rules="[rules.required, rules.email]" variant="outlined"
                class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Username" v-model="form.username" :rules="[rules.required]" variant="outlined"
                class="flex-grow-1 select-drop" density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Password" type="password" v-model="form.password" :rules="[rules.required]"
                variant="outlined" class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Confirm Password" type="password" v-model="form.confirmPassword"
                :rules="[(v) => rules.confirmPassword(v, form.password)]" variant="outlined"
                class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-select label="Access" v-model="accessLevel" :rules="[rules.required]"
                :items="['admin', 'moderator', 'consultant']" variant="outlined" class="flex-grow-1 select-drop"
                density="compact"></v-select>
            </v-col>
            <v-card v-if="errormessage">
              <p>{{ errormessage }}</p>
            </v-card>
            <!-- Submit Button -->
            <v-col cols="12">
              <v-btn class="me-2 text-none custom-button" :ripple="false" variant="tonal" text="Cancel" height="38"
                @click="setComponent" />
              <v-btn class="me-2 text-none" :ripple="false" variant="tonal" style="
                  background-color: rgb(194, 0, 0);
                  color: white;
                  border-radius: 10px;
                " text="Submit" height="38" @click="register" />
            </v-col>
          </v-row>
          <!-- Success Message -->
          <p v-if="successMessage" class="success-message">
            {{ successMessage }}
          </p>

          <!-- Error Message -->
          <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
        </v-form>
      </v-card>
    </v-container>
  </div>
</template>

<script>
export default {
  data() {
    return {
      consultant: {},
      competenceTypes: [],
      professionalFields: [],
      focalTopics: [],
      specializations: [],
      access: "",
      clicked: false,
      result: {},
      showPrependIcon: true,
      rules: {
        required: (v) => !!v || "This field is required",
        numeric: (v) => !isNaN(v) || "Must be a number",
        email: (v) => /.+@.+\..+/.test(v) || "E-mail must be valid",
        phone: (v) =>
          !v || /^\+?[0-9\-\s]+$/.test(v) || "Phone number must be valid",
        pdfOnly: (v) =>
          !v || v.type === "application/pdf" || "Only PDF files are allowed",
        cv: (v) => !!v || "This field is required",
        confirmPassword: (v, password) =>
          v === password || "Passwords must match",
        alphaOnly: (v) =>
          /^[a-zA-Z\s]+$/.test(v) || "Only letters and spaces are allowed",
      },
      isRegisterForm: true,
      form: {
        username: "",
        password: "",
        confirmPassword: "", // New field for confirming password
        firstname: "",
        lastname: "",
      },
      email: "",
      name: "",
      accessLevel: "consultant", // Default to user
      errorMessage: "", // Error message for registration
      successMessage: "", // Success message for registration
    };
  },
  methods: {
    setComponent() {
      this.$emit("update-parent", "admin");
    },
    async register() {
      try {
        // Check if passwords match
        if (this.form.password !== this.form.confirmPassword) {
          this.errorMessage = "Passwords do not match.";
          return;
        }

        // Send registration request
        const response = await this.$axios.post(
          "GCP/admins/create/",
          {
            firstname: this.form.firstname,
            lastname: this.form.lastname,
            username: this.form.username,
            email: this.email,
            password: this.form.password,
            access_level: this.accessLevel,
          },
          {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          }
        );

        // Handle successful registration
        this.successMessage = "Admin created successfully!";
        this.errorMessage = "";
        this.setComponent();

        // Optionally, clear the form
        this.form = {
          username: "",
          password: "",
          confirmPassword: "",
          firstname: "",
          lastname: "",
        };
        this.email = "";
        this.accessLevel = "consultant";
      } catch (error) {
        this.successMessage = "";
        this.errorMessage =
          error.response?.data?.error ||
          "Registration failed. Please try again.";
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
  margin: 0 auto 100px;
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

.success-message {
  color: green;
  margin-top: 10px;
}

.error-message {
  color: red;
  margin-top: 10px;
}

.add-consultant-form {
  margin: 5%;
  max-width: 90%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.form-card {
  padding: 20px;
  background-color: #ffffff;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  width: 80%;
  margin: 0% 10%;
}

.form-title {
  font-size: 24px;
  font-weight: bold;
  color: rgb(194, 0, 0);
}

.submit-btn {
  background-color: rgb(194, 0, 0);
  color: white;
}

.submit-btn:hover {
  background-color: #a30000;
}

.custom-button {
  background-color: white !important;
  color: #a30000 !important;
  border-radius: 10px;
  border: 1px solid rgb(194, 0, 0);
}
</style>
