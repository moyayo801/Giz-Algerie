<template>
  <div>
    <div class="content">
      <h1>Accounts</h1>
      <p>Here you can manage GIZ Accounts.<br /></p>
    </div>
    <!-- Main content-->
    <div>
      <!-- Table and accessories -->
      <v-card flat>
        <template v-slot:text>
          <div class="d-flex justify-space-between align-center">
            <!-- searc bar -->
            <v-text-field v-model="search" :label="!search ? 'Search by name' : ''"
              :prepend-inner-icon="!search ? 'mdi-magnify' : ''" hide-details single-line density="compact"
              variant="outlined" class="search"></v-text-field>
            <!-- Add new consultant -->
            <v-btn v-if="this.$store.state.user.profil == 'admin'" class="me-2 text-none" :ripple="false"
              prepend-icon="mdi-plus" variant="tonal" style="
                background-color: rgb(194, 0, 0);
                color: white;
                width: 90px;
              " text="Add" height="45" @click="setComponent" />
          </div>
        </template>
        <!-- loading bar -->
        <div v-if="loading" style="width: 100%; padding: 5% 50%">
          <v-progress-circular :size="40" :width="4" color="rgb(194, 0, 0)" indeterminate></v-progress-circular>
        </div>
        <!-- Table of consultants -->
        <div>
          <v-data-table :headers="headers" :items="consultants" :items-per-page="10" :search="search"
            class="elevation-1" :loading="loading" loading-text="Loading Users..." hover>
            <template v-slot:item="{ item }">
              <tr>
                <td>{{ item.id }}</td>
                <td style="cursor: pointer; color: #c20000; font-weight: bold" @click="handleRowClick(item)">
                  {{ item.user?.first_name }} {{ item.user.last_name }}
                </td>
                <td>{{ item.user.email }}</td>
                <td>{{ item.user.username }}</td>
                <td>{{ item.access_level }}</td>
                <td>
                  <v-icon v-if="this.$store.state.user.profil == 'admin'" @click="editConsultant(item.id)"
                    style="margin-left: 15px">mdi-pencil</v-icon>
                  <v-icon v-if="this.$store.state.user.profil == 'admin'" @click="deleteConsultant(item.id)" color="red"
                    style="margin-left: 15px">mdi-delete</v-icon>
                </td>
              </tr>
            </template>
          </v-data-table>
        </div>
      </v-card>
    </div>
    <v-dialog v-model="showDialog">
      <div class="add-consultant-form">
        <v-container>
          <v-card class="form-card">
            <v-card-title class="form-title">Update Account</v-card-title>
            <v-divider></v-divider>

            <v-form ref="form">
              <v-row>
                <!-- Basic Information -->
                <v-col cols="12" md="6">
                  <v-text-field label="First Name" v-model="consultant.first_name"
                    :rules="[rules.required, rules.alphaOnly]" variant="outlined" class="flex-grow-1 select-drop"
                    required density="compact"></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field label="Surname" v-model="consultant.last_name"
                    :rules="[rules.required, rules.alphaOnly]" variant="outlined" class="flex-grow-1 select-drop"
                    required density="compact"></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field label="Email" v-model="consultant.email" :rules="[rules.required, rules.email]"
                    variant="outlined" class="flex-grow-1 select-drop" required density="compact"></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field label="Username" v-model="consultant.username" :rules="[rules.required]"
                    variant="outlined" class="flex-grow-1 select-drop" density="compact"></v-text-field>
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
                    @click="this.showDialog = false" />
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
    </v-dialog>
  </div>
