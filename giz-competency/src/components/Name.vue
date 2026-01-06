<template>
  <div>
    <div class="content">
      <h3>Search by name</h3>
      <p class="custom-data-table">
        Here you can search for consultants by name. Please use either the first
        or last name.<br />
        It is sufficient to enter only parts of a name. E.g., when entering
        "ber," you get the results 'Norbert,' 'Bernd,' or 'Bert.'
      </p>
    </div>
    <!-- Table -->
    <div>
      <v-card flat>
        <template v-slot:text>
          <div class="search-bar">
            <v-text-field v-model="search" :label="!search ? 'Search by name' : ''"
              :prepend-inner-icon="!search ? 'mdi-magnify' : ''" hide-details single-line density="compact"
              variant="outlined" class="custom-search"></v-text-field>

            <v-btn class="me-2 text-none" :ripple="false" variant="tonal" style="
                border-radius: 6px;
                border: solid 0px;
                font-family: Arial;
                font-weight: bold;
                color: #ffffff;
                background: #c20000;
                padding: 6px 8px 6px 8px;
                margin-right: 5px;
                margin-bottom: 8px;
                text-decoration: none;
              " text="Search" />
          </div>
        </template>
        <div v-if="loading" style="width: 100%; padding: 5% 50%">
          <v-progress-circular :size="40" :width="4" color="rgb(194, 0, 0)" indeterminate></v-progress-circular>
        </div>
        <div v-if="showbtn" style="width: 100%; padding: 3% 45%">
          <v-btn class="me-2 text-none" :ripple="false" variant="tonal" style="
              background-color: rgb(194, 0, 0);
              color: white;
              padding: 10px;
            " height="45" @click="showtable">
            Show {{ sum }} results
          </v-btn>
        </div>
        <!-- show the table -->
        <div v-if="showtab" class="content">
          <v-data-table :headers="headers" :items="consultants" hide-default-footer disable-pagination
            class="custom-data-table" hover>
            <!-- Header Slot -->
            <template v-slot:headers>
              <tr>
                <th v-for="header in headers" :key="header.title" style="
                    font-weight: bold;
                    padding: 10px;
                    text-align: center;
                    border-bottom: 1px solid black;
                  ">
                  {{ header.title }}
                </th>
              </tr>
            </template>

            <!-- Row Slot -->
            <template v-slot:item="{ item }">
              <tr @click="handleRowClick(item)" style="
                  cursor: pointer;
                  border-top: 1px solid black;
                  border-bottom: 1px solid black;
                  line-height: 1.7;
                ">
                <td class="dark-grey" style="
                    cursor: pointer;
                    border-top: 1px solid black;
                    border-bottom: 1px solid black;
                  ">
                  <a href="" style="
                      color: #c30f08;
                      display: inline;
                      cursor: pointer;
                      text-decoration: none;
                      font-weight: bold;
                    ">{{ item.firstname }} {{ item.surname }}</a>
                </td>
                <td class="light-grey" style="
                    cursor: pointer;
                    border-top: 1px solid black;
                    border-bottom: 1px solid black;
                  ">
                  {{ item.email }}
                </td>
                <td class="light-grey" style="
                    cursor: pointer;
                    border-top: 1px solid black;
                    border-bottom: 1px solid black;
                  ">
                  <ul style="padding: 20px" v-if="
                    JSON.parse(item.competency_center)[0] === '' ||
                    item.competency_center == '[]'
                  ">
                    <li>--</li>
                  </ul>
                  <ul style="padding: 20px" v-else>
                    <li v-for="(value, index) in JSON.parse(
                      item.competency_center
                    )" :key="index">
                      {{ value }}
                    </li>
                  </ul>
                </td>
              </tr>
            </template>
          </v-data-table>
        </div>
        <!-- Details dialog -->
        <div v-if="showdetails">
          <div class="text-center pa-4">
            <v-dialog v-model="showdetails" transition="dialog-bottom-transition" scrollable width="70%">
              <v-card>
                <v-toolbar height="40" class="toolbar">
                  <v-toolbar-title style="font-weight: bold; font-size: 1.03em">Detail view</v-toolbar-title>
                  <v-spacer></v-spacer>
                  <v-btn class="ms-2 icon-close" @click="showdetails = false" variant="text" size="35">
                    <v-icon style="font-size: x-large">mdi-close</v-icon>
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
                          <p class="value">
                            {{ consultantData.street || "--" }}
                          </p>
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
                        <p class="title">CVs:</p>
                      </v-col>
                      <v-col cols="6">
                        <p class="value">{{ consultantData.email || "--" }}</p>
                        <p class="value">
                          {{ consultantData.tel_landline || "--" }}
                        </p>
                        <p class="value">
                          {{ consultantData.tel_mobile || "--" }}
                        </p>
                        <p @click="
                          downloadAttachment(getFileName(consultantData.cv))
                          ">
                          <a class="value-cv">{{
                            consultantData.cv || "--"
                          }}</a>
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
                          <li>--</li>
                        </ul>
                        <ul v-else class="list-item">
                          <li v-for="(value, index) in JSON.parse(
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
                        <p class="title-com">Competencies:</p>
                      </v-list-item>
                      <ul class="list-item" v-if="
                        JSON.parse(consultantData.competencies)[0] === '' ||
                        consultantData.competencies == '[]'
                      ">
                        <li>--</li>
                      </ul>
                      <ul v-else class="list-item">
                        <li v-for="(value, index) in JSON.parse(
                          consultantData.competencies
                        )" :key="index">
                          {{ value }}
                        </li>
                      </ul>
                    </v-list>
                  </v-col>
                </v-row>
                <v-divider></v-divider>
                <v-card-actions>
                  <v-spacer></v-spacer>
                  <v-btn class="me-2 text-none" :ripple="false" variant="tonal" style="
                      background-color: rgb(194, 0, 0);
                      color: white;
                      border-radius: 10px;
                    " text="Close" height="38" @click="showdetails = false" />
                  <v-btn class="me-2 text-none" :ripple="false" variant="tonal" style="
                      background-color: rgb(194, 0, 0);
                      color: white;
                      border-radius: 10px;
                    " text="Press" height="38" @click="showdetails = false" />
                </v-card-actions>
              </v-card>
            </v-dialog>
          </div>
        </div>
      </v-card>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      search: "",
      loading: false,
      showbtn: false,
      showtab: false,
      showdetails: false,
      sum: 0,
      attachmentUrl: "",
      consultants: [],
      headers: [
        { title: "Name", value: "fullname", sortable: true, align: "center" },
        { title: "Email", value: "email", sortable: true, align: "center" },
        {
          title: "Reference",
          value: "competency_center",
          align: "center",
        },
      ],
      consultantData: {},
    };
  },
  watch: {
    search(newQuery) {
      this.showtab = false;
      if (newQuery.trim() !== "") {
        this.showtab = false;
        this.loading = true;
        this.searchbyname(newQuery);
      } else {
        this.consultants = []; // Clear results if query is empty
        this.showbtn = false;
      }
    },
  },
  methods: {
    formatDate(dateString) {
      const date = new Date(dateString);
      const options = { day: "2-digit", month: "short", year: "numeric" };
      return date.toLocaleDateString("en-US", options);
    },
    showtable() {
      this.showbtn = false;
      this.showtab = true;
    },
    async searchbyname() {
      try {
        // Build the query string
        const params = {
          name: this.search,
        };
        // Make the GET request
        const response = await this.$axios.get("GCP/consultants/search/name/", {
          params,
        });

        // Handle the response
        this.consultants = response;
        this.sum = response.length;
        this.loading = false;
        if (response.length == 0) {
          this.message = "no data available";
          this.showbtn = false;
        } else {
          this.showbtn = true;
        }
      } catch (error) {
        if (error.response && error.response.status === 404) {
          this.consultants = []; // No data found
          this.sum = 0;
          this.loading = false;
          this.showbtn = false;
        }
      } finally {
        this.loading = false;
      }
    },
    handleRowClick(item) {
      this.consultantData = item;
      this.showdetails = true;
    },
    getFileName(fileUrl) {
      return fileUrl.split("/").pop();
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
  },
};
</script>
<style scoped>
.content {
  padding: 15px;
  font-family: Arial, Helvetica, sans-serif;
  color: #111;
  font-size: 83.25%;
  line-height: 140%;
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
  width: 30%;
}

