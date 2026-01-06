<template>
  <div class="add-consultant-form">
    <v-container>
      <v-card class="form-card">
        <v-card-title class="form-title">Update Consultant</v-card-title>
        <v-divider></v-divider>

        <v-form ref="form">
          <v-row>
            <!-- Basic Information -->
            <v-col cols="12" md="6">
              <v-text-field label="First Name" v-model="consultant.firstname" :rules="[rules.required, rules.alphaOnly]"
                variant="outlined" class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Surname" v-model="consultant.surname" :rules="[rules.required, rules.alphaOnly]"
                variant="outlined" class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Street" v-model="consultant.street" :rules="[rules.required]" variant="outlined"
                class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Postcode" v-model="consultant.postcode" :rules="[rules.required, rules.numeric]"
                variant="outlined" class="flex-grow-1 select-drop" density="compact" required></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="City" v-model="consultant.city" :rules="[rules.required, rules.alphaOnly]"
                variant="outlined" class="flex-grow-1 select-drop" density="compact" required></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Country" v-model="consultant.country" :rules="[rules.required, rules.alphaOnly]"
                variant="outlined" class="flex-grow-1 select-drop" density="compact" required></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Email" v-model="consultant.email" :rules="[rules.required, rules.email]"
                variant="outlined" class="flex-grow-1 select-drop" required density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Landline" v-model="consultant.tel_landline" :rules="[rules.phone]" variant="outlined"
                class="flex-grow-1 select-drop" density="compact"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Mobile" v-model="consultant.tel_mobile" :rules="[rules.phone]" variant="outlined"
                class="flex-grow-1 select-drop" density="compact"></v-text-field>
            </v-col>
            <!-- CV Upload -->
            <v-col cols="12" md="6">
              <v-file-input label="CV" v-model="consultant.cv" :rules="[rules.required, rules.cv]" accept=".pdf"
                variant="outlined" class="flex-grow-1 select-drop" density="compact" required
                @change="handleFileChange">
                <template v-slot:prepend-inner v-if="showPrependIcon">
                  <span class="text-caption text-truncate">
                    Current File: {{ getFileName(consultant.cv) }}
                  </span>
                </template>
              </v-file-input>
            </v-col>
            <!-- Birthdate -->
            <v-col cols="12" md="6">
              <v-text-field variant="outlined" label="Birthdate" v-model="dateentered" class="flex-grow-1 select-drop"
                readonly :rules="[rules.required]" density="compact" @click="clicked = !clicked"
                required></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-btn variant="text" @click="clicked = !clicked">
                <v-icon size="30">mdi-calendar-range</v-icon>
              </v-btn>
              <v-date-picker v-if="clicked" v-model="consultant.birthdate" label="Birthdate" density="compact"
                class="mt-3" />
            </v-col>
            <!-- Competence Dropdowns -->
            <!--               <v-col cols="12" md="6">
                <v-select
                  label="Competence Type"
                  v-model="consultant.competence_type"
                  :items="competenceTypes"
                  item-title="text"
                  item-props="value"
                  :rules="[rules.required]"
                  variant="outlined"
                  class="flex-grow-1 select-drop"
                  density="compact"
                  required
                ></v-select>
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  label="Professional Field"
                  v-model="consultant.competence_professional_field"
                  :items="professionalFields"
                  item-title="text"
                  item-props="value"
                  :rules="[rules.required]"
                  variant="outlined"
                  class="flex-grow-1 select-drop"
                  required
                  density="compact"
                ></v-select>
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  label="Focal Topic"
                  v-model="consultant.competence_focal_topic"
                  :items="focalTopics"
                  item-title="text"
                  item-props="value"
                  :rules="[rules.required]"
                  variant="outlined"
                  class="flex-grow-1 select-drop"
                  required
                  density="compact"
                ></v-select>
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  label="Specialization"
                  v-model="consultant.competence_specialization"
                  :items="specializations"
                  item-title="text"
                  item-props="value"
                  :rules="[rules.required]"
                  variant="outlined"
                  class="flex-grow-1 select-drop"
                  density="compact"
                  required
                ></v-select>
              </v-col>
  
       
              <v-col cols="12">
                <v-textarea
                  label="Competencies"
                  v-model="consultant.competencies"
                  hint="Separate each competency with a comma"
                  variant="outlined"
                  class="flex-grow-1 select-drop"
                  density="compact"
                ></v-textarea>
              </v-col> -->
            <v-col cols="12">
              <v-textarea label="Reference" v-model="consultant.competency_center" :rules="[rules.reference]"
                variant="outlined" class="flex-grow-1 select-drop" density="compact"></v-textarea>
            </v-col>
            <!-- Agreement Upload -->
            <v-col cols="12" md="6">
              <v-file-input label="Agreement" v-model="consultant.agreement" :rules="[rules.required, rules.cv]"
                accept="image/*" variant="outlined" class="flex-grow-1 select-drop" density="compact" required
                @change="handleFileChange">
                <template v-slot:prepend-inner v-if="showPrependIcon">
                  <span class="text-caption text-truncate">
                    Current File: {{ getFileName(consultant.agreement) }}
                  </span>
                </template>
              </v-file-input>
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
      clicked: false,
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
        alphaOnly: (v) =>
          /^[a-zA-Z\s]+$/.test(v) || "Only letters and spaces are allowed",
        reference: (v) => {
          if (!v) return true; // Allow empty input
          const references = v
            .split(/\s*,\s*/) // Split by comma, allowing optional spaces before and after it
            .map((ref) => ref.trim());

          // Improved validation regex
          const isValid = references.every((ref) =>
            /^[a-zA-Z\s]+ ?:\s?[\w\.-]+@[\w\.-]+\.[a-zA-Z]{2,}$/.test(ref)
          );

          return (
            isValid ||
            "Each reference must be in the format 'name : email'. If there are multiple references, separate them with a comma, ensuring the comma comes directly after an email."
          );
        },
        /*   imageOnly: (v) => {
            if (!v) return true; // Allow empty if not required
            const file = v instanceof File ? v : v[0]; // Handle both single and multiple file uploads
            return file && file.type.startsWith("image/") || "Only image files are allowed";
          }, */
      },
    };
  },
  computed: {
    dateentered() {
      return this.consultant.birthdate
        ? this.formatDate(this.consultant.birthdate)
        : "";
    },
  },
  watch: {
    consultant: {
      handler(newVal, oldVal) { },
      deep: true,
    },
    "consultant.competence_type": function (newVal, oldVal) {
      this.consultant.competence_professional_field = null;
      this.consultant.competence_focal_topic = null;
      this.fetchprofessional();
    },
    "consultant.competence_professional_field": function (newVal, oldVal) {
      this.consultant.competence_focal_topic = null;
      this.fetchfocal();
    },
    "consultant.birthdate": function (newVal, oldVal) {
      this.clicked = !this.clicked;
    },
    "consultant.cv": function (newVal, oldVal) {
      this.rules.cv = (v) => !!v || "This field is required";
    },
  },
  mounted() {
    this.fetchconsultant();
    this.fetchtypes();
    this.fetchprofessional();
    this.fetchfocal();
    this.fetchspec();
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
    async fetchtypes() {
      try {
        const result = await this.$axios.get("GCP/types/");
        this.competenceTypes = result.map((item) => ({
          value: item["id"],
          text: item["name"],
        }));
      } catch (error) {
        console.error("Error fetching competencyTypes:", error);
      }
    },
    async fetchprofessional() {
      if (!this.consultant.competence_type) {
        try {
          const result = await this.$axios.get(`GCP/professional-fields/`);
          this.professionalFields = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching professionalFields:", error);
        }
      } else {
        try {
          const result = await this.$axios.get(
            `GCP/professional-fields/bytype/${this.consultant.competence_type}/`
          );
          this.professionalFields = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching professionalFields:", error);
        }
      }
    },
    async fetchfocal() {
      if (
        this.consultant.competence_professional_field &&
        this.consultant.competence_type
      ) {
        try {
          const result = await this.$axios.get(
            `GCP/focal-topics/byprofessionalf/${this.consultant.competence_professional_field}/`
          );
          this.focalTopics = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching focalTopics:", error);
        }
      } else {
        try {
          const result = await this.$axios.get(`GCP/focal-topics/`);
          this.focalTopics = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching focalTopics:", error);
        }
      }
    },
    async fetchspec() {
      try {
        const result = await this.$axios.get("GCP/specialization/");
        this.specializations = result.map((item) => ({
          value: item["id"],
          text: item["name"],
        }));
      } catch (error) {
        console.error("Error fetching specializations:", error);
      }
    },
    async fetchconsultant() {
      try {
        const result = await this.$axios.get(`GCP/consultants/${this.id}/pk/`, {
          headers: {
            Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
          },
        });
        this.consultant = result;
        this.consultant.competencies = this.Commarepresentation(
          JSON.parse(this.consultant.competencies)
        );
        this.consultant.competency_center = this.Commarepresentation(
          JSON.parse(this.consultant.competency_center)
        );
      } catch (error) {
        console.error("Error fetching consultant", error);
      }
    },
    async submitForm() {
      const { valid } = await this.$refs.form.validate();
      if (valid) {
        const formData = new FormData();
        // Handle birthdate format
        let formattedBirthdate = null;
        if (
          this.consultant.birthdate &&
          typeof this.consultant.birthdate === "object" &&
          this.consultant.birthdate.$y
        ) {
          // Extract the date from the Day.js object
          formattedBirthdate = `${this.consultant.birthdate.$y}-${String(
            this.consultant.birthdate.$M + 1
          ).padStart(2, "0")}-${String(this.consultant.birthdate.$D).padStart(
            2,
            "0"
          )}`;
        } else {
          formattedBirthdate = this.consultant.birthdate;
        }
        // Add consultant fields to FormData one by one
        formData.append("firstname", this.consultant.firstname);
        formData.append("surname", this.consultant.surname);
        formData.append("street", this.consultant.street);
        formData.append("postcode", this.consultant.postcode);
        formData.append("city", this.consultant.city);
        formData.append("country", this.consultant.country);
        formData.append("birthdate", formattedBirthdate); // Ensure correct format
        formData.append("email", this.consultant.email);
        if (this.consultant.telLandline) {
          formData.append("tel_landline", this.consultant.telLandline);
        }
        if (this.consultant.telMobile) {
          formData.append("tel_mobile", this.consultant.telMobile);
        }
        if (this.consultant.cv instanceof File) {
          formData.append("cv", this.consultant.cv);
        }
        if (this.consultant.agreement instanceof File) {
          formData.append("agreement", this.consultant.agreement);
        }

        // Add foreign key fields
        /*           if (this.consultant.competence_type) {
            formData.append("competence_type", this.consultant.competence_type);
          }
          if (this.consultant.competence_professional_field) {
            formData.append(
              "competence_professional_field",
              this.consultant.competence_professional_field
            );
          }
          if (this.consultant.competence_focal_topic) {
            formData.append(
              "competence_focal_topic",
              this.consultant.competence_focal_topic
            );
          }
          if (this.consultant.competence_specialization) {
            formData.append(
              "competence_specialization",
              this.consultant.competence_specialization
            );
          } 
  
          // Add JSON fields as strings
          
          formData.append(
            "competencies",
            JSON.stringify(this.consultant.competencies.split(","))
          );*/
        formData.append(
          "competency_center",
          JSON.stringify(this.consultant.competency_center.split(","))
        );

        try {
          const response = await this.$axios.put(
            `GCP/consultants/${this.id}/update/`,
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${this.$store.state.accessToken}`,
              },
            }
          );
          this.fetchconsultant();
          window.location.reload();
        } catch (error) {
          if (error.response.data) {
            if (error.response.data["email"]) {
              this.rules.email = error.response.data["email"][0];
            }
            if (error.response.data["cv"]) {
              this.rules.cv = error.response.data["cv"][0];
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