</template>
<script>
export default {
  data() {
    return {
      search: "",
      loading: false,
      showdetails: false,
      showDialog: false,
      attachmentUrl: "",
      consultants: [],
      headers: [
        { title: "Id", value: "id", sortable: true },
        { title: "Name", value: "name", sortable: true },
        { title: "Email", value: "email", sortable: true },
        //  { title: "Competencies", value: "Competencies" , sortable: true},
        { title: "username", value: "username" },
        { title: "access level", value: "access", sortable: true },
        { title: "", value: "actions", sortable: false },
      ],
      consultantData: {},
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
        alphaOnly: (v) =>
          /^[a-zA-Z\s]+$/.test(v) || "Only letters and spaces are allowed",
      },
    };
  },
  methods: {
    printConsultantInfo() {
      const printContent = `
            <div style="font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6;">
                <h2 style="text-align: center; margin-bottom: 20px;">Consultant Details</h2>
                <p><strong>Firstname:</strong> ${this.consultantData.firstname || "--"
        }</p>
                <p><strong>Name:</strong> ${this.consultantData.surname || "--"
        }</p>
                <p><strong>Postcode, City:</strong> ${this.consultantData.postcode || "--"
        } ${this.consultantData.city || ""}</p>
                <p><strong>Street, No.:</strong> ${this.consultantData.street || "--"
        }</p>
                <p><strong>Country:</strong> ${this.consultantData.country || "--"
        }</p>
                <p><strong>Birthdate:</strong> ${this.formatDate(this.consultantData.birthdate) || "--"
        }</p>
                <p><strong>E-Mail:</strong> ${this.consultantData.email || "--"
        }</p>
                <p><strong>Tel. landline:</strong> ${this.consultantData.tel_landline || "--"
        }</p>
                <p><strong>Tel. mobile:</strong> ${this.consultantData.tel_mobile || "--"
        }</p>
                <p><strong>CVs:</strong> ${this.getFileName(this.consultantData.cv) || "--"
        }</p>
                <p><strong>Reference:</strong></p>
                <ul>
                    ${this.consultantData.competency_center &&
          JSON.parse(this.consultantData.competency_center).length >
          0
          ? JSON.parse(this.consultantData.competency_center)
            .map((item) => `<li>${item}</li>`)
            .join("")
          : "<li>--</li>"
        }
                </ul>
                <p><strong>Last Change:</strong> ${this.formatDate(this.consultantData.updated_at) || "--"
        }</p>
                <h3>Competencies:</h3>
                <ul>
                    ${this.consultantData.competency_combinations &&
          this.consultantData.competency_combinations.length > 0
          ? this.consultantData.competency_combinations
            .map(
              (item) => `
                                    <li>
                                        <div><strong>Competence Type:</strong> ${item.competence_type?.name || "--"
                }</div>
                                        <div><strong>Professional Field:</strong> ${item.competence_professional_field
                  ?.name || "--"
                }</div>
                                        <div><strong>Focal Topic:</strong> ${item.competence_focal_topic?.name ||
                "N/A"
                }</div>
                                        <div><strong>Specialization:</strong> ${item.competence_specialization
                  ?.name || "N/A"
                }</div>
                                    </li>
                                  `
            )
            .join("")
          : "<li>--</li>"
        }
                </ul>
            </div>
        `;

      // Open a new window and print
      const newWindow = window.open("", "", "width=800,height=600");
      newWindow.document.write(printContent);
      newWindow.document.close();
      newWindow.focus();
      newWindow.print();
      newWindow.close();
    },
    formatDate(dateString) {
      const date = new Date(dateString);
      const options = { day: "2-digit", month: "short", year: "numeric" };
      return date.toLocaleDateString("en-US", options);
    },
    async fetchConsultants() {
      this.loading = true;
      if (this.$store.state.user.profil == "user") {
        try {
          const response = await this.$axios.get(
            `/GCP/consultants/${this.$store.state.user.email}/`
          );

          this.consultants = [response];
        } catch (error) {
          console.error("Error fetching consultants:", error);
        } finally {
          this.loading = false;
        }
      } else {
        try {
          const response = await this.$axios.get("/GCP/admins/", {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          });
          this.consultants = response;
          console.log(this.consultants);
        } catch (error) {
          console.error("Error fetching consultants:", error);
        } finally {
          this.loading = false;
        }
      }
    },
    editConsultant(id) {
      /*       if(id){
        this.$router.push({
          name: 'edit_admin',
          params: {
            id:id,
          },
      });
    } */
      this.id = id;
      this.fetchconsultant(id);
      this.showDialog = true;
    },
    async deleteConsultant(id) {
      if (confirm(`Are you sure you want to delete this user, id="${id}"?`)) {
        try {
          await this.$axios.delete(`/GCP/admin/delete/${id}/`, {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          });
          this.fetchConsultants(); // Refresh the list
        } catch (error) {
          console.error("Error deleting consultant:", error);
        }
      }
    },
    handleRowClick(item) {
      this.consultantData = item;
      this.showdetails = true;
    },
    getFileName(fileUrl) {
      return fileUrl.split("/").pop();
    },
    redirectToManageCompetencies(consultantId) {
      this.$router.push({
        name: "ManageCompetencies",
        query: { consultantId },
      });
    },
    async downloadAttachment(fileName) {
      try {
        const response = await this.$axios.get(
          `GCP/consultants/attachments/${fileName}/`,
          {
            responseType: "blob",
          }
        );
        const fileType = response["type"];
        const blob = new Blob([response], { type: fileType });
        // Create a URL for the blob
        this.attachmentUrl = URL.createObjectURL(blob);
        // Check if it's a PDF or PNG
        if (fileType === "application/pdf" || fileType === "image/png") {
          // Open in a new tab
          window.open(this.attachmentUrl, "_blank");
        } else {
          // Provide download link
          const link = document.createElement("a");
          link.href = this.attachmentUrl;
          link.download = `attachment.${fileType.split("/")[1]}`; // Use the appropriate extension
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } catch (error) {
        console.error("Error fetching attachment:", error);
      }
    },
    setComponent() {
      this.$emit("update-parent", "register");
    },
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
    async fetchconsultant(id) {
      try {
        const result = await this.$axios.get(`GCP/admin/${id}/`, {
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
          this.fetchConsultants();
          this.showDialog = false;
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
  mounted() {
    this.fetchConsultants();
  },
};
</script>
<style scoped>
.content {
  padding: 15px;
}

h1 {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
}

h2 {
  font-size: 20px;
  font-weight: bold;
  margin-top: 20px;
}

p {
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 20px;
}

a {
  cursor: pointer;
  color: rgb(194, 0, 0);
}

.search {
  max-width: 30%;
  width: 30%;
}

.search-bar {
  display: flex;
  width: 40%;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.always-show-icons th {
  position: relative;
}

.always-show-icons th .b-table-sort-icon {
  opacity: 1 !important;
  visibility: visible !important;
  right: 0.5rem;
  position: absolute;
}

.toolbar {
  margin: 5px;
  border-radius: 10px;
  width: auto;
  padding: 5px;
  font-family: Arial, Helvetica, sans-serif;
}

.icon-close {
  background-color: rgb(194, 0, 0);
  color: white;
  margin-right: 15px;
  border-radius: 10px;
}

.title {
  font-weight: bold;
  padding: 0%;
  font-family: Arial, Helvetica, sans-serif;
  margin-bottom: 5px;
  margin-left: 20px;
  font-size: 81.25%;
}

.value {
  padding: 0%;
  font-family: Arial, Helvetica, sans-serif;
  margin-bottom: 5px;
  font-size: 81.25%;
}

.list-item {
  margin-left: 7%;
  font-family: Arial, Helvetica, sans-serif;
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