.search-bar {
  display: flex;
  width: 40%;
  align-items: center;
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

.clickable-row:hover {
  background-color: #f5f5f5;
}

.toolbar {
  margin: 5px;
  border-radius: 10px;
  width: auto;
  padding: 5px;
  background-color: #f1f1f1;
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
  margin-left: 20px;
  margin-bottom: 0px;
}

.title-com {
  font-weight: bold;
  padding: 0%;
  margin-bottom: 0px;
}

.value {
  padding: 0%;
  margin-bottom: 0px;
}

.light-grey {
  background-color: #f9f9f9;
  border-top: 1px solid black;
}

.dark-grey {
  background-color: #f1f1f1;
}

.custom-data-table {
  font-family: Arial, Helvetica, sans-serif;
  color: #111;
  font-size: 99.25%;
  line-height: 140%;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-weight: bold;
  text-rendering: optimizeLegibility;
  font-family: Arial, Helvetica, sans-serif;
  color: #111;
  font-size: 1.12em;
  line-height: 140%;
  display: block;
  font-size: 1.17em;
  margin-block-start: 1em;
  margin-block-end: 1em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
  font-weight: bold;
  unicode-bidi: isolate;
}

.custom-search {
  --v-field-height: 20px;
  /* Adjust the height here */
  border-radius: 6px;
  border: 1px solid #ccc;
  margin-bottom: 8px;
  background-color: FloralWhite;
}
</style>
