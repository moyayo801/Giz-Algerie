<template>
  <div>
    <div class="content">
      <h1>Consultants</h1>
      <p>Here you can manage the GIZ Consultants.<br /></p>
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
            <v-btn v-if="
              this.$store.state.user.profil == 'admin' ||
              this.$store.state.user.profil == 'moderator'
            " class="me-2 text-none" :ripple="false" prepend-icon="mdi-plus" variant="tonal" style="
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
            class="elevation-1" :loading="loading" loading-text="Loading consultants..." hover>
            <template v-slot:item="{ item }">
              <tr>
                <td>{{ item.id }}</td>
                <td style="cursor: pointer; color: #c20000; font-weight: bold" @click="handleRowClick(item)">
                  {{ item.surname }} {{ item.firstname }}
                </td>
                <td>{{ item.email }}</td>

                <td>
                  <ul class="list-item" v-if="
                    JSON.parse(item.competency_center)[0] === '' ||
                    item.competency_center == '[]'
                  ">
                    <li><a style="font-size: 82.25%" class="value-cv">The consultancy reference is yet to be
                        uploaded</a></li>
                  </ul>
                  <ul v-else class="list-item">
                    <li v-for="(value, index) in JSON.parse(
                      item.competency_center
                    )" :key="index">
                      {{ value }}
                    </li>
                  </ul>
                </td>
                <td>{{ formatDate(item.updated_at) }}</td>
                <td>
                  <v-icon v-if="
                    this.$store.state.user.profil == 'moderator' ||
                    this.$store.state.user.profil == 'admin'
                  " @click="redirectToManageCompetencies(item.id)" color="red"
                    style="margin-left: 7px; cursor: pointer">mdi-plus</v-icon>
                  <v-icon v-if="
                    this.$store.state.user.profil == 'consultant' ||
                    this.$store.state.user.profil == 'admin' ||
                    this.$store.state.user.profil == 'moderator'
                  " @click="editConsultant(item.id)" style="margin-left: 15px">mdi-pencil</v-icon>
                  <v-icon v-if="
                    this.$store.state.user.profil == 'admin' ||
                    this.$store.state.user.profil == 'moderator'
                  " @click="deleteConsultant(item.id)" color="red" style="margin-left: 15px">mdi-delete</v-icon>
                </td>
              </tr>
            </template>
          </v-data-table>
        </div>
      </v-card>
      <!-- Dialogue of consultant details -->
      <div v-if="showdetails" style="font-family: Arial, Helvetica, sans-serif">
        <div class="text-center pa-4">
          <v-dialog v-model="showdetails" transition="dialog-bottom-transition" scrollable width="70%">
            <v-card>
              <v-toolbar height="40" class="toolbar">
                <v-toolbar-title>Detail view</v-toolbar-title>
                <v-spacer></v-spacer>
                <v-btn class="ms-2 icon-close" @click="showdetails = false" variant="text" size="35">
                  <v-icon>mdi-close</v-icon>
                </v-btn>
              </v-toolbar>
              <v-row>
                <v-col cols="6">
                  <v-row>
                    <v-col cols="6">
                      <v-list>
                        <p class="title">Firstname:</p>
                        <p class="title">Name:</p>
                        <p class="title">Postcode, city:</p>
                        <p class="title">Street, No.:</p>
                        <p class="title">Country:</p>
                        <p class="title">Birthdate:</p>
                      </v-list>
                    </v-col>
                    <v-col cols="6">
                      <v-list>
                        <p class="value">
                          {{ consultantData.firstname || "--" }}
                        </p>
                        <p class="value">
                          {{ consultantData.surname || "--" }}
                        </p>
                        <p class="value">
                          {{ consultantData.postcode || "--" }}
                          {{ consultantData.city }}
                        </p>
                        <p class="value">{{ consultantData.street || "--" }}</p>
                        <p class="value">
                          {{ consultantData.country || "--" }}
                        </p>
                        <p class="value">
                          {{ formatDate(consultantData.birthdate) || "--" }}
                        </p>
                      </v-list>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="6">
                      <p class="title">E-Mail:</p>
                      <p class="title">Tel. landline:</p>
                      <p class="title">Tel, mobile:</p>
                      <p class="title" style="margin-top: 12px;">CVs:</p>
                      <p class="title">Agreement:</p>
                    </v-col>
                    <v-col cols="6">
                      <p class="value">{{ consultantData.email || "--" }}</p>
                      <p class="value">
                        <span v-if="consultantData.tel_landline">{{ consultantData.tel_landline }}</span>
                        <a v-else class="value-cv" style="font-size: 81.25%">Tel. landline is yet to be set</a>
                      </p>

                      <p class="value">
                        <span v-if="consultantData.tel_mobile">{{ consultantData.tel_mobile }}</span>
                        <a v-else class="value-cv" style="font-size: 81.25%">Tel, mobile is yet to be set</a>
                      </p>
                      <p style="margin-bottom: 0px;" @click="
                        downloadAttachment(getFileName(consultantData.cv))
                        ">
                        <a style="
                            font-family: Arial, Helvetica, sans-serif;
                            font-size: 81.25%;
                          " class="value-cv">{{ getFileName(consultantData.cv) || "--" }}</a>
                      </p>
                      <p v-if="consultantData.agreement" @click="
                        downloadAttachment(getFileName(consultantData.agreement))
                        ">
                        <a v-if="consultantData.agreement" style="font-size: 81.25%" class="value-cv">{{
                          getFileName(consultantData.agreement) || "--"
                        }}</a>

                      </p>
                      <p v-else>
                        <a style="font-size: 81.25%" class="value-cv">Please upload the consultancy agreement</a>
                      </p>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col>
                      <p class="title">Reference:</p>
                      <ul class="list-item" v-if="
                        JSON.parse(consultantData.competency_center)[0] ===
                        '' || consultantData.competency_center == '[]'
                      ">
                        <li><a style="font-size: 81.25%" class="value-cv">Please upload the consultancy reference</a>
                        </li>
                      </ul>
                      <ul v-else class="list-item">
                        <li style="font-size: 81.25%" v-for="(value, index) in JSON.parse(
                          consultantData.competency_center
                        )" :key="index">
                          {{ value }}
                        </li>
                      </ul>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col>
                      <p class="title">last change:</p>
                    </v-col>
                    <v-col>
                      <p class="value">
                        {{ formatDate(consultantData.updated_at) }}
                      </p>
                    </v-col>
                  </v-row>
                </v-col>
                <v-col>
                  <v-list>
                    <v-list-item>
                      <p class="title">Competencies:</p>
                    </v-list-item>
                    <ul class="list-item" v-if="
                      !consultantData.competency_combinations ||
                      consultantData.competency_combinations.length === 0
                    ">
                      <li>--</li>
                    </ul>
                    <ul style="font-size: 81.25%" v-else class="list-item">
                      <li v-for="(item, index) in consultantData.competency_combinations" :key="index">
                        <div>
                          {{
                            item.competence_specialization?.name ||
                            item.competence_focal_topic?.name ||
                            item.competence_professional_field?.name ||
                            item.competence_type?.name ||
                            "N/A"
                          }}
                        </div>
                      </li>
                    </ul>
                  </v-list>
                </v-col>
              </v-row>
              <v-divider></v-divider>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn class="me-2 text-none custom-button" :ripple="false" variant="tonal" text="Close" height="38"
                  @click="showdetails = false" />
                <v-btn class="me-2 text-none" :ripple="false" variant="tonal" style="
                    background-color: rgb(194, 0, 0);
                    color: white;
                    border-radius: 10px;
                  " text="Print" height="38" @click="printConsultantInfo" />
              </v-card-actions>
            </v-card>
          </v-dialog>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      search: "",
      loading: false,
      showdetails: false,
      attachmentUrl: "",
      consultants: [],
      headers: [
        { title: "Id", value: "id", sortable: true },
        { title: "Name", value: "name", sortable: true },
        { title: "Email", value: "email", sortable: true },
        //  { title: "Competencies", value: "Competencies" , sortable: true},
        { title: "Reference", value: "competency_center" },
        { title: "Last-update", value: "updated_at", sortable: true },
        { title: "", value: "actions", sortable: false },
      ],
      consultantData: {},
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
                                <p><strong>Agreement:</strong> ${this.consultantData.agreement ? this.getFileName(this.consultantData.agreement) : "Please upload the consultancy agreement" || "--"
        }</p>
                <p><strong>Reference:</strong></p>
                <ul>
                    ${this.consultantData.competency_center &&
          JSON.parse(this.consultantData.competency_center).length >
          0
          ? JSON.parse(this.consultantData.competency_center)
            .map((item) => `<li>${item}</li>`)
            .join("")
          : "<li>Please upload the consultancy reference</li>"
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
                <div>
                  ${item.competence_specialization?.name ||
                item.competence_focal_topic?.name ||
                item.competence_professional_field?.name ||
                item.competence_type?.name ||
                "N/A"
                }
                </div>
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
      if (this.$store.state.user.profil == "consultant") {
        try {
          const response = await this.$axios.get(
            `/GCP/consultants/${this.$store.state.user.email}/`,
            {
              headers: {
                Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
              },
            }
          );

          this.consultants = [response];
        } catch (error) {
          console.error("Error fetching consultants:", error);

          this.$router.push({
            name: "create_consultant", // The route name defined in your router
            params: { email: this.$store.state.user.email }, // Add the email as a query parameter
          });
        } finally {
          this.loading = false;
        }
      } else {
        try {
          const response = await this.$axios.get("/GCP/consultants/", {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          });
          this.consultants = response;
        } catch (error) {
          console.error("Error fetching consultants:", error);
        } finally {
          this.loading = false;
        }
      }
    },
    editConsultant(id) {
      if (id) {
        this.$router.push({
          name: "edit_consultant",
          params: {
            id: id,
          },
        });
      }
    },
    async deleteConsultant(id) {
      if (
        confirm(`Are you sure you want to delete this consultant, id="${id}"?`)
      ) {
        try {
          await this.$axios.delete(`/GCP/consultants/${id}/delete/`, {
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
      this.$emit("update-parent", "add");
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

.custom-button {
  background-color: white !important;
  color: #a30000 !important;
  border-radius: 10px;
  border: 1px solid rgb(194, 0, 0);
}
</style>
