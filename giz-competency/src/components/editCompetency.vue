<template>
  <div class="add-consultant-form">
    <v-container>
      <v-card class="form-card">
        <div style="
            display: flex;
            align-items: center;
            justify-content: space-between;
          ">
          <v-card-title class="form-title">Manage Competencies</v-card-title>

          <v-btn class="me-2 text-none" :ripple="false" prepend-icon="mdi-plus" variant="tonal"
            style="background-color: rgb(194, 0, 0); color: white; width: 90px" text="Add" height="45"
            @click="toggleAddForm" />
        </div>

        <v-divider></v-divider>

        <v-form ref="form">
          <v-row>
            <!-- Competence Dropdowns -->
            <v-col v-if="showAddForm" cols="12" md="6">
              <v-select label="Competence Type" v-model="consultant.competence_type" :items="competenceTypes"
                item-title="text" item-props="value" :rules="[rules.required]" variant="outlined"
                class="flex-grow-1 select-drop" density="compact" required></v-select>
            </v-col>
            <v-col v-if="showAddForm" cols="12" md="6">
              <v-select label="Professional Field" v-model="consultant.competence_professional_field"
                :items="professionalFields" item-title="text" item-props="value" :rules="[rules.required]"
                variant="outlined" class="flex-grow-1 select-drop" required density="compact"></v-select>
            </v-col>
            <v-col v-if="showAddForm" cols="12" md="6">
              <v-select label="Focal Topic" v-model="consultant.competence_focal_topic" :items="focalTopics"
                item-title="text" item-props="value" variant="outlined" class="flex-grow-1 select-drop"
                density="compact"></v-select>
            </v-col>
            <v-col v-if="showAddForm" cols="12" md="6">
              <v-select label="Specialization" v-model="consultant.competence_specialization" :items="specializations"
                item-title="text" item-props="value" variant="outlined" class="flex-grow-1 select-drop"
                density="compact"></v-select>
            </v-col>
            <!-- Add Form -->
            <div class="container">
              <!-- Table -->
              <div>
                <v-card flat>
                  <template v-slot:text>
                    <div class="d-flex justify-space-between align-center">
                      <v-text-field v-model="search" placeholder="Search the competency"
                        :prepend-inner-icon="!search ? 'mdi-magnify' : ''" hide-details single-line density="compact"
                        variant="outlined" class="search"></v-text-field>
                    </div>
                  </template>
                  <div v-if="loading" style="width: 100%; padding: 5% 50%">
                    <v-progress-circular :size="40" :width="4" color="rgb(194, 0, 0)"
                      indeterminate></v-progress-circular>
                  </div>

                  <div>
                    <v-data-table :headers="headers" :items="competencies" :search="search"
                      style="margin: 12px; margin-top: 30px">
                      <template style="
                          display: flex;
                          align-items: center;
                          justify-content: space-between;
                        " v-slot:[`item.actions`]="{ item }">
                        <!--               <v-icon v-if="editingId !== item.id" @click="startEdit(item)">mdi-pencil</v-icon>
                <v-icon v-if="editingId === item.id" @click="saveEdit(item)" color="green">mdi-check</v-icon>
                <v-icon v-if="editingId === item.id" @click="cancelEdit">mdi-close</v-icon> -->
                        <v-icon @click="deleteCompetency(item)" color="rgb(194, 0, 0)">mdi-delete</v-icon>
                      </template>

                      <!-- Editable Competency Column -->
                      <template v-slot:[`item.competency`]="{ item }">
                        <v-text-field v-if="editingId === item.id" v-model="editedCompetency" hide-details single-line
                          style="
                            background-color: antiquewhite;
                            color: black;
                            width: 210px;
                            margin-bottom: 0px;
                            margin-top: 0px;
                          " density="compact" variant="outlined"></v-text-field>
                        <span v-else>{{ item.competency }}</span>
                      </template>
                    </v-data-table>
                  </div>
                </v-card>
              </div>
            </div>
            <v-card v-if="errormessage">
              <p>{{ errormessage }}</p>
            </v-card>
            <!-- Submit Button -->
            <v-col cols="12">
              <v-btn class="me-2 text-none custom-button" :ripple="false" text="Go Back" height="38"
                @click="setComponent" />

              <v-btn class="me-2 text-none" :ripple="false" variant="tonal" style="
                  background-color: rgb(194, 0, 0);
                  color: white;
                  border-radius: 10px;
                " text="Submit" height="38" :disabled="consultant.competence_type === null" @click="submitForm" />
            </v-col>
          </v-row>
        </v-form>
      </v-card>
    </v-container>
  </div>
</template>

