<template>
  <div class="add-consultant-form">
    <v-container>
      <v-card class="form-card">
        <v-card-title class="form-title">Update Account</v-card-title>
        <v-divider></v-divider>

        <v-form ref="form">
          <v-row>
            <!-- Basic Information -->
            <v-col cols="12" md="6">
              <v-text-field label="First Name" v-model="consultant.first_name" :rules="[rules.required]"
                variant="outlined" class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Surname" v-model="consultant.last_name" :rules="[rules.required]" variant="outlined"
                class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Email" v-model="consultant.email" :rules="[rules.required, rules.email]"
                variant="outlined" class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Username" v-model="consultant.username" :rules="[rules.required]" variant="outlined"
                class="flex-grow-1 select-drop" density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-select label="Access" v-model="access" :rules="[rules.required]"
                :items="['admin', 'moderator', 'consultant']" variant="outlined" class="flex-grow-1 select-drop"
                density="compact"></v-select>
            </v-col>
            <v-card v-if="errormessage">
              <p>{{ errormessage }}</p>
            </v-card>
            <!-- Submit Button -->
            <v-col cols="12">
              <v-btn class="me-2 text-none custom-button" :ripple="false" variant="tonal" text="Cancel" height="38"
                @click="this.$router.push({ name: 'admin' })" />
              <v-btn class="me-2 text-none" :ripple="false" variant="tonal" style="
                  background-color: rgb(194, 0, 0);
                  color: white;
                  border-radius: 10px;
                " text="Submit" height="38" @click="submitForm" />
            </v-col>
          </v-row>
        </v-form>
      </v-card>
    </v-container>
  </div>
</template>

<script>
export default {
  props: {
    id: {
      type: Number,
      required: true,
    },
  },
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
      id: this.$route.params.id,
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
      },
    };
  },

  mounted() {
    this.fetchconsultant();
  },
  methods: {
    Commarepresentation(inputArray) {
      return inputArray.map((item) => item.trim()).join(", ");
    },
    getFileName(fileUrl) {
      if (fileUrl) {
        return fileUrl.split("/").pop();
      }
    },
    handleFileChange() {
      this.showPrependIcon = false;
    },
    formatDate(dateString) {
      const date = new Date(dateString);
      const options = { day: "2-digit", month: "short", year: "numeric" };
      return date.toLocaleDateString("en-US", options);
    },
    async fetchconsultant() {
      try {
        const result = await this.$axios.get(`GCP/admin/${this.id}/`, {
          headers: {
            Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
          },
        });
        this.result = result;
        this.consultant = result.user;
        this.access = result.access_level;
        console.log(this.consultant);
      } catch (error) {
        console.error("Error fetching consultant", error);
      }
    },
    async submitForm() {
      const { valid } = await this.$refs.form.validate();
      if (valid) {
        const user = {
          first_name: this.consultant.first_name,
          last_name: this.consultant.last_name,
          username: this.consultant.username,
          email: this.consultant.email,
        };

        try {
          await this.$axios.put(
            `GCP/user/update/${this.consultant.id}/`,
            user,
            {
              headers: {
                Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
              },
            }
          );

          // Update admin-specific fields
          const adminData = new FormData();
          adminData.append("access_level", this.access);
          await this.$axios.put(`GCP/admin/update/${this.id}/`, adminData, {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${this.$store.state.accessToken}`,
            },
          });
          this.$router.push({ name: "admin" });
          this.$refs.form.reset();
        } catch (error) {
          if (error.response.data) {
            if (error.response.data["email"]) {
              this.rules.email = error.response.data["email"][0];
            }
          } else {
            this.$toast.error("An unexpected error occurred.");
          }
        }
      }
    },
  },
};
</script>

<style scoped>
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
