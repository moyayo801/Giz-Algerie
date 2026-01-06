<template>
  <div class="add-consultant-form">
    <v-container>
      <v-card class="form-card text-center">
        <v-card-title class="form-title">Reset Your Password</v-card-title>
        <v-divider></v-divider>

        <v-form ref="form">
          <v-row justify="center" align="center">
            <v-col cols="12" md="6">
              <v-text-field label="Old password" v-model="form.oldpassword" :rules="[rules.required]" variant="outlined"
                class="flex-grow-1 select-drop" density="compact"></v-text-field>
            </v-col>
          </v-row>
          <v-row justify="center" align="center">
            <v-col cols="12" md="6">
              <v-text-field type="password" label="New Password" v-model="form.password"
                :rules="[rules.required, rules.strongPassword]" variant="outlined" class="flex-grow-1 select-drop"
                required density="compact"></v-text-field>
            </v-col>
          </v-row>
          <v-row justify="center" align="center">
            <v-col cols="12" md="6">
              <v-text-field type="password" label="Confirm Password" v-model="form.confirmPassword"
                :rules="[(v) => rules.confirmPassword(v, form.password)]" variant="outlined"
                class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
          </v-row>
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
                  " text="Submit" height="38" @click="changepassword" />
          </v-col>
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
        strongPassword: (v) =>
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#-_])[A-Za-z\d@$!%*?&#-_]{8,}$/.test(v) ||
          "Password must be at least 8 characters, include an uppercase letter, a lowercase letter, a number, and a special character",
      },
      isRegisterForm: true,
      form: {
        oldpassword: "",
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
      this.$emit("update-parent", "Consultants");
    },
    async changepassword() {
      const { valid } = await this.$refs.form.validate()
      try {
        // Check if passwords match
        if (!valid) {
          this.errorMessage = "Please correct the errors in the form.";
          return;
        }

        // Send registration request
        const response = await this.$axios.put(
          "GCP/change-password/",
          {
            old_password: this.form.oldpassword,
            new_password: this.form.password,
          },
          {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          }
        );

        // Handle successful registration
        this.successMessage = "password updated successfully!";
        this.errorMessage = "";
        this.setComponent();

        // Optionally, clear the form
        this.form = {
          oldpassword: "",
          password: "",
          confirmPassword: "",
        };
      } catch (error) {
        this.successMessage = "";
        this.errorMessage =
          error.response?.data?.error ||
          "change failed. Please try again.";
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
  margin: 5% 5% 5% 15%;
  max-width: 70%;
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