<script>
export default {
  data() {
    return {
      search: "",
      consultant: {
        firstname: "",
        surname: "",
        street: "",
        postcode: "",
        city: "",
        country: "",
        birthdate: "",
        email: "",
        telLandline: "",
        telMobile: "",
        cv: null,
        competence_type: null,
        competence_professional_field: null,
        competence_focal_topic: null,
        competence_specialization: null,
        competencies: "",
        competency_centers: "",
        errormessage: "",
        //coreConsultantOnly:false,
      },
      competenceTypes: [],
      professionalFields: [],
      focalTopics: [],
      specializations: [],
      clicked: false,
      editingId: null, // Track the currently edited item ID
      editedType: "", // Store the edited value temporarily
      editedType: "",
      editedType: "",
      editedType: "",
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
      showAddForm: false,
      headers: [
        {
          align: "start",
          key: "competency",
          sortable: false,
          title: "Competency",
        },
        {
          align: "start",
          key: "pro",
          sortable: false,
          title: "Professional Field",
        },
        { align: "start", key: "focal", sortable: false, title: "Focal Topic" },
        {
          align: "start",
          key: "spec",
          sortable: false,
          title: "Specialization",
        },
        { key: "actions", title: "", align: "center", sortable: false },
      ],
      competencies: [],
      consultantId: null,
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
      handler(newVal, oldVal) {
        // React to changes in the whole object
      },
      deep: true,
    },
    "consultant.competence_type": function (newVal, oldVal) {
      this.consultant.competence_professional_field = null;
      this.consultant.competence_focal_topic = null;
      this.consultant.competence_specialization = null;
      this.fetchprofessional();
    },
    "consultant.competence_professional_field": function (newVal, oldVal) {
      this.consultant.competence_focal_topic = null;
      this.consultant.competence_specialization = null;
      this.fetchfocal();
      this.fetchspec();
    },
    "consultant.competence_focal_topic": function (newVal, oldVal) {
      this.consultant.competence_specialization = null;
      this.fetchspec();
    },
    "consultant.birthdate": function (newVal, oldVal) {
      this.clicked = !this.clicked;
    },
    "consultant.email": function (newVal, oldVal) {
      this.rules.email = (v) => /.+@.+\..+/.test(v) || "E-mail must be valid";
    },
    "consultant.cv": function (newVal, oldVal) {
      this.rules.cv = (v) => !!v || "This field is required";
    },
  },
  mounted() {
    this.fetchtypes();
    this.fetchprofessional();
    this.fetchfocal();
    this.fetchspec();
    this.consultantId = this.$route.query.consultantId;
    if (this.consultantId) {
      this.fetchCompetencies();
    }
  },
  methods: {
    toggleAddForm() {
      this.showAddForm = !this.showAddForm;
    },
    startEdit(item) {
      this.editingId = item.id;
      this.editedType = item.type;
    },
    cancelEdit() {
      this.editingId = null;
      this.editedType = "";
    },
    async saveEdit(item) {
      if (!this.editedType || this.editedType === item.type) {
        this.cancelEdit();
        return;
      }
      try {
        this.loading = true;
        const payload = { name: this.editedType };
        const response = await this.$axios.put(
          `GCP/types/${item.id}/update/`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          }
        );

        // Update local array
        const index = this.competencyTypes.findIndex(
          (type) => type.id === item.id
        );
        if (index !== -1) {
          this.competencyTypes[index].type = response.name;
        }

        this.$toast.success("Type updated successfully!");
      } catch (error) {
        console.error("Error updating type:", error);
        this.$toast.error("Failed to update type.");
      } finally {
        this.loading = false;
        this.cancelEdit();
      }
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
      if (
        this.consultant.competence_focal_topic ||
        this.consultant.competence_professional_field
      ) {
        try {
          if (this.consultant.competence_focal_topic) {
            const result = await this.$axios.get(
              `GCP/specializations/focal_topic/${this.consultant.competence_focal_topic}/`
            );
            this.specializations = result.map((item) => ({
              value: item["id"],
              text: item["name"],
            }));
          } else {
            this.specializations = [];
          }
        } catch (error) {
          console.error("Error fetching specialization:", error);
        }
      } else {
        try {
          const result = await this.$axios.get("GCP/specialization/");
          this.specializations = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching specializations:", error);
        }
      }
    },
    async fetchCompetencies() {
      try {
        this.loading = true;
        const result = await this.$axios.get(
          `GCP/competencies/consultant/${this.consultantId}/`,
          {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          }
        );
        console.log(result);

        this.competencies = result.map((item) => ({
          id: item["id"],
          competency: item["competence_type"]?.name || null,
          pro: item["competence_professional_field"]?.name || null,
          focal: item["competence_focal_topic"]?.name || null,
          spec: item["competence_specialization"]?.name || null,
        }));
        console.log(this.competencies[0].competency.name);
      } catch (error) {
        console.error("Error fetching competencies:", error);
      } finally {
        this.loading = false;
      }
    },
    async submitForm() {
      const { valid } = await this.$refs.form.validate();
      if (valid) {
        const formData = new FormData();
        // Handle birthdate format
        if (this.consultantId) {
          formData.append("consultant", this.consultantId);
        }
        // Add foreign key fields
        if (this.consultant.competence_type) {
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
        try {
          const response = await this.$axios.post(
            "/GCP/competencies/create/",
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${this.$store.state.accessToken}`,
              },
            }
          );
          console.log(response);
          // Check if the response contains the competency data
          if (response && response.competency) {
            const newCompetency = response.competency;

            // Update the competencies array with the new competency
            this.competencies = [
              ...this.competencies,
              {
                id: newCompetency.id,
                competency: newCompetency.competence_type?.name || null,
                pro: newCompetency.competence_professional_field?.name || null,
                focal: newCompetency.competence_focal_topic?.name || null,
                spec: newCompetency.competence_specialization?.name || null,
              },
            ];

            console.log("Competency created successfully:", response);
          } else {
            console.error("Failed to create competency. No data received.");
          }
          this.$refs.form.reset();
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
    setComponent() {
      this.$emit("update-parent", "Consultants");
      this.$router.go(-1);
    },
    async deleteCompetency(item) {
      if (confirm(`Are you sure you want to delete "${item.id}"?`)) {
        try {
          // Send delete request to API
          await this.$axios.delete(`GCP/competencies/${item.id}/delete/`, {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          });

          // Remove the item from the list
          this.competencies = this.competencies.filter(
            (type) => type.id !== item.id
          );

          this.$toast.success("competency deleted successfully!");
        } catch (error) {
          console.error("Error deleting competency:", error);
          this.$toast.error("Failed to delete competency. Please try again.");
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
